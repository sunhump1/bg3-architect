
export enum ClassName {
  BARBARIAN = 'Barbarian',
  BARD = 'Bard',
  CLERIC = 'Cleric',
  DRUID = 'Druid',
  FIGHTER = 'Fighter',
  MONK = 'Monk',
  PALADIN = 'Paladin',
  RANGER = 'Ranger',
  ROGUE = 'Rogue',
  SORCERER = 'Sorcerer',
  WARLOCK = 'Warlock',
  WIZARD = 'Wizard'
}

export interface AbilityScores {
  STR: number;
  DEX: number;
  CON: number;
  INT: number;
  WIS: number;
  CHA: number;
}

export interface Equipment {
  slot: string;
  name: string;
  rarity: 'Common' | 'Uncommon' | 'Rare' | 'Very Rare' | 'Legendary';
  description?: string;
  act?: 1 | 2 | 3; // Act 1, 2, or 3
}

export interface SpellOrFeat {
  name: string;
  type: 'Spell' | 'Cantrip' | 'Feat' | 'Passive' | 'Action' | 'Reaction' | 'Bonus Action';
  description: string;
}

export interface LevelingStep {
  level: number;
  summary: string;
  features: SpellOrFeat[];
}

export interface StrategyTip {
    name: string;
    description: string;
}

export interface Build {
  id: string;
  name: string;
  class: ClassName;
  subclass: string;
  classSplit?: string; // e.g. "8 Monk / 4 Rogue"
  race: string;
  background: string;
  role: 'Tank' | 'Melee' | 'Ranged' | 'Caster' | 'Support' | 'Controller' | 'Face';
  description: string;
  abilityScores: AbilityScores;
  keyEquipment: Equipment[];
  levelingGuide: LevelingStep[];
  strategyGuide?: StrategyTip[]; // New field for combat instructions
  pros: string[];
  cons: string[];
}

export interface ClassFeature {
    level: number;
    name: string;
    description: string;
}

export interface WikiData {
  name: string;
  category: string;
  description: string;
  stats: string[];
  acquisition: string;
  strategy: string;
  progression?: ClassFeature[]; // For class talent trees
  lore?: string; // Detailed lore for classes/races
}
