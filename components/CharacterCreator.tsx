import React, { useState, useMemo } from 'react';
import { Build, ClassName, AbilityScores } from '../types';
import { STATIC_WIKI_DATA } from '../data/wikiData';
import { X, Save, RotateCcw, Shield, Swords, Brain, Zap, Heart, Star, Plus, Minus, UserPlus } from 'lucide-react';
import StatRadar from './StatRadar';

interface CharacterCreatorProps {
  onClose: () => void;
  onSave: (build: Build) => void;
}

// D&D 5e / BG3 Point Buy Costs
const POINT_COSTS: Record<number, number> = {
  8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9
};

const ABILITIES: (keyof AbilityScores)[] = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'];

const RACES = [
  'Human', 'Elf', 'Half-Elf', 'Drow', 'Githyanki', 'Tiefling', 'Dwarf', 'Gold Dwarf', 
  'Halfling', 'Gnome', 'Half-Orc', 'Dragonborn'
];

const BACKGROUNDS = [
  'Acolyte', 'Charlatan', 'Criminal', 'Entertainer', 'Folk Hero', 'Guild Artisan', 
  'Noble', 'Outlander', 'Sage', 'Soldier', 'Urchin', 'Dark Urge'
];

const ROLES = ['Tank', 'Melee', 'Ranged', 'Caster', 'Support', 'Controller', 'Face'];

const CharacterCreator: React.FC<CharacterCreatorProps> = ({ onClose, onSave }) => {
  // Form State
  const [name, setName] = useState('');
  const [selectedClass, setSelectedClass] = useState<ClassName>(ClassName.FIGHTER);
  const [subclass, setSubclass] = useState('');
  const [race, setRace] = useState('Human');
  const [background, setBackground] = useState('Soldier');
  const [role, setRole] = useState('Melee');
  const [description, setDescription] = useState('');

  // Stats State (Base 8)
  const [baseStats, setBaseStats] = useState<AbilityScores>({
    STR: 8, DEX: 8, CON: 8, INT: 8, WIS: 8, CHA: 8
  });

  // Bonuses (+2 and +1)
  const [bonusTwo, setBonusTwo] = useState<keyof AbilityScores | null>(null);
  const [bonusOne, setBonusOne] = useState<keyof AbilityScores | null>(null);

  // Calculate Points Used
  const pointsUsed = useMemo(() => {
    return Object.values(baseStats).reduce((acc: number, val: number) => acc + (POINT_COSTS[val] || 0), 0);
  }, [baseStats]);

  const POINTS_TOTAL = 27;
  const remainingPoints = POINTS_TOTAL - pointsUsed;

  // Final Stats Calculation
  const finalStats = useMemo(() => {
    const stats = { ...baseStats };
    if (bonusTwo) stats[bonusTwo] += 2;
    if (bonusOne) stats[bonusOne] += 1;
    return stats;
  }, [baseStats, bonusTwo, bonusOne]);

  const handleStatChange = (stat: keyof AbilityScores, increment: boolean) => {
    const current = baseStats[stat];
    const next = increment ? current + 1 : current - 1;

    if (next < 8 || next > 15) return;

    const costDiff = POINT_COSTS[next] - POINT_COSTS[current];
    
    if (increment && remainingPoints < costDiff) return;

    setBaseStats(prev => ({ ...prev, [stat]: next }));
  };

  const handleSave = () => {
    if (!name) return;

    const newBuild: Build = {
      id: `custom-${Date.now()}`,
      name,
      class: selectedClass,
      subclass: subclass || 'TBD',
      race,
      background,
      role: role as any,
      description: description || `A custom created ${race} ${selectedClass}.`,
      abilityScores: finalStats,
      keyEquipment: [], // Start empty
      levelingGuide: [
        { 
            level: 1, 
            summary: "Character Creation", 
            features: [{ name: "Adventure Begins", type: "Passive", description: "Your journey starts here." }] 
        }
      ],
      strategyGuide: [{ name: "General Strategy", description: "Use your abilities wisely." }],
      pros: ["Custom built", "Optimized stats"],
      cons: ["Needs equipment"],
    };

    onSave(newBuild);
    onClose();
  };

  const getModifier = (score: number) => {
    const mod = Math.floor((score - 10) / 2);
    return mod >= 0 ? `+${mod}` : `${mod}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose} />
      
      <div className="relative w-full max-w-5xl h-[90vh] flex flex-col bg-[#0f0f12] border border-gray-700 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 bg-gray-900 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-600 rounded-lg">
                <UserPlus size={24} className="text-white" />
            </div>
            <div>
                <h2 className="text-2xl font-bold font-serif text-white">Character Creator</h2>
                <p className="text-xs text-purple-300 uppercase tracking-wider font-bold">Point Buy System</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 min-h-full">
                
                {/* Left: Configuration */}
                <div className="lg:col-span-7 p-8 space-y-8 border-r border-white/5">
                    
                    {/* Basic Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="col-span-1 md:col-span-2">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Character Name</label>
                            <input 
                                type="text" 
                                value={name}
                                onChange={e => setName(e.target.value)}
                                placeholder="Tav"
                                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-purple-500 outline-none font-serif text-lg"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Class</label>
                            <select 
                                value={selectedClass}
                                onChange={e => setSelectedClass(e.target.value as ClassName)}
                                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-purple-500 outline-none"
                            >
                                {Object.values(ClassName).map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        
                        <div>
                             <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Subclass</label>
                             <input 
                                type="text" 
                                value={subclass}
                                onChange={e => setSubclass(e.target.value)}
                                placeholder="e.g. Battle Master"
                                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-purple-500 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Race</label>
                            <select 
                                value={race}
                                onChange={e => setRace(e.target.value)}
                                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-purple-500 outline-none"
                            >
                                {RACES.map(r => <option key={r} value={r}>{r}</option>)}
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Background</label>
                            <select 
                                value={background}
                                onChange={e => setBackground(e.target.value)}
                                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-purple-500 outline-none"
                            >
                                {BACKGROUNDS.map(b => <option key={b} value={b}>{b}</option>)}
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Role</label>
                            <select 
                                value={role}
                                onChange={e => setRole(e.target.value)}
                                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-purple-500 outline-none"
                            >
                                {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                            </select>
                        </div>
                    </div>

                    {/* Point Buy System */}
                    <div className="bg-gray-900/50 p-6 rounded-xl border border-white/5">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                <Brain size={20} className="text-blue-400" /> Ability Scores
                            </h3>
                            <div className={`px-4 py-1 rounded-full font-bold text-sm ${remainingPoints < 0 ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                                Points Remaining: {remainingPoints} / {POINTS_TOTAL}
                            </div>
                        </div>

                        <div className="space-y-4">
                            {/* Header Row */}
                            <div className="grid grid-cols-12 gap-4 text-xs font-bold text-gray-500 uppercase text-center pb-2 border-b border-gray-800">
                                <div className="col-span-2 text-left">Stat</div>
                                <div className="col-span-3">Base</div>
                                <div className="col-span-1">+2</div>
                                <div className="col-span-1">+1</div>
                                <div className="col-span-2">Total</div>
                                <div className="col-span-2">Mod</div>
                                <div className="col-span-1">Cost</div>
                            </div>

                            {ABILITIES.map(stat => (
                                <div key={stat} className="grid grid-cols-12 gap-4 items-center text-center">
                                    <div className="col-span-2 text-left font-bold text-white">{stat}</div>
                                    
                                    <div className="col-span-3 flex items-center justify-center gap-2 bg-gray-800 rounded-lg p-1">
                                        <button 
                                            onClick={() => handleStatChange(stat, false)}
                                            className="w-6 h-6 flex items-center justify-center hover:bg-gray-700 rounded text-gray-400 hover:text-white"
                                        >
                                            <Minus size={14} />
                                        </button>
                                        <span className={`font-mono font-bold w-4 ${baseStats[stat] > 13 ? 'text-amber-400' : 'text-white'}`}>
                                            {baseStats[stat]}
                                        </span>
                                        <button 
                                            onClick={() => handleStatChange(stat, true)}
                                            className="w-6 h-6 flex items-center justify-center hover:bg-gray-700 rounded text-gray-400 hover:text-white"
                                        >
                                            <Plus size={14} />
                                        </button>
                                    </div>

                                    <div className="col-span-1 flex justify-center">
                                        <input 
                                            type="radio" 
                                            checked={bonusTwo === stat} 
                                            onChange={() => {
                                                if (bonusOne === stat) setBonusOne(null);
                                                setBonusTwo(stat);
                                            }}
                                            className="accent-purple-500 cursor-pointer"
                                        />
                                    </div>
                                    <div className="col-span-1 flex justify-center">
                                        <input 
                                            type="radio" 
                                            checked={bonusOne === stat}
                                            onChange={() => {
                                                if (bonusTwo === stat) setBonusTwo(null);
                                                setBonusOne(stat);
                                            }}
                                            className="accent-blue-500 cursor-pointer"
                                        />
                                    </div>

                                    <div className="col-span-2 font-black text-lg text-white">
                                        {finalStats[stat]}
                                    </div>

                                    <div className="col-span-2 text-sm font-medium text-gray-400 bg-gray-800/50 rounded py-1">
                                        {getModifier(finalStats[stat])}
                                    </div>

                                    <div className="col-span-1 text-xs text-gray-600">
                                        {POINT_COSTS[baseStats[stat]]}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Description</label>
                        <textarea 
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                            placeholder="Describe your character's playstyle..."
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-purple-500 outline-none h-24 resize-none"
                        />
                    </div>

                </div>

                {/* Right: Preview */}
                <div className="lg:col-span-5 bg-black/20 p-8 flex flex-col items-center justify-center relative">
                     <div className="w-full aspect-square max-w-[300px] mb-8 relative">
                        <StatRadar stats={finalStats} />
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
                            {STATIC_WIKI_DATA[selectedClass.toLowerCase()] ? (
                                <Star size={200} />
                            ) : null}
                        </div>
                     </div>

                     <div className="w-full space-y-4">
                        <div className="bg-gray-800/50 p-4 rounded-xl border border-white/5">
                            <h4 className="text-center text-sm text-gray-400 mb-2 font-serif italic">
                                "A {race} {selectedClass} with a {background} background."
                            </h4>
                            <div className="flex justify-center gap-4 text-xs font-bold text-gray-500 uppercase">
                                <span className="flex items-center gap-1"><Shield size={12}/> {10 + Math.floor((finalStats.DEX - 10) / 2)} AC (Unarmored)</span>
                                <span className="flex items-center gap-1"><Heart size={12}/> {8 + Math.floor((finalStats.CON - 10) / 2)} HP (Lvl 1)</span>
                            </div>
                        </div>

                        <div className="flex gap-3 pt-4">
                             <button 
                                onClick={() => {
                                    setBaseStats({ STR: 8, DEX: 8, CON: 8, INT: 8, WIS: 8, CHA: 8 });
                                    setBonusOne(null);
                                    setBonusTwo(null);
                                }}
                                className="flex-1 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                             >
                                <RotateCcw size={18} /> Reset
                             </button>
                             <button 
                                onClick={handleSave}
                                disabled={!name || remainingPoints < 0}
                                className="flex-[2] py-3 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold shadow-lg shadow-purple-900/50 transition-all flex items-center justify-center gap-2"
                             >
                                <Save size={18} /> Create Character
                             </button>
                        </div>
                     </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterCreator;