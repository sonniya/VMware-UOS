
import React, { useState, useEffect } from 'react';
import { AppStep, VMState, Partition } from '../types';
import { Check, ChevronRight, Server, Clock, HardDrive, Plus, Minus, RotateCcw } from 'lucide-react';
import { UOSDesktop } from './UOSDesktop';

interface Props {
  step: AppStep;
  setStep: (s: AppStep) => void;
  vmState: VMState;
  updateVM: (u: Partial<VMState>) => void;
  onReset: () => void;
}

export const UOSInstaller: React.FC<Props> = ({ step, setStep, vmState, updateVM, onReset }) => {
  const [loading, setLoading] = useState(0);

  // Partition Step State
  const [selectedPartitionIdx, setSelectedPartitionIdx] = useState<number | null>(null);
  const [showAddPartitionModal, setShowAddPartitionModal] = useState(false);
  
  // Add Partition Modal State
  const [newMountPoint, setNewMountPoint] = useState('/');
  const [newCapacity, setNewCapacity] = useState('10 GB');

  // Boot Menu Logic
  useEffect(() => {
    if (step === AppStep.BOOT_MENU) {
      const handleKey = (e: KeyboardEvent) => {
        if (e.key === 'Enter') {
          setStep(AppStep.BOOT_LOADING);
        }
      };
      window.addEventListener('keydown', handleKey);
      return () => window.removeEventListener('keydown', handleKey);
    }
  }, [step, setStep]);

  // Loading Simulation
  useEffect(() => {
    if (step === AppStep.BOOT_LOADING) {
      const interval = setInterval(() => {
        setLoading(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setStep(AppStep.UOS_LANG);
            return 100;
          }
          return prev + 2;
        });
      }, 50);
      return () => clearInterval(interval);
    }
    if (step === AppStep.UOS_INSTALLING) {
       const interval = setInterval(() => {
        setLoading(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setStep(AppStep.UOS_COMPLETE);
            return 100;
          }
          return prev + 0.5;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [step, setStep]);

  // Helper to convert size string to MB
  const parseSizeStr = (str: string): number => {
    const s = str.toLowerCase().trim();
    if (s.endsWith('gb') || s.endsWith('gib')) {
      return parseFloat(s) * 1024;
    }
    if (s.endsWith('mb') || s.endsWith('mib')) {
      return parseFloat(s);
    }
    // Default assume MB if no suffix, unless small number which might be GB? 
    // Let's stick to MB default unless it's small < 100, then maybe GB? 
    // Simplified: Just use MB default
    return parseFloat(s) || 0;
  };

  const formatSize = (mb: number): string => {
    if (mb >= 1024) return `${(mb / 1024).toFixed(2).replace(/\.00$/, '')} GiB`;
    return `${mb} MiB`;
  };

  // --- Render Steps ---

  // 1. Boot Menu (Black Screen)
  if (step === AppStep.BOOT_MENU) {
    return (
      <div className="w-full h-full bg-black text-gray-300 font-mono p-10 flex flex-col items-center justify-center">
        <div className="border-2 border-gray-600 p-8 w-[600px]">
           <h1 className="text-center text-white mb-6 bg-blue-700 py-1">UnionTech OS Server 20 Installer</h1>
           <ul className="space-y-2">
             <li className="text-white font-bold cursor-pointer">Install UnionTech OS Server 20 (Graphic)</li>
             <li className="text-gray-500">Install UnionTech OS Server 20</li>
             <li className="text-gray-500">Advanced Options...</li>
           </ul>
           <div className="mt-10 text-xs text-center">
              Press Enter to boot selected entry<br/>
              Press 'e' to edit the commands before booting
           </div>
        </div>
      </div>
    );
  }

  // 2. Loading Spinner
  if (step === AppStep.BOOT_LOADING) {
    return (
      <div className="w-full h-full bg-black flex flex-col items-center justify-center">
         <div className="w-16 h-16 border-4 border-t-blue-500 border-gray-700 rounded-full animate-spin mb-4"></div>
         <div className="text-white text-sm font-mono">正在加载 Anaconda... {loading}%</div>
      </div>
    );
  }

  // --- Common Installer Layout ---
  const InstallerLayout = ({ title, children, nextLabel = "继续", onNext, showNext = true }: any) => (
    <div className="w-full h-full bg-[#2d2d2d] flex flex-col text-white font-sans">
       <div className="bg-[#1a1a1a] p-4 text-center font-bold text-lg border-b border-gray-700">
         UnionTech OS Server 20 安装
       </div>
       <div className="flex-1 flex overflow-hidden">
         {/* Left Sidebar (Summary style) */}
         <div className="w-64 bg-[#333333] border-r border-gray-600 p-4 space-y-4">
            <div className="font-semibold text-gray-400 text-xs uppercase">进度</div>
            <div className="space-y-2">
              <div className={`flex items-center space-x-2 ${[AppStep.UOS_LANG].includes(step) ? 'text-blue-400' : 'text-gray-400'}`}><div className="w-2 h-2 rounded-full bg-current"></div><span>语言</span></div>
              <div className={`flex items-center space-x-2 ${[AppStep.UOS_SUMMARY, AppStep.UOS_PARTITION, AppStep.UOS_NET_HOST].includes(step) ? 'text-blue-400' : 'text-gray-400'}`}><div className="w-2 h-2 rounded-full bg-current"></div><span>配置</span></div>
              <div className={`flex items-center space-x-2 ${[AppStep.UOS_INSTALLING].includes(step) ? 'text-blue-400' : 'text-gray-400'}`}><div className="w-2 h-2 rounded-full bg-current"></div><span>安装</span></div>
            </div>
         </div>
         
         {/* Main Content */}
         <div className="flex-1 p-8 overflow-y-auto bg-[#2d2d2d]">
            <h2 className="text-2xl font-light mb-6">{title}</h2>
            {children}
         </div>
       </div>

       {/* Footer Action Bar */}
       <div className="bg-[#1a1a1a] p-4 border-t border-gray-700 flex justify-end">
          {showNext && (
             <button onClick={onNext} className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded shadow transition">
                {nextLabel}
             </button>
          )}
       </div>
    </div>
  );

  // 3. Language Selection
  if (step === AppStep.UOS_LANG) {
    return (
      <InstallerLayout title="欢迎使用 UnionTech OS Server 20。" onNext={() => setStep(AppStep.UOS_SUMMARY)}>
         <div className="flex h-full border border-gray-600">
            <div className="w-1/3 border-r border-gray-600 p-2 bg-[#333] overflow-y-auto">
               <input type="text" placeholder="搜索" className="w-full bg-[#222] border border-gray-600 p-1 mb-2 rounded text-white" />
               <div className="p-1 hover:bg-blue-600 cursor-pointer">English</div>
               <div className="p-1 bg-blue-600 cursor-pointer">中文</div>
               <div className="p-1 hover:bg-blue-600 cursor-pointer">French</div>
            </div>
            <div className="flex-1 p-2 bg-[#2d2d2d]">
               <div className="p-1 bg-blue-600 cursor-pointer">简体中文 (中国)</div>
               <div className="p-1 hover:bg-blue-600 cursor-pointer">繁体中文</div>
            </div>
         </div>
      </InstallerLayout>
    );
  }

  // 4. Installation Summary (Hub)
  if (step === AppStep.UOS_SUMMARY) {
     const isPartitionDone = vmState.partitions.some(p => p.mountPoint === '/');
     const isUserDone = vmState.rootPasswordSet && vmState.userCreated;
     
     return (
       <InstallerLayout title="安装信息摘要" nextLabel="开始安装(B)" showNext={isPartitionDone && isUserDone} onNext={() => {setLoading(0); setStep(AppStep.UOS_INSTALLING);}}>
          <div className="grid grid-cols-2 gap-6">
             {/* Localisation */}
             <div className="space-y-4">
                <h3 className="text-lg font-medium border-b border-gray-600 pb-1">本地化</h3>
                <div className="bg-[#383838] p-4 rounded hover:bg-[#444] cursor-pointer group">
                   <div className="flex items-center mb-2"><Clock className="mr-2"/> 时间和日期</div>
                   <div className="text-sm text-gray-400">亚洲/上海 时区</div>
                </div>
                <div className="bg-[#383838] p-4 rounded hover:bg-[#444] cursor-pointer group">
                   <div className="flex items-center mb-2">⌨️ 键盘</div>
                   <div className="text-sm text-gray-400">English (US)</div>
                </div>
             </div>
             
             {/* Software */}
             <div className="space-y-4">
                <h3 className="text-lg font-medium border-b border-gray-600 pb-1">软件</h3>
                <div className="bg-[#383838] p-4 rounded cursor-default">
                   <div className="flex items-center mb-2">💿 安装源</div>
                   <div className="text-sm text-gray-400">本地介质</div>
                </div>
                <div className="bg-[#383838] p-4 rounded cursor-default">
                   <div className="flex items-center mb-2">🖥️ 软件选择</div>
                   <div className="text-sm text-gray-400">带 DDE 的服务器</div>
                </div>
             </div>

             {/* System */}
             <div className="space-y-4">
                <h3 className="text-lg font-medium border-b border-gray-600 pb-1">系统</h3>
                <div 
                   className={`bg-[#383838] p-4 rounded cursor-pointer hover:bg-[#444] ${isPartitionDone ? '' : 'border border-orange-500'}`}
                   onClick={() => setStep(AppStep.UOS_PARTITION)}
                >
                   <div className="flex items-center mb-2"><HardDrive className="mr-2"/> 安装目的地</div>
                   <div className="text-sm text-gray-400">{isPartitionDone ? '已配置自定义分区' : '已选择自动分区'}</div>
                   {!isPartitionDone && <div className="text-orange-400 text-xs mt-1">⚠️ 请配置分区</div>}
                </div>
                <div 
                   className="bg-[#383838] p-4 rounded cursor-pointer hover:bg-[#444]"
                   onClick={() => setStep(AppStep.UOS_NET_HOST)}
                >
                   <div className="flex items-center mb-2"><Server className="mr-2"/> 网络和主机名</div>
                   <div className="text-sm text-gray-400">有线 (ens33) 已连接</div>
                </div>
             </div>

             {/* User Settings */}
             <div className="space-y-4">
                <h3 className="text-lg font-medium border-b border-gray-600 pb-1">用户设置</h3>
                 <div 
                   className={`bg-[#383838] p-4 rounded cursor-pointer hover:bg-[#444] ${vmState.rootPasswordSet ? '' : 'border border-orange-500'}`}
                   onClick={() => setStep(AppStep.UOS_ROOT_PASS)}
                >
                   <div className="flex items-center mb-2">🔑 根密码</div>
                   <div className="text-sm text-gray-400">{vmState.rootPasswordSet ? '密码已设置' : '未设置'}</div>
                </div>
                <div 
                   className={`bg-[#383838] p-4 rounded cursor-pointer hover:bg-[#444] ${vmState.userCreated ? '' : 'border border-orange-500'}`}
                   onClick={() => setStep(AppStep.UOS_CREATE_USER)}
                >
                   <div className="flex items-center mb-2">👤 创建用户</div>
                   <div className="text-sm text-gray-400">{vmState.userCreated ? '已创建用户' : '未创建用户'}</div>
                </div>
             </div>
          </div>
       </InstallerLayout>
     );
  }

  // 5. Partitioning (Refactored)
  if (step === AppStep.UOS_PARTITION) {
      const handleAddPartition = () => {
         const sizeMB = parseSizeStr(newCapacity);
         updateVM({ 
            partitions: [...vmState.partitions, { 
               mountPoint: newMountPoint, 
               size: sizeMB, 
               fsType: newMountPoint === 'swap' ? 'swap' : 'xfs', 
               deviceType: '标准分区' 
            }]
         });
         setShowAddPartitionModal(false);
         // Select the newly added one
         setSelectedPartitionIdx(vmState.partitions.length);
         setNewMountPoint('/');
         setNewCapacity('10 GB');
      };

      const handleRemovePartition = () => {
         if (selectedPartitionIdx !== null) {
            const newParts = [...vmState.partitions];
            newParts.splice(selectedPartitionIdx, 1);
            updateVM({ partitions: newParts });
            setSelectedPartitionIdx(null);
         }
      };

      const handleUpdatePartition = (updates: Partial<Partition>) => {
         if (selectedPartitionIdx !== null) {
            const newParts = [...vmState.partitions];
            newParts[selectedPartitionIdx] = { ...newParts[selectedPartitionIdx], ...updates };
            updateVM({ partitions: newParts });
         }
      };

      const handleResetAll = () => {
         updateVM({ partitions: [] });
         setSelectedPartitionIdx(null);
      }

      const totalSizeMB = vmState.diskSize * 1024;
      const usedSizeMB = vmState.partitions.reduce((acc, p) => acc + p.size, 0);
      const freeSizeMB = totalSizeMB - usedSizeMB;

      const selectedPartition = selectedPartitionIdx !== null ? vmState.partitions[selectedPartitionIdx] : null;

      return (
         <InstallerLayout title="手动分区" nextLabel="完成" onNext={() => setStep(AppStep.UOS_SUMMARY)}>
            <div className="flex h-full bg-white text-black font-sans">
               {/* Left List */}
               <div className="w-1/3 border-r border-gray-300 flex flex-col">
                  {/* Header */}
                  <div className="bg-white border-b p-2 font-bold text-sm flex items-center cursor-pointer">
                     <span className="mr-1">▼</span> 全新 UnionTech OS Server 20 安装
                  </div>
                  
                  {/* List */}
                  <div className="flex-1 overflow-y-auto bg-gray-100 p-1 space-y-1">
                     <div className="text-xs font-semibold text-gray-500 pl-2 mt-2 mb-1">系统</div>
                     {vmState.partitions.map((p, idx) => (
                        <div 
                           key={idx} 
                           onClick={() => setSelectedPartitionIdx(idx)}
                           className={`flex justify-between px-3 py-2 text-sm cursor-pointer border-b border-gray-200 ${selectedPartitionIdx === idx ? 'bg-[#1b75ce] text-white' : 'hover:bg-gray-200 bg-white'}`}
                        >
                           <span className="font-bold">{p.mountPoint}</span>
                           <span>{formatSize(p.size)}</span>
                        </div>
                     ))}
                     {vmState.partitions.length === 0 && <div className="text-gray-400 text-xs text-center mt-4">无分区</div>}
                  </div>

                  {/* Toolbar */}
                  <div className="p-1 bg-[#eeeeee] border-t border-gray-300 flex space-x-1">
                     <button onClick={() => setShowAddPartitionModal(true)} className="p-1 border bg-white hover:bg-gray-100 rounded shadow-sm"><Plus size={16} /></button>
                     <button onClick={handleRemovePartition} className="p-1 border bg-white hover:bg-gray-100 rounded shadow-sm"><Minus size={16} /></button>
                     <button onClick={handleResetAll} className="p-1 border bg-white hover:bg-gray-100 rounded shadow-sm"><RotateCcw size={16} /></button>
                  </div>

                  {/* Status Bar */}
                  <div className="p-2 bg-[#eeeeee] border-t border-gray-300">
                     <div className="flex items-end justify-between text-xs mb-1">
                        <div className="bg-[#d81e5b] text-white px-1 py-0.5 w-20 text-center">可用空间</div>
                        <div className="bg-[#4a4a4a] text-white px-1 py-0.5 w-20 text-center">总空间</div>
                     </div>
                     <div className="flex items-center space-x-1 text-xs font-bold">
                        <span className="text-[#d81e5b]">{formatSize(freeSizeMB)}</span>
                        <span className="text-[#4a4a4a]">{formatSize(totalSizeMB)}</span>
                     </div>
                     <div className="text-blue-600 text-xs underline mt-2 cursor-pointer">
                        已选择 1 个存储设备(S)
                     </div>
                  </div>
               </div>

               {/* Right Details */}
               <div className="flex-1 bg-[#f0f0f0] p-6 flex flex-col relative">
                  <div className="absolute top-2 right-2 text-xl font-bold text-gray-300">UnionTech OS Server 20 安装</div>
                  <div className="absolute top-8 right-2 flex items-center bg-white border px-2 py-0.5 text-xs font-bold">
                      <span className="bg-black text-white px-1 mr-1">cn</span> cn
                  </div>

                  {selectedPartition ? (
                     <div className="space-y-4 max-w-lg">
                        <div className="text-xl font-bold mb-4 border-b pb-2">{selectedPartition.mountPoint === 'swap' ? 'sda2' : `sda${(selectedPartitionIdx ?? 0) + 1}`}</div>
                        
                        <div className="grid grid-cols-2 gap-4">
                           <div>
                              <label className="block text-sm font-bold mb-1 text-gray-600">挂载点(M):</label>
                              <input 
                                 type="text" 
                                 className="w-full border p-1 rounded bg-white shadow-inner" 
                                 value={selectedPartition.mountPoint}
                                 onChange={(e) => handleUpdatePartition({ mountPoint: e.target.value })}
                              />
                           </div>
                           <div>
                              <label className="block text-sm font-bold mb-1 text-gray-600">设备:</label>
                              <div className="text-xs text-gray-500">VMware, VMware Virtual S (sda)</div>
                              <button className="border px-2 py-0.5 text-xs bg-[#e1e1e1] shadow-sm rounded mt-1">修改(M)...</button>
                           </div>
                        </div>

                        <div>
                           <label className="block text-sm font-bold mb-1 text-gray-600">期望容量(C):</label>
                           <input 
                              type="text" 
                              className="w-40 border p-1 rounded bg-white shadow-inner" 
                              defaultValue={formatSize(selectedPartition.size).replace(' GiB', ' GB').replace(' MiB', ' MB')}
                              onBlur={(e) => handleUpdatePartition({ size: parseSizeStr(e.target.value) })}
                           />
                        </div>

                        <div>
                           <label className="block text-sm font-bold mb-1 text-gray-600">设备类型(T):</label>
                           <div className="flex items-center space-x-2">
                              <select 
                                 className="border p-1 bg-white rounded shadow-sm w-40"
                                 value={selectedPartition.deviceType || '标准分区'}
                                 onChange={(e) => handleUpdatePartition({ deviceType: e.target.value })}
                              >
                                 <option>标准分区</option>
                                 <option>LVM</option>
                                 <option>LVM 精简配置</option>
                              </select>
                              <label className="flex items-center space-x-1 text-sm text-gray-600">
                                 <input type="checkbox" /> <span>加密(E)</span>
                              </label>
                           </div>
                        </div>

                        <div>
                           <label className="block text-sm font-bold mb-1 text-gray-600">文件系统(Y):</label>
                           <div className="flex items-center space-x-2">
                              <select 
                                 className="border p-1 bg-white rounded shadow-sm w-40"
                                 value={selectedPartition.fsType}
                                 onChange={(e) => handleUpdatePartition({ fsType: e.target.value })}
                              >
                                 <option value="xfs">xfs</option>
                                 <option value="ext4">ext4</option>
                                 <option value="swap">swap</option>
                                 <option value="vfat">vfat</option>
                              </select>
                              <label className="flex items-center space-x-1 text-sm text-gray-600">
                                 <input type="checkbox" defaultChecked /> <span>重新格式化(O)</span>
                              </label>
                           </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-4">
                           <div>
                              <label className="block text-sm font-bold mb-1 text-gray-600">标签(L):</label>
                              <input type="text" className="w-full border p-1 rounded bg-white shadow-inner" />
                           </div>
                           <div>
                              <label className="block text-sm font-bold mb-1 text-gray-600">名称(N):</label>
                              <input type="text" className="w-full border p-1 rounded bg-gray-100 shadow-inner text-gray-500" readOnly value={selectedPartition.mountPoint === 'swap' ? 'sda2' : `sda${(selectedPartitionIdx ?? 0) + 1}`} />
                           </div>
                        </div>

                        <div className="flex justify-end pt-4">
                           <button className="border border-gray-300 bg-white hover:bg-gray-50 px-4 py-1 rounded shadow-sm text-sm">更新设置(U)</button>
                        </div>
                         <div className="text-right text-xs text-gray-500 mt-2 italic">
                            注意: 在您点击菜单上的“开始安装”按钮之前，您在本屏幕内所做的设置更改不会被应用。
                         </div>
                     </div>
                  ) : (
                     <div className="flex items-center justify-center h-full text-gray-500">
                        请从左侧选择分区或创建新分区以进行配置。
                     </div>
                  )}

                  <div className="mt-auto flex justify-end">
                      <button onClick={handleResetAll} className="border border-gray-300 bg-white hover:bg-gray-50 px-4 py-1 rounded shadow-sm text-sm">全部重设(R)</button>
                  </div>
               </div>
            </div>

            {/* Add Partition Modal */}
            {showAddPartitionModal && (
               <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center font-sans text-black">
                  <div className="bg-white p-6 rounded shadow-lg w-96 border-2 border-gray-400">
                     <h3 className="font-bold mb-4 text-lg">添加新挂载点</h3>
                     <p className="text-sm text-gray-600 mb-4">我们将为您创建挂载点。或者，您也可以手动创建挂载点。</p>
                     
                     <div className="space-y-4">
                        <div>
                           <label className="block text-sm font-bold text-gray-700 mb-1">挂载点(P):</label>
                           <div className="relative">
                              <select 
                                 className="w-full border p-1 bg-white" 
                                 value={newMountPoint} 
                                 onChange={(e) => setNewMountPoint(e.target.value)}
                              >
                                 <option value="">(选择挂载点)</option>
                                 <option value="/">/</option>
                                 <option value="/boot">/boot</option>
                                 <option value="/home">/home</option>
                                 <option value="/var">/var</option>
                                 <option value="swap">swap</option>
                              </select>
                           </div>
                        </div>
                        <div>
                           <label className="block text-sm font-bold text-gray-700 mb-1">期望容量(C):</label>
                           <input 
                              type="text" 
                              className="w-full border p-1" 
                              value={newCapacity} 
                              onChange={(e) => setNewCapacity(e.target.value)}
                           />
                           <p className="text-xs text-gray-500 mt-1">例如: 20 GB, 500 MB</p>
                        </div>
                     </div>

                     <div className="flex justify-end space-x-2 mt-6">
                        <button onClick={() => setShowAddPartitionModal(false)} className="px-4 py-1 border bg-gray-100 hover:bg-gray-200 text-sm rounded">取消(C)</button>
                        <button onClick={handleAddPartition} className="px-4 py-1 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded">添加挂载点(A)</button>
                     </div>
                  </div>
               </div>
            )}
         </InstallerLayout>
      );
  }

  // 6. User Creation
  if (step === AppStep.UOS_CREATE_USER) {
      return (
         <InstallerLayout title="创建用户" nextLabel="完成" onNext={() => { updateVM({ userCreated: true }); setStep(AppStep.UOS_SUMMARY); }}>
            <div className="max-w-md mx-auto space-y-4">
               <div>
                  <label className="block text-sm text-gray-400 mb-1">全名</label>
                  <input type="text" className="w-full bg-[#444] border border-gray-600 p-2 rounded text-white" value={vmState.userName} readOnly />
               </div>
               <div>
                  <label className="block text-sm text-gray-400 mb-1">用户名</label>
                  <input type="text" className="w-full bg-[#444] border border-gray-600 p-2 rounded text-white" value={vmState.userName} readOnly />
               </div>
               <div>
                   <label className="flex items-center space-x-2">
                      <input type="checkbox" className="w-4 h-4" /> <span>将此用户作为管理员(M)</span>
                   </label>
               </div>
               <div>
                  <label className="block text-sm text-gray-400 mb-1">密码</label>
                  <input type="password" className="w-full bg-[#444] border border-gray-600 p-2 rounded text-white" value="password" readOnly />
               </div>
            </div>
         </InstallerLayout>
      );
  }

    // 7. Root Password
  if (step === AppStep.UOS_ROOT_PASS) {
      return (
         <InstallerLayout title="根密码" nextLabel="完成" onNext={() => { updateVM({ rootPasswordSet: true }); setStep(AppStep.UOS_SUMMARY); }}>
            <div className="max-w-md mx-auto space-y-4">
               <div>
                  <label className="block text-sm text-gray-400 mb-1">根密码</label>
                  <input type="password" className="w-full bg-[#444] border border-gray-600 p-2 rounded text-white" value="password" readOnly />
               </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">确认</label>
                  <input type="password" className="w-full bg-[#444] border border-gray-600 p-2 rounded text-white" value="password" readOnly />
               </div>
               <p className="text-xs text-yellow-500">密码太弱，但在模拟环境中可接受。</p>
            </div>
         </InstallerLayout>
      );
  }

  // 8. Installing
  if (step === AppStep.UOS_INSTALLING) {
     return (
        <InstallerLayout title="正在安装 UnionTech OS Server 20..." showNext={false}>
           <div className="flex flex-col items-center justify-center h-full">
              <div className="w-full max-w-2xl bg-gray-700 h-4 rounded-full overflow-hidden mb-4">
                 <div className="bg-blue-500 h-full transition-all duration-300" style={{ width: `${loading}%` }}></div>
              </div>
              <div className="text-gray-400">{Math.round(loading)}% - 正在安装软件包...</div>
           </div>
        </InstallerLayout>
     );
  }

  // 9. Complete / Reboot
  if (step === AppStep.UOS_COMPLETE) {
     return (
        <InstallerLayout title="完成!" nextLabel="重启系统" onNext={() => setStep(AppStep.UOS_LICENSE)}>
           <div className="flex flex-col items-center justify-center h-full space-y-4">
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center text-4xl">✓</div>
              <h3 className="text-xl">UnionTech OS Server 20 已成功安装。</h3>
              <div className="flex space-x-4">
                 <button onClick={onReset} className="px-4 py-2 border border-gray-500 text-gray-300 rounded hover:bg-gray-700">重置 / 退出</button>
                 <p className="text-gray-400 self-center">单击“重启系统”以重新启动虚拟机。</p>
              </div>
           </div>
        </InstallerLayout>
     );
  }

  // 10. License Info (Post Reboot)
  if (step === AppStep.UOS_LICENSE) {
      return (
         <div className="w-full h-full bg-[#f0f0f0] text-gray-800 flex flex-col items-center justify-center p-8">
            <div className="max-w-2xl w-full bg-white shadow-lg rounded p-8">
               <h1 className="text-2xl font-light mb-4">许可信息</h1>
               <div className="h-40 overflow-y-auto border p-2 text-sm text-gray-600 mb-4 bg-gray-50">
                  <p>UnionTech OS 许可协议...</p>
                  <p>1. 接受...</p>
                  <p>2. 授权...</p>
               </div>
               <label className="flex items-center space-x-2 mb-6">
                  <input type="checkbox" className="w-4 h-4" />
                  <span>我同意许可协议(A)。</span>
               </label>
               <div className="flex justify-end">
                  <button onClick={() => setStep(AppStep.UOS_LOGIN)} className="px-4 py-2 bg-blue-600 text-white rounded">结束配置</button>
               </div>
            </div>
         </div>
      );
  }

  // 11. Login
  if (step === AppStep.UOS_LOGIN) {
      return (
         <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1542461927-9694c976d91f?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center flex flex-col items-center justify-center relative">
            <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>
            <div className="relative z-10 flex flex-col items-center text-white space-y-4">
               <div className="w-24 h-24 rounded-full bg-gray-300 overflow-hidden border-4 border-white/50">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=wm" alt="User" />
               </div>
               <h2 className="text-2xl">{vmState.userName}</h2>
               <div className="flex space-x-2">
                  <input type="password" placeholder="密码" className="bg-white/20 border border-white/30 rounded px-4 py-2 text-white placeholder-gray-300 backdrop-blur-md outline-none focus:bg-white/30" />
                  <button onClick={() => setStep(AppStep.UOS_DESKTOP)} className="w-10 h-10 bg-white/20 rounded flex items-center justify-center hover:bg-white/40">➜</button>
               </div>
            </div>
         </div>
      );
  }
  
  if (step === AppStep.UOS_DESKTOP) {
      return <UOSDesktop onReset={onReset} />;
  }

  // Fallback for Net/Host simple placeholder
  if (step === AppStep.UOS_NET_HOST) {
      return (
         <InstallerLayout title="网络和主机名" nextLabel="完成" onNext={() => setStep(AppStep.UOS_SUMMARY)}>
            <div className="space-y-4">
               <div className="flex items-center justify-between bg-[#383838] p-4 rounded">
                  <span>有线 (ens33)</span>
                  <div className="flex items-center space-x-2">
                     <span className="text-sm text-gray-400">开启</span>
                     <div className="w-10 h-5 bg-blue-600 rounded-full relative cursor-pointer"><div className="w-5 h-5 bg-white rounded-full absolute right-0"></div></div>
                  </div>
               </div>
               <div>
                  <label className="block text-sm text-gray-400 mb-1">主机名</label>
                  <input type="text" value="server01" className="bg-[#444] border border-gray-600 p-2 rounded text-white" readOnly/>
               </div>
            </div>
         </InstallerLayout>
      );
  }

  return null;
};
