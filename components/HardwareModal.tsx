
import React from 'react';
import { VMState } from '../types';

interface Props {
  vmState: VMState;
  updateVM: (u: Partial<VMState>) => void;
  onClose: () => void;
}

export const HardwareModal: React.FC<Props> = ({ vmState, updateVM, onClose }) => {
  const [selectedDevice, setSelectedDevice] = React.useState('memory');

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/20">
      <div className="bg-white w-[700px] h-[500px] shadow-2xl rounded border flex flex-col">
         <div className="p-2 border-b font-semibold text-sm">硬件</div>
         
         <div className="flex flex-1 overflow-hidden">
            {/* Left List */}
            <div className="w-1/3 border-r p-2 space-y-1 overflow-y-auto bg-white text-sm">
               <div className="font-bold text-xs text-gray-500 mb-2">设备</div>
               
               <div className={`flex justify-between cursor-pointer p-1 ${selectedDevice === 'memory' ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`} onClick={() => setSelectedDevice('memory')}>
                  <div className="flex gap-2"><span>🧠</span> 内存</div>
                  <span>{vmState.memory}MB</span>
               </div>
               <div className={`flex justify-between cursor-pointer p-1 ${selectedDevice === 'processors' ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`} onClick={() => setSelectedDevice('processors')}>
                   <div className="flex gap-2"><span>⚙️</span> 处理器</div>
                   <span>{vmState.processors}</span>
               </div>
               <div className={`flex justify-between cursor-pointer p-1 ${selectedDevice === 'cd' ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`} onClick={() => setSelectedDevice('cd')}>
                   <div className="flex gap-2"><span>💿</span> 新 CD/DVD (IDE)</div>
                   <span className="truncate w-12">{vmState.isoLoaded ? 'ISO' : '自动检测'}</span>
               </div>
               <div className={`flex justify-between cursor-pointer p-1 ${selectedDevice === 'net' ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`} onClick={() => setSelectedDevice('net')}>
                   <div className="flex gap-2"><span>🌐</span> 网络适配器</div>
                   <span>{vmState.networkMode === 'nat' ? 'NAT' : vmState.networkMode === 'bridged' ? '桥接' : '仅主机'}</span>
               </div>
               <div className="flex justify-between cursor-pointer p-1 opacity-50 hover:bg-gray-100 line-through text-gray-400">
                   <div className="flex gap-2"><span>🔌</span> USB 控制器</div>
                   <span>存在</span>
               </div>
               <div className="flex justify-between cursor-pointer p-1 opacity-50 hover:bg-gray-100 line-through text-gray-400">
                   <div className="flex gap-2"><span>🔊</span> 声卡</div>
                   <span>自动检测</span>
               </div>
            </div>

            {/* Right Details */}
            <div className="flex-1 p-4 bg-[#f0f0f0] text-sm">
               {selectedDevice === 'memory' && (
                  <div>
                     <h3 className="font-bold mb-4">此虚拟机的内存</h3>
                     <div className="flex items-center space-x-2">
                        <input 
                           type="range" min="1024" max="8192" step="1024" 
                           value={vmState.memory}
                           onChange={(e) => updateVM({ memory: parseInt(e.target.value) })}
                        />
                        <input 
                           type="number" value={vmState.memory} 
                           className="w-16 p-1 border"
                           readOnly
                        /> MB
                     </div>
                  </div>
               )}
               {selectedDevice === 'processors' && (
                  <div>
                     <h3 className="font-bold mb-4">处理器</h3>
                     <div className="space-y-2">
                        <label className="block">处理器数量: 
                           <select className="ml-2 border p-1" value={vmState.processors} onChange={(e) => updateVM({ processors: parseInt(e.target.value) })}>
                              <option value="1">1</option>
                              <option value="2">2</option>
                              <option value="4">4</option>
                           </select>
                        </label>
                        <label className="flex items-center space-x-2 mt-4">
                           <input type="checkbox" defaultChecked />
                           <span>虚拟化 Intel VT-x/EPT 或 AMD-V/RVI(V)</span>
                        </label>
                     </div>
                  </div>
               )}
               {selectedDevice === 'cd' && (
                  <div>
                     <h3 className="font-bold mb-4">连接</h3>
                     <div className="space-y-3">
                        <label className="flex items-center space-x-2">
                           <input type="radio" name="cdsource" checked={!vmState.isoLoaded} onChange={() => updateVM({ isoLoaded: false })} />
                           <span>使用物理驱动器(P)</span>
                        </label>
                        <label className="flex items-center space-x-2">
                           <input type="radio" name="cdsource" checked={vmState.isoLoaded} onChange={() => updateVM({ isoLoaded: true })} />
                           <span>使用 ISO 映像文件(M):</span>
                        </label>
                        <div className="pl-6">
                           <select className="w-full border p-1 text-xs" disabled={!vmState.isoLoaded} value="UnionTechOS-Server-20-1050u2e-amd64.iso">
                              <option>UnionTechOS-Server-20-1050u2e-amd64.iso</option>
                           </select>
                           <p className="text-xs text-green-600 mt-1">{vmState.isoLoaded ? 'ISO 已选择 (准备安装)' : '请选择 ISO'}</p>
                        </div>
                     </div>
                  </div>
               )}
               {selectedDevice === 'net' && (
                  <div>
                     <h3 className="font-bold mb-4">网络连接</h3>
                     <div className="space-y-2">
                        <label className="flex items-center space-x-2">
                           <input type="radio" name="net" checked={vmState.networkMode === 'bridged'} onChange={() => updateVM({ networkMode: 'bridged' })} />
                           <span>桥接模式(B): 直接连接物理网络</span>
                        </label>
                        <label className="flex items-center space-x-2">
                           <input type="radio" name="net" checked={vmState.networkMode === 'nat'} onChange={() => updateVM({ networkMode: 'nat' })} />
                           <span>NAT 模式(N): 用于共享主机的 IP 地址</span>
                        </label>
                        <label className="flex items-center space-x-2">
                           <input type="radio" name="net" checked={vmState.networkMode === 'host-only'} onChange={() => updateVM({ networkMode: 'host-only' })} />
                           <span>仅主机模式(H): 与主机共享的专用网络</span>
                        </label>
                     </div>
                  </div>
               )}
            </div>
         </div>

         <div className="p-3 border-t flex justify-end space-x-2 bg-gray-50">
            <button className="px-4 py-1 border rounded shadow-sm hover:bg-gray-100" onClick={onClose}>关闭</button>
         </div>
      </div>
    </div>
  );
};
