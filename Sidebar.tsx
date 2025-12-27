
import React from 'react';
import { 
  Camera, 
  Aperture, 
  Wand2, 
  LayoutGrid, 
  Box, 
  Compass,
  Zap,
  Award,
  CreditCard
} from 'lucide-react';
import { ModuleType } from '../types';

interface SidebarProps {
  activeModule: ModuleType;
  setActiveModule: (module: ModuleType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeModule, setActiveModule }) => {
  const menuItems = [
    { id: ModuleType.SHOOTING, icon: <Camera />, label: "智能拍摄" },
    { id: ModuleType.CAMERA_SIM, icon: <Aperture />, label: "相机模拟" },
    { id: ModuleType.AI_RETOUCH, icon: <Wand2 />, label: "AI 精修" },
    { id: ModuleType.SOCIAL_LAYOUT, icon: <LayoutGrid />, label: "社交排版" },
    { id: ModuleType.MEMORY_CAPSULE, icon: <Box />, label: "记忆胶囊" },
    { id: ModuleType.RECOMMENDATION, icon: <Compass />, label: "智能推荐" },
    { id: ModuleType.MEMBERSHIP, icon: <CreditCard />, label: "积分会员" },
  ];

  return (
    <aside className="w-24 md:w-64 bg-white border-r border-slate-200 flex flex-col py-8 transition-all duration-300">
      <div className="px-6 mb-12">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-br from-indigo-500 to-cyan-500 p-2 rounded-xl shadow-lg shadow-indigo-100">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-black text-slate-900 hidden md:block">智眸</span>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveModule(item.id)}
            className={`w-full flex items-center px-4 py-3.5 rounded-2xl transition-all duration-200 group ${
              activeModule === item.id 
                ? 'bg-gradient-to-r from-indigo-50 to-indigo-100/50 text-indigo-600 shadow-sm border-r-4 border-indigo-500' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
            }`}
          >
            <span className={`transition-transform duration-200 ${activeModule === item.id ? 'scale-110' : 'group-hover:scale-110'}`}>
              {React.cloneElement(item.icon as React.ReactElement, { size: 22 })}
            </span>
            <span className="ml-4 font-semibold text-sm tracking-wide hidden md:block">
              {item.label}
            </span>
          </button>
        ))}
      </nav>

      <div className="px-6 mt-auto">
        <button 
          onClick={() => setActiveModule(ModuleType.MEMBERSHIP)}
          className="w-full bg-slate-900 rounded-2xl p-4 hidden md:block relative overflow-hidden group hover:bg-slate-800 transition-colors"
        >
          <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:scale-110 transition-transform">
             <Award className="w-8 h-8 text-white" />
          </div>
          <p className="text-white font-bold text-xs uppercase tracking-widest opacity-60 mb-1 text-left">会员权益</p>
          <p className="text-white text-sm font-medium leading-relaxed text-left">解锁全部AI滤镜与AR姿势库</p>
          <div className="mt-3 w-full bg-indigo-500 hover:bg-indigo-400 text-white py-2 rounded-lg text-xs font-bold transition-colors">
            立即升级
          </div>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
