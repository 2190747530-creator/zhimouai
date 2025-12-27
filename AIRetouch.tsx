
import React, { useState, useRef } from 'react';
import { Sparkles, Scan, Smile, Image as ImageIcon, Check, Loader2, Upload, Trash2 } from 'lucide-react';

const AIRetouch: React.FC = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [retouched, setRetouched] = useState(false);
  const [userImage, setUserImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const startRetouch = () => {
    if (!userImage && !retouched) {
      alert("请先上传一张需要精修的照片哦！");
      return;
    }
    
    if (retouched) {
      setRetouched(false);
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setRetouched(true);
    }, 2500);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUserImage(e.target?.result as string);
        setRetouched(false); // Reset retouching for new image
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  const removeImage = () => {
    setUserImage(null);
    setRetouched(false);
  };

  const features = [
    { icon: <Smile className="text-pink-500" />, label: "人像美化", active: true },
    { icon: <Scan className="text-cyan-500" />, label: "环境增强", active: true },
    { icon: <ImageIcon className="text-indigo-500" />, label: "画质修复", active: false },
    { icon: <Sparkles className="text-amber-500" />, label: "氛围营造", active: false },
  ];

  const defaultImage = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop";

  return (
    <div className="flex flex-col lg:flex-row gap-8 h-full animate-in fade-in duration-500">
      <div className="flex-1 bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col min-h-[500px]">
        <div className="flex-1 relative rounded-2xl overflow-hidden bg-slate-100 border-2 border-slate-50 shadow-inner group">
          <img 
            src={userImage || defaultImage} 
            className={`w-full h-full object-cover transition-all duration-1000 ${retouched ? 'contrast-125 brightness-110 saturate-110' : 'grayscale-[10%] opacity-90'}`}
            alt="Target Portrait"
          />
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImageUpload} 
            accept="image/*" 
            className="hidden" 
          />

          {!userImage && !isProcessing && (
            <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center transition-opacity group-hover:bg-black/40">
              <button 
                onClick={triggerUpload}
                className="bg-white/95 backdrop-blur px-8 py-4 rounded-3xl shadow-2xl flex flex-col items-center space-y-2 border border-indigo-100 scale-100 hover:scale-110 transition-transform active:scale-95"
              >
                <Upload className="text-indigo-600 w-8 h-8" />
                <span className="font-black text-slate-800 tracking-wider">上传您的原图</span>
              </button>
              <p className="mt-4 text-white/70 text-xs font-bold uppercase tracking-widest">支持 JPG, PNG, WEBP</p>
            </div>
          )}

          {userImage && !isProcessing && (
            <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity">
               <button 
                 onClick={removeImage}
                 className="bg-red-500 text-white p-2 rounded-xl shadow-lg hover:bg-red-600 transition-colors"
               >
                 <Trash2 size={20} />
               </button>
            </div>
          )}

          {isProcessing && (
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white z-20">
              <div className="relative">
                <Loader2 className="w-16 h-16 animate-spin text-cyan-400" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Scan className="w-6 h-6 animate-pulse" />
                </div>
              </div>
              <p className="mt-6 font-bold tracking-[0.2em] text-sm animate-pulse">AI 深度学习分析中...</p>
              <div className="mt-2 w-48 h-1 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 animate-[progress_2s_ease-in-out_infinite]"></div>
              </div>
            </div>
          )}

          {retouched && (
            <div className="absolute top-4 right-4 bg-emerald-500 text-white px-4 py-2 rounded-full text-xs font-black flex items-center shadow-lg animate-in zoom-in duration-300">
               <Check size={14} className="mr-2" /> 智能优化完成
            </div>
          )}

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
            <div className="w-32 h-1 bg-white/50 rounded-full overflow-hidden">
               <div className={`h-full bg-indigo-500 transition-all duration-1000 ${retouched ? 'w-full' : 'w-0'}`}></div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <div key={i} className={`flex items-center space-x-3 p-4 rounded-2xl border transition-all ${f.active ? 'bg-indigo-50/50 border-indigo-100' : 'bg-slate-50 border-transparent opacity-60'}`}>
              <div className="p-2 bg-white rounded-xl shadow-sm">{f.icon}</div>
              <span className="text-xs font-bold text-slate-700">{f.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full lg:w-96 space-y-6">
        <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-xl font-black mb-2 tracking-wide">全场景一键美化</h3>
            <p className="text-indigo-100 text-xs leading-relaxed opacity-80 mb-6">基于深度学习神经网络，自动识别人物肤色、面部结构与环境光影，三秒呈现影院级成片。</p>
            
            <div className="space-y-3">
              <button 
                onClick={startRetouch}
                disabled={isProcessing}
                className={`w-full py-4 rounded-2xl font-black text-sm tracking-[0.2em] shadow-xl transition-all active:scale-95 flex items-center justify-center ${
                  retouched ? 'bg-emerald-500 hover:bg-emerald-400' : 'bg-white text-indigo-900 hover:bg-indigo-50'
                }`}
              >
                {isProcessing ? '优化中...' : retouched ? '重置效果' : '立即美化'}
              </button>
              
              {!retouched && userImage && (
                <button 
                  onClick={triggerUpload}
                  className="w-full py-3 rounded-2xl font-bold text-xs bg-indigo-500/30 border border-white/20 hover:bg-indigo-500/50 transition-all flex items-center justify-center"
                >
                  <RefreshCw className="w-3 h-3 mr-2" /> 更换图片
                </button>
              )}
            </div>
          </div>
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Sparkles size={80} />
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100">
          <h4 className="font-bold text-slate-800 text-sm mb-4">优化细节明细</h4>
          <div className="space-y-4">
            {[
              { label: '肤色匀净度', val: 92 },
              { label: '面部立体感', val: 85 },
              { label: '背景纯净度', val: 78 }
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase mb-1.5">
                  <span>{item.label}</span>
                  <span>{retouched ? item.val : 0}%</span>
                </div>
                <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 transition-all duration-1000 ease-out"
                    style={{ width: `${retouched ? item.val : 0}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Internal icon for Refresh
const RefreshCw = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
    <path d="M3 21v-5h5" />
  </svg>
);

export default AIRetouch;
