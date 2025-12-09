
import React from 'react';
import { Equipment } from '../types';
import { STATIC_WIKI_DATA } from '../data/wikiData';
import { Shield, Sword, Crown, Zap, Shirt, Footprints, HandMetal, Gem, MousePointerClick, Map, MapPin } from 'lucide-react';

interface EquipmentDisplayProps {
  items: Equipment[];
  onItemClick: (item: Equipment) => void;
}

const getRarityStyles = (rarity: string) => {
    const r = rarity.toLowerCase();
    if (r.includes('legendary')) return 'text-orange-400 border-orange-500/30 bg-orange-500/10 shadow-[0_0_10px_rgba(249,115,22,0.1)]';
    if (r.includes('very rare')) return 'text-pink-400 border-pink-500/30 bg-pink-500/10';
    if (r.includes('rare')) return 'text-blue-400 border-blue-500/30 bg-blue-500/10';
    if (r.includes('uncommon')) return 'text-green-400 border-green-500/30 bg-green-500/10';
    return 'text-gray-400 border-gray-500/30 bg-gray-500/10';
};

const getSlotIcon = (slot: string) => {
    const s = slot.toLowerCase();
    if (s.includes('head') || s.includes('helm') || s.includes('hat')) return <Crown size={18} />;
    if (s.includes('body') || s.includes('chest') || s.includes('robe') || s.includes('armor')) return <Shirt size={18} />;
    if (s.includes('hand') && !s.includes('off')) return <Sword size={18} />;
    if (s.includes('shield') || s.includes('off')) return <Shield size={18} />;
    if (s.includes('boot') || s.includes('feet')) return <Footprints size={18} />;
    if (s.includes('glove') || s.includes('gauntlet')) return <HandMetal size={18} />;
    if (s.includes('ring') || s.includes('amulet') || s.includes('neck')) return <Gem size={18} />;
    return <Zap size={18} />;
};

const EquipmentDisplay: React.FC<EquipmentDisplayProps> = ({ items, onItemClick }) => {
  // Sort by Act (ascending)
  const sortedItems = [...items].sort((a, b) => (a.act || 3) - (b.act || 3));

  // Group by Act
  const actGroups = {
      1: sortedItems.filter(i => i.act === 1),
      2: sortedItems.filter(i => i.act === 2),
      3: sortedItems.filter(i => !i.act || i.act === 3)
  };

  return (
    <div className="space-y-8">
        {[1, 2, 3].map((actNum) => {
            const groupItems = actGroups[actNum as keyof typeof actGroups];
            if (groupItems.length === 0) return null;

            return (
                <div key={actNum} className="relative">
                    {/* Act Timeline Connector (Visual) */}
                    <div className="absolute left-4 -top-6 bottom-0 w-px bg-gradient-to-b from-purple-500/20 to-transparent -z-10"></div>

                    <h4 className="text-xs font-black text-purple-400 uppercase tracking-widest mb-4 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gray-900 border border-purple-500/30 flex items-center justify-center shadow-lg text-purple-500">
                            {actNum}
                        </div>
                        {actNum === 1 ? "Act 1: The Wilderness" : actNum === 2 ? "Act 2: The Shadowlands" : "Act 3: Baldur's Gate"}
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-3">
                        {groupItems.map((item, idx) => {
                            const wikiEntry = STATIC_WIKI_DATA[item.name.toLowerCase()];
                            const location = wikiEntry?.acquisition;

                            return (
                                <div 
                                    key={idx} 
                                    onClick={() => onItemClick(item)}
                                    className="group relative flex flex-col p-4 rounded-xl bg-[#16161a] border border-white/5 hover:bg-gray-800 hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/5 transition-all cursor-pointer"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className={`mt-1 p-2.5 rounded-lg border ${getRarityStyles(item.rarity)} transition-transform group-hover:scale-105 shadow-sm`}>
                                            {getSlotIcon(item.slot)}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 group-hover:text-gray-400 transition-colors">
                                                    {item.slot}
                                                </span>
                                                <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${getRarityStyles(item.rarity)} border-none bg-opacity-20`}>
                                                    {item.rarity}
                                                </span>
                                            </div>
                                            <h4 className="font-bold text-sm text-gray-100 truncate pr-2 group-hover:text-purple-300 transition-colors flex items-center gap-2">
                                                {item.name}
                                            </h4>
                                            {item.description && <p className="text-xs text-gray-400 mt-1 leading-snug group-hover:text-gray-300 line-clamp-2">{item.description}</p>}
                                        </div>
                                    </div>

                                    {/* Location Footer */}
                                    {location && (
                                        <div className="mt-3 pt-3 border-t border-white/5 flex items-start gap-2">
                                            <MapPin size={12} className="text-purple-500 flex-shrink-0 mt-0.5" />
                                            <p className="text-[11px] text-gray-500 font-medium leading-tight group-hover:text-purple-200/70 transition-colors">
                                                <span className="text-purple-500/70 uppercase text-[9px] font-bold mr-1">Found:</span>
                                                {location}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            );
        })}
    </div>
  );
};

export default EquipmentDisplay;
