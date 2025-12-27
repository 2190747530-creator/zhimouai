
import React, { useState, useEffect, useRef } from 'react';
import { Layers, UserPlus, Grid3X3, Camera, MapPin, Sun, Aperture, RefreshCw, CheckCircle, Users } from 'lucide-react';

const ShootingGuide: React.FC = () => {
  const [composition, setComposition] = useState('rule-of-thirds');
  const [poseScene, setPoseScene] = useState('all');
  const [selectedPoseId, setSelectedPoseId] = useState<number | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [lastPhoto, setLastPhoto] = useState<string | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const poses = [
    // Beach Poses
    { id: 1, category: 'beach', img: "https://picsum.photos/id/1011/300/400", title: "海边漫步", path: "M50,20 Q60,10 70,20 T90,40 L90,80 L70,95 L30,95 L10,80 L10,40 T30,20 Z" },
    { id: 2, category: 'beach', img: "https://picsum.photos/id/1012/300/400", title: "夕阳背影", path: "M30,30 L70,30 L80,90 L20,90 Z" },
    { id: 3, category: 'beach', img: "https://picsum.photos/id/1013/300/400", title: "海盐感侧颜", path: "M40,10 Q50,0 60,10 L55,40 L70,90 L30,90 L45,40 Z" },
    { id: 11, category: 'beach', img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300&h=400&fit=crop", title: "浪花起舞", path: "M45,15 Q55,5 65,15 L75,45 L85,95 L15,95 L25,45 Z" },
    
    // City Poses
    { id: 4, category: 'city', img: "https://picsum.photos/id/1014/300/400", title: "远眺地标", path: "M20,20 L80,20 L80,80 L20,80 Z" },
    { id: 5, category: 'city', img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=300&h=400&fit=crop", title: "斑马线漫步", path: "M40,10 L60,10 L70,90 L30,90 Z" },
    { id: 6, category: 'city', img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=400&fit=crop", title: "咖啡厅不经意", path: "M35,25 Q50,15 65,25 L75,70 L60,95 L40,95 L25,70 Z" },
    { id: 12, category: 'city', img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=300&h=400&fit=crop", title: "街头回眸", path: "M50,10 C30,10 30,40 50,40 C70,40 70,10 50,10 M50,40 L50,90 L30,95 M50,60 L70,95" },
    
    // Forest Poses
    { id: 7, category: 'forest', img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=400&fit=crop", title: "森系侧影", path: "M45,5 Q55,0 65,10 L50,45 L40,95 L20,95 L35,45 Z" },
    { id: 8, category: 'forest', img: "https://images.unsplash.com/photo-1500622764614-be358d8d2f5f?w=300&h=400&fit=crop", title: "林间光影", path: "M30,20 Q50,10 70,20 L80,60 L70,95 L30,95 L20,60 Z" },
    
    // Couple Poses
    { id: 9, category: 'couple', img: "https://images.unsplash.com/photo-1516589174184-c6852657d803?w=300&h=400&fit=crop", title: "背对背拥抱", path: "M40,15 Q50,5 60,15 L60,90 L40,90 Z M30,15 Q20,5 10,15 L10,90 L30,90 Z" },
    { id: 10, category: 'couple', img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=400&fit=crop", title: "心动比心", path: "M50,40 C50,40 70,10 90,40 C110,70 50,100 50,100 C50,100 -10,70 10,40 C30,10 50,40 50,40" },
  ];

  const filteredPoses = poseScene === 'all' ? poses : poses.filter(p => p.category === poseScene);

  useEffect(() => {
    async function setupCamera() {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } }, 
          audio: false 
        });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        console.error("Camera access denied:", err);
      }
    }
    setupCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        setIsCapturing(true);
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/png');
        setLastPhoto(dataUrl);
        setTimeout(() => setIsCapturing(false), 200);
      }
    }
  };

  const getSilhouette = () => {
    const pose = poses.find(p => p.id === selectedPoseId);
    if (!pose) return null;
    return (
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none opacity-40 animate-pulse">
        <path d={pose.path} fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="2,2" />
        <path d={pose.path} fill="white" opacity="0.1" />
      </svg>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Left Column: Functional Viewfinder */}
      <div className="lg:col-span-2 bg-black rounded-3xl shadow-2xl overflow-hidden border border-slate-800 relative group aspect-[16/9]">
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          className="w-full h-full object-cover scale-x-[-1]"
        />
        <canvas ref={canvasRef} className="hidden" />
        {isCapturing && <div className="absolute inset-0 bg-white z-50 animate-out fade-out duration-200"></div>}

        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-4 left-4 z-10 flex space-x-2">
            <div className="px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-white text-[10px] font-bold flex items-center border border-white/10">
              <MapPin size={12} className="mr-1 text-cyan-400" /> 三亚 · 蜈支洲岛
            </div>
            <div className="px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-white text-[10px] font-bold flex items-center border border-white/10">
              <Sun size={12} className="mr-1 text-amber-400" /> 实时光效检测: 优
            </div>
          </div>

          {composition === 'rule-of-thirds' && (
            <div className="absolute inset-0 grid grid-cols-3 grid-rows-3">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="border-[0.5px] border-white/20"></div>
              ))}
            </div>
          )}
          {composition === 'diagonal' && (
            <svg className="absolute inset-0 w-full h-full opacity-30">
              <line x1="0" y1="0" x2="100%" y2="100%" stroke="white" strokeWidth="0.5" />
              <line x1="100%" y1="0" x2="0" y2="100%" stroke="white" strokeWidth="0.5" />
            </svg>
          )}

          {getSilhouette()}

          <div className="absolute top-1/3 left-1/3 group-hover:opacity-100 opacity-0 transition-opacity duration-500">
             <div className="bg-cyan-500/20 border border-cyan-400 p-2 rounded-lg text-[10px] text-cyan-50 backdrop-blur-sm shadow-lg flex flex-col items-center">
                <RefreshCw size={14} className="animate-spin mb-1" />
                <div className="font-bold">构图优化中</div>
                <div className="opacity-70">建议略微下移镜头</div>
             </div>
          </div>
        </div>

        {lastPhoto && (
          <div className="absolute bottom-24 right-6 w-16 h-16 rounded-xl border-2 border-white overflow-hidden shadow-2xl animate-in zoom-in duration-300">
             <img src={lastPhoto} className="w-full h-full object-cover scale-x-[-1]" alt="Preview" />
          </div>
        )}

        <div className="absolute bottom-0 left-0 w-full p-6 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent">
          <div className="flex space-x-3 pointer-events-auto">
            <button 
              onClick={() => setComposition(composition === 'rule-of-thirds' ? 'diagonal' : 'rule-of-thirds')} 
              className={`p-3 rounded-2xl transition-all border ${composition === 'rule-of-thirds' ? 'bg-white text-black' : 'bg-black/40 text-white border-white/20'}`}
            >
              <Grid3X3 size={20} />
            </button>
            <button 
              onClick={() => setSelectedPoseId(null)}
              className={`p-3 rounded-2xl transition-all border ${!selectedPoseId ? 'bg-indigo-600 text-white' : 'bg-black/40 text-white border-white/20'}`}
            >
              <Layers size={20} />
            </button>
          </div>
          
          <button onClick={takePhoto} className="group relative pointer-events-auto">
            <div className="absolute inset-0 bg-white rounded-full scale-110 opacity-20 group-hover:scale-125 transition-transform"></div>
            <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-95 transition-transform active:bg-slate-200">
              <Camera className="text-black" size={32} />
            </div>
          </button>

          <div className="flex space-x-4 pointer-events-none opacity-60">
            <div className="text-white text-right">
              <div className="text-[8px] uppercase font-bold tracking-widest">ISO</div>
              <div className="text-sm font-black">100</div>
            </div>
            <div className="text-white text-right">
              <div className="text-[8px] uppercase font-bold tracking-widest">SHUTTER</div>
              <div className="text-sm font-black">1/250</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Scene Parameters & Poses */}
      <div className="space-y-6 flex flex-col">
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100">
          <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center">
            <Aperture className="w-4 h-4 mr-2 text-indigo-500" /> AI 实时环境分析
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col items-center">
              <Sun className="text-amber-500 mb-2" size={20} />
              <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">光线强度</p>
              <p className="text-lg font-black text-slate-800">82%</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col items-center">
              <UserPlus className="text-cyan-500 mb-2" size={20} />
              <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">构图评分</p>
              <p className="text-lg font-black text-slate-800">S</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 flex-1 flex flex-col">
          <div className="flex flex-col space-y-4 mb-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800 flex items-center">
                <Layers className="w-4 h-4 mr-2 text-cyan-500" /> AR 动作指导库
              </h3>
              <div className="flex items-center space-x-1 bg-slate-100 p-1 rounded-lg">
                <button onClick={() => setPoseScene('all')} className={`px-2 py-1 text-[10px] font-bold rounded ${poseScene === 'all' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500'}`}>全部</button>
                <button onClick={() => setPoseScene('couple')} className={`px-2 py-1 text-[10px] font-bold rounded flex items-center ${poseScene === 'couple' ? 'bg-white shadow-sm text-pink-600' : 'text-slate-500'}`}><Users size={10} className="mr-1"/>双人</button>
              </div>
            </div>
            <select 
              value={poseScene} 
              onChange={(e) => setPoseScene(e.target.value)}
              className="text-xs bg-slate-50 border-none rounded-lg font-bold p-2 text-slate-600 outline-none w-full shadow-inner"
            >
              <option value="all">全场景风格</option>
              <option value="beach">海边推荐 · 氛围感</option>
              <option value="city">城市探店 · 街头风</option>
              <option value="forest">森林物语 · 治愈系</option>
              <option value="couple">甜蜜互动 · 双人行</option>
            </select>
          </div>
          
          <div className="grid grid-cols-2 gap-3 overflow-y-auto custom-scrollbar flex-1 pr-1 max-h-[400px]">
            {filteredPoses.map(pose => (
              <div 
                key={pose.id} 
                onClick={() => setSelectedPoseId(pose.id)}
                className={`relative group cursor-pointer rounded-2xl overflow-hidden shadow-sm transition-all border-2 ${selectedPoseId === pose.id ? 'border-indigo-500 ring-4 ring-indigo-500/10' : 'border-transparent'}`}
              >
                <img src={pose.img} className="w-full aspect-[3/4] object-cover group-hover:scale-110 transition-transform" alt={pose.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-3">
                   <div className="flex justify-between items-center">
                      <span className="text-white text-[10px] font-bold">{pose.title}</span>
                      {selectedPoseId === pose.id && <CheckCircle size={14} className="text-indigo-400" />}
                   </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-indigo-50 rounded-xl">
             <p className="text-[10px] text-indigo-700 font-bold text-center">💡 已收录 {poses.length} 种明星同款姿势</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShootingGuide;
