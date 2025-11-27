
import React from 'react';
import { AppStep, VMState } from '../types';

interface WizardProps {
  step: AppStep;
  vmState: VMState;
  updateVM: (u: Partial<VMState>) => void;
  onNext: () => void;
  onBack: () => void;
  onOpenHardware: () => void;
}

export const Wizard: React.FC<WizardProps> = ({ step, vmState, updateVM, onNext, onBack, onOpenHardware }) => {
  return (
    <div className="absolute top-10 left-10 right-10 bottom-10 bg-[#f0f0f0] border border-gray-400 shadow-xl flex flex-col z-10 max-w-2xl mx-auto h-[500px]">
      {/* Wizard Header */}
      <div className="bg-white p-3 border-b flex justify-between items-center">
        <span className="font-bold text-sm text-gray-800">新建虚拟机向导</span>
        <button className="text-gray-500 hover:text-red-500">×</button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar Image */}
        <div className="w-48 bg-blue-900 text-white p-4 flex flex-col justify-between shrink-0 bg-gradient-to-b from-blue-800 to-blue-600">
           <div>
              <h2 className="text-lg font-semibold mb-4">欢迎使用新建虚拟机向导</h2>
              <p className="text-xs text-blue-200">此向导将帮助您创建新的虚拟机。</p>
           </div>
        </div>

        {/* Right Content */}
        <div className="flex-1 bg-white p-6 flex flex-col">
          
          <div className="flex-1">
            {/* Step 1: Welcome / Type */}
            {step === AppStep.WIZARD_WELCOME && (
              <div className="space-y-4">
                 <h3 className="font-bold text-gray-700">您希望使用什么类型的配置？</h3>
                 <div className="space-y-3 mt-4">
                    <label className="flex items-start space-x-2 cursor-pointer">
                       <input type="radio" name="configType" className="mt-1" checked readOnly />
                       <div>
                          <span className="font-bold text-sm block">典型(推荐)(T)</span>
                          <p className="text-xs text-gray-500 max-w-xs">通过几个简单的步骤创建 Workstation 16.x 虚拟机。</p>
                       </div>
                    </label>
                    <label className="flex items-start space-x-2 opacity-50">
                       <input type="radio" name="configType" className="mt-1" disabled />
                       <div>
                          <span className="font-bold text-sm block">自定义(高级)(C)</span>
                          <p className="text-xs text-gray-500 max-w-xs">创建带有 SCSI 控制器类型、虚拟磁盘类型以及与旧版 VMware 产品兼容性等高级选项的虚拟机。</p>
                       </div>
                    </label>
                 </div>
              </div>
            )}

            {/* Step 2: Source */}
            {step === AppStep.WIZARD_SOURCE && (
              <div className="space-y-4">
                <h3 className="font-bold text-gray-700">安装客户机操作系统</h3>
                <div className="space-y-3 text-sm">
                   <label className="flex items-center space-x-2">
                      <input type="radio" name="source" disabled />
                      <span>安装程序光盘(I):</span>
                   </label>
                   <label className="flex items-center space-x-2">
                      <input type="radio" name="source" disabled />
                      <span>安装程序光盘映像文件(iso)(M):</span>
                   </label>
                   <label className="flex items-center space-x-2 cursor-pointer">
                      <input type="radio" name="source" checked readOnly />
                      <span>稍后安装操作系统(S)。</span>
                   </label>
                   <p className="text-xs text-gray-500 pl-6 pt-1">创建的虚拟机将包含一个空硬盘。</p>
                </div>
              </div>
            )}

            {/* Step 3: OS Type */}
            {step === AppStep.WIZARD_GUEST_OS && (
               <div className="space-y-4">
                 <h3 className="font-bold text-gray-700">选择客户机操作系统</h3>
                 <div className="space-y-2 border p-2 text-sm bg-gray-50">
                    <label className="flex items-center space-x-2">
                       <input type="radio" name="os" checked readOnly /> <span>Linux(L)</span>
                    </label>
                    <label className="flex items-center space-x-2">
                       <input type="radio" name="os" disabled /> <span>Microsoft Windows(W)</span>
                    </label>
                 </div>
                 
                 <div className="mt-4">
                    <label className="block text-sm text-gray-700 mb-1">版本(V):</label>
                    <select className="w-full border p-1 text-sm bg-white" value="Debian 10.x 64 位" disabled>
                       <option>Debian 10.x 64 位</option>
                    </select>
                 </div>
               </div>
            )}

            {/* Step 4: Name */}
            {step === AppStep.WIZARD_NAME_LOC && (
              <div className="space-y-4">
                <h3 className="font-bold text-gray-700">命名虚拟机</h3>
                <div className="space-y-4 text-sm">
                   <div>
                      <label className="block mb-1">虚拟机名称(V):</label>
                      <input 
                        type="text" 
                        className="w-full border p-1" 
                        value={vmState.name}
                        onChange={(e) => updateVM({ name: e.target.value })}
                      />
                   </div>
                   <div>
                      <label className="block mb-1">位置(L):</label>
                      <div className="flex space-x-2">
                        <input 
                          type="text" 
                          className="w-full border p-1 bg-gray-50 text-gray-600" 
                          value={vmState.location} 
                          readOnly 
                        />
                        <button className="border px-2 py-0.5 bg-gray-100 text-xs hover:bg-gray-200">浏览(R)...</button>
                      </div>
                   </div>
                </div>
              </div>
            )}

            {/* Step 5: Disk */}
            {step === AppStep.WIZARD_DISK && (
               <div className="space-y-4">
                 <h3 className="font-bold text-gray-700">指定磁盘容量</h3>
                 <div className="space-y-2 text-sm">
                    <p>最大磁盘大小(GB)(S):</p>
                    <div className="flex items-center space-x-2">
                       <input 
                         type="number" 
                         className="border p-1 w-20 text-right" 
                         value={vmState.diskSize} 
                         onChange={(e) => updateVM({ diskSize: parseInt(e.target.value) })}
                       />
                       <span className="text-gray-500 text-xs">建议的大小: 20 GB</span>
                    </div>
                    
                    <div className="mt-4 space-y-2">
                       <label className="flex items-center space-x-2">
                          <input type="radio" name="diskSplit" /> <span>将虚拟磁盘存储为单个文件(O)</span>
                       </label>
                       <label className="flex items-center space-x-2">
                          <input type="radio" name="diskSplit" checked readOnly /> <span>将虚拟磁盘拆分成多个文件(M)</span>
                       </label>
                    </div>
                 </div>
               </div>
            )}

            {/* Step 6: Ready */}
            {step === AppStep.WIZARD_READY && (
               <div className="space-y-2 flex flex-col h-full">
                 <h3 className="font-bold text-gray-700">已准备好创建虚拟机</h3>
                 <p className="text-xs text-gray-600">单击“完成”创建虚拟机。然后可以安装操作系统。</p>
                 
                 <div className="flex-1 bg-white border border-gray-300 p-2 overflow-auto mt-2 text-xs">
                    <table className="w-full text-left">
                       <tbody>
                          <tr className="border-b"><td className="py-1 font-semibold text-gray-600">名称:</td><td>{vmState.name}</td></tr>
                          <tr className="border-b"><td className="py-1 font-semibold text-gray-600">位置:</td><td className="truncate max-w-[150px]">{vmState.location}</td></tr>
                          <tr className="border-b"><td className="py-1 font-semibold text-gray-600">版本:</td><td>Workstation 16.x</td></tr>
                          <tr className="border-b"><td className="py-1 font-semibold text-gray-600">操作系统:</td><td>Debian 10.x 64 位</td></tr>
                          <tr className="border-b bg-yellow-50"><td className="py-1 font-semibold text-gray-600">硬盘:</td><td>{vmState.diskSize} GB, 拆分</td></tr>
                          <tr className="border-b bg-yellow-50"><td className="py-1 font-semibold text-gray-600">内存:</td><td>{vmState.memory} MB</td></tr>
                          <tr className="border-b bg-yellow-50"><td className="py-1 font-semibold text-gray-600">网络适配器:</td><td>{vmState.networkMode === 'nat' ? 'NAT' : vmState.networkMode === 'bridged' ? '桥接' : '仅主机'}</td></tr>
                       </tbody>
                    </table>
                 </div>

                 <div className="mt-2">
                    <button 
                      onClick={onOpenHardware}
                      className="border border-gray-300 px-4 py-1 bg-gray-100 hover:bg-gray-200 text-sm rounded shadow-sm"
                    >
                       自定义硬件(C)...
                    </button>
                 </div>
               </div>
            )}
          </div>

          {/* Buttons */}
          <div className="mt-6 flex justify-end space-x-3 pt-4 border-t">
             {step !== AppStep.WIZARD_WELCOME && (
                <button onClick={onBack} className="px-4 py-1 border bg-white hover:bg-gray-50 text-sm min-w-[80px]"> &lt; 上一步(B) </button>
             )}
             {step !== AppStep.WIZARD_READY ? (
                <button onClick={onNext} className="px-4 py-1 border bg-white hover:bg-gray-50 text-sm min-w-[80px]"> 下一步(N) &gt; </button>
             ) : (
                <button onClick={onNext} className="px-4 py-1 border bg-blue-600 text-white hover:bg-blue-700 text-sm min-w-[80px]"> 完成 </button>
             )}
             <button className="px-4 py-1 border bg-white hover:bg-gray-50 text-sm min-w-[80px]"> 取消 </button>
          </div>
        </div>
      </div>
    </div>
  );
};
