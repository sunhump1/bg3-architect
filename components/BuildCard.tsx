
import React from 'react';
import { Build, ClassName, AbilityScores } from '../types';
import { Sword, Shield, Sparkles, Scroll, Heart, Crosshair, Skull, Zap } from 'lucide-react';

interface BuildCardProps {
  build: Build;
  onClick: (build: Build) => void;
  onClassClick: (className: string) => void;
}

const getClassColor = (className: ClassName) => {
    switch (className) {
        case ClassName.BARBARIAN: return 'from-red-700 to-orange-900';
        case ClassName.BARD: return 'from-pink-600 to-purple-800';
        case ClassName.CLERIC: return 'from-yellow-500 to-amber-700';
        case ClassName.DRUID: return 'from-emerald-600 to-green-800';
        case ClassName.FIGHTER: return 'from-slate-600 to-slate-800';
        case ClassName.MONK: return 'from-cyan-600 to-blue-800';
        case ClassName.PALADIN: return 'from-yellow-500 to-yellow-700';
        case ClassName.RANGER: return 'from-green-600 to-emerald-900';
        case ClassName.ROGUE: return 'from-neutral-600 to-neutral-900';
        case ClassName.SORCERER: return 'from-blue-600 to-indigo-800';
        case ClassName.WARLOCK: return 'from-purple-700 to-indigo-900';
        case ClassName.WIZARD: return 'from-indigo-500 to-blue-800';
        default: return 'from-gray-600 to-gray-800';
    }
};

const getClassIcon = (className: ClassName) => {
    switch (className) {
        case ClassName.BARBARIAN: return <Skull />;
        case ClassName.FIGHTER: return <Sword />;
        case ClassName.PALADIN:
        case ClassName.CLERIC: return <Shield />;
        case ClassName.WIZARD:
        case ClassName.SORCERER:
        case ClassName.WARLOCK: return <Sparkles />;
        case ClassName.ROGUE:
        case ClassName.RANGER:
        case ClassName.MONK: return <Crosshair />;
        case ClassName.BARD: return <Scroll />;
        case ClassName.DRUID: return <Heart />;
        default: return <Sword />;
    }
};

const getPrimaryStat = (stats: AbilityScores): { name: string, value: number } => {
    const entries = Object.entries(stats);
    return entries.reduce((max, current) => current[1] > max.value ? { name: current[0], value: current[1] } : max, { name: 'STR', value: 0 });
};

const BuildCard: React.FC<BuildCardProps> = ({ build, onClick, onClassClick }) => {
  const primaryStat = getPrimaryStat(build.abilityScores);
  const gradient = getClassColor(build.class);

  return (
    <div 
      onClick={() => onClick(build)}
      className="group relative flex flex-col justify-between overflow-hidden rounded-xl bg-[#131316] border border-white/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50 hover:border-white/10 cursor-pointer h-full"
    >
      {/* Top Banner Wrapper */}
      <div className="h-32 relative">
          
          {/* Background & Watermark Container (Clipped) */}
          <div className={`absolute inset-0 bg-gradient-to-br ${gradient} overflow-hidden`}>
              
              {/* Blueprint Pattern Overlay */}
              <div 
                className="absolute inset-0 opacity-20 pointer-events-none mix-blend-soft-light"
                style={{ 
                    backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.8) 1px, transparent 0)', 
                    backgroundSize: '24px 24px' 
                }}
              ></div>
              
              {/* Gradient Overlay for Depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#131316] via-[#131316]/20 to-transparent opacity-90"></div>

              {/* Large Watermark Icon */}
              <div className="absolute -right-4 -bottom-4 text-white/10 transform rotate-12 scale-[3.5] pointer-events-none origin-bottom-right transition-transform duration-500 group-hover:scale-[4] group-hover:rotate-6">
                 {getClassIcon(build.class)}
              </div>
          </div>

          {/* Elements floating above background (Not clipped by header background) */}
          
          {/* Role Tag */}
          <div className="absolute top-4 right-4 px-2.5 py-1 bg-black/40 backdrop-blur-md rounded border border-white/10 text-[10px] font-bold text-white uppercase tracking-wider z-20 shadow-lg">
            {build.role}
          </div>

          {/* Interactive Class Icon - Positioned absolute relative to header wrapper but overlapping body */}
          <button 
             onClick={(e) => {
                 e.stopPropagation();
                 onClassClick(build.class);
             }}
             className="absolute -bottom-5 left-6 p-3 bg-[#131316] rounded-xl border border-white/10 shadow-xl text-white z-20 hover:scale-110 hover:border-white/30 hover:shadow-purple-500/20 transition-all active:scale-95 group/btn"
             title={`View ${build.class} Progression`}
          >
             <div className="relative z-10 group-hover/btn:text-purple-300 transition-colors">
                {getClassIcon(build.class)}
             </div>
          </button>
      </div>

      <div className="pt-8 px-6 pb-6 flex-grow flex flex-col z-0 relative">
        <div className="flex justify-between items-start mb-3">
            <div>
                 <h3 className="text-xl font-bold font-serif text-white group-hover:text-purple-300 transition-colors leading-tight">
                  {build.name}
                </h3>
                <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">{build.race}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-700"></span>
                    <span className="text-sm text-purple-400 font-medium">{build.subclass} {build.class}</span>
                </div>
            </div>
        </div>
        
        <p className="text-sm text-gray-400 mb-6 line-clamp-3 leading-relaxed group-hover:text-gray-300 transition-colors">
            {build.description}
        </p>

        <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
            <div className="flex flex-col">
                <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-0.5">Primary Stat</span>
                <span className="text-sm font-black text-white group-hover:text-yellow-500 transition-colors flex items-center gap-1">
                    {primaryStat.name} 
                    <span className="text-gray-500 font-normal">/</span> 
                    {primaryStat.value}
                </span>
            </div>
            
            <div className={`flex items-center gap-2 text-[11px] font-bold px-3 py-1.5 rounded border ${build.classSplit ? 'bg-purple-500/10 border-purple-500/20 text-purple-300' : 'bg-gray-800 border-white/5 text-gray-400'}`}>
                {build.classSplit ? 'Multiclass' : 'Pure Build'}
            </div>
        </div>
      </div>
    </div>
  );
};

export default BuildCard;
