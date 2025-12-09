
import React, { useState, useMemo } from 'react';
import { STATIC_WIKI_DATA } from '../data/wikiData';
import { STATIC_BUILDS } from '../data/staticBuilds';
import { Build, WikiData } from '../types';
import { Search, X, ChevronRight, Sparkles, AlertCircle, Hammer } from 'lucide-react';

interface WikiSearchProps {
  onClose: () => void;
  onOpenWiki: (term: string, category: string) => void;
  onSelectBuild: (build: Build) => void;
}

type SearchResult = 
  | { type: 'wiki'; item: WikiData }
  | { type: 'build'; item: Build };

const WikiSearch: React.FC<WikiSearchProps> = ({ onClose, onOpenWiki, onSelectBuild }) => {
  const [query, setQuery] = useState('');

  const results: SearchResult[] = useMemo(() => {
    if (!query || query.length < 2) return [];
    const lowerQuery = query.toLowerCase();
    
    const wikiMatches = Object.values(STATIC_WIKI_DATA)
        .filter(item => 
            item.name.toLowerCase().includes(lowerQuery) || 
            item.category.toLowerCase().includes(lowerQuery)
        )
        .map(item => ({ type: 'wiki' as const, item }));

    const buildMatches = STATIC_BUILDS
        .filter(build => 
            build.name.toLowerCase().includes(lowerQuery) || 
            build.class.toLowerCase().includes(lowerQuery) ||
            build.subclass.toLowerCase().includes(lowerQuery) ||
            build.role.toLowerCase().includes(lowerQuery)
        )
        .map(build => ({ type: 'build' as const, item: build }));

    // Prioritize builds if they match the name well, otherwise mix
    return [...buildMatches, ...wikiMatches].slice(0, 15);
  }, [query]);

  const handleSearchAI = () => {
      // If we don't find it locally, we ask the AI. 
      // We pass a generic category 'Topic' which the AI service handles.
      onOpenWiki(query, 'Topic');
      onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center pt-24 px-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200" 
        onClick={onClose} 
      />
      
      <div className="relative w-full max-w-2xl bg-[#131316] border border-white/10 rounded-xl shadow-2xl overflow-hidden animate-in slide-in-from-top-4 duration-300">
        
        {/* Search Input Area */}
        <div className="flex items-center gap-4 p-5 border-b border-white/5 bg-white/5">
            <Search className="text-purple-400 w-6 h-6" />
            <input 
                autoFocus
                type="text" 
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search archives for items, spells, builds..."
                className="flex-1 bg-transparent text-xl text-white outline-none placeholder:text-gray-500 font-medium font-serif"
            />
            <button 
                onClick={onClose} 
                className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors"
            >
                <X size={20} />
            </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto custom-scrollbar bg-[#0a0a0c]">
            {results.length > 0 ? (
                <div className="p-2 space-y-1">
                    <div className="px-3 py-2 text-xs font-bold text-gray-500 uppercase tracking-widest">
                        Local Archives
                    </div>
                    {results.map((result, idx) => {
                        if (result.type === 'build') {
                            const build = result.item;
                            return (
                                <button 
                                    key={`build-${idx}`}
                                    onClick={() => {
                                        onSelectBuild(build);
                                        onClose();
                                    }}
                                    className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-yellow-500/10 hover:border-yellow-500/20 border border-transparent group transition-all text-left"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded bg-yellow-900/30 text-yellow-500 flex items-center justify-center border border-yellow-500/30 group-hover:bg-yellow-500 group-hover:text-black transition-colors">
                                            <Hammer size={16} />
                                        </div>
                                        <div>
                                            <div className="text-yellow-200 font-bold group-hover:text-yellow-100 transition-colors">{build.name}</div>
                                            <div className="text-xs text-yellow-500/70 font-bold tracking-wider">
                                                BUILD • {build.class.toUpperCase()} • {build.role.toUpperCase()}
                                            </div>
                                        </div>
                                    </div>
                                    <ChevronRight size={16} className="text-yellow-700 group-hover:text-yellow-400 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                                </button>
                            );
                        } else {
                            const item = result.item;
                            return (
                                <button 
                                    key={`wiki-${idx}`}
                                    onClick={() => {
                                        onOpenWiki(item.name, item.category);
                                        onClose();
                                    }}
                                    className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-purple-500/10 hover:border-purple-500/20 border border-transparent group transition-all text-left"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-1 h-8 rounded-full bg-gray-700 group-hover:bg-purple-500 transition-colors"></div>
                                        <div>
                                            <div className="text-gray-200 font-bold group-hover:text-purple-300 transition-colors">{item.name}</div>
                                            <div className="text-xs text-gray-500 uppercase font-bold tracking-wider">{item.category}</div>
                                        </div>
                                    </div>
                                    <ChevronRight size={16} className="text-gray-700 group-hover:text-purple-400 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                                </button>
                            );
                        }
                    })}
                </div>
            ) : query.length >= 2 ? (
                <div className="p-8 text-center">
                    <div className="mb-4 flex justify-center">
                        <AlertCircle className="w-12 h-12 text-gray-700" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-300 mb-2">No local records found</h3>
                    <p className="text-gray-500 text-sm mb-6 max-w-xs mx-auto">
                        The archives do not contain "{query}" directly.
                    </p>
                    <button 
                        onClick={handleSearchAI}
                        className="flex items-center gap-2 mx-auto px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold shadow-lg shadow-purple-900/30 transition-all hover:scale-105 active:scale-95"
                    >
                        <Sparkles size={18} />
                        Conjure Knowledge (AI)
                    </button>
                </div>
            ) : (
                <div className="p-12 text-center text-gray-600">
                    <Search className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p className="text-sm">Type at least 2 characters to search the archives...</p>
                </div>
            )}
        </div>
        
        {/* Footer Hint */}
        {results.length > 0 && (
             <div className="p-3 bg-white/5 border-t border-white/5 text-center">
                <button 
                    onClick={handleSearchAI}
                    className="text-xs text-purple-400 hover:text-purple-300 flex items-center justify-center gap-1 transition-colors"
                >
                    <Sparkles size={12} />
                    Not what you're looking for? Ask the Archivist
                </button>
             </div>
        )}
      </div>
    </div>
  );
};

export default WikiSearch;
