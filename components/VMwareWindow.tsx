
import React from 'react';
import { VMState } from '../types';
import { Monitor } from 'lucide-react';

interface Props {
  vmState: VMState;
  onPowerOn: () => void;
}

export const VMwareWindow: React.FC<Props> = ({ vmState, onPowerOn }) => {
  return (
    <div className="w-full h-full flex flex-col bg-white">
       {/* Tab Content Header */}
       <div className="p-6 bg-white flex items-start space-x-6 border-b">
          <div className="w-32 h-32 bg-black border-4 border-gray-300 rounded flex items-center justify-center relative shadow-inner">
             <div className="text-gray-500 font-bold text-xs">NO SIGNAL</div>
             <div className="absolute -bottom-6 text-center w-full">
                <button 
                  onClick={onPowerOn}
                  className="text-green-600 font-semibold text-sm hover:underline flex items-center justify-center w-full"
                >
                  ▶ 开启此虚拟机
                </button>
             </div>
          </div>
          
          <div className="flex-1 space-y-4">
             <h2 className="text-xl font-semibold text-gray-800">{vmState.name}</h2>
             
             <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="bg-gray-50 p-3 rounded border">
                   <h4 className="font-bold text-gray-700 border-b pb-1 mb-2">设备</h4>
                   <div className="space-y-2">
                      <div className="flex justify-between"><span>内存</span> <span>{vmState.memory} MB</span></div>
                      <div className="flex justify-between"><span>处理器</span> <span>{vmState.processors}</span></div>
                      <div className="flex justify-between"><span>硬盘 (SCSI)</span> <span>{vmState.diskSize} GB</span></div>
                      <div className="flex justify-between text-blue-600"><span>CD/DVD (IDE)</span> <span>{vmState.isoLoaded ? '使用文件...' : '自动检测'}</span></div>
                      <div className="flex justify-between"><span>网络适配器</span> <span>{vmState.networkMode === 'nat' ? 'NAT' : vmState.networkMode === 'bridged' ? '桥接' : '仅主机'}</span></div>
                   </div>
                </div>
                
                <div className="bg-gray-50 p-3 rounded border">
                   <h4 className="font-bold text-gray-700 border-b pb-1 mb-2">描述</h4>
                   <p className="text-gray-500">未提供描述。</p>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};
