
import React, { useState } from 'react';
import { Sliders, CheckCircle2, Monitor } from 'lucide-react';

const CameraSim: React.FC = () => {
  const [selectedBrand, setSelectedBrand] = useState('fuji');
  const [intensity, setIntensity] = useState(85);

  const brands = [
    { id: 'sony', name: 'Sony', desc: '高解析度 / 城市夜景', color: 'bg-indigo-600' },
    { id: 'canon', name: 'Canon', desc: '柔和肤色 / 人像首选', color: 'bg-red-600' },
    { id: 'fuji', name: 'Fuji', desc: '胶片质感 / 日系清新', color: 'bg-emerald-600' },
    { id: 'dji', name: 'DJI', desc: '高饱和 / 自然景观', color: 'bg-slate-800' }
  ];

  const getFilterStyle = () => {
    switch (selectedBrand) {
      case 'sony': return `contrast(1.2) saturate(1.1) brightness(0.95) hue-rotate(-5deg)`;
      case 'canon': return `saturate(1.2) brightness(1.05) contrast(0.9) sepia(0.1)`;
      case 'fuji': return `sepia(0.2) saturate(0.8) contrast(1.1) brightness(1.02)`;
      case 'dji': return `saturate(1.5) contrast(1.1) brightness(1.05)`;
      default: return 'none';
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 animate-in fade-in zoom-in duration-500 h-full">
      {/* Brand Selection Panel */}
      <div className="w-full lg:w-80 space-y-4">
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100">
          <h3 className="font-black text-slate-800 mb-6 flex items-center">
            <Monitor className="mr-2 text-indigo-500" size={18} /> 选择品牌色彩
          </h3>
          <div className="space-y-3">
            {brands.map(brand => (
              <button
                key={brand.id}
                onClick={() => setSelectedBrand(brand.id)}
                className={`w-full flex items-center p-4 rounded-2xl transition-all duration-300 border-2 ${
                  selectedBrand === brand.id 
                    ? `border-${brand.id === 'sony' ? 'indigo' : brand.id === 'canon' ? 'red' : brand.id === 'fuji' ? 'emerald' : 'slate'}-500 bg-slate-50` 
                    : 'border-transparent bg-slate-50/50 hover:bg-slate-100'
                }`}
              >
                <div className={`w-3 h-12 rounded-full mr-4 ${brand.color}`}></div>
                <div className="text-left">
                  <div className="font-black text-slate-800 text-sm tracking-wide">{brand.name} 滤镜</div>
                  <div className="text-[10px] text-slate-500 font-medium">{brand.desc}</div>
                </div>
                {selectedBrand === brand.id && <CheckCircle2 className="ml-auto text-indigo-600 w-5 h-5" />}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100">
          <h3 className="font-bold text-slate-800 text-sm mb-4 flex items-center">
            <Sliders className="mr-2 text-cyan-500 w-4 h-4" /> 精细化调节
          </h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase mb-2">
                <span>滤镜强度</span>
                <span>{intensity}%</span>
              </div>
              <input 
                type="range" min="0" max="100" value={intensity} 
                onChange={(e) => setIntensity(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
            <div>
              <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase mb-2">
                <span>色温</span>
              </div>
              <input type="range" className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Preview Section */}
      <div className="flex-1 bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col min-h-[500px]">
        <div className="flex-1 relative rounded-2xl overflow-hidden bg-slate-900 group shadow-inner">
           <img 
              src="https://picsum.photos/id/1016/1200/800" 
              className="w-full h-full object-cover transition-all duration-700"
              style={{ filter: getFilterStyle(), opacity: intensity / 100 + 0.1 }}
              alt="Filter Preview"
           />
           <div className="absolute bottom-6 left-6 flex items-center space-x-2">
             <div className="px-4 py-2 bg-black/40 backdrop-blur-md rounded-xl text-white font-bold text-xs flex items-center">
               <span className="w-2 h-2 rounded-full bg-indigo-500 mr-2 animate-pulse"></span>
               {brands.find(b => b.id === selectedBrand)?.name} 模拟预览
             </div>
           </div>
           
           <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/20 pointer-events-none group-hover:bg-white/40 transition-colors"></div>
           <div className="absolute top-0 left-1/2 w-[1px] h-full bg-white/20 pointer-events-none group-hover:bg-white/40 transition-colors"></div>
        </div>
        
        <div className="mt-8 flex items-center justify-between">
          <div className="flex -space-x-3">
             {[10, 20, 30].map(i => (
               <img key={i} src={`https://picsum.photos/id/${i}/100/100`} className="w-10 h-10 rounded-full border-2 border-white" />
             ))}
             <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500 border-2 border-white">+12</div>
          </div>
          <button className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-black tracking-widest text-sm hover:bg-slate-800 transition-colors shadow-lg">
            批量套用
          </button>
        </div>
      </div>
    </div>
  );
};

export default CameraSim;
