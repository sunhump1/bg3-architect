
import React, { useState } from 'react';
import { Build, SpellOrFeat } from '../types';
import { STATIC_WIKI_DATA } from '../data/wikiData';
import StatRadar from './StatRadar';
import EquipmentDisplay from './EquipmentDisplay';
import { X, Trophy, AlertTriangle, BookOpen, User, Swords, ScrollText, HelpCircle, Sparkles, Zap, Brain, ArrowRight, GitMerge, Layers, Feather, Compass, CheckCircle2 } from 'lucide-react';

interface BuildModalProps {
  build: Build | null;
  onClose: () => void;
  onOpenWiki: (term: string, category: string) => void;
}

const BuildModal: React.FC<BuildModalProps> = ({ build, onClose, onOpenWiki }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'progression' | 'lore' | 'strategy'>('overview');

  if (!build) return null;

  const handleInfoClick = (term: string, category: string) => {
    onOpenWiki(term, category);
  };

  // Aggregate all features for the overview, but filter out generic "Level up" noise
  const allFeatures = build.levelingGuide.flatMap(step => step.features);
  
  // Deduplicate features by name
  const uniqueFeatures = Array.from(new Map<string, SpellOrFeat>(allFeatures.map(f => [f.name, f])).values());
  
  const spells = uniqueFeatures.filter(f => (f.type === 'Spell' || f.type === 'Cantrip') && !f.name.includes('Slot'));
  const passives = uniqueFeatures.filter(f => (f.type === 'Passive' || f.type === 'Feat') && !f.name.includes('Proficiency'));

  // Fetch Lore
  const classLore = STATIC_WIKI_DATA[build.class.toLowerCase()]?.lore;
  const raceLore = STATIC_WIKI_DATA[build.race.toLowerCase()]?.lore;

  return (
    <>
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div 
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
            onClick={onClose}
        ></div>
        
        <div className="relative w-full max-w-6xl max-h-[90dvh] flex flex-col bg-[#0f0f12] border border-gray-700 rounded-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-200 overflow-hidden">
            
            {/* Header */}
            <div className="flex-none flex items-center justify-between p-6 bg-gradient-to-b from-gray-800 to-[#0f0f12] border-b border-white/10 z-10">
                <div>
                    <div className="flex items-center gap-3 mb-1">
                        <h2 className="text-2xl md:text-3xl font-bold font-serif text-white tracking-wide leading-none">{build.name}</h2>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-500 text-white uppercase tracking-wider">
                            {build.role}
                        </span>
                    </div>
                    <div className="flex flex-wrap gap-3 text-sm mt-3 font-medium">
                        {build.classSplit && (
                            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-gray-800 text-gray-200 border border-gray-600">
                                <Layers size={14} className="text-purple-400"/>
                                {build.classSplit}
                            </div>
                        )}
                        <button 
                            onClick={() => handleInfoClick(build.class, 'Class')}
                            className="px-2.5 py-1 rounded bg-purple-900/30 text-purple-200 border border-purple-500/30 hover:bg-purple-500/20 cursor-pointer transition-colors"
                        >
                            {build.class}
                        </button>
                        <button 
                            onClick={() => handleInfoClick(build.race, 'Race')}
                            className="px-2.5 py-1 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30 hover:bg-purple-500/40 cursor-pointer transition-colors"
                        >
                            {build.race}
                        </button>
                        <button 
                             onClick={() => handleInfoClick(build.subclass, 'Subclass')}
                             className="px-2.5 py-1 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30 hover:bg-blue-500/40 cursor-pointer transition-colors"
                        >
                            {build.subclass}
                        </button>
                        <button 
                             onClick={() => handleInfoClick(build.background, 'Background')}
                             className="px-2.5 py-1 rounded bg-gray-700 text-gray-300 border border-gray-600 hover:bg-gray-600 cursor-pointer transition-colors"
                        >
                            {build.background}
                        </button>
                    </div>
                </div>
                <button 
                    onClick={onClose}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
                >
                    <X size={24} />
                </button>
            </div>

            {/* Navigation */}
            <div className="flex-none flex px-6 bg-[#0f0f12] border-b border-white/10 overflow-x-auto">
                <button 
                    onClick={() => setActiveTab('overview')}
                    className={`py-4 px-6 text-sm font-bold tracking-wide border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'overview' ? 'border-purple-500 text-purple-400 bg-purple-500/5' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
                >
                    <User size={16}/> OVERVIEW & GEAR
                </button>
                <button 
                    onClick={() => setActiveTab('strategy')}
                    className={`py-4 px-6 text-sm font-bold tracking-wide border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'strategy' ? 'border-purple-500 text-purple-400 bg-purple-500/5' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
                >
                    <Compass size={16}/> STRATEGY
                </button>
                <button 
                    onClick={() => setActiveTab('progression')}
                    className={`py-4 px-6 text-sm font-bold tracking-wide border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'progression' ? 'border-purple-500 text-purple-400 bg-purple-500/5' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
                >
                    <BookOpen size={16}/> LEVELING GUIDE
                </button>
                <button 
                    onClick={() => setActiveTab('lore')}
                    className={`py-4 px-6 text-sm font-bold tracking-wide border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'lore' ? 'border-purple-500 text-purple-400 bg-purple-500/5' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
                >
                    <Feather size={16}/> LORE
                </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto min-h-0 custom-scrollbar p-6 md:p-8">
                {activeTab === 'overview' && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10">
                        {/* Left Column: Stats & Summary */}
                        <div className="lg:col-span-4 space-y-6">
                            
                            {/* Ability Scores */}
                            <div className="bg-gray-900/50 rounded-xl p-5 border border-white/5 shadow-inner">
                                <div className="flex items-center justify-center gap-2 mb-4 text-gray-400 hover:text-gray-200 transition-colors">
                                     <h3 className="text-xs font-bold uppercase tracking-widest text-center">Ability Scores</h3>
                                     <HelpCircle size={12} />
                                </div>
                               
                                <div className="h-56 -ml-4">
                                    <StatRadar stats={build.abilityScores} />
                                </div>
                                <div className="grid grid-cols-3 gap-3 mt-2">
                                    {Object.entries(build.abilityScores).map(([key, val]) => (
                                        <div 
                                            key={key} 
                                            onClick={() => handleInfoClick(key, 'Ability Score')}
                                            className="bg-black/40 p-2 rounded-lg border border-white/5 text-center group hover:border-purple-500/50 hover:bg-purple-500/10 cursor-pointer transition-all"
                                        >
                                            <div className="text-[10px] font-bold text-gray-500 group-hover:text-purple-300 uppercase">{key}</div>
                                            <div className={`text-xl font-black ${(val as number) >= 16 ? 'text-purple-400 group-hover:text-purple-200' : 'text-white'}`}>{val as number}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Pros & Cons */}
                            <div className="grid grid-cols-1 gap-4">
                                <div className="bg-gray-900/50 p-4 rounded-xl border border-white/5">
                                    <h4 className="flex items-center gap-2 text-xs font-bold text-green-400 mb-3 uppercase tracking-wide">
                                        <Trophy size={14} /> Strengths
                                    </h4>
                                    <ul className="space-y-2">
                                        {build.pros.map((pro, i) => (
                                            <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                                                <span className="mt-1.5 w-1 h-1 rounded-full bg-green-500 flex-shrink-0"></span>
                                                {pro}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="bg-gray-900/50 p-4 rounded-xl border border-white/5">
                                    <h4 className="flex items-center gap-2 text-xs font-bold text-red-400 mb-3 uppercase tracking-wide">
                                        <AlertTriangle size={14} /> Weaknesses
                                    </h4>
                                    <ul className="space-y-2">
                                        {build.cons.map((con, i) => (
                                            <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                                                <span className="mt-1.5 w-1 h-1 rounded-full bg-red-500 flex-shrink-0"></span>
                                                {con}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Content */}
                        <div className="lg:col-span-8 space-y-8">
                            
                            {/* Playstyle */}
                            <div className="bg-gray-800/20 p-6 rounded-xl border border-white/5 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
                                    <ScrollText size={120} />
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2 font-serif">Playstyle Analysis</h3>
                                <p className="text-gray-300 leading-relaxed italic relative z-10">"{build.description}"</p>
                            </div>

                            {/* Abilities Overview */}
                            <div>
                                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                    <Brain size={18} className="text-purple-400" />
                                    Build Capabilities
                                </h3>
                                <div className="bg-gray-900/40 border border-white/5 rounded-xl p-5 space-y-6">
                                    {spells.length > 0 && (
                                        <div>
                                            <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                                <Sparkles size={12}/> Key Spells
                                            </h4>
                                            <div className="flex flex-wrap gap-2">
                                                {spells.map((feat, idx) => (
                                                    <button
                                                        key={idx}
                                                        onClick={() => handleInfoClick(feat.name, feat.type)}
                                                        className="px-3 py-1.5 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 hover:border-blue-500/40 rounded-lg text-sm text-blue-200 transition-all text-left"
                                                    >
                                                        {feat.name}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                    
                                    {passives.length > 0 && (
                                        <div>
                                            <h4 className="text-xs font-bold text-yellow-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                                                <Zap size={12}/> Key Passives & Feats
                                            </h4>
                                            <div className="flex flex-wrap gap-2">
                                                {passives.map((feat, idx) => (
                                                    <button
                                                        key={idx}
                                                        onClick={() => handleInfoClick(feat.name, feat.type)}
                                                        className="px-3 py-1.5 bg-yellow-500/10 hover:bg-yellow-500/20 border border-yellow-500/20 hover:border-yellow-500/40 rounded-lg text-sm text-yellow-200 transition-all text-left"
                                                    >
                                                        {feat.name}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Equipment */}
                            <div>
                                <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-3">
                                    <div className="p-1.5 bg-purple-500 rounded-lg">
                                        <Swords size={18} className="text-white" />
                                    </div>
                                    Essential Equipment
                                </h3>
                                <EquipmentDisplay 
                                    items={build.keyEquipment} 
                                    onItemClick={(item) => handleInfoClick(item.name, 'Equipment')}
                                />
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'strategy' && (
                    <div className="max-w-4xl mx-auto space-y-8 pb-8">
                        {build.strategyGuide && build.strategyGuide.length > 0 ? (
                            build.strategyGuide.map((step, idx) => (
                                <div key={idx} className="flex gap-6 group">
                                    <div className="flex-none flex flex-col items-center">
                                        <div className="w-10 h-10 rounded-full bg-gray-800 border-2 border-purple-500/30 group-hover:border-purple-500 group-hover:scale-110 transition-all flex items-center justify-center text-purple-400 font-bold z-10 shadow-lg">
                                            {idx + 1}
                                        </div>
                                        {idx !== build.strategyGuide!.length - 1 && (
                                            <div className="w-0.5 flex-grow bg-gray-800 group-hover:bg-gray-700 my-2"></div>
                                        )}
                                    </div>
                                    <div className="flex-1 bg-gray-900/40 border border-white/5 rounded-xl p-6 hover:bg-gray-900/60 transition-all">
                                        <h4 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                                            {step.name}
                                        </h4>
                                        <p className="text-gray-300 leading-relaxed text-sm">
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-12 text-gray-500 bg-gray-900/20 rounded-xl border border-dashed border-gray-700">
                                <Compass size={48} className="mx-auto mb-4 opacity-50"/>
                                <h3 className="text-lg font-bold">No Combat Data</h3>
                                <p>The archives are incomplete for this build's specific combat rotation.</p>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'progression' && (
                    <div className="max-w-4xl mx-auto space-y-8 pb-8">
                        {build.levelingGuide.map((step, idx) => (
                            <div key={idx} className="relative pl-8 md:pl-0">
                                {/* Mobile Timeline Line */}
                                <div className="md:hidden absolute left-[11px] top-8 bottom-0 w-0.5 bg-gray-800"></div>

                                <div className="md:flex gap-6">
                                    {/* Level Indicator */}
                                    <div className="hidden md:flex flex-col items-center flex-none w-16 pt-1">
                                        <div className="w-12 h-12 rounded-full bg-gray-800 border-2 border-purple-500/50 flex items-center justify-center shadow-lg shadow-purple-900/20 z-10">
                                            <span className="text-lg font-black text-white">{step.level}</span>
                                        </div>
                                        {idx !== build.levelingGuide.length - 1 && (
                                            <div className="w-0.5 flex-grow bg-gradient-to-b from-purple-500/30 to-transparent my-2"></div>
                                        )}
                                    </div>

                                    {/* Content */}
                                    <div className="flex-grow bg-gray-900/40 rounded-xl border border-white/5 p-5 hover:bg-gray-900/60 transition-colors">
                                        <div className="md:hidden flex items-center gap-3 mb-3">
                                            <div className="w-8 h-8 rounded-full bg-gray-800 border border-purple-500 flex items-center justify-center z-10">
                                                <span className="text-sm font-bold text-white">{step.level}</span>
                                            </div>
                                            <div className="text-xs uppercase font-bold text-purple-400 tracking-wider">Level {step.level}</div>
                                        </div>

                                        {/* Summary Header */}
                                        <div className="flex items-start justify-between mb-4 border-b border-white/5 pb-3">
                                            <h4 className="text-lg font-bold text-white flex items-center gap-2">
                                                {step.summary.includes('Multiclass') ? <GitMerge size={18} className="text-pink-400" /> : null}
                                                {step.summary}
                                            </h4>
                                        </div>
                                        
                                        <div className="grid grid-cols-1 gap-2">
                                            {step.features.map((feat, fIdx) => (
                                                <div 
                                                    key={fIdx} 
                                                    onClick={() => handleInfoClick(feat.name, feat.type)}
                                                    className="flex items-start gap-3 p-3 rounded-lg bg-black/20 hover:bg-purple-500/10 cursor-pointer group transition-all"
                                                >
                                                    <div className="mt-1">
                                                        {feat.type === 'Feat' ? <Zap size={14} className="text-yellow-500" /> :
                                                         feat.type === 'Spell' ? <Sparkles size={14} className="text-blue-400" /> :
                                                         <ArrowRight size={14} className="text-gray-500" />}
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-bold text-gray-200 group-hover:text-white flex items-center gap-2">
                                                            {feat.name}
                                                            <span className="text-[10px] font-normal text-gray-500 border border-gray-700 rounded px-1.5 py-0.5 uppercase">{feat.type}</span>
                                                        </div>
                                                        <p className="text-xs text-gray-400 mt-1 leading-relaxed">{feat.description}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'lore' && (
                    <div className="max-w-4xl mx-auto space-y-12 pb-8">
                        <div className="relative">
                            <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 via-purple-900 to-transparent opacity-50"></div>
                            <div className="bg-gray-900/40 p-8 rounded-r-2xl border border-white/5 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-5">
                                    <Feather size={180} />
                                </div>
                                <h3 className="text-3xl font-serif text-white mb-6 flex items-center gap-3">
                                    <span className="text-purple-400">Class:</span> {build.class}
                                </h3>
                                <div className="text-gray-300 leading-loose text-lg font-serif italic relative z-10">
                                    {classLore ? (
                                        <p>{classLore}</p>
                                    ) : (
                                        <div className="text-gray-500 flex items-center gap-2">
                                            <AlertTriangle size={16}/> No lore records found in the archives for this class.
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="relative">
                             <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-blue-900 to-transparent opacity-50"></div>
                             <div className="bg-gray-900/40 p-8 rounded-r-2xl border border-white/5 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-5">
                                    <User size={180} />
                                </div>
                                <h3 className="text-3xl font-serif text-white mb-6 flex items-center gap-3">
                                    <span className="text-blue-400">Race:</span> {build.race}
                                </h3>
                                <div className="text-gray-300 leading-loose text-lg font-serif italic relative z-10">
                                    {raceLore ? (
                                        <p>{raceLore}</p>
                                    ) : (
                                        <div className="text-gray-500 flex items-center gap-2">
                                            <AlertTriangle size={16}/> No lore records found in the archives for this race.
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
        </div>
    </>
  );
};

export default BuildModal;
