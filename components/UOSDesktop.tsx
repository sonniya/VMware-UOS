
import React, { useState } from 'react';
import { Terminal, Settings, Globe, Folder, Power, RotateCcw } from 'lucide-react';

interface Props {
  onReset?: () => void;
}

export const UOSDesktop: React.FC<Props> = ({ onReset }) => {
  const [showPowerMenu, setShowPowerMenu] = useState(false);

  return (
    <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?q=80&w=2000&auto=format&fit=crop')] bg-cover flex flex-col relative overflow-hidden" onClick={() => setShowPowerMenu(false)}>
      
      {/* Desktop Icons */}
      <div className="p-4 space-y-6 flex flex-col items-start text-white text-shadow-sm">
         <div className="flex flex-col items-center space-y-1 w-20 cursor-pointer hover:bg-white/10 rounded p-2">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center shadow-lg"><Terminal /></div>
            <span className="text-xs text-center font-medium drop-shadow-md">终端</span>
         </div>
         <div className="flex flex-col items-center space-y-1 w-20 cursor-pointer hover:bg-white/10 rounded p-2">
            <div className="w-12 h-12 bg-gray-300 rounded-lg flex items-center justify-center shadow-lg"><Settings className="text-black" /></div>
            <span className="text-xs text-center font-medium drop-shadow-md">控制中心</span>
         </div>
         <div className="flex flex-col items-center space-y-1 w-20 cursor-pointer hover:bg-white/10 rounded p-2">
             <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center shadow-lg"><Folder className="text-yellow-600" /></div>
            <span className="text-xs text-center font-medium drop-shadow-md">计算机</span>
         </div>
         <div className="flex flex-col items-center space-y-1 w-20 cursor-pointer hover:bg-white/10 rounded p-2">
            <div className="w-12 h-12 bg-red-400 rounded-lg flex items-center justify-center shadow-lg text-white font-bold text-xs">TRASH</div>
            <span className="text-xs text-center font-medium drop-shadow-md">回收站</span>
         </div>
      </div>

      {/* Dock */}
      <div className="mt-auto mb-4 mx-auto bg-black/40 backdrop-blur-md rounded-2xl px-6 py-2 flex items-center space-x-6 border border-white/10 shadow-2xl relative z-20">
         <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center text-white hover:scale-110 transition cursor-pointer shadow-lg">🚀</div>
         <div className="w-px h-8 bg-white/20"></div>
         <div className="w-10 h-10 bg-gray-700 rounded flex items-center justify-center text-white hover:scale-110 transition cursor-pointer shadow-lg" title="终端"><Terminal size={20} /></div>
         <div className="w-10 h-10 bg-blue-400 rounded flex items-center justify-center text-white hover:scale-110 transition cursor-pointer shadow-lg" title="文件管理器"><Folder size={20} /></div>
         <div className="w-10 h-10 bg-orange-400 rounded flex items-center justify-center text-white hover:scale-110 transition cursor-pointer shadow-lg" title="浏览器"><Globe size={20} /></div>
         <div className="w-10 h-10 bg-gray-500 rounded flex items-center justify-center text-white hover:scale-110 transition cursor-pointer shadow-lg" title="设置"><Settings size={20} /></div>
         <div className="w-px h-8 bg-white/20"></div>
         <div className="relative">
            <div 
               className="w-10 h-10 bg-red-500 rounded flex items-center justify-center text-white hover:scale-110 transition cursor-pointer shadow-lg" 
               title="电源"
               onClick={(e) => { e.stopPropagation(); setShowPowerMenu(!showPowerMenu); }}
            >
               <Power size={20} />
            </div>
            {/* Power Menu */}
            {showPowerMenu && (
               <div className="absolute bottom-14 right-0 w-48 bg-gray-900 border border-gray-700 rounded shadow-2xl py-1 text-white text-sm">
                  <div className="px-4 py-2 hover:bg-gray-800 cursor-pointer flex items-center space-x-2">
                     <Power size={14} /> <span>关机</span>
                  </div>
                  <div className="px-4 py-2 hover:bg-gray-800 cursor-pointer flex items-center space-x-2">
                     <RotateCcw size={14} /> <span>重启</span>
                  </div>
                  {onReset && (
                     <div 
                        className="px-4 py-2 hover:bg-red-900 text-red-300 cursor-pointer flex items-center space-x-2 border-t border-gray-700 mt-1"
                        onClick={onReset}
                     >
                        <RotateCcw size={14} /> <span>重置模拟器</span>
                     </div>
                  )}
               </div>
            )}
         </div>
      </div>
      
      {/* Time */}
      <div className="absolute bottom-4 right-4 text-white text-right font-medium drop-shadow-md">
         <div className="text-2xl">21:36</div>
         <div className="text-xs">2023/5/17</div>
      </div>

    </div>
  );
};
