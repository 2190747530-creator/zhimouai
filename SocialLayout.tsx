
import React, { useState } from 'react';
import { Type, Layout, Share2, Copy, Hash, RefreshCcw } from 'lucide-react';
import { generateSocialCopy } from '../../services/geminiService';

const SocialLayout: React.FC = () => {
  const [platform, setPlatform] = useState('redbook');
  const [copy, setCopy] = useState("在这里遇见最美的自己 ✨ 在蜈支洲岛的蔚蓝海域，吹着海风，所有的烦恼都被治愈了。阳光刚好，微风不燥，这大概就是向往的生活吧~ 🌊🏝️ #旅行日记 #海南旅游 #三亚旅拍");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    const newCopy = await generateSocialCopy("治愈系", "三亚蜈支洲岛");
    setCopy(newCopy);
    setIsGenerating(false);
  };

  const grids = [
    { id: 1, layout: "grid-cols-3 grid-rows-3", items: 9 },
    { id: 2, layout: "grid-cols-2 grid-rows-2", items: 4 },
    { id: 3, layout: "grid-cols-3 grid-rows-2", items: 6 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full animate-in fade-in slide-in-from-right-4 duration-500">
      {/* Layout Selection */}
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-lg font-black text-slate-900 flex items-center">
            <Layout className="mr-2 text-indigo-500" /> 智能九宫格排版
          </h3>
          <div className="flex bg-slate-100 p-1 rounded-xl">
            {['redbook', 'moments', 'tiktok'].map(p => (
              <button 
                key={p}
                onClick={() => setPlatform(p)}
                className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${platform === p ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400'}`}
              >
                {p === 'redbook' ? '小红书' : p === 'moments' ? '朋友圈' : '抖音'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center p-6 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
           <div className={`grid gap-2 w-full aspect-square max-w-[400px] ${grids[0].layout}`}>
             {[...Array(9)].map((_, i) => (
               <div key={i} className={`relative rounded-lg overflow-hidden border-2 border-white shadow-sm group cursor-pointer ${i === 4 ? 'ring-4 ring-indigo-500/20' : ''}`}>
                 <img src={`https://picsum.photos/id/${i + 50}/400/400`} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                 {i === 4 && <div className="absolute top-1 left-1 bg-indigo-500 text-white text-[8px] px-1 rounded font-bold">主图</div>}
               </div>
             ))}
           </div>
        </div>

        <div className="mt-8 flex items-center space-x-4">
          <button className="flex-1 bg-slate-900 text-white py-3 rounded-2xl font-bold text-sm flex items-center justify-center hover:opacity-90 transition-opacity">
            <Share2 className="mr-2" size={16} /> 导出排版
          </button>
          <button className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl hover:bg-indigo-100 transition-colors">
            <RefreshCcw size={20} />
          </button>
        </div>
      </div>

      {/* Copywriting Section */}
      <div className="space-y-6 flex flex-col">
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-black text-slate-900 flex items-center">
              <Type className="mr-2 text-cyan-500" /> AIGC 爆款文案
            </h3>
            <button 
              onClick={handleGenerate}
              disabled={isGenerating}
              className="text-indigo-600 text-xs font-black flex items-center hover:underline disabled:opacity-50"
            >
              <RefreshCcw size={14} className={`mr-1 ${isGenerating ? 'animate-spin' : ''}`} /> 重新生成
            </button>
          </div>

          <div className="flex-1 bg-slate-50/80 rounded-2xl p-6 relative group">
            <div className="text-slate-700 text-sm leading-relaxed whitespace-pre-wrap font-medium h-full overflow-y-auto custom-scrollbar">
              {isGenerating ? (
                <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-3">
                   <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-100"></div>
                      <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-200"></div>
                   </div>
                   <p className="font-bold text-xs uppercase tracking-widest">智小眸正在构思文案...</p>
                </div>
              ) : copy}
            </div>
            <button className="absolute bottom-4 right-4 bg-white shadow-lg p-2 rounded-xl text-slate-400 hover:text-indigo-600 transition-colors border border-slate-100">
               <Copy size={18} />
            </button>
          </div>

          <div className="mt-6">
             <div className="flex items-center space-x-2 mb-3">
               <Hash size={14} className="text-slate-400" />
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">推荐标签</span>
             </div>
             <div className="flex flex-wrap gap-2">
               {['蜈支洲岛', '三亚旅拍', '治愈大海', 'OOTD', '夏日穿搭'].map(tag => (
                 <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold hover:bg-indigo-50 hover:text-indigo-600 cursor-pointer transition-colors">
                   #{tag}
                 </span>
               ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialLayout;
