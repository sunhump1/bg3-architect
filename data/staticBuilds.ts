

import { Build, ClassName } from '../types';

export const STATIC_BUILDS: Build[] = [
  {
    id: 'meta-tb-monk',
    name: 'Tavern Brawler Monk',
    class: ClassName.MONK,
    subclass: 'Way of the Open Hand',
    classSplit: '8 Monk / 4 Rogue',
    race: 'Githyanki',
    background: 'Outlander',
    role: 'Melee',
    description: 'Experience the pinnacle of martial prowess with the Tavern Brawler Monk. By synergizing the Way of the Open Hand with the Thief Rogue\'s action economy, this build unleashes a torrent of unarmed strikes that hit with the force of a siege engine. Fueled by Strength Elixirs and the Tavern Brawler feat, you will stun-lock bosses, topple giants, and deliver unmatched single-target devastation, all while moving across the battlefield with the speed of the wind.',
    abilityScores: { STR: 8, DEX: 16, CON: 15, INT: 8, WIS: 16, CHA: 8 },
    keyEquipment: [
      { slot: 'Hands', name: 'Gloves of Soul Catching', rarity: 'Legendary', description: '+1d10 Force damage per unarmed hit.', act: 3 },
      { slot: 'Hands', name: 'The Sparkle Hands', rarity: 'Rare', description: 'Unarmed attacks generate Lightning Charges.', act: 1 },
      { slot: 'Feet', name: 'Boots of Uninhibited Kushigo', rarity: 'Very Rare', description: 'Add WIS modifier to unarmed strikes.', act: 3 },
      { slot: 'Body', name: 'Vest of Soul Rejuvenation', rarity: 'Very Rare', description: 'Reaction to make unarmed strike when opponent misses.', act: 3 },
      { slot: 'Body', name: 'The Graceful Cloth', rarity: 'Rare', description: '+2 DEX and Cat\'s Grace.', act: 1 },
      { slot: 'Staff', name: 'Corellon\'s Grace', rarity: 'Uncommon', description: '+1 Unarmed Attack/Damage if not wearing armor.', act: 1 }
    ],
    strategyGuide: [
        { name: "Daily Prep", description: "Drink a Hill Giant Strength Elixir (or Cloud Giant in Act 3) immediately after a Long Rest. This sets your STR to 21/27, allowing you to dump the STR stat and focus on DEX/WIS/CON." },
        { name: "Opening Round", description: "Use your insane movement speed to reach the most dangerous target. If they are far, use Step of the Wind: Dash (Bonus Action) to remove jump costs and leap across the map." },
        { name: "The Combo", description: "Use Flurry of Blows: Topple as a Bonus Action first. Tavern Brawler gives you high accuracy, and Topple knocks them Prone. Once Prone, all your subsequent attacks have Advantage." },
        { name: "Resource Management", description: "You have two Bonus Actions thanks to the Thief subclass. This means you can Flurry twice (4 hits) + Action Attack (2 hits) for 6 hits total per turn without Haste." },
        { name: "Boss Control", description: "If a boss is dangerous, use Stunning Strike. It targets CON saves, but with high WIS and Tavern Brawler accuracy, it lands reliably. A stunned boss skips their turn." }
    ],
    levelingGuide: [
        { level: 1, summary: 'Character Creation', features: [
            { name: 'Monk Level 1', type: 'Passive', description: 'Gain Unarmored Defense (AC = 10 + DEX + WIS).' },
            { name: 'Martial Arts', type: 'Passive', description: 'Use DEX instead of STR for monk weapons/unarmed. Bonus Action attack.' },
            { name: 'Flurry of Blows', type: 'Action', description: 'Spend Ki to punch twice as a bonus action.' }
        ]},
        { level: 2, summary: 'Mobility', features: [
            { name: 'Unarmoured Movement', type: 'Passive', description: 'Movement speed increases by 3m.' },
            { name: 'Step of the Wind', type: 'Action', description: 'Dash or Disengage as Bonus Action + Jump cost removed.' }
        ]},
        { level: 3, summary: 'Subclass: Open Hand', features: [
            { name: 'Way of the Open Hand', type: 'Passive', description: 'Unlocks Flurry of Blows variations.' },
            { name: 'Flurry of Blows: Topple', type: 'Action', description: 'Knock enemies Prone (Advantage on attacks).' },
            { name: 'Deflect Missiles', type: 'Reaction', description: 'Reduce damage from ranged attacks.' }
        ]},
        { level: 4, summary: 'The Power Spike', features: [
            { name: 'Tavern Brawler', type: 'Feat', description: 'Double STR modifier to attack and damage rolls. +1 CON.' },
            { name: 'Elixir Dependency', type: 'Passive', description: 'Drink Hill Giant Strength Elixir daily to set STR to 21.' }
        ]},
        { level: 5, summary: 'Extra Attack', features: [
            { name: 'Extra Attack', type: 'Passive', description: 'Attack twice per action.' },
            { name: 'Stunning Strike', type: 'Action', description: 'Spend Ki to Stun target (skip their turn).' }
        ]},
        { level: 6, summary: 'Magic Fists', features: [
            { name: 'Manifestation of Body', type: 'Passive', description: 'Add 1d4+WIS Necrotic damage to punches.' },
            { name: 'Wholeness of Body', type: 'Action', description: 'Regain Ki and HP. Gain extra Bonus Action for 3 turns.' }
        ]},
        { level: 7, summary: 'Evasion', features: [
            { name: 'Evasion', type: 'Passive', description: 'Take 0 damage on successful DEX save vs spells.' },
            { name: 'Stillness of Mind', type: 'Action', description: 'Remove Charm or Frightened.' }
        ]},
        { level: 8, summary: 'Multiclass: Rogue', features: [
            { name: 'Rogue Level 1', type: 'Passive', description: 'Gain Sneak Attack (1d6) and Skill Proficiencies.' },
            { name: 'Skill Expert', type: 'Passive', description: 'Pick Athletics expertise for Shoving.' }
        ]},
        { level: 9, summary: 'Rogue Level 2', features: [
            { name: 'Cunning Action', type: 'Action', description: 'Hide, Dash, or Disengage as Bonus Action (saves Ki).' }
        ]},
        { level: 10, summary: 'Subclass: Thief', features: [
            { name: 'Fast Hands', type: 'Passive', description: 'Gain a SECOND Bonus Action. You can now Flurry twice per turn.' }
        ]},
        { level: 11, summary: 'Rogue Level 4', features: [
            { name: 'Feat: ASI', type: 'Feat', description: '+2 Wisdom (for AC and Damage via Boots).' }
        ]},
        { level: 12, summary: 'Monk Level 8', features: [
            { name: 'Feat: Alert', type: 'Feat', description: '+5 Initiative. You cannot be surprised.' }
        ]}
    ],
    pros: ['Unmatched single target DPS', 'High mobility', 'Stunning Strike control'],
    cons: ['Reliant on Strength Elixirs', 'Melee only', 'Low Charisma']
  },
  {
    id: 'meta-shadow-monk',
    name: 'Shadow Assassin',
    class: ClassName.MONK,
    subclass: 'Way of Shadow',
    classSplit: '9 Monk / 3 Rogue',
    race: 'Wood Elf',
    background: 'Urchin',
    role: 'Melee',
    description: 'Strike from the dark and vanish before the enemy knows you were there. The Shadow Assassin uses magical darkness and unlimited teleportation to assassinate backline casters. Equipped with the Resonance Stone, you make enemies vulnerable to Psychic damage, then unleash a barrage of psychic-empowered strikes that deal double damage, melting even the toughest foes in seconds.',
    abilityScores: { STR: 10, DEX: 17, CON: 14, INT: 8, WIS: 16, CHA: 8 },
    keyEquipment: [
      { slot: 'Main Hand', name: 'Shadow Blade Ring', rarity: 'Rare', description: 'Summons a 2d8 Psychic damage sword.', act: 2 },
      { slot: 'Neck', name: 'Resonance Stone', rarity: 'Rare', description: 'Grants "Steeped in Bliss" aura: Vulnerability to Psychic Damage.', act: 2 },
      { slot: 'Head', name: 'Diadem of Arcane Synergy', rarity: 'Rare', description: 'Add WIS to damage after inflicting a condition.', act: 1 },
      { slot: 'Ring', name: 'Ring of Twilight', rarity: 'Uncommon', description: '+1 AC while obscured.', act: 2 },
      { slot: 'Hands', name: 'Gloves of Dexterity', rarity: 'Very Rare', description: 'Sets DEX to 18 +1 Attack.', act: 1 },
      { slot: 'Hands', name: 'Gloves of Crushing', rarity: 'Rare', description: '+1 Attack, +2 Damage.', act: 2 }
    ],
    strategyGuide: [
        { name: "Psychic Vulnerability", description: "Keep the Resonance Stone in your inventory. It creates an aura that makes everything nearby (including you) Vulnerable to Psychic Damage (Double Damage)." },
        { name: "Shadow Blade", description: "Use the Shadow Blade Ring to summon a weapon that deals pure Psychic damage. Because of the Stone, it hits for 4d8 base damage." },
        { name: "Darkness", description: "Cast Darkness on a group of enemies. Use Shadow Step (Bonus Action) to teleport inside. You have Advantage, they are Blind." },
        { name: "Stun Lock", description: "Stunning Strike deals Psychic damage with this build (if using Open Hand) or just allows free crits." }
    ],
    levelingGuide: [
        { level: 1, summary: 'Monk Start', features: [ { name: 'Unarmored Defense', type: 'Passive', description: 'AC based on DEX+WIS.' } ]},
        { level: 2, summary: 'Mobility', features: [ { name: 'Step of the Wind', type: 'Action', description: 'Dash/Disengage.' } ]},
        { level: 3, summary: 'Subclass: Shadow', features: [
            { name: 'Shadow Arts', type: 'Action', description: 'Cast Darkness, Darkvision, Pass Without Trace, Silence using Ki.' }
        ]},
        { level: 4, summary: 'Feat', features: [ { name: 'ASI', type: 'Feat', description: '+2 DEX.' } ]},
        { level: 5, summary: 'Extra Attack', features: [ { name: 'Stunning Strike', type: 'Action', description: 'Stun enemies.' } ]},
        { level: 6, summary: 'Shadow Step', features: [
            { name: 'Shadow Step', type: 'Bonus Action', description: 'Teleport from shadow to shadow (18m). Advantage on next attack.' }
        ]},
        { level: 7, summary: 'Evasion', features: [ { name: 'Evasion', type: 'Passive', description: 'Dodge fireballs.' } ]},
        { level: 8, summary: 'Multiclass: Rogue', features: [ { name: 'Sneak Attack', type: 'Passive', description: '+1d6 Damage.' } ]},
        { level: 9, summary: 'Cunning Action', features: [ { name: 'Cunning Action', type: 'Bonus Action', description: 'Hide/Dash.' } ]},
        { level: 10, summary: 'Subclass: Thief', features: [ { name: 'Fast Hands', type: 'Passive', description: 'Extra Bonus Action (More teleports).' } ]},
        { level: 11, summary: 'Monk Level 8', features: [ { name: 'ASI', type: 'Feat', description: '+2 WIS.' } ]},
        { level: 12, summary: 'Monk Level 9', features: [ { name: 'Advanced Movement', type: 'Passive', description: 'Run on walls.' } ]}
    ],
    pros: ['Infinite Teleportation', 'Double Damage (Vulnerability)', 'Great Stealth'],
    cons: ['Vulnerable to Psychic yourself', 'Requires darkness management', 'Squishy']
  },
  {
    id: 'meta-soradin',
    name: 'Smite Swords Bardadin',
    class: ClassName.BARD,
    subclass: 'College of Swords',
    classSplit: '10 Bard / 2 Paladin',
    race: 'Half-Orc',
    background: 'Soldier',
    role: 'Tank',
    description: 'A master of versatility and burst damage, the Smite Swords Bardadin combines the magical utility of a Bard with the holy wrath of a Paladin. Utilize Slashing Flourish to strike multiple foes at once, triggering devastating Divine Smites on every hit. With the Helm of Arcane Acuity, your martial prowess fuels your magic, allowing you to paralyze armies with irresistible crowd control spells immediately after your blade has done its work.',
    abilityScores: { STR: 8, DEX: 16, CON: 14, INT: 8, WIS: 10, CHA: 17 },
    keyEquipment: [
      { slot: 'Head', name: 'Helm of Arcane Acuity', rarity: 'Very Rare', description: 'Weapon attacks grant +Spell DC (up to +7).', act: 2 },
      { slot: 'Ring', name: 'Band of the Mystic Scoundrel', rarity: 'Rare', description: 'Cast illusion/enchantment spells as bonus action after hitting.', act: 3 },
      { slot: 'Main Hand', name: 'Crimson Mischief', rarity: 'Legendary', description: 'High piercing damage and advantage on attacks.', act: 3 },
      { slot: 'Main Hand', name: 'Phalar Aluve', rarity: 'Rare', description: 'Shriek ability adds damage riders.', act: 1 },
      { slot: 'Body', name: 'Armour of Agility', rarity: 'Very Rare', description: 'Add full DEX modifier to AC.', act: 3 },
      { slot: 'Body', name: 'Yuan-Ti Scale Mail', rarity: 'Rare', description: 'Add full DEX to AC.', act: 2 }
    ],
    strategyGuide: [
        { name: "The Engine", description: "This build relies on the Helm of Arcane Acuity. Every weapon attack gives you +2 to your Spell Save DC. With Slashing Flourish hitting 2 targets, you can reach the +7 cap in a single action." },
        { name: "Turn 1 Rotation", description: "Attack with Slashing Flourish (Ranged or Melee). Trigger Divine Smite on crits. This stacks your Acuity." },
        { name: "Bonus Action Control", description: "Once your Acuity is high (Spell DC 25+), use the Band of the Mystic Scoundrel to cast Hypnotic Pattern or Hold Person as a Bonus Action. Enemies literally cannot pass the save." },
        { name: "Defense", description: "Use Defensive Flourish if you are surrounded to boost your AC by +4, making you nearly unhittable." },
        { name: "Nova Damage", description: "On a boss, use Hold Monster to paralyze them (Auto-Crit), then unleash Level 4 Divine Smites on every attack." }
    ],
    levelingGuide: [
      { level: 1, summary: 'Paladin Start', features: [
          { name: 'Paladin Level 1', type: 'Passive', description: 'Heavy Armour Proficiency & Wisdom Saves.' },
          { name: 'Divine Sense', type: 'Action', description: 'Advantage vs Celestials/Fiends.' }
      ]},
      { level: 2, summary: 'Divine Smite', features: [
          { name: 'Divine Smite', type: 'Action', description: 'Burn spell slots for Radiant damage on hit.' },
          { name: 'Fighting Style: Defense', type: 'Passive', description: '+1 AC while wearing armour.' }
      ]},
      { level: 3, summary: 'Multiclass: Bard', features: [
          { name: 'Bard Level 1', type: 'Passive', description: 'Bardic Inspiration (d6).' },
          { name: 'Spells', type: 'Spell', description: 'Pick Healing Word, Longstrider, Speak with Animals.' }
      ]},
      { level: 4, summary: 'Jack of All Trades', features: [
          { name: 'Song of Rest', type: 'Action', description: 'Extra Short Rest for party.' }
      ]},
      { level: 5, summary: 'Subclass: Swords', features: [
          { name: 'Blade Flourish', type: 'Action', description: 'Slashing Flourish (Cleave) and Defensive Flourish (+4 AC).' },
          { name: 'Fighting Style: Dueling', type: 'Passive', description: '+2 Damage when using one weapon.' }
      ]},
      { level: 6, summary: 'Feat Selection', features: [
          { name: 'Feat: Savage Attacker', type: 'Feat', description: 'Roll damage dice twice, take highest. Best for Smite damage.' }
      ]},
      { level: 7, summary: 'Bardic Inspiration', features: [
          { name: 'Font of Inspiration', type: 'Passive', description: 'Regain Bardic Inspiration on Short Rest.' },
          { name: 'Spells', type: 'Spell', description: 'Pick Hold Person, Glyph of Warding.' }
      ]},
      { level: 8, summary: 'Extra Attack', features: [
          { name: 'Extra Attack', type: 'Passive', description: 'Attack twice per action.' },
          { name: 'Countercharm', type: 'Action', description: 'Advantage vs Charm/Frighten.' }
      ]},
      { level: 9, summary: 'Control Spells', features: [
          { name: 'Spells', type: 'Spell', description: 'Pick Confusion or Greater Invisibility.' }
      ]},
      { level: 10, summary: 'Feat Selection', features: [
          { name: 'Feat: ASI', type: 'Feat', description: '+2 Charisma (19 total).' }
      ]},
      { level: 11, summary: 'Level 5 Spells', features: [
          { name: 'Hold Monster', type: 'Spell', description: 'Paralyze any creature type.' },
          { name: 'Mass Cure Wounds', type: 'Spell', description: 'AOE Healing.' }
      ]},
      { level: 12, summary: 'Magical Secrets', features: [
          { name: 'Magical Secrets', type: 'Passive', description: 'Pick Counterspell and Banishing Smite (or Command).' }
      ]}
    ],
    pros: ['Invincible AC', 'Massive Nova Damage', 'Best Party Face'],
    cons: ['Requires Setup', 'Resource Heavy', 'Complicated to Play']
  },
  {
    id: 'meta-gloomstalker',
    name: 'Gloomstalker Assassin',
    class: ClassName.RANGER,
    subclass: 'Gloom Stalker',
    classSplit: '5 Ranger / 4 Rogue / 3 Fighter',
    race: 'Duergar',
    background: 'Urchin',
    role: 'Ranged',
    description: 'Become the terror of the dark with the Gloomstalker Assassin, a build engineered to end encounters before they truly begin. Merging the Ranger\'s ambush tactics with the Assassin\'s lethal precision and the Fighter\'s discipline, you will unleash a barrage of seven critical hits in the opening round. By maximizing Initiative and utilizing Surprise mechanics, you ensure that your enemies never live long enough to draw their weapons.',
    abilityScores: { STR: 8, DEX: 17, CON: 14, INT: 8, WIS: 16, CHA: 8 },
    keyEquipment: [
      { slot: 'Head', name: 'Sarevok\'s Horned Helmet', rarity: 'Very Rare', description: 'Reduces crit threshold.', act: 3 },
      { slot: 'Body', name: 'Bhaalist Armour', rarity: 'Very Rare', description: 'Pierce Vulnerability aura.', act: 3 },
      { slot: 'Body', name: 'Yuan-Ti Scale Mail', rarity: 'Rare', description: 'Mid game armor (Full DEX to AC).', act: 2 },
      { slot: 'Main Hand', name: 'Knife of the Undermountain King', rarity: 'Rare', description: 'Crit range reduction.', act: 1 },
      { slot: 'Ranged', name: 'Titanstring Bow', rarity: 'Rare', description: 'Add STR modifier to damage.', act: 1 },
      { slot: 'Ranged', name: 'Gontr Mael', rarity: 'Legendary', description: 'Haste on hit.', act: 3 }
    ],
    strategyGuide: [
        { name: "Initiation", description: "Always start combat yourself. Use your invisibility (Duergar or Umbral Shroud) to get into position, then shoot an enemy to trigger a 'Surprise' round." },
        { name: "Surprise Mechanics", description: "Because you are an Assassin, any hit on a Surprised enemy is an automatic Critical Hit. Use Arrows of Many Targets to crit multiple enemies at once." },
        { name: "First Turn Nova", description: "Attack (Action) + Extra Attack + Dread Ambusher (Free Attack). Then Action Surge for 2 more shots. Total 5-7 attacks on turn 1, all crits." },
        { name: "Positioning", description: "If wearing Bhaalist Armour, stand within 2m of enemies to give them Piercing Vulnerability (Double Damage), then shoot them point-blank (Crossbow Expert or risky shots)." },
        { name: "Sustained Damage", description: "After turn 1, your damage drops. Hide as a Bonus Action to gain Advantage on your next shot to trigger Sneak Attack." }
    ],
    levelingGuide: [
        { level: 1, summary: 'Ranger Start', features: [
            { name: 'Favoured Enemy', type: 'Passive', description: 'Bounty Hunter (Enemies have Disadvantage on saves vs Ensnare).' },
            { name: 'Natural Explorer', type: 'Passive', description: 'Urban Tracker (Sleight of Hand proficiency).' }
        ]},
        { level: 2, summary: 'Archery', features: [
            { name: 'Fighting Style: Archery', type: 'Passive', description: '+2 to Ranged Attack Rolls.' },
            { name: 'Spells', type: 'Spell', description: 'Hunter\'s Mark, Longstrider.' }
        ]},
        { level: 3, summary: 'Subclass: Gloom Stalker', features: [
            { name: 'Dread Ambusher', type: 'Passive', description: '+3 Initiative. First turn gives +3m move and free attack (+1d8 dmg).' },
            { name: 'Umbral Shroud', type: 'Action', description: 'Become invisible in darkness.' }
        ]},
        { level: 4, summary: 'Feat', features: [
            { name: 'Sharpshooter', type: 'Feat', description: '-5 Attack / +10 Damage. Toggle off for high AC enemies.' }
        ]},
        { level: 5, summary: 'Extra Attack', features: [
            { name: 'Extra Attack', type: 'Passive', description: 'Attack twice per action.' },
            { name: 'Spells', type: 'Spell', description: 'Pass without Trace (Stealth +10).' }
        ]},
        { level: 6, summary: 'Multiclass: Rogue', features: [
            { name: 'Sneak Attack', type: 'Action', description: 'Add 1d6 damage if you have Advantage.' },
            { name: 'Expertise', type: 'Passive', description: 'Stealth and Sleight of Hand.' }
        ]},
        { level: 7, summary: 'Rogue Level 2', features: [
            { name: 'Cunning Action', type: 'Action', description: 'Hide as Bonus Action.' }
        ]},
        { level: 8, summary: 'Subclass: Assassin', features: [
            { name: 'Assassinate', type: 'Passive', description: 'Advantage vs enemies who haven\'t acted. Auto-Crit vs Surprised enemies.' },
            { name: 'Alacrity', type: 'Passive', description: 'Refund Action/Bonus Action on start of combat.' }
        ]},
        { level: 9, summary: 'Feat', features: [
            { name: 'Feat: ASI', type: 'Feat', description: '+2 DEX (19 total, 20 with Hag Hair).' }
        ]},
        { level: 10, summary: 'Multiclass: Fighter', features: [
            { name: 'Fighting Style: Defense', type: 'Passive', description: '+1 AC.' },
            { name: 'Second Wind', type: 'Action', description: 'Heal self.' }
        ]},
        { level: 11, summary: 'Action Surge', features: [
            { name: 'Action Surge', type: 'Action', description: 'Gain an extra Action. Total 5-7 attacks on Turn 1.' }
        ]},
        { level: 12, summary: 'Subclass: Champion', features: [
            { name: 'Improved Critical', type: 'Passive', description: 'Crit on 19 or 20. Stacks with gear.' }
        ]}
    ],
    pros: ['Ends fights instantly', 'Best stealth', 'Great initiative'],
    cons: ['Weak in prolonged fights', 'Squishy', 'One-trick pony']
  },
  {
    id: 'meta-beast-master',
    name: 'Raven Master',
    class: ClassName.RANGER,
    subclass: 'Beast Master',
    classSplit: '11 Ranger / 1 War Cleric',
    race: 'Wood Elf',
    background: 'Outlander',
    role: 'Ranged',
    description: 'Control the battlefield with a bonded Dire Raven companion. At level 11, your Raven creates magical Darkness wherever it flies. Combined with the Eversight Ring (Blind Immunity), you and your pet fight inside a cloud of shadows where you have Advantage and enemies are Blind. This build offers immense utility, crowd control, and consistent damage output.',
    abilityScores: { STR: 10, DEX: 17, CON: 14, INT: 8, WIS: 16, CHA: 8 },
    keyEquipment: [
      { slot: 'Finger', name: 'Eversight Ring', rarity: 'Rare', description: 'Immune to Blindness.', act: 2 },
      { slot: 'Hands', name: 'Raven Gloves', rarity: 'Rare', description: 'Summon Raven action.', act: 2 },
      { slot: 'Ranged', name: 'Gontr Mael', rarity: 'Legendary', description: 'Legendary Bow.', act: 3 },
      { slot: 'Head', name: 'Circlet of Hunting', rarity: 'Rare', description: '+1d4 to attack vs marked creatures.', act: 2 },
      { slot: 'Feet', name: 'Disintegrating Night Walkers', rarity: 'Very Rare', description: 'Cannot be slipped or entangled.', act: 1 }
    ],
    strategyGuide: [
        { name: "The Raven Cloud", description: "Send your Dire Raven to fly onto the enemy backline. When it lands, it creates a cloud of Darkness. Ranged enemies inside cannot shoot out. Melee enemies are blinded." },
        { name: "Eversight", description: "Wear the Eversight Ring. Now you can stand INSIDE your Raven's darkness and shoot out with Advantage." },
        { name: "Web & Spike Growth", description: "Your Spider companion (alternate summon) can spam Web. Combine with Spike Growth for difficult terrain hell." },
        { name: "War Priest", description: "Use your War Cleric charge to shoot 3 times in a turn for burst damage." }
    ],
    levelingGuide: [
        { level: 1, summary: 'Ranger Start', features: [ { name: 'Bounty Hunter', type: 'Passive', description: 'Ensnare Disadvantage.' } ]},
        { level: 2, summary: 'Archery', features: [ { name: 'Archery Style', type: 'Passive', description: '+2 Ranged Hit.' } ]},
        { level: 3, summary: 'Subclass: Beast Master', features: [ { name: 'Ranger\'s Companion', type: 'Action', description: 'Summon Bear, Spider, or Raven.' } ]},
        { level: 4, summary: 'Feat', features: [ { name: 'Sharpshooter', type: 'Feat', description: '+10 Damage / -5 Hit.' } ]},
        { level: 5, summary: 'Companion Upgrade', features: [ { name: 'Companion Bond', type: 'Passive', description: 'Pet gets your Proficiency Bonus to AC/Hit/Dmg.' } ]},
        { level: 6, summary: 'Favored Enemy', features: [ { name: 'Mage Breaker', type: 'Passive', description: 'Arcana proficiency.' } ]},
        { level: 7, summary: 'Defense', features: [ { name: 'Exceptional Training', type: 'Passive', description: 'Pet attacks are magical. Pet can Dash as bonus action.' } ]},
        { level: 8, summary: 'Feat', features: [ { name: 'ASI', type: 'Feat', description: '+2 DEX.' } ]},
        { level: 9, summary: 'Level 3 Spells', features: [ { name: 'Lightning Arrow', type: 'Spell', description: 'AOE Shot.' } ]},
        { level: 10, summary: 'Hide in Plain Sight', features: [ { name: 'Invisibility', type: 'Action', description: 'Turn Invisible.' } ]},
        { level: 11, summary: 'Raven Darkness', features: [ { name: 'Bestial Fury', type: 'Passive', description: 'Pet attacks twice. Raven creates Darkness on fly.' } ]},
        { level: 12, summary: 'Multiclass: War Cleric', features: [ { name: 'War Priest', type: 'Passive', description: 'Bonus action attack (3 charges).' } ]}
    ],
    pros: ['Best tanking pet', 'Infinite Darkness', 'Safe playstyle'],
    cons: ['Pet pathfinding is bad', 'NPCs fear pets', 'Lower burst than Gloomstalker']
  },
  {
    id: 'meta-wizard',
    name: 'Abjuration Tank',
    class: ClassName.WIZARD,
    subclass: 'Abjuration',
    classSplit: '11 Wizard / 1 Sorcerer',
    race: 'White Dragonborn',
    background: 'Sage',
    role: 'Tank',
    description: 'Walk through fire and ice unscathed as the Abjuration Tank, a Wizard who weaponizes defense. By layering the Armor of Agathys with a magically reinforced Arcane Ward, you become an unstoppable juggernaut that punishes enemies simply for daring to strike you. This build thrives on provocation, reflecting massive cold damage to attackers while taking zero damage yourself, proving that the best offense is sometimes an impenetrable defense.',
    abilityScores: { STR: 8, DEX: 14, CON: 16, INT: 17, WIS: 10, CHA: 8 },
    keyEquipment: [
      { slot: 'Staff', name: 'Mourning Frost', rarity: 'Very Rare', description: 'Increases cold damage.', act: 1 },
      { slot: 'Body', name: 'Adamantine Splint', rarity: 'Very Rare', description: 'Damage reduction and Crit Immunity.', act: 1 },
      { slot: 'Body', name: 'Robe of the Weave', rarity: 'Very Rare', description: '+Spell Attack and DC.', act: 3 },
      { slot: 'Feet', name: 'Boots of Stormy Clamour', rarity: 'Uncommon', description: 'Inflict Reverberation.', act: 1 },
      { slot: 'Head', name: 'Hood of the Weave', rarity: 'Very Rare', description: '+2 Spell Attack and DC.', act: 3 }
    ],
    strategyGuide: [
        { name: "Setup", description: "Cast Armour of Agathys at the highest level possible. Then cast Longstrider or Mage Armour on party members to build up your 'Arcane Ward' stacks." },
        { name: "Combat Loop", description: "Run directly past enemies to provoke Opportunity Attacks. They will hit you, your Ward absorbs the damage (taking 0), and they take 20-30 Cold Damage from Agathys." },
        { name: "Glyph of Warding", description: "This is your main offensive spell. It does good AOE damage and, because it's an Abjuration spell, it recharges your Arcane Ward." },
        { name: "Wet Condition", description: "Have a cleric or yourself use 'Create Water'. Wet enemies take double damage from Armour of Agathys reflections." },
        { name: "Defense", description: "If the Ward breaks, use Shield (Reaction) to block hits or cast Counterspell to stop magic and recharge the Ward." }
    ],
    levelingGuide: [
        { level: 1, summary: 'Sorcerer Start', features: [
            { name: 'Subclass: Draconic (White)', type: 'Passive', description: 'Grants Armour of Agathys spell and CON save proficiency.' },
            { name: 'Armour of Agathys', type: 'Spell', description: 'Gain Temp HP. Deal Cold damage to melee attackers.' }
        ]},
        { level: 2, summary: 'Multiclass: Wizard', features: [
            { name: 'Arcane Recovery', type: 'Action', description: 'Recover spell slots.' },
            { name: 'Spell Scribing', type: 'Passive', description: 'Learn spells from scrolls.' }
        ]},
        { level: 3, summary: 'Subclass: Abjuration', features: [
            { name: 'Arcane Ward', type: 'Passive', description: 'Magical shield that absorbs damage. Recharges when casting Abjuration spells.' }
        ]},
        { level: 4, summary: 'Level 2 Spells', features: [
            { name: 'Spells', type: 'Spell', description: 'Misty Step, Invisibility.' }
        ]},
        { level: 5, summary: 'Feat', features: [
            { name: 'Feat: ASI', type: 'Feat', description: '+2 INT.' }
        ]},
        { level: 6, summary: 'Level 3 Spells', features: [
            { name: 'Glyph of Warding', type: 'Spell', description: 'High damage Abjuration spell that charges Ward.' },
            { name: 'Counterspell', type: 'Spell', description: 'Abjuration reaction to stop enemy magic.' }
        ]},
        { level: 7, summary: 'Projected Ward', features: [
            { name: 'Projected Ward', type: 'Reaction', description: 'Use your ward to reduce damage taken by nearby allies.' }
        ]},
        { level: 8, summary: 'Level 4 Spells', features: [
            { name: 'Ice Storm', type: 'Spell', description: 'AOE Cold damage + Prone.' },
            { name: 'Stoneskin', type: 'Spell', description: 'Resistance to physical damage (Abjuration).' }
        ]},
        { level: 9, summary: 'Feat', features: [
            { name: 'Feat: Alert', type: 'Feat', description: '+5 Initiative. Go first to set up defences.' }
        ]},
        { level: 10, summary: 'Level 5 Spells', features: [
            { name: 'Cone of Cold', type: 'Spell', description: 'Massive Cold damage.' }
        ]},
        { level: 11, summary: 'Improved Abjuration', features: [
            { name: 'Improved Abjuration', type: 'Passive', description: 'Add proficiency bonus to Counterspell checks.' }
        ]},
        { level: 12, summary: 'Level 6 Spells', features: [
            { name: 'Globe of Invulnerability', type: 'Spell', description: 'Immune to all damage while inside.' }
        ]}
    ],
    pros: ['Extremely Tanky', 'Punishes attackers', 'Full Wizard Utility'],
    cons: ['Low mobility', 'Requires refreshing Ward', 'Passive playstyle']
  },
  {
    id: 'meta-necro-wizard',
    name: 'Necromancer Lord',
    class: ClassName.WIZARD,
    subclass: 'Necromancy School',
    classSplit: '12 Wizard',
    race: 'Gnome',
    background: 'Sage',
    role: 'Caster',
    description: 'Command a legion of the undead. Unlike the Spore Druid, the Necromancer Wizard focuses on stronger, more durable undead minions that deal extra damage and have more health. Equipped with the Staff of Cherished Necromancy, you can cast powerful necrotic spells like Circle of Death and Blight for free, endlessly, as long as you harvest the souls of your enemies.',
    abilityScores: { STR: 8, DEX: 14, CON: 14, INT: 17, WIS: 12, CHA: 10 },
    keyEquipment: [
      { slot: 'Staff', name: 'Staff of Cherished Necromancy', rarity: 'Very Rare', description: 'Free Necromancy spells after a kill.', act: 3 },
      { slot: 'Head', name: 'Hood of the Weave', rarity: 'Very Rare', description: '+2 Spell DC.', act: 3 },
      { slot: 'Head', name: 'Circle of Bones', rarity: 'Rare', description: 'Undead resistance aura.', act: 2 },
      { slot: 'Off Hand', name: 'Necromancy of Thay', rarity: 'Legendary', description: 'Forbidden Tome (Summons 4 Ghouls).', act: 1 },
      { slot: 'Body', name: 'Robe of the Weave', rarity: 'Very Rare', description: '+1 Spell DC/Hit.', act: 3 },
      { slot: 'Hands', name: 'Spellmight Gloves', rarity: 'Very Rare', description: '+1d8 Spell Damage.', act: 3 },
      { slot: 'Ring', name: 'Crypt Lord Ring', rarity: 'Very Rare', description: 'Create Undead spell.', act: 3 }
    ],
    strategyGuide: [
        { name: "Soul Harvest", description: "Use the Staff of Cherished Necromancy. Kill a weak enemy with a cantrip or your Ghouls. You now have 'Life Essence'." },
        { name: "Free Casting", description: "Use Life Essence to cast Level 6 Blight or Circle of Death for FREE (no spell slot). You can do this every turn if you get a kill." },
        { name: "Ghoul Squad", description: "At level 6, Animate Dead raises an extra minion. Use Flying Ghouls—they can jump anywhere and Paralyze enemies on hit." },
        { name: "Danse Macabre", description: "Read the Necromancy of Thay book fully to unlock Danse Macabre, summoning 4 super-fast Ghouls that don't require corpses." }
    ],
    levelingGuide: [
        { level: 1, summary: 'Wizard Start', features: [ { name: 'Arcane Recovery', type: 'Action', description: 'Regain slots.' } ]},
        { level: 2, summary: 'Subclass: Necromancy', features: [ { name: 'Grim Harvest', type: 'Passive', description: 'Heal on kill with spell.' } ]},
        { level: 3, summary: 'Spells', features: [ { name: 'Ray of Enfeeblement', type: 'Spell', description: 'Debuff STR.' } ]},
        { level: 4, summary: 'Feat', features: [ { name: 'ASI', type: 'Feat', description: '+2 INT.' } ]},
        { level: 5, summary: 'Animate Dead', features: [ { name: 'Animate Dead', type: 'Spell', description: 'Summon Zombie/Skeleton.' } ]},
        { level: 6, summary: 'Undead Thralls', features: [ { name: 'Undead Thralls', type: 'Passive', description: 'Summon 1 extra undead. Undead get +HP and +Dmg.' } ]},
        { level: 7, summary: 'Blight', features: [ { name: 'Blight', type: 'Spell', description: '8d8 Necrotic Damage.' } ]},
        { level: 8, summary: 'Feat', features: [ { name: 'Alert', type: 'Feat', description: '+5 Initiative.' } ]},
        { level: 9, summary: 'Cloudkill', features: [ { name: 'Cloudkill', type: 'Spell', description: 'Poison AOE. Undead are immune to poison.' } ]},
        { level: 10, summary: 'Inured to Undeath', features: [ { name: 'Inured to Undeath', type: 'Passive', description: 'Necrotic resistance. Max HP cannot be reduced.' } ]},
        { level: 11, summary: 'Create Undead', features: [ { name: 'Create Undead', type: 'Spell', description: 'Summon Mummy.' } ]},
        { level: 12, summary: 'Feat', features: [ { name: 'ASI', type: 'Feat', description: '+2 INT (20).' } ]}
    ],
    pros: ['Free high-level spells', 'Action economy king', 'Self-healing'],
    cons: ['Summons clog doorways', 'Evil alignment vibes', 'Setup time']
  },
  {
    id: 'meta-throwzerker',
    name: 'Throwzerker',
    class: ClassName.BARBARIAN,
    subclass: 'Berserker',
    classSplit: '5 Barb / 4 Fighter / 3 Rogue',
    race: 'Dwarf',
    background: 'Outlander',
    role: 'Ranged',
    description: 'Dominate the battlefield from any range with the Throwzerker, the ultimate physical artillery. Combining the Berserker\'s frenzy with the Thief\'s agility, this build hurls weapons like the legendary Nyrulna with terrifying force. Thanks to Tavern Brawler, your throws are frighteningly accurate and hit like trucks, knocking enemies prone and leaving them helpless against the follow-up assault.',
    abilityScores: { STR: 17, DEX: 14, CON: 16, INT: 8, WIS: 10, CHA: 8 },
    keyEquipment: [
      { slot: 'Main Hand', name: 'Nyrulna', rarity: 'Legendary', description: 'Returns when thrown, creates Thunder explosion.', act: 3 },
      { slot: 'Main Hand', name: 'Returning Pike', rarity: 'Uncommon', description: 'Returns to hand automatically.', act: 1 },
      { slot: 'Hands', name: 'Gloves of Uninhibited Kushigo', rarity: 'Rare', description: 'Throwing attacks deal extra 1d4 damage.', act: 1 },
      { slot: 'Ring', name: 'Ring of Flinging', rarity: 'Uncommon', description: 'Throw attacks deal extra 1d4 damage.', act: 1 },
      { slot: 'Body', name: 'Bhaalist Armour', rarity: 'Very Rare', description: 'Pierce Vulnerability aura.', act: 3 },
      { slot: 'Body', name: 'Adamantine Splint', rarity: 'Very Rare', description: 'Crit immunity (if heavy armor prof).', act: 1 }
    ],
    strategyGuide: [
        { name: "Elevation", description: "Always seek high ground. Throwing from above adds weight to the object, increasing damage." },
        { name: "Rage Mode", description: "Enter Frenzy (Bonus Action) to unlock Enraged Throw. Use it to knock enemies Prone." },
        { name: "Enraged Throw", description: "This is your bread and butter. It uses a Bonus Action to throw. With the Thief subclass, you have two Bonus Actions, meaning 2 Enraged Throws + 2 Standard Throws per turn." },
        { name: "Prone Lock", description: "Enraged Throw knocks enemies Prone automatically. Target high-value melee enemies to force them to spend half their movement standing up." },
        { name: "Weapon Management", description: "Ensure you are using a Bound Weapon (Eldritch Knight) or a Returning weapon (Pike/Nyrulna)." }
    ],
    levelingGuide: [
        { level: 1, summary: 'Barbarian Start', features: [
            { name: 'Rage', type: 'Action', description: '+2 Damage, Physical Resistance.' },
            { name: 'Unarmored Defense', type: 'Passive', description: 'AC = 10 + DEX + CON.' }
        ]},
        { level: 2, summary: 'Reckless Attack', features: [
            { name: 'Reckless Attack', type: 'Action', description: 'Advantage on attacks, but enemies have Advantage vs you.' }
        ]},
        { level: 3, summary: 'Subclass: Berserker', features: [
            { name: 'Frenzy', type: 'Action', description: 'Improved Rage.' },
            { name: 'Enraged Throw', type: 'Action', description: 'Bonus Action throw that knocks enemies Prone.' }
        ]},
        { level: 4, summary: 'Feat', features: [
            { name: 'Tavern Brawler', type: 'Feat', description: 'Add STR modifier TWICE to attack and damage rolls.' }
        ]},
        { level: 5, summary: 'Extra Attack', features: [
            { name: 'Extra Attack', type: 'Passive', description: 'Throw twice per action.' }
        ]},
        { level: 6, summary: 'Multiclass: Rogue', features: [
            { name: 'Sneak Attack', type: 'Passive', description: 'Extra damage.' },
            { name: 'Expertise', type: 'Passive', description: 'Athletics (for lifting heavy enemies).' }
        ]},
        { level: 7, summary: 'Rogue Level 2', features: [
            { name: 'Cunning Action', type: 'Action', description: 'Dash to get in range.' }
        ]},
        { level: 8, summary: 'Subclass: Thief', features: [
            { name: 'Fast Hands', type: 'Passive', description: 'Gain second Bonus Action. Now you can Enraged Throw twice per turn.' }
        ]},
        { level: 9, summary: 'Multiclass: Fighter', features: [
            { name: 'Fighting Style: Defense', type: 'Passive', description: '+1 AC.' }
        ]},
        { level: 10, summary: 'Action Surge', features: [
            { name: 'Action Surge', type: 'Action', description: 'Extra Action for 2 more throws.' }
        ]},
        { level: 11, summary: 'Subclass: Eldritch Knight', features: [
            { name: 'Weapon Bond', type: 'Action', description: 'Return any weapon to hand.' }
        ]},
        { level: 12, summary: 'Feat', features: [
            { name: 'Feat: ASI', type: 'Feat', description: '+2 STR (or Alert).' }
        ]}
    ],
    pros: ['High consistent damage', 'Knockdown control', 'Great range'],
    cons: ['Damage falls off if path blocked', 'Nyrulna AOE hits allies', 'Repetitive']
  },
  {
    id: 'meta-light-cleric',
    name: 'Radiant Orb Cleric',
    class: ClassName.CLERIC,
    subclass: 'Light Domain',
    classSplit: '12 Cleric',
    race: 'Human',
    background: 'Acolyte',
    role: 'Support',
    description: 'Illuminate the battlefield and cripple your foes with the Radiant Orb Cleric. This Light Domain specialist transforms into a walking nexus of holy fire, using Spirit Guardians and Radiating Orb gear to stack massive attack penalties on enemies. By simply standing near your adversaries, you render them unable to land a hit, protecting your party with a blinding aura of divine retribution.',
    abilityScores: { STR: 8, DEX: 14, CON: 16, INT: 8, WIS: 17, CHA: 10 },
    keyEquipment: [
      { slot: 'Body', name: 'Luminous Armour', rarity: 'Uncommon', description: 'Radiant damage applies Radiating Orb shockwave.', act: 1 },
      { slot: 'Hands', name: 'Luminous Gloves', rarity: 'Rare', description: 'Radiant damage gives -Attack to target.', act: 2 },
      { slot: 'Ring', name: 'Coruscation Ring', rarity: 'Rare', description: 'Spell damage applies Radiating Orb while illuminated.', act: 2 },
      { slot: 'Shield', name: 'Adamantine Shield', rarity: 'Rare', description: 'Immune to Crits, enemies reel when hitting you.', act: 1 }
    ],
    strategyGuide: [
        { name: "The Lawn Mower", description: "Cast Spirit Guardians (Radiant). Dash into a group of enemies. The Luminous Armour triggers a shockwave, applying -4 To Hit to everyone nearby. Walk to the next group." },
        { name: "Reaction", description: "Use Warding Flare whenever an enemy makes a successful Attack Roll against you or an ally. This imposes Disadvantage, likely causing a miss." },
        { name: "Range", description: "Use Radiance of the Dawn (Channel Divinity) to nuke the entire screen and apply Orbs to everyone." },
        { name: "Stacks", description: "The goal is to get 10 stacks of Radiating Orb on bosses. This gives them -10 to Hit, rendering them harmless." }
    ],
    levelingGuide: [
        { level: 1, summary: 'Subclass: Light', features: [
            { name: 'Warding Flare', type: 'Reaction', description: 'Impose Disadvantage on enemy attacker.' },
            { name: 'Spells', type: 'Spell', description: 'Faerie Fire, Burning Hands (Always Prepared).' }
        ]},
        { level: 2, summary: 'Channel Divinity', features: [
            { name: 'Radiance of the Dawn', type: 'Action', description: 'Massive AOE Radiant damage. Does not hit allies. Clears darkness.' }
        ]},
        { level: 3, summary: 'Level 2 Spells', features: [
            { name: 'Spells', type: 'Spell', description: 'Flaming Sphere, Scorching Ray (Always Prepared).' }
        ]},
        { level: 4, summary: 'Feat', features: [
            { name: 'War Caster', type: 'Feat', description: 'Advantage on Concentration saves. Essential for Spirit Guardians.' }
        ]},
        { level: 5, summary: 'Spirit Guardians', features: [
            { name: 'Spirit Guardians', type: 'Spell', description: 'The core of the build. Radiant damage aura.' },
            { name: 'Fireball', type: 'Spell', description: 'AOE Fire damage.' }
        ]},
        { level: 6, summary: 'Improved Flare', features: [
            { name: 'Improved Warding Flare', type: 'Reaction', description: 'Use Warding Flare to protect allies too.' }
        ]},
        { level: 7, summary: 'Level 4 Spells', features: [
            { name: 'Wall of Fire', type: 'Spell', description: 'Area denial.' }
        ]},
        { level: 8, summary: 'Feat', features: [
            { name: 'Feat: ASI', type: 'Feat', description: '+2 WIS (19 total).' }
        ]},
        { level: 9, summary: 'Level 5 Spells', features: [
            { name: 'Destructive Wave', type: 'Spell', description: 'AOE Thunder/Radiant damage + Prone.' }
        ]},
        { level: 10, summary: 'Divine Intervention', features: [
            { name: 'Divine Intervention', type: 'Action', description: 'One-time miracle. Get the Devotee\'s Mace.' }
        ]},
        { level: 11, summary: 'Level 6 Spells', features: [
            { name: 'Heroes\' Feast', type: 'Spell', description: 'Immune to Poison/Fear + HP boost for party.' }
        ]},
        { level: 12, summary: 'Feat', features: [
            { name: 'Feat: Alert', type: 'Feat', description: '+5 Initiative.' }
        ]}
    ],
    pros: ['Best party defense via debuffs', 'Great AOE', 'Simple to play'],
    cons: ['Low single target damage', 'Requires concentration', 'Gear dependent']
  },
  {
    id: 'meta-fire-sorlock',
    name: 'Fire Machine Gun',
    class: ClassName.SORCERER,
    subclass: 'Draconic Bloodline (Red)',
    classSplit: '11 Sorcerer / 1 Warlock',
    race: 'Tiefling',
    background: 'Noble',
    role: 'Caster',
    description: 'Incinerate your opposition with the Fire Machine Gun Sorlock. This build transforms Scorching Ray into a tool of absolute dominance, using each beam to stack Arcane Acuity to impossible heights. Once your magical potency is maximized, you can quick-cast overwhelming control spells like Command or Hold Person, freezing entire groups of enemies in place to be burned to ash at your leisure.',
    abilityScores: { STR: 8, DEX: 14, CON: 16, INT: 8, WIS: 10, CHA: 17 },
    keyEquipment: [
      { slot: 'Head', name: 'Hat of Fire Acuity', rarity: 'Uncommon', description: 'Fire damage adds +Arcane Acuity (+Spell DC).', act: 2 },
      { slot: 'Staff', name: 'Spellsparkler', rarity: 'Rare', description: 'Lightning charges on spell hit.', act: 1 },
      { slot: 'Main Hand', name: 'Markoheshkir', rarity: 'Legendary', description: 'Free spells and damage boost.', act: 3 },
      { slot: 'Neck', name: 'Spineshudder Amulet', rarity: 'Rare', description: 'Ranged spell attacks apply Reverberation.', act: 2 },
      { slot: 'Ring', name: 'Callous Glow Ring', rarity: 'Uncommon', description: '+2 damage to illuminated targets.', act: 2 }
    ],
    strategyGuide: [
        { name: "Building Acuity", description: "Cast Scorching Ray (Upcast as high as possible) at a target. Each ray counts as a separate hit. 4 rays = +8 Spell Save DC from the Hat." },
        { name: "The Control", description: "Now that your DC is 25+, use Quickened Spell (Metamagic) to cast 'Command: Grovel' or 'Hold Person' as a Bonus Action. It will have a 100% success rate." },
        { name: "Extension", description: "Use Extended Spell Metamagic on 'Command' to make enemies skip 2 turns instead of 1." },
        { name: "Defense", description: "You are squishy. Use Shield spell generously." }
    ],
    levelingGuide: [
        { level: 1, summary: 'Sorcerer Start', features: [
            { name: 'Subclass: Draconic (Red/Gold)', type: 'Passive', description: 'Fire affinity.' },
            { name: 'CON Saves', type: 'Passive', description: 'Proficiency in Constitution saving throws.' },
            { name: 'Shield', type: 'Spell', description: '+5 AC Reaction.' }
        ]},
        { level: 2, summary: 'Metamagic', features: [
            { name: 'Metamagic: Twin Spell', type: 'Passive', description: 'Target two creatures with one spell (Haste).' },
            { name: 'Metamagic: Extended Spell', type: 'Passive', description: 'Double duration of buffs/control.' }
        ]},
        { level: 3, summary: 'Scorching Ray', features: [
            { name: 'Scorching Ray', type: 'Spell', description: 'Fires 3 rays. Hits 3 times for Acuity stacks.' },
            { name: 'Metamagic: Quickened Spell', type: 'Passive', description: 'Cast spells as Bonus Action.' }
        ]},
        { level: 4, summary: 'Feat', features: [
            { name: 'Feat: Alert', type: 'Feat', description: '+5 Initiative. Crucial to CC enemies before they move.' }
        ]},
        { level: 5, summary: 'Level 3 Spells', features: [
            { name: 'Fireball', type: 'Spell', description: 'Classic AOE.' },
            { name: 'Haste', type: 'Spell', description: 'Extra action for you or martial ally.' }
        ]},
        { level: 6, summary: 'Elemental Affinity', features: [
            { name: 'Elemental Affinity', type: 'Passive', description: 'Add CHA modifier to Fire spell damage.' }
        ]},
        { level: 7, summary: 'Level 4 Spells', features: [
            { name: 'Wall of Fire', type: 'Spell', description: 'Massive zone control.' }
        ]},
        { level: 8, summary: 'Feat', features: [
            { name: 'Feat: ASI', type: 'Feat', description: '+2 CHA (19 total).' }
        ]},
        { level: 9, summary: 'Level 5 Spells', features: [
            { name: 'Hold Monster', type: 'Spell', description: 'Paralyze enemies. 100% chance with Acuity.' }
        ]},
        { level: 10, summary: 'Metamagic', features: [
            { name: 'Metamagic: Heightened Spell', type: 'Passive', description: 'Disadvantage on enemy saves (if Acuity is low).' }
        ]},
        { level: 11, summary: 'Level 6 Spells', features: [
            { name: 'Chain Lightning', type: 'Spell', description: '(From Staff) or Globe of Invulnerability.' }
        ]},
        { level: 12, summary: 'Multiclass: Warlock', features: [
            { name: 'Subclass: Fiend', type: 'Passive', description: 'Command spell access.' },
            { name: 'Command', type: 'Spell', description: 'Non-concentration Crowd Control (Halt/Grovel/Drop).' },
            { name: 'Hex', type: 'Spell', description: 'Extra damage per ray.' }
        ]}
    ],
    pros: ['Highest Spell DC possible', 'Great multi-target damage', 'Face of party'],
    cons: ['Burn spell slots fast', 'Squishy', 'Fire immune enemies are tough']
  },
  {
    id: 'meta-pure-warlock',
    name: 'Eldritch Machine Gun',
    class: ClassName.WARLOCK,
    subclass: 'The Great Old One',
    classSplit: '12 Warlock',
    race: 'Half-Elf',
    background: 'Noble',
    role: 'Caster',
    description: 'The ultimate pure caster control build. Using the Potent Robe and Agonizing Blast, your Eldritch Blast hits like a heavy crossbow 3 times per turn. But the real power is "Mortal Reminder" - critical hits cause an AOE Fear explosion, freezing enemies in place. With Spell Sniper and Repelling Blast, you control the battlefield from a distance, pushing enemies into hunger of hadar or off cliffs.',
    abilityScores: { STR: 8, DEX: 14, CON: 16, INT: 8, WIS: 10, CHA: 17 },
    keyEquipment: [
      { slot: 'Staff', name: 'The Spellsparkler', rarity: 'Rare', description: 'Gain Lightning Charges on hit.', act: 1 },
      { slot: 'Body', name: 'Potent Robe', rarity: 'Very Rare', description: '+CHA to Cantrip damage.', act: 2 },
      { slot: 'Neck', name: 'Spineshudder Amulet', rarity: 'Rare', description: 'Reverberation on hit.', act: 2 },
      { slot: 'Main Hand', name: 'Markoheshkir', rarity: 'Legendary', description: 'Lightning charges + Free spells.', act: 3 },
      { slot: 'Finger', name: 'Risky Ring', rarity: 'Rare', description: 'Advantage on all attacks, Disadvantage on saves.', act: 2 },
      { slot: 'Head', name: 'Birthright', rarity: 'Very Rare', description: '+2 CHA.', act: 3 }
    ],
    strategyGuide: [
        { name: "Hex", description: "Apply Hex (Bonus Action) to the target. This adds 1d6 necrotic to every beam." },
        { name: "Blast", description: "Cast Eldritch Blast. You fire 3 beams at level 10. Each beam triggers Hex, Potent Robe, and Agonizing Blast." },
        { name: "Crit Fishing", description: "Use the Risky Ring to get Advantage. You are fishing for Crits to trigger the GOO passive 'Mortal Reminder', which Fears enemies." },
        { name: "Control", description: "Cast Hunger of Hadar (Level 3) or Evard's Black Tentacles. Then use Repelling Blast to push anyone who escapes back into the zone." }
    ],
    levelingGuide: [
        { level: 1, summary: 'Warlock Start', features: [ { name: 'Subclass: GOO', type: 'Passive', description: 'Crit Fear.' } ]},
        { level: 2, summary: 'Invocations', features: [ { name: 'Agonizing Blast', type: 'Passive', description: '+CHA to Dmg.' }, { name: 'Repelling Blast', type: 'Passive', description: 'Push 4.5m.' } ]},
        { level: 3, summary: 'Pact Boon', features: [ { name: 'Pact of the Tome', type: 'Passive', description: 'Get Haste/Call Lightning once per day.' } ]},
        { level: 4, summary: 'Feat', features: [ { name: 'ASI', type: 'Feat', description: '+2 CHA.' } ]},
        { level: 5, summary: 'Deepened Pact', features: [ { name: 'Hunger of Hadar', type: 'Spell', description: 'Best Zone Control.' } ]},
        { level: 6, summary: 'Entropic Ward', features: [ { name: 'Entropic Ward', type: 'Reaction', description: 'Impose Disadvantage on attacker.' } ]},
        { level: 7, summary: 'Invocation', features: [ { name: 'Sculptor of Flesh', type: 'Passive', description: 'Polymorph spell.' } ]},
        { level: 8, summary: 'Feat', features: [ { name: 'Spell Sniper', type: 'Feat', description: 'Crit on 19-20 with spells.' } ]},
        { level: 9, summary: 'Invocation', features: [ { name: 'Minions of Chaos', type: 'Passive', description: 'Summon Elemental.' } ]},
        { level: 10, summary: 'Thought Shield', features: [ { name: 'Thought Shield', type: 'Passive', description: 'Psychic Resistance.' } ]},
        { level: 11, summary: 'Mystic Arcanum', features: [ { name: 'Eyebite', type: 'Spell', description: 'Sleep/Fear/Sicken every turn.' } ]},
        { level: 12, summary: 'Feat', features: [ { name: 'ASI', type: 'Feat', description: '+2 CHA.' } ]}
    ],
    pros: ['Resource efficient', 'Strong CC', 'High consistent DPR'],
    cons: ['Boring rotation', 'Squishy with Risky Ring', 'Few spell slots']
  },
  {
    id: 'meta-storm-sorc',
    name: 'Tempest Nova',
    class: ClassName.CLERIC,
    subclass: 'Tempest Domain',
    classSplit: '10 Sorcerer / 2 Cleric',
    race: 'Blue Dragonborn',
    background: 'Storm Sorcerer',
    role: 'Caster',
    description: 'Harness the destructive fury of the storm with the Tempest Nova build. By mixing Storm Sorcery with the Tempest Domain, you gain the power to maximize thunder and lightning damage at will. Wet your enemies to double the devastation, then channel the wrath of the gods to deliver a single, screen-clearing Chain Lightning that leaves nothing but ozone and ash in its wake, before flying to safety on a gust of wind.',
    abilityScores: { STR: 8, DEX: 14, CON: 16, INT: 8, WIS: 12, CHA: 17 },
    keyEquipment: [
      { slot: 'Staff', name: 'Markoheshkir', rarity: 'Legendary', description: 'Kereska\'s Favor (Lightning) for Chain Lightning.', act: 3 },
      { slot: 'Staff', name: 'Spellsparkler', rarity: 'Rare', description: 'Early game lightning charges.', act: 1 },
      { slot: 'Neck', name: 'Amulet of the Devout', rarity: 'Very Rare', description: '+2 DC and extra Channel Divinity.', act: 3 },
      { slot: 'Hands', name: 'Gloves of Belligerent Skies', rarity: 'Uncommon', description: 'Thunder/Lightning applies Reverberation.', act: 1 },
      { slot: 'Feet', name: 'Watersparkers', rarity: 'Uncommon', description: 'Electrify water surfaces.', act: 1 }
    ],
    strategyGuide: [
        { name: "Preparation", description: "Use a teammate (or yourself) to cast 'Create Water' on a group of enemies. This makes them 'Wet', causing them to take Double Damage from Lightning." },
        { name: "The Nuke", description: "Cast Lightning Bolt or Chain Lightning. When the damage roll prompt appears, use your Reaction 'Destructive Wrath' (Channel Divinity). This makes the spell do maximum damage." },
        { name: "Result", description: "A max roll Chain Lightning deals 80 damage. Doubled by Wet condition = 160 damage to 4 targets." },
        { name: "Flight", description: "After casting, use Tempestuous Magic (Bonus Action) to fly to high ground without provoking attacks." }
    ],
    levelingGuide: [
        { level: 1, summary: 'Sorcerer Start', features: [
            { name: 'Subclass: Storm', type: 'Passive', description: 'Tempestuous Magic (Fly as Bonus Action).' },
            { name: 'CON Saves', type: 'Passive', description: 'Keep concentration.' }
        ]},
        { level: 2, summary: 'Multiclass: Cleric', features: [
            { name: 'Subclass: Tempest', type: 'Passive', description: 'Wrath of the Storm (Reaction damage).' },
            { name: 'Armour', type: 'Passive', description: 'Heavy Armour Proficiency.' }
        ]},
        { level: 3, summary: 'Channel Divinity', features: [
            { name: 'Destructive Wrath', type: 'Action', description: 'Reaction to deal Max Damage on Thunder/Lightning spell.' }
        ]},
        { level: 4, summary: 'Sorcerer Level 2', features: [
            { name: 'Metamagic', type: 'Passive', description: 'Twinned Spell (Double Chromatic Orb/Haste), Extended Spell.' }
        ]},
        { level: 5, summary: 'Sorcerer Level 3', features: [
            { name: 'Quickened Spell', type: 'Passive', description: 'Create Water (Action) + Lightning Spell (Bonus Action).' }
        ]},
        { level: 6, summary: 'Feat', features: [
            { name: 'Feat: ASI', type: 'Feat', description: '+2 CHA.' }
        ]},
        { level: 7, summary: 'Lightning Bolt', features: [
            { name: 'Lightning Bolt', type: 'Spell', description: '8d6 Lightning in a line. Maxed = 48. Wet = 96.' }
        ]},
        { level: 8, summary: 'Heart of the Storm', features: [
            { name: 'Heart of the Storm', type: 'Passive', description: 'AOE damage when casting Thunder/Lightning.' }
        ]},
        { level: 9, summary: 'Level 4 Spells', features: [
            { name: 'Ice Storm', type: 'Spell', description: 'AOE control.' }
        ]},
        { level: 10, summary: 'Feat', features: [
            { name: 'Feat: Alert', type: 'Feat', description: '+5 Initiative.' }
        ]},
        { level: 11, summary: 'Level 5 Spells', features: [
            { name: 'Hold Monster', type: 'Spell', description: 'Paralysis.' }
        ]},
        { level: 12, summary: 'Sorcerer Level 10', features: [
            { name: 'Metamagic: Heightened', type: 'Passive', description: 'Force disadvantage.' },
            { name: 'Chain Lightning', type: 'Spell', description: '(Via Scroll or Staff only, as we are Lvl 10 Sorc).' }
        ]}
    ],
    pros: ['Massive Burst Damage', 'Great Mobility', 'Heavy Armor Proficiency'],
    cons: ['Needs Long Rest often', 'Friendly fire risk', 'Complex resource management']
  },
  {
    id: 'meta-fighter',
    name: 'Battle Master Titan',
    class: ClassName.FIGHTER,
    subclass: 'Battle Master',
    classSplit: '12 Fighter',
    race: 'Githyanki',
    background: 'Soldier',
    role: 'Tank',
    description: 'Embody the essence of martial perfection with the Battle Master Titan. This pure Fighter build eschews magic for raw, unadulterated skill, wielding a Greatsword with three attacks per turn—six with Action Surge. With mastery over the battlefield through maneuvers like Trip and Disarm, and protected by legendary heavy armor, you are an unyielding frontline commander who controls the flow of combat through sheer physical dominance.',
    abilityScores: { STR: 17, DEX: 14, CON: 16, INT: 8, WIS: 10, CHA: 8 },
    keyEquipment: [
      { slot: 'Main Hand', name: 'Balduran\'s Giantslayer', rarity: 'Legendary', description: 'Double STR bonus to damage.', act: 3 },
      { slot: 'Main Hand', name: 'Everburn Blade', rarity: 'Uncommon', description: 'Fire damage early game.', act: 1 },
      { slot: 'Head', name: 'Helm of Balduran', rarity: 'Legendary', description: 'Heal every turn, Immune to Stun/Crit.', act: 3 },
      { slot: 'Body', name: 'Helldusk Armour', rarity: 'Legendary', description: '21 AC, Fly, Fire Resistance.', act: 3 },
      { slot: 'Body', name: 'Adamantine Splint', rarity: 'Very Rare', description: 'Crit immunity.', act: 1 },
      { slot: 'Hands', name: 'Gauntlets of Hill Giant Strength', rarity: 'Very Rare', description: 'Sets STR to 23.', act: 3 }
    ],
    strategyGuide: [
        { name: "Maneuvers", description: "Use Trip Attack first. If the enemy falls, all your other attacks have Advantage. If they are concentrating, use Menacing Attack to Frighten them." },
        { name: "Action Economy", description: "With Polearm Master, you always have a Bonus Action attack. That's 4 attacks per turn at level 11. With Action Surge, that's 7." },
        { name: "Lockdown", description: "Position yourself next to enemy ranged units. If they try to move away, Sentinel stops them. If they attack you, Riposte hits them back." },
        { name: "Giantslayer", description: "Activate Giant Form for extra size and damage before hard fights." }
    ],
    levelingGuide: [
        { level: 1, summary: 'Fighter Start', features: [
            { name: 'Fighting Style: Great Weapon', type: 'Passive', description: 'Reroll 1s and 2s on damage dice.' },
            { name: 'Second Wind', type: 'Action', description: 'Bonus Action heal.' }
        ]},
        { level: 2, summary: 'Action Surge', features: [
            { name: 'Action Surge', type: 'Action', description: 'Gain an extra Action once per Short Rest.' }
        ]},
        { level: 3, summary: 'Subclass: Battle Master', features: [
            { name: 'Maneuvers', type: 'Passive', description: 'Precision Attack, Trip Attack, Riposte.' },
            { name: 'Superiority Dice', type: 'Passive', description: '4d8 added to maneuver damage.' }
        ]},
        { level: 4, summary: 'Feat', features: [
            { name: 'Great Weapon Master', type: 'Feat', description: '-5 Hit / +10 Damage. Bonus action attack on crit/kill.' }
        ]},
        { level: 5, summary: 'Extra Attack', features: [
            { name: 'Extra Attack', type: 'Passive', description: 'Attack twice per action.' }
        ]},
        { level: 6, summary: 'Feat', features: [
            { name: 'Polearm Master (or ASI)', type: 'Feat', description: 'Bonus action attack with butt of weapon (if using Halberd).' }
        ]},
        { level: 7, summary: 'Know Your Enemy', features: [
            { name: 'Maneuvers', type: 'Passive', description: 'Disarming Attack, Menacing Attack.' }
        ]},
        { level: 8, summary: 'Feat', features: [
            { name: 'Feat: Sentinel', type: 'Feat', description: 'Stop enemies from moving when you hit opportunity attack.' }
        ]},
        { level: 9, summary: 'Indomitable', features: [
            { name: 'Indomitable', type: 'Reaction', description: 'Reroll failed saving throw.' }
        ]},
        { level: 10, summary: 'Improved Combat Superiority', features: [
            { name: 'd10 Dice', type: 'Passive', description: 'Superiority dice upgrade to d10.' }
        ]},
        { level: 11, summary: 'Improved Extra Attack', features: [
            { name: 'Extra Attack x2', type: 'Passive', description: 'Attack 3 times per Action (6 with Action Surge, 9 with Haste).' }
        ]},
        { level: 12, summary: 'Feat', features: [
            { name: 'Feat: Alert', type: 'Feat', description: '+5 Initiative.' }
        ]}
    ],
    pros: ['Consistent Resource-less Damage', 'Very durable', 'Short Rest reliance'],
    cons: ['Low mobility without gear', 'Weak mental saves', 'No AOE']
  },
  {
    id: 'meta-archer-fighter',
    name: 'Arcane Archer Tank',
    class: ClassName.FIGHTER,
    subclass: 'Eldritch Knight',
    classSplit: '11 Fighter / 1 War Cleric',
    race: 'Githyanki',
    background: 'Soldier',
    role: 'Ranged',
    description: 'The ultimate tanky archer. By using the Eldritch Knight subclass, you gain access to the Shield spell, making you incredibly hard to hit. Combined with the Titanstring Bow and Hill Giant Strength elixirs, you output massive damage. At Level 11, you attack 3 times per action. War Cleric allows for Bonus Action attacks, letting you fire 7-10 arrows on turn one.',
    abilityScores: { STR: 8, DEX: 17, CON: 15, INT: 14, WIS: 12, CHA: 8 },
    keyEquipment: [
      { slot: 'Ranged', name: 'Titanstring Bow', rarity: 'Rare', description: 'Add STR modifier to damage.', act: 1 },
      { slot: 'Head', name: 'Diadem of Arcane Synergy', rarity: 'Rare', description: 'Add INT to damage after inflicting condition.', act: 1 },
      { slot: 'Finger', name: 'Ring of Arcane Synergy', rarity: 'Uncommon', description: 'Add INT to damage after cantrip.', act: 1 },
      { slot: 'Finger', name: 'Strange Conduit Ring', rarity: 'Rare', description: '+1d4 Psychic damage while concentrating.', act: 1 },
      { slot: 'Body', name: 'Armour of Agility', rarity: 'Very Rare', description: 'Full DEX to AC.', act: 3 }
    ],
    strategyGuide: [
        { name: "Elixirs", description: "Drink Hill Giant Strength elixir. Titanstring Bow adds your STR mod to damage. With 21 STR, that's +5 damage per shot." },
        { name: "Shield Spell", description: "Your AC is already high (20+). Save your Level 1 spell slots for 'Shield' reaction, boosting AC to 25+. You are almost unhittable." },
        { name: "Special Arrows", description: "Use Arrow of Many Targets to clear rooms. Use Arrow of Slaying for bosses." },
        { name: "War Priest", description: "Use War Priest charges (Bonus Action) to get an extra shot after your main action." }
    ],
    levelingGuide: [
        { level: 1, summary: 'Fighter Start', features: [ { name: 'Archery Style', type: 'Passive', description: '+2 Hit.' } ]},
        { level: 2, summary: 'Action Surge', features: [ { name: 'Action Surge', type: 'Action', description: 'Extra Action.' } ]},
        { level: 3, summary: 'Subclass: Eldritch Knight', features: [ { name: 'Shield', type: 'Spell', description: '+5 AC Reaction.' }, { name: 'Longstrider', type: 'Spell', description: 'Movement.' } ]},
        { level: 4, summary: 'Feat', features: [ { name: 'Sharpshooter', type: 'Feat', description: '+10 Dmg / -5 Hit.' } ]},
        { level: 5, summary: 'Extra Attack', features: [ { name: 'Extra Attack', type: 'Passive', description: '2 Attacks.' } ]},
        { level: 6, summary: 'Feat', features: [ { name: 'ASI', type: 'Feat', description: '+2 DEX.' } ]},
        { level: 7, summary: 'War Magic', features: [ { name: 'War Magic', type: 'Passive', description: 'Cantrip -> Bonus Action Attack.' } ]},
        { level: 8, summary: 'Feat', features: [ { name: 'Alert', type: 'Feat', description: '+5 Initiative.' } ]},
        { level: 9, summary: 'Indomitable', features: [ { name: 'Indomitable', type: 'Reaction', description: 'Reroll Save.' } ]},
        { level: 10, summary: 'Eldritch Strike', features: [ { name: 'Eldritch Strike', type: 'Passive', description: 'Disadvantage on saves.' } ]},
        { level: 11, summary: 'Improved Extra Attack', features: [ { name: 'Extra Attack x2', type: 'Passive', description: '3 Attacks per Action.' } ]},
        { level: 12, summary: 'Multiclass: War Cleric', features: [ { name: 'War Priest', type: 'Passive', description: 'Bonus Action Attack.' } ]}
    ],
    pros: ['High AC', 'High Ranged Damage', 'Self-Sufficient'],
    cons: [' reliant on Elixirs', 'Lower burst than Gloomstalker', 'Spell slots only for Shield']
  },
  {
    id: 'meta-lockadin',
    name: 'Oathbreaker Lockadin',
    class: ClassName.PALADIN,
    subclass: 'Oathbreaker',
    classSplit: '7 Paladin / 5 Warlock',
    race: 'Half-Elf',
    background: 'Dark Urge',
    role: 'Melee',
    description: 'Embrace the darkness with the Oathbreaker Lockadin, a melee powerhouse that fuses divine might with eldritch secrets. By binding your weapon with a Pact, you strike with the force of your personality alone. Stacking Paladin and Warlock Extra Attacks allows for a relentless flurry of blows, each empowered by Aura of Hate and Divine Smite, making you a charismatic juggernaut capable of crushing both bodies and spirits.',
    abilityScores: { STR: 10, DEX: 14, CON: 16, INT: 8, WIS: 10, CHA: 17 },
    keyEquipment: [
      { slot: 'Head', name: 'Diadem of Arcane Synergy', rarity: 'Rare', description: 'Add CHA to damage after applying condition.', act: 1 },
      { slot: 'Finger', name: 'Band of the Mystic Scoundrel', rarity: 'Rare', description: 'Cast control spells as bonus action.', act: 3 },
      { slot: 'Main Hand', name: 'Charge-Bound Warhammer', rarity: 'Rare', description: 'Extra damage when bound.', act: 2 },
      { slot: 'Body', name: 'Adamantine Splint', rarity: 'Very Rare', description: 'Damage reduction and crit immunity.', act: 1 }
    ],
    strategyGuide: [
        { name: "Pact Binding", description: "Every morning after Long Rest, use 'Bind Pact Weapon' on your main hand. This makes it use CHA for attack/damage." },
        { name: "Darkness", description: "Cast Darkness on yourself. You have Devil's Sight, so you can see out, but enemies cannot see in. They have Disadvantage to hit you, and you have Advantage to hit them." },
        { name: "Triple Attack", description: "In Tactician/Normal mode, Warlock Extra Attack stacks with Paladin Extra Attack. Attack 3 times." },
        { name: "Smite", description: "Save Warlock Spell slots for Smites first, as they come back on Short Rest. Use Paladin slots for backup." }
    ],
    levelingGuide: [
        { level: 1, summary: 'Paladin Start', features: [
            { name: 'Oath', type: 'Passive', description: 'Vengeance or Devotion (Break it ASAP to become Oathbreaker).' },
            { name: 'Lay on Hands', type: 'Action', description: 'Heal.' }
        ]},
        { level: 2, summary: 'Divine Smite', features: [
            { name: 'Divine Smite', type: 'Action', description: 'Radiant damage on hit.' },
            { name: 'Fighting Style: Defense', type: 'Passive', description: '+1 AC.' }
        ]},
        { level: 3, summary: 'Multiclass: Warlock', features: [
            { name: 'Subclass: Great Old One', type: 'Passive', description: 'Crit frightens enemies.' },
            { name: 'Eldritch Blast', type: 'Cantrip', description: 'Ranged option.' }
        ]},
        { level: 4, summary: 'Invocations', features: [
            { name: 'Devil\'s Sight', type: 'Passive', description: 'See in Magical Darkness.' },
            { name: 'Agonizing Blast', type: 'Passive', description: 'Add CHA to Eldritch Blast.' }
        ]},
        { level: 5, summary: 'Pact Boon', features: [
            { name: 'Pact of the Blade', type: 'Action', description: 'Bind weapon to use CHA for attack/damage.' }
        ]},
        { level: 6, summary: 'Feat', features: [
            { name: 'Feat: ASI', type: 'Feat', description: '+2 CHA (19 total).' }
        ]},
        { level: 7, summary: 'Deepened Pact', features: [
            { name: 'Thirsting Blade', type: 'Passive', description: 'Extra Attack with Pact Weapon.' },
            { name: 'Hunger of Hadar', type: 'Spell', description: 'Best Area Denial spell.' }
        ]},
        { level: 8, summary: 'Return to Paladin', features: [
            { name: 'Immunity', type: 'Passive', description: 'Divine Health (Immune to Disease).' }
        ]},
        { level: 9, summary: 'Feat (Paladin 4)', features: [
            { name: 'Feat: Savage Attacker', type: 'Feat', description: 'Reroll damage dice.' }
        ]},
        { level: 10, summary: 'Extra Attack', features: [
            { name: 'Extra Attack', type: 'Passive', description: 'Stacks with Thirsting Blade (non-Honour mode only) for 3 attacks.' }
        ]},
        { level: 11, summary: 'Aura of Protection', features: [
            { name: 'Aura of Protection', type: 'Passive', description: 'Add CHA modifier to ALL Saving Throws for party.' }
        ]},
        { level: 12, summary: 'Aura of Hate', features: [
            { name: 'Aura of Hate', type: 'Passive', description: 'Add CHA modifier to Melee Damage again.' }
        ]}
    ],
    pros: ['High Burst', 'High Sustained Dmg', 'Face of Party'],
    cons: ['Spell slots run out fast', 'Multiclass comes online late', 'Oath breaking is annoying']
  },
  {
    id: 'meta-ancients-paladin',
    name: 'Green Knight',
    class: ClassName.PALADIN,
    subclass: 'Oath of the Ancients',
    classSplit: '12 Paladin',
    race: 'Wood Elf',
    background: 'Outlander',
    role: 'Tank',
    description: 'The ultimate anti-mage tank. The Oath of Ancients Paladin provides Aura of Warding, halving all spell damage taken by you and your nearby allies. Combined with heavy armor and the ability to heal the entire party with Healing Radiance (Bonus Action), you become an unmovable object that laughs at fireballs and keeps the team fighting through the toughest encounters.',
    abilityScores: { STR: 16, DEX: 10, CON: 14, INT: 8, WIS: 10, CHA: 16 },
    keyEquipment: [
      { slot: 'Main Hand', name: 'Balduran\'s Giantslayer', rarity: 'Legendary', description: 'Massive damage.', act: 3 },
      { slot: 'Main Hand', name: 'Phalar Aluve', rarity: 'Rare', description: 'Early game support weapon.', act: 1 },
      { slot: 'Body', name: 'Armour of Persistence', rarity: 'Very Rare', description: 'Resistance to Physical Damage.', act: 3 },
      { slot: 'Body', name: 'Adamantine Splint', rarity: 'Very Rare', description: 'Mid game crit immunity.', act: 1 },
      { slot: 'Head', name: 'Wapira\'s Crown', rarity: 'Uncommon', description: 'Heal self when healing others.', act: 1 },
      { slot: 'Finger', name: 'The Whispering Promise', rarity: 'Uncommon', description: 'Heals apply Bless.', act: 1 },
      { slot: 'Hands', name: 'The Reviving Hands', rarity: 'Very Rare', description: 'Heals apply Blade Ward.', act: 3 }
    ],
    strategyGuide: [
        { name: "Aura Positioning", description: "Stand near your squishy allies. Aura of Warding (Level 7) halves spell damage for everyone within 3m. This makes Fireball tickle." },
        { name: "Bonus Action Heal", description: "Healing Radiance is a Bonus Action AOE heal. With your gear, it applies Bless and Blade Ward to the whole team every turn." },
        { name: "Smite", description: "Use Divine Smite on crits or dangerous enemies. You have full spell slot progression." },
        { name: "Moonbeam", description: "You have access to Moonbeam. Use it for consistent Radiant damage against high AC enemies." }
    ],
    levelingGuide: [
        { level: 1, summary: 'Paladin Start', features: [ { name: 'Oath of Ancients', type: 'Passive', description: 'Healing Radiance (AOE Heal).' } ]},
        { level: 2, summary: 'Smite', features: [ { name: 'Divine Smite', type: 'Action', description: 'Radiant Dmg.' } ]},
        { level: 3, summary: 'Spells', features: [ { name: 'Ensnaring Strike', type: 'Spell', description: 'Root enemy.' } ]},
        { level: 4, summary: 'Feat', features: [ { name: 'GWM', type: 'Feat', description: '-5 Hit / +10 Dmg.' } ]},
        { level: 5, summary: 'Extra Attack', features: [ { name: 'Misty Step', type: 'Spell', description: 'Teleport.' } ]},
        { level: 6, summary: 'Aura of Protection', features: [ { name: 'Aura of Protection', type: 'Passive', description: '+CHA to Saves.' } ]},
        { level: 7, summary: 'Aura of Warding', features: [ { name: 'Aura of Warding', type: 'Passive', description: 'Resistance to Spell Damage.' } ]},
        { level: 8, summary: 'Feat', features: [ { name: 'ASI', type: 'Feat', description: '+2 STR.' } ]},
        { level: 9, summary: 'Level 3 Spells', features: [ { name: 'Revivify', type: 'Spell', description: 'Resurrect.' } ]},
        { level: 10, summary: 'Aura of Courage', features: [ { name: 'Aura of Courage', type: 'Passive', description: 'No Fear.' } ]},
        { level: 11, summary: 'Improved Smite', features: [ { name: 'Imp Smite', type: 'Passive', description: '+1d8 Radiant on hit.' } ]},
        { level: 12, summary: 'Feat', features: [ { name: 'Savage Attacker', type: 'Feat', description: 'Reroll damage.' } ]}
    ],
    pros: ['Immortal vs Mages', 'Great Support', 'High Damage'],
    cons: ['Low mobility without Misty Step', 'Resource hungry', 'Melee only']
  },
  {
    id: 'meta-moon-druid',
    name: 'Tavern Brawler Moon',
    class: ClassName.DRUID,
    subclass: 'Circle of the Moon',
    classSplit: '12 Druid',
    race: 'Wood Elf',
    background: 'Outlander',
    role: 'Tank',
    description: 'Unleash the beast within as the Tavern Brawler Moon Druid. This build capitalizes on the raw power of Wild Shape, enhanced significantly by the Tavern Brawler feat to ensure your claws and fangs rarely miss. Whether crushing foes as an Owlbear or elemental Myrmidon, you serve as a massive pool of regenerating hit points and elemental fury, controlling the battlefield while shifting forms to adapt to any threat.',
    abilityScores: { STR: 10, DEX: 14, CON: 16, INT: 8, WIS: 17, CHA: 10 },
    keyEquipment: [
      { slot: 'Body', name: 'Armour of Moonbasking', rarity: 'Very Rare', description: '+22 Temp HP when shifting, +2 AC.', act: 3 },
      { slot: 'Head', name: 'Shapeshifter Hat', rarity: 'Rare', description: '+1 Wild Shape Charge.', act: 3 },
      { slot: 'Ring', name: 'Ring of Regeneration', rarity: 'Very Rare', description: 'Heal 1d4 every turn.', act: 3 },
      { slot: 'Feet', name: 'Evasive Shoes', rarity: 'Rare', description: '+1 AC and Acrobatics.', act: 2 },
      { slot: 'Ring', name: 'Caustic Band', rarity: 'Uncommon', description: '+2 Acid damage on hit.', act: 1 }
    ],
    strategyGuide: [
        { name: "Pre-Shift", description: "Cast Longstrider on yourself. Cast a Concentration spell like 'Spike Growth' or 'Wall of Fire' BEFORE you Wild Shape. You can maintain Concentration while shaped." },
        { name: "Owlbear Jump", description: "Use Crushing Flight to jump into a group of enemies. It deals damage and knocks them Prone." },
        { name: "Tanking", description: "Position yourself to block chokepoints. If your Wild Shape HP gets low, drop form (Free Action) and Shift again (Bonus Action) to reset HP to full." },
        { name: "Summons", description: "Before fighting, summon your Dryad, Wood Woad, and Elemental Myrmidon. You are now a 4-man squad." }
    ],
    levelingGuide: [
        { level: 1, summary: 'Druid Start', features: [
            { name: 'Spells', type: 'Spell', description: 'Shillelagh, Speak with Animals, Longstrider.' }
        ]},
        { level: 2, summary: 'Subclass: Moon', features: [
            { name: 'Combat Wild Shape', type: 'Action', description: 'Wild Shape as Bonus Action.' },
            { name: 'Forms', type: 'Spell', description: 'Bear Form (Tanking).' }
        ]},
        { level: 3, summary: 'Level 2 Spells', features: [
            { name: 'Spike Growth', type: 'Spell', description: 'Area control.' }
        ]},
        { level: 4, summary: 'Feat', features: [
            { name: 'Tavern Brawler', type: 'Feat', description: 'Add STR to Attack/Damage in Wild Shape. +1 CON.' }
        ]},
        { level: 5, summary: 'Wild Strike', features: [
            { name: 'Wild Strike', type: 'Passive', description: 'Extra Attack in Wild Shape.' }
        ]},
        { level: 6, summary: 'Owlbear', features: [
            { name: 'Form: Owlbear', type: 'Spell', description: 'High HP, AOE prone jump.' },
            { name: 'Primal Strike', type: 'Passive', description: 'Attacks count as magical.' }
        ]},
        { level: 7, summary: 'Level 4 Spells', features: [
            { name: 'Conjure Woodland Being', type: 'Spell', description: 'Summon Dryad (who summons Wood Woad).' }
        ]},
        { level: 8, summary: 'Feat', features: [
            { name: 'Feat: Alert', type: 'Feat', description: 'Initiative +5. Wild shapes usually have bad DEX.' }
        ]},
        { level: 9, summary: 'Level 5 Spells', features: [
            { name: 'Conjure Elemental', type: 'Spell', description: 'Summon Earth Elemental.' }
        ]},
        { level: 10, summary: 'Myrmidons', features: [
            { name: 'Form: Earth Myrmidon', type: 'Spell', description: '3 Attacks, Teleport, High AC.' },
            { name: 'Improved Wild Strike', type: 'Passive', description: '3 Attacks per action.' }
        ]},
        { level: 11, summary: 'Level 6 Spells', features: [
            { name: 'Heroes\' Feast', type: 'Spell', description: 'Buff party.' }
        ]},
        { level: 12, summary: 'Feat', features: [
            { name: 'Feat: ASI', type: 'Feat', description: '+2 WIS.' }
        ]}
    ],
    pros: ['3 Health Bars', 'Versatile Utility', 'No gear competition'],
    cons: ['Cannot cast in Wild Shape', 'Social interactions hard', 'Large hit box']
  },
  {
    id: 'meta-lore-bard',
    name: 'Lore Control Bard',
    class: ClassName.BARD,
    subclass: 'College of Lore',
    classSplit: '12 Bard',
    race: 'Halfling',
    background: 'Entertainer',
    role: 'Controller',
    description: 'Manipulate the weave of fate itself with the Lore Control Bard. As the ultimate support and disruptor, you use Cutting Words to turn enemy successes into failures and Magical Secrets to steal the most powerful spells from other disciplines. You are the conductor of the battlefield, orchestrating victory by buffing allies, debuffing foes, and locking down dangerous threats with potent enchantments.',
    abilityScores: { STR: 8, DEX: 16, CON: 14, INT: 8, WIS: 10, CHA: 17 },
    keyEquipment: [
      { slot: 'Instrument', name: 'Phalar Aluve', rarity: 'Rare', description: 'Sing/Shriek buffs for whole team.', act: 1 },
      { slot: 'Hands', name: 'Wondrous Gloves', rarity: 'Rare', description: '+1 Bard Inspiration, +1 AC.', act: 1 },
      { slot: 'Head', name: 'Birthright', rarity: 'Very Rare', description: 'Charisma +2 (up to 22).', act: 3 },
      { slot: 'Body', name: 'Potent Robe', rarity: 'Very Rare', description: 'Add CHA modifier to Cantrip damage.', act: 2 },
      { slot: 'Main Hand', name: 'Infernal Rapier', rarity: 'Very Rare', description: 'Uses CHA for attack rolls + Planar Ally.', act: 2 }
    ],
    strategyGuide: [
        { name: "Debuff Reaction", description: "Cutting Words is your strongest feature. Set your Reactions to 'Ask'. Use it when an enemy is about to hit your ally to reduce their attack roll, causing a miss." },
        { name: "Phalar Aluve", description: "Run into the middle of the fight and activate 'Shriek'. This adds 1d4 Thunder damage to EVERY instance of damage your team deals." },
        { name: "Control", description: "Drop Hunger of Hadar or Hypnotic Pattern on a group. Then pick off the stragglers with Vicious Mockery." },
        { name: "Counterspell", description: "You are the primary anti-mage. Save Level 3 slots to Counterspell big enemy nukes." }
    ],
    levelingGuide: [
        { level: 1, summary: 'Bard Start', features: [
            { name: 'Bardic Inspiration', type: 'Action', description: 'Buff ally rolls.' },
            { name: 'Spells', type: 'Spell', description: 'Vicious Mockery, Healing Word, Dissonant Whispers.' }
        ]},
        { level: 2, summary: 'Song of Rest', features: [
            { name: 'Song of Rest', type: 'Action', description: 'Free short rest.' },
            { name: 'Jack of All Trades', type: 'Passive', description: 'Half proficiency in everything.' }
        ]},
        { level: 3, summary: 'Subclass: Lore', features: [
            { name: 'Cutting Words', type: 'Reaction', description: 'Debuff enemy attack/damage/save.' },
            { name: 'Expertise', type: 'Passive', description: 'Persuasion and Sleight of Hand.' }
        ]},
        { level: 4, summary: 'Feat', features: [
            { name: 'Feat: ASI', type: 'Feat', description: '+2 CHA.' }
        ]},
        { level: 5, summary: 'Font of Inspiration', features: [
            { name: 'Font of Inspiration', type: 'Passive', description: 'Inspiration resets on Short Rest.' },
            { name: 'Glyph of Warding', type: 'Spell', description: 'Versatile AOE.' }
        ]},
        { level: 6, summary: 'Magical Secrets', features: [
            { name: 'Counterspell', type: 'Spell', description: 'Reaction to stop magic.' },
            { name: 'Spirit Guardians', type: 'Spell', description: 'Radiant damage aura.' }
        ]},
        { level: 7, summary: 'Level 4 Spells', features: [
            { name: 'Greater Invisibility', type: 'Spell', description: 'Advantage on attacks, Disadvantage to be hit.' }
        ]},
        { level: 8, summary: 'Feat', features: [
            { name: 'Feat: ASI', type: 'Feat', description: '+2 CHA (20 max).' }
        ]},
        { level: 9, summary: 'Level 5 Spells', features: [
            { name: 'Hold Monster', type: 'Spell', description: 'Paralysis.' }
        ]},
        { level: 10, summary: 'Magical Secrets', features: [
            { name: 'Command', type: 'Spell', description: 'Crowd control (Halt/Grovel).' },
            { name: 'Hunger of Hadar', type: 'Spell', description: 'Blindness + Damage area.' },
            { name: 'Expertise', type: 'Passive', description: 'Perception and Acrobatics.' }
        ]},
        { level: 11, summary: 'Level 6 Spells', features: [
            { name: 'Otto\'s Irresistible Dance', type: 'Spell', description: 'Enemy must dance. No save initially.' }
        ]},
        { level: 12, summary: 'Feat', features: [
            { name: 'Feat: Alert', type: 'Feat', description: '+5 Initiative.' }
        ]}
    ],
    pros: ['Controls entire battlefield', 'Passes every speech check', 'Great support'],
    cons: ['Low personal damage', 'Squishy', 'Reaction heavy']
  },
  {
    id: 'meta-spore-druid',
    name: 'Spore Necromancer',
    class: ClassName.DRUID,
    subclass: 'Circle of Spores',
    classSplit: '12 Druid',
    race: 'Drow',
    background: 'Sage',
    role: 'Support',
    description: 'Command the cycle of life and death with the Spore Necromancer. This summoner builds an overwhelming army of undead and fungal thralls to drown enemies in the action economy. Protected by a shield of symbiotic spores and temporary hit points, you lead your legion from the front or back, turning every fallen foe into a new soldier for your relentless march.',
    abilityScores: { STR: 8, DEX: 14, CON: 16, INT: 8, WIS: 17, CHA: 10 },
    keyEquipment: [
      { slot: 'Body', name: 'Sporekeeper Armour', rarity: 'Very Rare', description: 'Spread Bibberbang/Timmask spores.', act: 3 },
      { slot: 'Head', name: 'Circle of Bones', rarity: 'Rare', description: 'Undead allies within 6m have damage resistance.', act: 2 },
      { slot: 'Staff', name: 'Staff of Cherished Necromancy', rarity: 'Very Rare', description: 'Cast Necromancy spells for free.', act: 3 },
      { slot: 'Ring', name: 'Crypt Lord Ring', rarity: 'Very Rare', description: 'Create Undead spell.', act: 3 },
      { slot: 'Staff', name: 'Mourning Frost', rarity: 'Very Rare', description: 'Early game staff.', act: 1 }
    ],
    strategyGuide: [
        { name: "Army Building", description: "Before a fight, cast Animate Dead (IV), Conjure Woodland Being, and Conjure Elemental. You should have 5-6 allies following you." },
        { name: "Symbiotic Entity", description: "Activate this before combat. It gives you 48 Temp HP at level 12. As long as this Temp HP holds, your melee attacks do extra necrotic damage." },
        { name: "Sporekeeper Haste", description: "Use the Sporekeeper Armour to release 'Haste Spores'. Walk your whole team (and summons) through the cloud. Everyone gets Haste without Lethargy." },
        { name: "Reaction", description: "When a humanoid dies, use your Reaction (Fungal Infestation) to instantly raise it as a zombie." }
    ],
    levelingGuide: [
        { level: 1, summary: 'Druid Start', features: [
            { name: 'Spells', type: 'Spell', description: 'Faerie Fire, Entangle.' }
        ]},
        { level: 2, summary: 'Subclass: Spores', features: [
            { name: 'Symbiotic Entity', type: 'Action', description: 'Gain 8 Temp HP. +1d6 Necrotic melee damage.' },
            { name: 'Halo of Spores', type: 'Reaction', description: 'Deal necrotic damage to nearby enemy.' }
        ]},
        { level: 3, summary: 'Level 2 Spells', features: [
            { name: 'Spike Growth', type: 'Spell', description: 'Best early game control.' }
        ]},
        { level: 4, summary: 'Feat', features: [
            { name: 'War Caster', type: 'Feat', description: 'Advantage on Concentration.' }
        ]},
        { level: 5, summary: 'Animate Dead', features: [
            { name: 'Animate Dead', type: 'Spell', description: 'Raise Zombie/Skeleton.' }
        ]},
        { level: 6, summary: 'Fungal Infestation', features: [
            { name: 'Fungal Infestation', type: 'Reaction', description: 'Raise zombie from corpse (4 charges). No spell slot needed.' }
        ]},
        { level: 7, summary: 'Summons', features: [
            { name: 'Conjure Woodland Being', type: 'Spell', description: 'Summon Dryad.' }
        ]},
        { level: 8, summary: 'Feat', features: [
            { name: 'Feat: ASI', type: 'Feat', description: '+2 WIS.' }
        ]},
        { level: 9, summary: 'Conjure Elemental', features: [
            { name: 'Conjure Elemental', type: 'Spell', description: 'Earth Elemental.' }
        ]},
        { level: 10, summary: 'Spreading Spores', features: [
            { name: 'Spreading Spores', type: 'Bonus Action', description: 'Create AOE spore cloud.' }
        ]},
        { level: 11, summary: 'Level 6 Spells', features: [
            { name: 'Heroes\' Feast', type: 'Spell', description: 'Buff Army.' }
        ]},
        { level: 12, summary: 'Feat', features: [
            { name: 'Feat: Alert', type: 'Feat', description: '+5 Initiative.' }
        ]}
    ],
    pros: ['Massive Army', 'Very Tanky (Temp HP)', 'Good Area Denial'],
    cons: ['Combat turns take forever', 'Summons get stuck in doors', 'NPCs scared of summons']
  },
  {
    id: 'meta-life-cleric',
    name: 'The Immortal Healer',
    class: ClassName.CLERIC,
    subclass: 'Life Domain',
    classSplit: '12 Cleric',
    race: 'Gold Dwarf',
    background: 'Acolyte',
    role: 'Support',
    description: 'Become the unbreakable anchor of your party with the Immortal Healer. This Life Domain Cleric build goes beyond simple restoration, turning every heal into a massive tactical advantage. By equipping gear that grants resistance and accuracy buffs on every heal, you ensure that your team is not only healthy but significantly tougher and deadlier, making a full party wipe a virtual impossibility.',
    abilityScores: { STR: 10, DEX: 14, CON: 16, INT: 8, WIS: 17, CHA: 8 },
    keyEquipment: [
      { slot: 'Hands', name: 'The Reviving Hands', rarity: 'Very Rare', description: 'Healed creatures gain Blade Ward (Resistance).', act: 3 },
      { slot: 'Ring', name: 'The Whispering Promise', rarity: 'Uncommon', description: 'Healed creatures gain Bless (+1d4 hit/save).', act: 1 },
      { slot: 'Head', name: 'Wapira\'s Crown', rarity: 'Uncommon', description: 'When you heal others, heal yourself 1d6.', act: 1 },
      { slot: 'Feet', name: 'Boots of Aid and Comfort', rarity: 'Uncommon', description: 'Healed creatures gain +3 Temp HP.', act: 1 },
      { slot: 'Ring', name: 'Ring of Salving', rarity: 'Uncommon', description: 'Add +2 to all healing.', act: 1 }
    ],
    strategyGuide: [
        { name: "The Buff Routine", description: "Use 'Mass Healing Word' (Bonus Action) at the start of combat. Even if allies are full HP, this triggers your gear: everyone gains Blade Ward (Phys Resist) and Bless (+1d4 Hit) for 2 turns." },
        { name: "Preserve Life", description: "Save your Channel Divinity for when the party is critically low. It heals significantly more than spells and is a huge AOE." },
        { name: "Spirit Guardians", description: "Just because you are a healer doesn't mean you can't kill. Keep Spirit Guardians up to deter melee attackers from reaching your backline." },
        { name: "Heroes' Feast", description: "Cast this every morning. It makes the party immune to Poison and Frightened, and increases max HP by 12." }
    ],
    levelingGuide: [
        { level: 1, summary: 'Subclass: Life', features: [
            { name: 'Disciple of Life', type: 'Passive', description: 'Healing spells cure extra HP equal to 2 + Spell Level.' },
            { name: 'Heavy Armour', type: 'Passive', description: 'Proficiency in Heavy Armour.' }
        ]},
        { level: 2, summary: 'Channel Divinity', features: [
            { name: 'Preserve Life', type: 'Action', description: 'Massive AOE heal for the whole party. Recharges on Short Rest.' }
        ]},
        { level: 3, summary: 'Level 2 Spells', features: [
            { name: 'Aid', type: 'Spell', description: 'Increase max HP of whole party. Lasts all day.' },
            { name: 'Spiritual Weapon', type: 'Spell', description: 'Bonus action summon that fights for you.' }
        ]},
        { level: 4, summary: 'Feat', features: [
            { name: 'War Caster', type: 'Feat', description: 'Advantage on Concentration (for Spirit Guardians).' }
        ]},
        { level: 5, summary: 'Level 3 Spells', features: [
            { name: 'Revivify', type: 'Spell', description: 'Bring back dead allies. Always prepared.' },
            { name: 'Mass Healing Word', type: 'Spell', description: 'Bonus Action AOE heal. Triggers Bless/Blade Ward on EVERYONE.' }
        ]},
        { level: 6, summary: 'Blessed Healer', features: [
            { name: 'Blessed Healer', type: 'Passive', description: 'When you heal others, you heal yourself.' }
        ]},
        { level: 7, summary: 'Level 4 Spells', features: [
            { name: 'Death Ward', type: 'Spell', description: 'Target drops to 1 HP instead of dying.' }
        ]},
        { level: 8, summary: 'Feat', features: [
            { name: 'Feat: ASI', type: 'Feat', description: '+2 WIS (19 total).' }
        ]},
        { level: 9, summary: 'Level 5 Spells', features: [
            { name: 'Mass Cure Wounds', type: 'Spell', description: 'Big AOE healing.' }
        ]},
        { level: 10, summary: 'Divine Intervention', features: [
            { name: 'Divine Intervention', type: 'Action', description: 'One-time miracle.' }
        ]},
        { level: 11, summary: 'Level 6 Spells', features: [
            { name: 'Heal', type: 'Spell', description: 'Heal 70 HP and cure Blind/Disease.' }
        ]},
        { level: 12, summary: 'Feat', features: [
            { name: 'Feat: Alert', type: 'Feat', description: '+5 Initiative.' }
        ]}
    ],
    pros: ['Impossible to die', 'Massive buffs', 'Good tank'],
    cons: ['Low damage output', 'Passive playstyle', 'Reaction competition']
  },
  {
    id: 'meta-magic-missile',
    name: 'Force Gatling Gun',
    class: ClassName.WIZARD,
    subclass: 'Evocation School',
    classSplit: '10 Wizard / 2 Fighter',
    race: 'Githyanki',
    background: 'Sage',
    role: 'Caster',
    description: 'Unleash a barrage of unerring destruction with the Force Gatling Gun. Focusing entirely on Magic Missile, this Evocation Wizard build turns the simplest spell into a boss-killer. By stacking damage riders onto every individual dart and utilizing Action Surge, you can fire dozens of unblockable force projectiles in a single turn, stripping away health bars with mathematical precision and zero chance of failure.',
    abilityScores: { STR: 8, DEX: 14, CON: 14, INT: 17, WIS: 10, CHA: 10 },
    keyEquipment: [
      { slot: 'Neck', name: 'Psychic Spark', rarity: 'Rare', description: 'Grants one extra dart per Magic Missile cast.', act: 1 },
      { slot: 'Hands', name: 'Spellmight Gloves', rarity: 'Very Rare', description: '-5 to hit for +1d8 damage. Magic Missile ignores the penalty!', act: 3 },
      { slot: 'Main Hand', name: 'Phalar Aluve', rarity: 'Rare', description: 'Shriek aura adds 1d4 Thunder to every dart.', act: 1 },
      { slot: 'Ring', name: 'Callous Glow Ring', rarity: 'Uncommon', description: '+2 Damage per dart.', act: 2 },
      { slot: 'Main Hand', name: 'Markoheshkir', rarity: 'Legendary', description: 'Lightning charges add +1 damage per dart.', act: 3 },
      { slot: 'Staff', name: 'The Spellsparkler', rarity: 'Rare', description: 'Early game damage rider.', act: 1 }
    ],
    strategyGuide: [
        { name: "Phalar Aluve", description: "Activate 'Shriek' and stand near the target. This adds 1d4 Thunder damage to EVERY missile. If you fire 7 missiles, that's 7d4 extra damage." },
        { name: "Spellmight", description: "Enable Spellmight toggle. Magic Missile does not roll to hit, so you get the +1d8 damage per dart with zero downside." },
        { name: "Empowered Evocation", description: "At Wizard level 10, add your INT modifier (+5) to damage. This applies to EVERY dart." },
        { name: "The Barrage", description: "Cast Magic Missile (Level 6). Action Surge. Cast Magic Missile (Level 5). That is roughly 15-20 darts in one turn, dealing 30-40 damage EACH." }
    ],
    levelingGuide: [
        { level: 1, summary: 'Wizard Start', features: [
            { name: 'Magic Missile', type: 'Spell', description: '1d4+1 Force damage. Hits 100% of the time.' },
            { name: 'Shield', type: 'Spell', description: 'Reaction +5 AC.' }
        ]},
        { level: 2, summary: 'Subclass: Evocation', features: [
            { name: 'Sculpt Spells', type: 'Passive', description: 'Allies take no damage from your Fireballs.' }
        ]},
        { level: 3, summary: 'Level 2 Spells', features: [
            { name: 'Misty Step', type: 'Spell', description: 'Mobility.' }
        ]},
        { level: 4, summary: 'Feat', features: [
            { name: 'Feat: ASI', type: 'Feat', description: '+2 INT.' }
        ]},
        { level: 5, summary: 'Level 3 Spells', features: [
            { name: 'Fireball', type: 'Spell', description: 'AOE backup.' },
            { name: 'Counterspell', type: 'Spell', description: 'Defense.' }
        ]},
        { level: 6, summary: 'Potent Cantrip', features: [
            { name: 'Potent Cantrip', type: 'Passive', description: 'Enemies take half damage on cantrip saves.' }
        ]},
        { level: 7, summary: 'Level 4 Spells', features: [
            { name: 'Wall of Fire', type: 'Spell', description: 'Control.' }
        ]},
        { level: 8, summary: 'Feat', features: [
            { name: 'Feat: ASI', type: 'Feat', description: '+2 INT (Max 20).' }
        ]},
        { level: 9, summary: 'Level 5 Spells', features: [
            { name: 'Artistry of War', type: 'Spell', description: 'Like Magic Missile but deals 2d6+6 Force per dart. Found in Act 3.' }
        ]},
        { level: 10, summary: 'Empowered Evocation', features: [
            { name: 'Empowered Evocation', type: 'Passive', description: 'Add INT modifier (+5) to damage rolls of Evocation spells. Applies to EACH Magic Missile dart.' }
        ]},
        { level: 11, summary: 'Multiclass: Fighter', features: [
            { name: 'Defense', type: 'Passive', description: '+1 AC.' }
        ]},
        { level: 12, summary: 'Action Surge', features: [
            { name: 'Action Surge', type: 'Action', description: 'Extra Action to cast another barrage of missiles.' }
        ]}
    ],
    pros: ['Guaranteed Hit', 'Insane single target damage', 'No resource setup needed'],
    cons: ['Boring rotation', 'Shield spell counters you', 'Spell slot hungry']
  },
  {
    id: 'meta-tiger-barb',
    name: 'Bleed Tiger Barbarian',
    class: ClassName.BARBARIAN,
    subclass: 'Wildheart',
    classSplit: '12 Barbarian',
    race: 'Half-Orc',
    background: 'Outlander',
    role: 'Controller',
    description: 'Tear through enemy ranks with the Bleed Tiger Barbarian, a master of crowd control and area damage. Using the Tiger Heart\'s cleaving strikes, you inflict heavy bleeding on multiple foes at once. Combined with the Wolverine Aspect, your bleeding victims are maimed and rooted in place. If they fall prone, they are helpless to stand, locked in a brutal cycle of torment from which there is no escape.',
    abilityScores: { STR: 17, DEX: 14, CON: 16, INT: 8, WIS: 10, CHA: 8 },
    keyEquipment: [
      { slot: 'Neck', name: 'Amulet of Bhaal', rarity: 'Very Rare', description: 'Inflicts Bleed on enemies with full HP.', act: 3 },
      { slot: 'Body', name: 'Bonespike Garb', rarity: 'Very Rare', description: '15 Temp HP when you Rage. Reduce damage by 2.', act: 3 },
      { slot: 'Head', name: 'Helmet of Grit', rarity: 'Very Rare', description: 'Extra Bonus Action when <50% HP.', act: 3 },
      { slot: 'Feet', name: 'Boots of Stormy Clamour', rarity: 'Uncommon', description: 'Inflict Reverberation (Prone) when inflicting a condition (Bleed).', act: 1 },
      { slot: 'Weapon', name: 'Balduran\'s Giantslayer', rarity: 'Legendary', description: 'Giant Form for bigger cleave AOE.', act: 3 },
      { slot: 'Weapon', name: 'The Skinburster', rarity: 'Rare', description: 'Defensive Halberd.', act: 1 }
    ],
    strategyGuide: [
        { name: "Tiger's Bloodlust", description: "This is your main attack. It hits up to 3 enemies in a cone. It deals half damage, but it ALWAYS bleeds. Use this instead of normal attacks against groups." },
        { name: "The Maim Lock", description: "Wolverine Aspect makes Bleeding enemies Maimed (Movement = 0). If you also knock them Prone (Reverberation boots), they cannot stand up because standing costs movement. They skip their turn." },
        { name: "Bhaal Amulet", description: "Use this to ensure the first hit bleeds even if they save against the Tiger effect. Important for bosses." },
        { name: "Tanking", description: "You have resistance to physical damage and high HP. Don't be afraid to group enemies up on yourself." }
    ],
    levelingGuide: [
        { level: 1, summary: 'Barbarian Start', features: [
            { name: 'Rage', type: 'Action', description: '+2 Damage.' }
        ]},
        { level: 2, summary: 'Reckless Attack', features: [
            { name: 'Reckless Attack', type: 'Action', description: 'Advantage on attacks.' }
        ]},
        { level: 3, summary: 'Subclass: Wildheart', features: [
            { name: 'Tiger Heart', type: 'Passive', description: 'Unlocks Tiger\'s Bloodlust (Cleave).' },
            { name: 'Tiger\'s Bloodlust', type: 'Action', description: 'Attack 3 enemies at once. Deals half damage but causes Bleed.' }
        ]},
        { level: 4, summary: 'Feat', features: [
            { name: 'Great Weapon Master', type: 'Feat', description: '-5 Hit / +10 Damage.' }
        ]},
        { level: 5, summary: 'Extra Attack', features: [
            { name: 'Extra Attack', type: 'Passive', description: 'Use Tiger\'s Bloodlust twice per turn.' }
        ]},
        { level: 6, summary: 'Animal Aspect', features: [
            { name: 'Aspect of the Wolverine', type: 'Passive', description: 'When you attack a Bleeding/Poisoned target, you MAIM them (Speed = 0).' }
        ]},
        { level: 7, summary: 'Feral Instinct', features: [
            { name: 'Initiative', type: 'Passive', description: '+3 to Initiative.' }
        ]},
        { level: 8, summary: 'Feat', features: [
            { name: 'Feat: ASI', type: 'Feat', description: '+2 STR.' }
        ]},
        { level: 9, summary: 'Brutal Critical', features: [
            { name: 'Brutal Critical', type: 'Passive', description: '+1 weapon die on crit.' }
        ]},
        { level: 10, summary: 'Second Aspect', features: [
            { name: 'Aspect of the Tiger', type: 'Passive', description: 'Add STR modifier to attack rolls against Bleeding targets.' }
        ]},
        { level: 11, summary: 'Relentless Rage', features: [
            { name: 'Relentless Rage', type: 'Passive', description: 'Don\'t die at 0 HP.' }
        ]},
        { level: 12, summary: 'Feat', features: [
            { name: 'Feat: Savage Attacker', type: 'Feat', description: 'Reroll damage dice.' }
        ]}
    ],
    pros: ['Hits 3 targets per swing', 'Locks enemies in place', 'Infinite Advantage'],
    cons: ['Halved damage on cleave', 'Bleed immune enemies exist', 'Melee only']
  },
  {
    id: 'meta-crit-rogue',
    name: 'Crit Fisher',
    class: ClassName.ROGUE,
    subclass: 'Thief',
    classSplit: '8 Fighter / 4 Rogue',
    race: 'Half-Orc',
    background: 'Outlander',
    role: 'Melee',
    description: 'Simplicity perfection. This build stacks every "Critical Hit Range Reduction" item in the game to achieve a Critical Hit on a dice roll of 15 or higher. Dual-wielding heavy hitting weapons and utilizing the Thief\'s extra bonus action, you strike 4 times per turn (7 with Action Surge), with a 50% chance to Crit on every swing. No spells, no setup, just pure, unadulterated violence.',
    abilityScores: { STR: 8, DEX: 17, CON: 16, INT: 8, WIS: 14, CHA: 10 },
    keyEquipment: [
      { slot: 'Head', name: 'Sarevok\'s Horned Helmet', rarity: 'Very Rare', description: '-1 Crit Threshold.', act: 3 },
      { slot: 'Body', name: 'Bhaalist Armour', rarity: 'Very Rare', description: 'Vulnerability to Piercing.', act: 3 },
      { slot: 'Main Hand', name: 'Bloodthirst', rarity: 'Legendary', description: '-1 Crit Threshold.', act: 3 },
      { slot: 'Off Hand', name: 'Knife of the Undermountain King', rarity: 'Rare', description: '-1 Crit Threshold.', act: 1 },
      { slot: 'Ranged', name: 'The Dead Shot', rarity: 'Very Rare', description: '-1 Crit Threshold.', act: 3 },
      { slot: 'Cloak', name: 'Shade-Slayer Cloak', rarity: 'Very Rare', description: '-1 Crit Threshold while hiding.', act: 3 }
    ],
    strategyGuide: [
        { name: "Gear Stacking", description: "Champion (-1), Sarevok Helm (-1), Dead Shot (-1), Bloodthirst (-1), Undermountain King (-1). Total -5. You crit on 15+." },
        { name: "Advantage", description: "Use the Risky Ring or Trip Attack to get Advantage. With Advantage and a 15-20 crit range, you have a ~51% chance to crit on every attack." },
        { name: "Vulnerability", description: "Bhaalist Armour doubles all Piercing Damage. You are doing effectively 4x damage on every crit." },
        { name: "Bonus Actions", description: "Thief gives 2 Bonus Actions. Use them for Off-Hand attacks. You have 4 attacks per turn consistently." }
    ],
    levelingGuide: [
        { level: 1, summary: 'Fighter Start', features: [ { name: 'Two-Weapon Fighting', type: 'Passive', description: 'Add DEX to offhand dmg.' } ]},
        { level: 2, summary: 'Action Surge', features: [ { name: 'Action Surge', type: 'Action', description: 'Extra Action.' } ]},
        { level: 3, summary: 'Subclass: Champion', features: [ { name: 'Improved Critical', type: 'Passive', description: 'Crit on 19.' } ]},
        { level: 4, summary: 'Feat', features: [ { name: 'Dual Wielder', type: 'Feat', description: '+1 AC.' } ]},
        { level: 5, summary: 'Extra Attack', features: [ { name: 'Extra Attack', type: 'Passive', description: '2 Main hand attacks.' } ]},
        { level: 6, summary: 'Multiclass: Rogue', features: [ { name: 'Sneak Attack', type: 'Passive', description: '+1d6 Dmg.' } ]},
        { level: 7, summary: 'Cunning Action', features: [ { name: 'Cunning Action', type: 'Bonus Action', description: 'Dash/Hide.' } ]},
        { level: 8, summary: 'Subclass: Thief', features: [ { name: 'Fast Hands', type: 'Passive', description: 'Extra Bonus Action (2 Offhand attacks).' } ]},
        { level: 9, summary: 'Feat', features: [ { name: 'ASI', type: 'Feat', description: '+2 DEX.' } ]},
        { level: 10, summary: 'Fighter Level 6', features: [ { name: 'Feat', type: 'Feat', description: 'Savage Attacker.' } ]},
        { level: 11, summary: 'Fighter Level 7', features: [ { name: 'Jump', type: 'Passive', description: 'Increased jump.' } ]},
        { level: 12, summary: 'Fighter Level 8', features: [ { name: 'Feat', type: 'Feat', description: 'Alert.' } ]}
    ],
    pros: ['Simple to play', 'Crits feels good', 'High mobility'],
    cons: ['Needs specific Act 3 gear to peak', 'Melee only', 'No utility']
  }
];
