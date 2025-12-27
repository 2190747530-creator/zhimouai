
import React from 'react';
import { 
  Crown, 
  Gift, 
  TrendingUp, 
  Users, 
  Zap, 
  CheckCircle, 
  ChevronRight, 
  Calendar, 
  Camera, 
  Share2,
  Gem,
  Building2
} from 'lucide-react';
import { UserProfile } from '../../types';

interface MembershipProps {
  user: UserProfile;
}

const Membership: React.FC<MembershipProps> = ({ user }) => {
  const tiers = [
    { name: "月卡", price: 30, original: "¥45", label: "尝鲜首选", color: "from-blue-400 to-indigo-500" },
    { name: "季卡", price: 78, original: "¥135", label: "超值推荐", color: "from-indigo-500 to-purple-600", popular: true },
    { name: "年卡", price: 288, original: "¥540", label: "品质之选", color: "from-purple-600 to-pink-600" },
    { name: "终身", price: 1299, original: "¥5000+", label: "永久尊享", color: "from-amber-400 to-orange-600" }
  ];

  const tasks = [
    { title: "每日签到", points: "+10", icon: <Calendar size={18} />, type: "daily" },
    { title: "滤镜拍摄/精修", points: "+5", icon: <Camera size={18} />, type: "3次/日", sub: "单日限额 15 积分" },
    { title: "发布旅拍笔记", points: "+30", icon: <Gift size={18} />, type: "2次/日", sub: "单日限额 60 积分" },
    { title: "每周旅拍挑战", points: "+100", icon: <TrendingUp size={18} />, type: "weekly" },
    { title: "分享作品至社交平台", points: "+5", icon: <Share2 size={18} />, type: "5次/日" },
    { title: "分享获赞", points: "+1/赞", icon: <Zap size={18} />, type: "上限 40" },
    { title: "邀友注册", points: "+60-100", icon: <Users size={18} />, type: "不限次", sub: "首邀奖励 100 积分" },
  ];

  const privileges = [
    "AI 精修/品牌滤镜/AR姿势库无限次使用",
    "社交排版/文案生成/记忆胶囊全功能解锁",
    "全站去广告，纯净创作体验",
    "新功能优先体验权",
    "积分获取 1.5x 加速",
    "合作景区/酒店专属折扣",
    "7x24小时 VIP 专属客服"
  ];

  return (
    <div className="space-y-10 pb-12 animate-in fade-in slide-in-from-bottom-6 duration-500">
      {/* Hero: User Status */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-20 opacity-10">
          <Crown size={200} />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center space-x-6">
            <div className="relative">
              <img src={user.avatar} className="w-24 h-24 rounded-full border-4 border-indigo-500/30" alt="User" />
              <div className="absolute -bottom-2 -right-2 bg-indigo-500 p-2 rounded-full border-4 border-slate-900 shadow-xl">
                <Crown size={16} className="text-white" />
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-black mb-1">{user.name}</h2>
              <div className="flex items-center space-x-3">
                <span className="bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest">{user.level}</span>
                <span className="text-slate-400 text-sm font-medium">当前积分: <span className="text-amber-400 font-black">{user.points}</span></span>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center md:items-end">
            <p className="text-slate-400 text-sm font-bold mb-4 uppercase tracking-[0.2em]">会员成长等级</p>
            <div className="flex space-x-2">
              {[1, 2, 3].map(i => (
                <div key={i} className={`w-12 h-2 rounded-full ${i <= 2 ? 'bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]' : 'bg-slate-700'}`}></div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tiers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {tiers.map((tier, idx) => (
          <div key={idx} className={`relative bg-white rounded-[2rem] p-8 shadow-xl border border-slate-100 hover:scale-105 transition-all duration-300 group cursor-pointer ${tier.popular ? 'ring-4 ring-indigo-500/20' : ''}`}>
            {tier.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full shadow-lg uppercase tracking-widest">
                Most Popular
              </div>
            )}
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tier.color} mb-6 flex items-center justify-center text-white shadow-lg`}>
              <Gem size={24} />
            </div>
            <h3 className="text-slate-400 font-black text-xs uppercase tracking-widest mb-1">{tier.name}会员</h3>
            <div className="flex items-baseline mb-4">
              <span className="text-3xl font-black text-slate-900">¥{tier.price}</span>
              <span className="ml-2 text-slate-400 line-through text-sm">{tier.original}</span>
            </div>
            <p className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md inline-block mb-6">{tier.label}</p>
            <button className={`w-full py-3 rounded-xl font-black text-sm transition-all ${tier.popular ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
              立即开通
            </button>
          </div>
        ))}
      </div>

      {/* Content Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Points System */}
        <div className="bg-white rounded-[2.5rem] p-10 shadow-xl border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-slate-900 flex items-center">
              <Gift className="mr-3 text-pink-500" /> 积分任务体系
            </h3>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Points Hub</div>
          </div>
          
          <div className="space-y-4">
            {tasks.map((task, idx) => (
              <div key={idx} className="flex items-center justify-between p-5 bg-slate-50/50 rounded-2xl hover:bg-slate-50 transition-colors group">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                    {task.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">{task.title}</h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{task.type} {task.sub && `· ${task.sub}`}</p>
                  </div>
                </div>
                <div className="text-indigo-600 font-black text-sm bg-indigo-50 px-3 py-1 rounded-lg">
                  {task.points}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Privileges & Biz Model */}
        <div className="space-y-8">
          <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute -bottom-10 -right-10 opacity-10">
              <Zap size={150} />
            </div>
            <h3 className="text-xl font-black mb-8 flex items-center">
              <Crown className="mr-3 text-amber-400" /> 会员核心特权
            </h3>
            <ul className="space-y-4 relative z-10">
              {privileges.map((p, i) => (
                <li key={i} className="flex items-start space-x-3 text-sm font-medium text-indigo-100">
                  <CheckCircle size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-[2.5rem] p-10 shadow-xl border border-slate-100">
            <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center">
              <Building2 className="mr-3 text-cyan-500" /> 商业生态体系
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">C端用户收益</div>
                <ul className="text-xs font-bold text-slate-700 space-y-2">
                  <li>• 会员订阅费</li>
                  <li>• 积分充值包 (¥18/¥68/¥198)</li>
                  <li>• 联名周边销售</li>
                </ul>
              </div>
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">B端企业合作</div>
                <ul className="text-xs font-bold text-slate-700 space-y-2">
                  <li>• 景区/酒店联名授权</li>
                  <li>• 相机品牌技术佣金</li>
                  <li>• 定制化旅拍影集</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Membership;
