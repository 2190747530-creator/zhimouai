
import React from 'react';
import { Box, Play, FileText, Calendar, MapPin, Search, Plus } from 'lucide-react';

const MemoryCapsule: React.FC = () => {
  const capsules = [
    { id: 1, title: "2024 海南之夏", date: "2024.08.15", location: "三亚", items: 128, thumb: "https://picsum.photos/id/1018/400/300" },
    { id: 2, title: "京都初秋散策", date: "2023.11.02", location: "日本 · 京都", items: 86, thumb: "https://picsum.photos/id/1019/400/300" },
    { id: 3, title: "川西秘境摄影", date: "2023.10.10", location: "四川 · 甘孜", items: 215, thumb: "https://picsum.photos/id/1020/400/300" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
      {/* Search & Actions */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="搜寻记忆中的地点或时光..." 
            className="w-full pl-12 pr-6 py-3 bg-white rounded-2xl border border-slate-200 shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none font-medium text-sm transition-all"
          />
        </div>
        <button className="w-full md:w-auto bg-gradient-to-r from-indigo-600 to-cyan-600 text-white px-8 py-3 rounded-2xl font-black text-sm shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all">
          <Plus className="mr-2" size={18} /> 创建新胶囊
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {capsules.map(cap => (
          <div key={cap.id} className="group bg-white rounded-[2rem] p-4 shadow-xl border border-slate-100 hover:shadow-indigo-100 transition-all cursor-pointer relative">
             <div className="relative aspect-[4/3] rounded-[1.5rem] overflow-hidden mb-6">
                <img src={cap.thumb} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={cap.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                <div className="absolute bottom-4 left-4 flex items-center space-x-2">
                   <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] text-white font-bold flex items-center border border-white/20">
                     <MapPin size={10} className="mr-1" /> {cap.location}
                   </div>
                </div>
                <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur text-indigo-600 p-4 rounded-full shadow-2xl opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
                   <Play fill="currentColor" size={24} />
                </button>
             </div>
             
             <div className="px-2">
                <div className="flex justify-between items-start mb-2">
                   <h3 className="font-black text-lg text-slate-800 leading-tight">{cap.title}</h3>
                   <div className="bg-slate-50 px-2 py-1 rounded-lg text-[10px] font-black text-indigo-500">#{cap.items} PICS</div>
                </div>
                <div className="flex items-center text-slate-400 text-xs font-bold space-x-4">
                   <div className="flex items-center">
                      <Calendar size={12} className="mr-1" /> {cap.date}
                   </div>
                   <div className="flex items-center text-cyan-500 hover:underline">
                      <FileText size={12} className="mr-1" /> 查看画册
                   </div>
                </div>
             </div>
             
             <div className="absolute -top-3 -right-3 w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-xl border-4 border-slate-50 transform rotate-12 group-hover:rotate-0 transition-transform">
                <Box size={18} />
             </div>
          </div>
        ))}

        <div className="bg-slate-50 border-4 border-dashed border-slate-200 rounded-[2rem] flex flex-col items-center justify-center p-8 text-center group hover:bg-slate-100/50 transition-colors">
           <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md mb-4 text-slate-400 group-hover:scale-110 transition-transform">
              <Plus size={32} />
           </div>
           <p className="font-black text-slate-400 tracking-wider">自动归集更多素材</p>
           <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold opacity-60">Sync from Cloud</p>
        </div>
      </div>
    </div>
  );
};

export default MemoryCapsule;
