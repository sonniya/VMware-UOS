
import React, { useState, useEffect } from 'react';
import { AppStep, VMState, DEFAULT_VM_STATE, Partition } from './types';
import { VMwareWindow } from './components/VMwareWindow';
import { Wizard } from './components/Wizard';
import { HardwareModal } from './components/HardwareModal';
import { UOSInstaller } from './components/UOSInstaller';
import { UOSDesktop } from './components/UOSDesktop';
import { generateManual, generateCode } from './components/DocGenerator';

// Icons
import {  Play, Monitor, HardDrive, Cpu, Settings, Power } from 'lucide-react';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.VM_DASHBOARD);
  const [vmState, setVmState] = useState<VMState>(DEFAULT_VM_STATE);
  const [showHwModal, setShowHwModal] = useState(false);
  const [showHelpMenu, setShowHelpMenu] = useState(false);

  // Helper to update VM State
  const updateVM = (updates: Partial<VMState>) => setVmState(prev => ({ ...prev, ...updates }));

  // Helper to reset app
  const resetSimulator = () => {
    setStep(AppStep.VM_DASHBOARD);
    setVmState(DEFAULT_VM_STATE);
    setShowHwModal(false);
  };

  // --- Handlers for Wizard Navigation ---
  const goNext = () => {
    switch (step) {
      case AppStep.WIZARD_WELCOME: setStep(AppStep.WIZARD_SOURCE); break;
      case AppStep.WIZARD_SOURCE: setStep(AppStep.WIZARD_GUEST_OS); break;
      case AppStep.WIZARD_GUEST_OS: setStep(AppStep.WIZARD_NAME_LOC); break;
      case AppStep.WIZARD_NAME_LOC: setStep(AppStep.WIZARD_DISK); break;
      case AppStep.WIZARD_DISK: setStep(AppStep.WIZARD_READY); break;
      case AppStep.WIZARD_READY: 
        // If finished
        setStep(AppStep.VM_CREATED_VIEW); 
        break;
      default: break;
    }
  };

  const goBack = () => {
    switch (step) {
      case AppStep.WIZARD_SOURCE: setStep(AppStep.WIZARD_WELCOME); break;
      case AppStep.WIZARD_GUEST_OS: setStep(AppStep.WIZARD_SOURCE); break;
      case AppStep.WIZARD_NAME_LOC: setStep(AppStep.WIZARD_GUEST_OS); break;
      case AppStep.WIZARD_DISK: setStep(AppStep.WIZARD_NAME_LOC); break;
      case AppStep.WIZARD_READY: setStep(AppStep.WIZARD_DISK); break;
      default: break;
    }
  };

  // --- Render Logic ---

  // 1. VMware Shell Wrapper
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 p-4 select-none" onClick={() => setShowHelpMenu(false)}>
      <div className="w-full max-w-[1280px] h-[800px] bg-white rounded-lg shadow-2xl overflow-hidden flex flex-col relative">
        {/* Title Bar - Mimic Windows 10/11 VMware */}
        <div className="h-8 bg-[#f3f3f3] border-b flex items-center justify-between px-3 text-sm text-gray-700">
           <div className="flex items-center space-x-2">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/VMware_Workstation_Icon.svg/1200px-VMware_Workstation_Icon.svg.png" className="w-4 h-4" alt="Icon" />
              <span>{step === AppStep.VM_DASHBOARD ? 'VMware Workstation' : `VMware Workstation - ${vmState.name}`}</span>
           </div>
           <div className="flex space-x-4">
              <div className="w-3 h-3 bg-gray-400 rounded-full hover:bg-gray-500"></div>
              <div className="w-3 h-3 bg-gray-400 rounded-full hover:bg-gray-500"></div>
              <div className="w-3 h-3 bg-red-400 rounded-full hover:bg-red-500 cursor-pointer"></div>
           </div>
        </div>

        {/* Menu Bar */}
        <div className="h-6 bg-white border-b flex items-center px-2 text-xs text-gray-600 space-x-4 relative">
          <span className="hover:bg-gray-200 px-1 cursor-pointer">文件(F)</span>
          <span className="hover:bg-gray-200 px-1 cursor-pointer">编辑(E)</span>
          <span className="hover:bg-gray-200 px-1 cursor-pointer">查看(V)</span>
          <span className="hover:bg-gray-200 px-1 cursor-pointer">虚拟机(M)</span>
          <span className="hover:bg-gray-200 px-1 cursor-pointer">选项卡(T)</span>
          <div className="relative">
             <span 
                className={`hover:bg-blue-200 px-1 cursor-pointer ${showHelpMenu ? 'bg-blue-200' : ''}`}
                onClick={(e) => { e.stopPropagation(); setShowHelpMenu(!showHelpMenu); }}
             >
               帮助(H)
             </span>
             {showHelpMenu && (
                <div className="absolute top-full left-0 w-48 bg-white border shadow-xl z-50 py-1 flex flex-col">
                   <button onClick={generateManual} className="text-left px-4 py-2 hover:bg-blue-100 text-gray-700">📄 导出：文档介绍.doc</button>
                   <button onClick={generateCode} className="text-left px-4 py-2 hover:bg-blue-100 text-gray-700">💻 导出：代码.doc</button>
                   <div className="border-t my-1"></div>
                   <button className="text-left px-4 py-2 hover:bg-blue-100 text-gray-700">关于 VMware Workstation</button>
                </div>
             )}
          </div>
        </div>

        {/* Toolbar */}
        <div className="h-10 bg-[#fbfbfb] border-b flex items-center px-4 space-x-4">
           <button className="p-1 hover:bg-gray-200 rounded" title="主页"><Settings size={18} className="text-gray-600"/></button>
           <div className="h-6 w-px bg-gray-300 mx-2"></div>
           <button 
             className={`p-1 rounded flex items-center space-x-1 ${step === AppStep.VM_CREATED_VIEW ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'text-gray-400'}`}
             onClick={() => step === AppStep.VM_CREATED_VIEW && setStep(AppStep.BOOT_MENU)}
             disabled={step !== AppStep.VM_CREATED_VIEW}
             title="开启此虚拟机"
           >
             <Play size={16} fill={step === AppStep.VM_CREATED_VIEW ? "currentColor" : "none"} />
             <span className="text-xs font-semibold">开启此虚拟机</span>
           </button>
        </div>

        {/* Main Workspace */}
        <div className="flex-1 flex overflow-hidden">
           
           {/* Sidebar (Library) */}
           <div className="w-64 bg-[#f0f0f0] border-r flex flex-col">
              <div className="p-2 border-b bg-white text-xs text-gray-500">
                <input type="text" placeholder="在此处键入内容进行搜索" className="w-full px-2 py-1 border rounded" />
              </div>
              <div className="flex-1 p-2 space-y-1">
                 <div className="flex items-center space-x-2 px-2 py-1 text-sm text-gray-700 hover:bg-blue-100 cursor-pointer">
                    <Monitor size={14} /> <span>我的计算机</span>
                 </div>
                 
                 {/* The New VM */}
                 {(step !== AppStep.VM_DASHBOARD && step !== AppStep.WIZARD_WELCOME) && (
                   <div className={`pl-6 text-sm flex items-center space-x-2 p-1 ${step !== AppStep.VM_DASHBOARD ? 'bg-blue-200 text-blue-800' : 'text-gray-600'}`}>
                      <div className={`w-2 h-2 ${step === AppStep.UOS_DESKTOP ? 'bg-green-500' : 'bg-gray-400'} rounded-full`}></div>
                      <span>{vmState.name || '新建虚拟机'}</span>
                   </div>
                 )}
              </div>
           </div>

           {/* Content Area */}
           <div className="flex-1 bg-[#eeeeee] relative flex flex-col">
              
              {/* Tab Bar */}
              <div className="h-8 bg-[#dddddd] flex items-end px-1 space-x-1">
                 <div className="px-4 py-1 bg-[#eeeeee] text-xs font-medium border-t border-x border-gray-300 rounded-t text-gray-700 flex items-center">
                    主页 <span className="ml-2 text-gray-400 hover:text-gray-600">×</span>
                 </div>
                 {step !== AppStep.VM_DASHBOARD && (
                   <div className="px-4 py-1 bg-white text-xs font-medium border-t border-x border-gray-300 rounded-t text-gray-800 flex items-center">
                      {vmState.name || '新建虚拟机'} <span className="ml-2 text-gray-400 hover:text-gray-600">×</span>
                   </div>
                 )}
              </div>

              {/* Viewport */}
              <div className="flex-1 bg-white p-6 overflow-auto flex justify-center">
                 
                 {/* CASE: Dashboard */}
                 {step === AppStep.VM_DASHBOARD && (
                   <div className="w-full h-full flex flex-col items-center justify-center space-y-8 bg-white">
                      <div className="text-center">
                         <h1 className="text-3xl font-light text-gray-500 mb-2">WORKSTATION 16 PRO</h1>
                      </div>
                      <div className="flex space-x-6">
                         <button 
                           onClick={() => setStep(AppStep.WIZARD_WELCOME)}
                           className="w-48 h-32 bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded flex flex-col items-center justify-center space-y-2 transition shadow-sm hover:shadow"
                         >
                            <div className="w-10 h-10 rounded-full bg-white border flex items-center justify-center text-2xl text-gray-600">+</div>
                            <span className="text-sm font-medium text-gray-700">创建新的虚拟机</span>
                         </button>
                         <button className="w-48 h-32 bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded flex flex-col items-center justify-center space-y-2 transition shadow-sm hover:shadow">
                            <div className="w-10 h-10 rounded-full bg-white border flex items-center justify-center text-xl text-gray-600">↗</div>
                            <span className="text-sm font-medium text-gray-700">打开虚拟机</span>
                         </button>
                      </div>
                   </div>
                 )}

                 {/* CASE: Wizard */}
                 {step.startsWith('WIZARD_') && (
                   <Wizard 
                     step={step} 
                     vmState={vmState} 
                     updateVM={updateVM}
                     onNext={goNext}
                     onBack={goBack}
                     onOpenHardware={() => setShowHwModal(true)}
                   />
                 )}

                 {/* CASE: Hardware Customization Modal */}
                 {showHwModal && (
                   <HardwareModal 
                     vmState={vmState}
                     updateVM={updateVM}
                     onClose={() => setShowHwModal(false)}
                   />
                 )}

                 {/* CASE: VM Created / Details View */}
                 {step === AppStep.VM_CREATED_VIEW && (
                    <VMwareWindow vmState={vmState} onPowerOn={() => setStep(AppStep.BOOT_MENU)} />
                 )}

                 {/* CASE: Booting / Running UOS */}
                 { (step === AppStep.BOOT_MENU || step === AppStep.BOOT_LOADING || step.startsWith('UOS_')) && (
                   <div className="absolute inset-0 bg-black flex items-center justify-center">
                      <UOSInstaller 
                        step={step} 
                        setStep={setStep} 
                        vmState={vmState} 
                        updateVM={updateVM} 
                        onReset={resetSimulator}
                      />
                   </div>
                 )}

              </div>
           </div>
        </div>
        
        {/* Footer */}
        <div className="h-6 bg-[#f0f0f0] border-t flex items-center px-2 text-xs text-gray-500 justify-between">
           <span>{step.startsWith('UOS') ? '要返回计算机，请按 Ctrl+Alt' : '就绪'}</span>
           <div className="flex space-x-2">
             <span>CD/DVD</span>
             <span>网络</span>
             <span>USB</span>
           </div>
        </div>

      </div>
    </div>
  );
};

export default App;
