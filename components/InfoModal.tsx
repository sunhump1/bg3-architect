
import React, { useEffect, useState } from 'react';
import { fetchWikiInfo } from '../services/geminiService';
import { WikiData } from '../types';
import { Loader2, X, MapPin, Sparkles, BookOpen, GitCommit, ArrowDown } from 'lucide-react';

interface InfoModalProps {
  term: string;
  category: string;
  onClose: () => void;
}

const InfoModal: React.FC<InfoModalProps> = ({ term, category, onClose }) => {
  const [data, setData] = useState<WikiData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await fetchWikiInfo(term, category);
        setData(result);
      } catch (err) {
        setError("The archives are incomplete. Could not fetch data.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [term, category]);

  const isClass = category.toLowerCase() === 'class' && data?.progression;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      <div className={`relative w-full ${isClass ? 'max-w-2xl' : 'max-w-md'} max-h-[85vh] bg-[#1a1a20] border border-purple-500/30 rounded-xl shadow-2xl flex flex-col animate-in zoom-in-95 duration-200`}>
        
        {/* Header */}
        <div className="flex-none flex items-center justify-between p-4 bg-gradient-to-r from-purple-900/40 to-gray-900 border-b border-white/10 rounded-t-xl">
            <div>
                <h3 className="text-xl font-bold font-serif text-white">{term}</h3>
                <p className="text-xs text-purple-300 uppercase tracking-wider font-bold">{category}</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors">
                <X size={20} />
            </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-0 min-h-[200px]">
            {loading ? (
                <div className="flex flex-col items-center justify-center h-64 gap-3 text-purple-300">
                    <Loader2 className="animate-spin w-8 h-8" />
                    <span className="text-sm font-medium animate-pulse">Consulting the archives...</span>
                </div>
            ) : error ? (
                <div className="text-red-400 text-center py-8">{error}</div>
            ) : data ? (
                <div className="">
                    
                    {/* Standard Description Area */}
                    <div className="p-6 border-b border-white/5 bg-black/20">
                         <div className="text-sm text-gray-300 leading-relaxed italic mb-4">
                            "{data.description}"
                        </div>
                         {/* Core Stats (Hit Die etc) */}
                        {data.stats.length > 0 && !isClass && (
                            <div className="bg-black/30 rounded-lg p-3 border border-white/5">
                                <h4 className="flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-wider mb-2">
                                    <Sparkles size={12} /> Properties
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {data.stats.map((stat, i) => (
                                        <span key={i} className="px-2 py-1 bg-blue-500/10 border border-blue-500/20 rounded text-xs text-blue-200 font-medium">
                                            {stat}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                         {/* Class Core Stats (Hit Die etc) displayed differently */}
                        {isClass && data.stats.length > 0 && (
                             <div className="flex flex-wrap gap-3">
                                {data.stats.map((stat, i) => (
                                    <div key={i} className="px-3 py-1.5 bg-gray-800 rounded border border-gray-700 text-xs text-gray-300 font-bold">
                                        {stat}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Talent Tree / Progression View */}
                    {isClass && data.progression ? (
                        <div className="p-6 bg-[#131316]">
                            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                                <GitCommit size={16} className="text-purple-500"/> Class Progression
                            </h4>
                            <div className="relative pl-4 space-y-0">
                                {/* Vertical Line */}
                                <div className="absolute left-[27px] top-2 bottom-6 w-0.5 bg-gray-800"></div>

                                {data.progression.map((feat, idx) => (
                                    <div key={idx} className="relative flex gap-6 pb-6 group">
                                        {/* Node */}
                                        <div className="flex-none w-6 h-6 rounded-full bg-gray-900 border-2 border-purple-500/50 group-hover:border-purple-400 group-hover:scale-110 transition-all z-10 flex items-center justify-center shadow-[0_0_10px_rgba(168,85,247,0.2)]">
                                            <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>
                                        </div>

                                        {/* Card */}
                                        <div className="flex-1 -mt-1">
                                            <div className="flex items-baseline gap-3 mb-1">
                                                <span className="text-xs font-black text-purple-400 uppercase">Level {feat.level}</span>
                                                <h5 className="text-sm font-bold text-white">{feat.name}</h5>
                                            </div>
                                            <p className="text-xs text-gray-400 leading-relaxed bg-gray-800/50 p-3 rounded-lg border border-white/5">
                                                {feat.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                                
                                {/* End Node */}
                                <div className="relative flex gap-6">
                                     <div className="flex-none w-6 h-6 flex items-center justify-center z-10">
                                        <ArrowDown size={14} className="text-gray-700" />
                                     </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="p-6 space-y-5">
                            {/* Standard Item/Spell Details */}
                            
                            {/* Acquisition */}
                            {data.acquisition && (
                                <div>
                                    <h4 className="flex items-center gap-2 text-xs font-bold text-yellow-500 uppercase tracking-wider mb-2">
                                        <MapPin size={12} /> Acquisition
                                    </h4>
                                    <p className="text-sm text-gray-400">{data.acquisition}</p>
                                </div>
                            )}

                            {/* Strategy Tip */}
                            {data.strategy && (
                                <div className="bg-purple-900/10 border-l-2 border-purple-500 p-3 rounded-r-lg">
                                    <h4 className="flex items-center gap-2 text-xs font-bold text-purple-400 uppercase tracking-wider mb-1">
                                        <BookOpen size={12} /> Strategy
                                    </h4>
                                    <p className="text-xs text-gray-300">{data.strategy}</p>
                                </div>
                            )}
                        </div>
                    )}

                </div>
            ) : null}
        </div>
      </div>
    </div>
  );
};

export default InfoModal;
