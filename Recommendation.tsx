
import React from 'react';
import { Compass, Lightbulb, Map, Award, TrendingUp, ChevronRight } from 'lucide-react';

const Recommendation: React.FC = () => {
  const tips = [
    { title: "逆光拍摄的3个技巧", category: "进阶摄影", icon: <TrendingUp size={14} /> },
    { title: "如何让肤色更透亮？", category: "后期精修", icon: <Lightbulb size={14} /> },
    { title: "构图中的留白艺术", category: "基础理论", icon: <Award size={14} /> },
  ];

  const destinations = [
    { name: "大理 · 双廊古镇", tag: "人文古迹", img: "https://picsum.photos/id/1021/300/200" },
    { name: "川西 · 四姑娘山", tag: "绝美自然", img: "https://picsum.photos/id/1022/300/200" },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full animate-in fade-in duration-500">
      <div className="lg:col-span-2 space-y-8">
        {/* Style Matching Section */}
        <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-full -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="relative z-10">
            <h3 className="text-xl font-black text-slate-900 mb-2 flex items-center">
              <Compass className="mr-2 text-indigo-500" /> 基于偏好的风格推荐
            </h3>
            <p className="text-sm text-slate-500 mb-8 font-medium">智小眸分析了你的最近 50 张照片，为你精准匹配了以下创作风格：</p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
               {[
                 { name: "复古港风", match: "98%", color: "border-red-500" },
                 { name: "莫兰迪色调", match: "85%", color: "border-slate-300" },
                 { name: "清新赛博", match: "72%", color: "border-cyan-500" }
               ].map((style, idx) => (
                 <div key={idx} className={`bg-slate-50 rounded-2xl p-6 border-b-4 ${style.color} hover:scale-105 transition-transform cursor-pointer shadow-sm`}>
                    <div className="text-[10px] font-black text-slate-400 uppercase mb-1">匹配度 {style.match}</div>
                    <div className="font-black text-slate-800 tracking-wide">{style.name}</div>
                 </div>
               ))}
            </div>
          </div>
        </div>

        {/* Personalized Tips */}
        <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-slate-100">
           <h3 className="text-lg font-black text-slate-900 mb-6">摄影技巧小贴士</h3>
           <div className="space-y-4">
              {tips.map((tip, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl hover:bg-indigo-50 transition-colors cursor-pointer group">
                  <div className="flex items-center space-x-4">
                    <div className="bg-white p-2.5 rounded-xl shadow-sm text-indigo-600">{tip.icon}</div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm group-hover:text-indigo-600 transition-colors">{tip.title}</h4>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{tip.category}</p>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-slate-300 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
                </div>
              ))}
           </div>
        </div>
      </div>

      <div className="space-y-8">
        {/* Next Destination */}
        <div className="bg-slate-900 rounded-[2rem] p-8 text-white shadow-2xl">
           <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-black flex items-center">
                 <Map className="mr-2 text-cyan-400" /> 目的地推荐
              </h3>
              <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Explore</span>
           </div>
           
           <div className="space-y-4">
              {destinations.map((dest, i) => (
                <div key={i} className="group relative rounded-2xl overflow-hidden aspect-[16/9] shadow-lg cursor-pointer">
                   <img src={dest.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                      <div className="text-[10px] font-bold text-cyan-400 uppercase mb-1">{dest.tag}</div>
                      <div className="font-black tracking-wide">{dest.name}</div>
                   </div>
                </div>
              ))}
           </div>
           
           <button className="mt-8 w-full bg-white/10 hover:bg-white/20 py-3 rounded-2xl text-xs font-black tracking-[0.2em] transition-colors flex items-center justify-center">
              查看全部 12 个推荐
           </button>
        </div>

        {/* Level Progress */}
        <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-slate-100">
           <div className="flex justify-between items-center mb-6">
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">成长进度</h3>
              <div className="w-8 h-8 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center">
                 <Award size={18} />
              </div>
           </div>
           
           <div className="space-y-6">
              <div className="flex justify-between text-xs font-bold">
                 <span className="text-slate-500">进阶玩家</span>
                 <span className="text-indigo-600">850 / 1200</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                 <div className="h-full bg-gradient-to-r from-indigo-500 to-cyan-500 w-[70%] rounded-full relative">
                   <div className="absolute top-0 right-0 h-full w-2 bg-white/30 animate-pulse"></div>
                 </div>
              </div>
              <p className="text-[10px] text-slate-400 leading-relaxed font-medium">还差 <span className="text-indigo-600 font-black">350</span> 积分即可晋升为 <span className="text-slate-900 font-black">质感大师</span>，解锁专属“电影感”动态滤镜。</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Recommendation;
