import { WikiData } from '../types';

export const STATIC_WIKI_DATA: Record<string, WikiData> = {
  // --- CLASSES LORE ---
  "barbarian": {
    name: "Barbarian",
    category: "Class",
    description: "A fierce warrior of primitive background who can enter a battle rage.",
    stats: ["Hit Die: d12", "Primary Stat: Strength", "Saves: STR & CON"],
    acquisition: "Class selection.",
    strategy: "Use Rage early to tank damage and deal more. Reckless Attack gives you Advantage but makes you easier to hit.",
    lore: "Barbarians are defined by their rage: unbridled, unquenchable, and unthinking fury. More than a mere emotion, their anger is the wildfire that burns in their veins, making them resilient to blows that would fell a lesser warrior. Whether fueled by a spirit totem, a bloodlust for violence, or the chaotic magic of the wild magic, a barbarian never fights alone—they fight with the weight of their primal instincts crashing down upon their foes."
  },
  "bard": {
    name: "Bard",
    category: "Class",
    description: "An inspiring magician whose power echoes the music of creation.",
    stats: ["Hit Die: d8", "Primary Stat: Charisma", "Saves: DEX & CHA"],
    acquisition: "Class selection.",
    strategy: "Use Bardic Inspiration to buff allies. Crowd control is your forte—hypnotize enemies so your team can crit them.",
    lore: "The Bard knows that music is more than just sound—it is the very fabric of the Weave. They are the keepers of history, the tellers of tales, and the weavers of magic through song and speech. A Bard does not just witness the world; they shape it with their words, turning the tide of battle with a cutting insult or lifting the spirits of the broken with a hero's ballad. In their hands, a lute is as deadly as a sword."
  },
  "cleric": {
    name: "Cleric",
    category: "Class",
    description: "A priestly champion who wields divine magic in service of a higher power.",
    stats: ["Hit Die: d8", "Primary Stat: Wisdom", "Saves: WIS & CHA"],
    acquisition: "Class selection.",
    strategy: "You are the anchor. Bless your team, heal the wounded, and use Spirit Guardians to control the battlefield.",
    lore: "Clerics are intermediaries between the mortal world and the distant planes of the gods. As varied as the gods they serve, Clerics strive to embody the handiwork of their deities. No ordinary priest, a Cleric is imbued with divine magic, acting as a conduit for holy (or unholy) power. Whether they serve a god of life, light, tempest, or trickery, their faith is their shield and their conviction is their weapon."
  },
  "druid": {
    name: "Druid",
    category: "Class",
    description: "A priest of the Old Faith, wielding the powers of nature and adopting animal forms.",
    stats: ["Hit Die: d8", "Primary Stat: Wisdom", "Saves: INT & WIS"],
    acquisition: "Class selection.",
    strategy: "Wild Shape gives you a second health bar. Use concentration spells like Spike Growth before transforming.",
    lore: "Druids revere nature above all, gaining their spells and other magical powers either from the force of nature itself or from a nature deity. Many Druids pursue a mystic spirituality of transcendent union with nature rather than devotion to a divine entity. The Druids of the Realms are the protectors of the balance, shifting from humanoid to beast to element, reminding civilization that the wild is never truly tamed."
  },
  "fighter": {
    name: "Fighter",
    category: "Class",
    description: "A master of martial combat, skilled with a variety of weapons and armor.",
    stats: ["Hit Die: d10", "Primary Stat: Strength or Dexterity", "Saves: STR & CON"],
    acquisition: "Class selection.",
    strategy: "Action Surge is the best ability in the game. Use it to delete high-priority targets on turn one.",
    lore: "Fighters share an unparalleled mastery with weapons and armor, and a thorough knowledge of the skills of combat. They are well-acquainted with death, both meting it out and staring it in the face. Unlike other classes that rely on magic or trickery, the Fighter relies on discipline, training, and raw physical prowess. From the grimy mercenary to the chivalrous knight, they are the backbone of any adventuring party."
  },
  "monk": {
    name: "Monk",
    category: "Class",
    description: "A master of martial arts, harnessing the power of the body in pursuit of physical and spiritual perfection.",
    stats: ["Hit Die: d8", "Primary Stat: Dexterity & Wisdom", "Saves: STR & DEX"],
    acquisition: "Class selection.",
    strategy: "Mobility is key. Stun priority targets with Stunning Strike and use Flurry of Blows for damage.",
    lore: "Monks study the magical energy that flows through their bodies. Whether channeled as a striking display of combat prowess or a subtler focus of defensive ability and speed, this energy infuses all that a monk does. They reject the protection of heavy armor and the reach of heavy weapons, trusting instead in the speed of their fists and the strength of their ki to shatter stone and steel alike."
  },
  "paladin": {
    name: "Paladin",
    category: "Class",
    description: "A holy warrior bound to a sacred oath.",
    stats: ["Hit Die: d10", "Primary Stat: Strength & Charisma", "Saves: WIS & CHA"],
    acquisition: "Class selection.",
    strategy: "Save your spell slots for Divine Smite on critical hits. Stay near allies to share your Auras.",
    lore: "A Paladin swears to uphold justice and righteousness, standing with the good things of the world against the encroaching darkness. Different Paladins focus on various aspects of the cause of righteousness, but all are bound by the oaths that grant them power to do their sacred work. To break an oath is to lose one's power—or worse, to become an Oathbreaker, fueled by darkness and betrayal."
  },
  "ranger": {
    name: "Ranger",
    category: "Class",
    description: "A warrior who combats threats on the edges of civilization.",
    stats: ["Hit Die: d10", "Primary Stat: Dexterity & Wisdom", "Saves: STR & DEX"],
    acquisition: "Class selection.",
    strategy: "Mark targets with Hunter's Mark. Use high ground and stealth to pick off enemies before they reach you.",
    lore: "Far from the bustle of cities and towns, past the hedges that shelter the most distant farms from the terrors of the wild, amid the dense-packed trees of trackless forests and across wide and empty plains, Rangers keep their unending watch. They learn to track their quarry as a predator does, moving through the shadows and underbrush as easily as a man walks through an open field."
  },
  "rogue": {
    name: "Rogue",
    category: "Class",
    description: "A scoundrel who uses stealth and trickery to overcome obstacles and enemies.",
    stats: ["Hit Die: d8", "Primary Stat: Dexterity", "Saves: DEX & INT"],
    acquisition: "Class selection.",
    strategy: "Always seek Advantage or an ally near your target to trigger Sneak Attack. Cunning Action is your best survival tool.",
    lore: "Rogues rely on skill, stealth, and their foes' vulnerabilities to get the upper hand in any situation. They have a knack for finding the solution to just about any problem, demonstrating a resourcefulness and versatility that is the envy of many. Whether a thief, an assassin, or a swashbuckler, a Rogue fights on their own terms, often ending a battle before the enemy even knows it has begun."
  },
  "sorcerer": {
    name: "Sorcerer",
    category: "Class",
    description: "A spellcaster who draws on inherent magic from a gift or bloodline.",
    stats: ["Hit Die: d6", "Primary Stat: Charisma", "Saves: CON & CHA"],
    acquisition: "Class selection.",
    strategy: "Metamagic breaks the rules of magic. Twin Spell Haste on two allies, or Quicken Spell to cast twice in a turn.",
    lore: "Sorcerers carry a magical birthright conferred upon them by an exotic bloodline, some otherworldly influence, or exposure to unknown cosmic forces. One can't study to be a sorcerer any more than one can study to be a dragon. Magic is in their blood, a chaotic and powerful force that they must learn to control lest it consume them. They are living conduits of the Weave."
  },
  "warlock": {
    name: "Warlock",
    category: "Class",
    description: "A practitioner of magic who has struck a bargain with an otherwordly patron.",
    stats: ["Hit Die: d8", "Primary Stat: Charisma", "Saves: WIS & CHA"],
    acquisition: "Class selection.",
    strategy: "Eldritch Blast is the best cantrip in the game. Short Rest often to regain your max-level spell slots.",
    lore: "Warlocks are seekers of the knowledge that lies hidden in the fabric of the multiverse. Through pacts made with mysterious beings of supernatural power, warlocks unlock magical effects both subtle and spectacular. Drawing on the ancient knowledge of beings such as fey nobles, demons, devils, hags, and alien entities of the Far Realm, warlocks piece together arcane secrets to bolster their own power."
  },
  "wizard": {
    name: "Wizard",
    category: "Class",
    description: "A scholarly magic-user capable of manipulating the structures of reality.",
    stats: ["Hit Die: d6", "Primary Stat: Intelligence", "Saves: INT & WIS"],
    acquisition: "Class selection.",
    strategy: "You are the swiss-army knife of magic. Scribe scrolls to learn every spell possible. Control the battlefield.",
    lore: "Wizards are supreme magic-users, defined and united as a class by the spells they cast. Drawing on the subtle weave of magic that permeates the cosmos, wizards cast spells of explosive fire, arcing lightning, subtle deception, and brute-force mind control. Their magic is not a gift, but a science—learned through years of obsessive study, research, and practice."
  },

  // --- RACES LORE ---
  "human": {
    name: "Human",
    category: "Race",
    description: "The most common face in Faerûn, known for their tenacity, creativity, and endless capacity for growth.",
    stats: ["Civil Militia", "Human Versatility"],
    acquisition: "Character Creation",
    strategy: "Great for casters who want shield proficiency or carrying capacity.",
    lore: "Humans are the innovators, the achievers, and the pioneers of the worlds. Though they live short lives compared to dwarves or elves, their capacity for adaptation is unmatched. They build mighty empires, explore the furthest reaches of the world, and create works of art and magic that outlast them by millennia. In Baldur's Gate, humans are everywhere, from the lowest slums to the highest seats of power."
  },
  "elf": {
    name: "Elf",
    category: "Race",
    description: "A magical people of otherworldly grace, living in the world but not entirely part of it.",
    stats: ["Darkvision", "Fey Ancestry", "Keen Senses"],
    acquisition: "Character Creation",
    strategy: "Immunity to magical sleep and resistance to charm makes them reliable against control magic.",
    lore: "Elves are a magical people of otherworldly grace, living in the world but not entirely part of it. They live in places of ethereal beauty, in the midst of ancient forests or in silvery spires glittering with faerie light, where soft music drifts through the air and gentle fragrances waft on the breeze. Elves love nature and magic, art and artistry, music and poetry, and the good things of the world."
  },
  "wood elf": {
    name: "Wood Elf",
    category: "Race",
    description: "Elves of the forest who value stealth and swiftness.",
    stats: ["Fleet of Foot (+1.5m movement)", "Mask of the Wild"],
    acquisition: "Character Creation",
    strategy: "The movement speed buff is incredible for melee classes like Monks or Barbarians.",
    lore: "Wood elves (also called copper elves) have keen senses and intuition, and their fleet feet carry them quickly and stealthily through their native forests. They are an isolationist people who distrust non-elves, though they are not as xenophobic as their drow cousins. They are masters of the bow and the blade, moving through the trees like ghosts."
  },
  "drow": {
    name: "Drow",
    category: "Race",
    description: "Elves of the Underdark, adapted to a life of shadows and danger.",
    stats: ["Superior Darkvision (24m)", "Drow Magic"],
    acquisition: "Character Creation",
    strategy: "Superior Darkvision is crucial for ranged characters. Hand Crossbow proficiency is great for non-martial classes.",
    lore: "Banished to the Underdark, the Drow have built a civilization in the depths of the earth. Known for their striking white hair and obsidian skin, they are often feared by surface dwellers due to the reputation of the cult of Lolth. However, not all Drow serve the Spider Queen; those of the Seldarine seek to forge their own path, free from the cruelty of the matriarchs."
  },
  "half-elf": {
    name: "Half-Elf",
    category: "Race",
    description: "Walking two worlds but truly belonging to neither, half-elves combine the best qualities of their parents.",
    stats: ["Civil Militia", "Darkvision", "Fey Ancestry"],
    acquisition: "Character Creation",
    strategy: "Shield proficiency (Civil Militia) on a pure caster is excellent defense.",
    lore: "Half-elves combine what some say are the best qualities of their elf and human parents: human curiosity, inventiveness, and ambition tempered by the refined senses, love of nature, and artistic tastes of the elves. They are natural diplomats and wanderers, often finding their place as adventurers who bridge the gap between cultures."
  },
  "half-orc": {
    name: "Half-Orc",
    category: "Race",
    description: "Fierce warriors who combine human adaptability with orcish strength.",
    stats: ["Savage Attacks (Extra crit die)", "Relentless Endurance (Don't die at 0 HP)"],
    acquisition: "Character Creation",
    strategy: "The best race for melee crit builds. You simply hit harder than anyone else.",
    lore: "Half-orcs carry the scars of their lineage with pride. Often shunned by polite society, they find acceptance in the wild places or among those who value strength above all. Their orcish blood grants them a fury in battle that few can match, allowing them to shrug off mortal wounds and strike back with bone-shattering force."
  },
  "tiefling": {
    name: "Tiefling",
    category: "Race",
    description: "Beings with infernal heritage, often mistrusting and mistrusted by the world.",
    stats: ["Hellish Resistance (Fire)", "Darkvision", "Infernal Legacy spells"],
    acquisition: "Character Creation",
    strategy: "Fire resistance is the most common damage type resistance, very useful.",
    lore: "To be a tiefling is to be greeted with stares and whispers, to suffer violence and insult on the street, to see mistrust and fear in every eye. Born of an ancient pact between humans and devils, tieflings carry the mark of the Hells in their appearance—horns, tails, and skin of red or purple. despite their fiendish appearance, they have no inherent evil; they are as capable of heroism as any other."
  },
  "githyanki": {
    name: "Githyanki",
    category: "Race",
    description: "Astral warriors bred for war and the destruction of mind flayers.",
    stats: ["Astral Knowledge (Skill proficiency)", "Githyanki Psionics", "Medium Armor Proficiency"],
    acquisition: "Character Creation",
    strategy: "The best race for casters due to Medium Armor proficiency and free Misty Step.",
    lore: "The Githyanki are a martial race of conquerors from the Astral Plane. Enslaved by mind flayers for eons, they won their freedom and now seek the total annihilation of the illithid empire. They ride red dragons and wield silver swords, their culture entirely focused on war and plunder. To a Githyanki, the Material Plane is just another battlefield."
  },
  "dwarf": {
    name: "Dwarf",
    category: "Race",
    description: "Bold and hardy miners, warriors, and craftsmen of stone and metal.",
    stats: ["Dwarven Resilience (Poison resist)", "Darkvision", "Weapon Proficiency"],
    acquisition: "Character Creation",
    strategy: "Poison resistance is commonly useful in the early game.",
    lore: "Dwarves are solid and enduring like the mountains they love, weathering the passage of centuries with stoic endurance and little change. They value their clans and kingdoms above all else, cherishing gold, gems, and the fine craftsmanship of steel. A dwarf's word is their bond, and their memory for grudges is legendary."
  },
  "gold dwarf": {
    name: "Gold Dwarf",
    category: "Race",
    description: "Dwarves of the deep who value tradition and resilience.",
    stats: ["Dwarven Toughness (+1 HP per level)"],
    acquisition: "Character Creation",
    strategy: "Excellent for tanks who need maximum HP pools.",
    lore: "Gold dwarves are stoic but proud, known for their confidence and their sophisticated culture. Unlike their shield dwarf cousins, they have maintained their ancient kingdoms in the Deep Rifts, untouched by the wars that ravaged the surface. They are master smiths and wealthy merchants, their vaults overflowing with gold and history."
  },
  "duergar": {
    name: "Duergar",
    category: "Race",
    description: "Grey dwarves of the Underdark, twisted by mind flayer slavery and gloom.",
    stats: ["Duergar Magic (Enlarge/Reduce, Invisibility)", "Superior Darkvision", "Dwarven Resilience"],
    acquisition: "Character Creation",
    strategy: "Infinite Invisibility out of combat is game-breakingly good for ambushes.",
    lore: "The Duergar were once dwarves, but centuries of enslavement by mind flayers in the Underdark changed them. They are a grim and bitter people, their spirits as grey as their skin. Having won their freedom, they are suspicious of all outsiders, relying on their innate magic of enlargement and invisibility to survive the treacherous dark."
  },
  "halfling": {
    name: "Halfling",
    category: "Race",
    description: "The small folk who value comfort and home, but possess a surprising luck.",
    stats: ["Lucky (Reroll 1s)", "Brave"],
    acquisition: "Character Creation",
    strategy: "Halfling Luck is statistically the best racial trait, preventing critical fails on attacks and saves.",
    lore: "Halflings are an affable and cheerful people. They cherish the bonds of family and friendship as well as the comforts of hearth and home, harboring few dreams of gold or glory. However, their small size hides a surprising resilience and bravery. It is said that Luck favors the Halfling, and history is full of small heroes who changed the world when the tall folk failed."
  },
  "gnome": {
    name: "Gnome",
    category: "Race",
    description: "A diminutive, vibrant people known for their eccentricity and intellect.",
    stats: ["Gnome Cunning (Advantage on INT/WIS/CHA saves)"],
    acquisition: "Character Creation",
    strategy: "Gnome Cunning is top-tier defense against magic users.",
    lore: "A constant hum of busy activity pervades the warrens and neighborhoods where gnomes form their close-knit communities. Louder sounds interrupt the hum: a crunch of grinding gears, a minor explosion, a shriek of surprise or triumph, and especially bursts of laughter. Gnomes take delight in life, enjoying every moment of invention, exploration, investigation, creation, and play."
  },
  "dragonborn": {
    name: "Dragonborn",
    category: "Race",
    description: "Proud warriors who carry the blood of dragons in their veins.",
    stats: ["Draconic Ancestry (Breath Weapon & Resistance)"],
    acquisition: "Character Creation",
    strategy: "Resistance to an element of your choice is the main draw.",
    lore: "Born of dragons, as their name proclaims, the Dragonborn walk proudly through a world that greets them with fearful incomprehension. Shaped by draconic gods or the dragons themselves, dragonborn originally hatched from dragon eggs as a unique race, combining the best attributes of dragons and humanoids. They value their clan above all else, striving to be worthy of their ancient heritage."
  },
  "white dragonborn": {
    name: "White Dragonborn",
    category: "Race",
    description: "Dragonborn with the blood of ice dragons.",
    stats: ["Cold Breath", "Cold Resistance"],
    acquisition: "Character Creation",
    strategy: "Cold resistance is useful against ice spells.",
    lore: "Descendants of the feral and predatory white dragons, these dragonborn are accustomed to harsh, frozen environments. They are fierce survivors, their breath as cold as the winds of Icewind Dale. In their veins flows the chill of the glacier, protecting them from the biting cold that would freeze others solid."
  },
  "blue dragonborn": {
    name: "Blue Dragonborn",
    category: "Race",
    description: "Dragonborn with the blood of lightning dragons.",
    stats: ["Lightning Breath", "Lightning Resistance"],
    acquisition: "Character Creation",
    strategy: "Lightning resistance is key for storm builds to avoid friendly fire.",
    lore: "Tracing their lineage to the manipulative and powerful blue dragons, these dragonborn are often drawn to storms and deserts. They possess a natural affinity for lightning, able to exhale a crackling line of energy. Like their draconic ancestors, they are often proud and hierarchical, valuing order and power."
  },

  // --- GENERAL ---
  "non-lethal attacks": {
      name: "Non-Lethal Attacks",
      category: "Passive",
      description: "Toggle to knock out instead of kill.",
      stats: ["Melee weapon attacks do not kill. Target falls Unconscious."],
      acquisition: "Available to everyone.",
      strategy: "Use to save quest NPCs (like Minthara or Minsc) while fighting them."
  },
  "opportunity attack": {
      name: "Opportunity Attack",
      category: "Reaction",
      description: "Strike a fleeing foe.",
      stats: ["Reaction: Attack an enemy moving out of your reach."],
      acquisition: "Available to everyone.",
      strategy: "Lock down enemies. Rogues can Sneak Attack on Opportunity Attacks (once per round)."
  },

  // --- MISSING BEST-IN-SLOT EQUIPMENT ---
  "gloves of soul catching": {
    name: "Gloves of Soul Catching",
    category: "Equipment",
    description: "Legendary gloves for Monks.",
    stats: ["Soul Fist: Unarmed attacks deal +1d10 Force damage.", "Soul Catching: Regain 10 HP on unarmed hit OR gain Advantage on next attack and saving throw.", "+2 CON (up to 20)."],
    acquisition: "Act 3. House of Hope. Reward for saving Hope.",
    strategy: "The absolute best item for Monks. Massive damage and survivability."
  },
  "the sparkle hands": {
    name: "The Sparkle Hands",
    category: "Equipment",
    description: "Monk gloves.",
    stats: ["Conductive Strikes: Unarmed attacks gain 2 Lightning Charges.", "Advantage against enemies with metal armor/weapons if you have charges."],
    acquisition: "Act 1. Sunlit Wetlands. In a wooden chest near the tree investigation.",
    strategy: "Excellent early game damage boost for Monks."
  },
  "boots of uninhibited kushigo": {
    name: "Boots of Uninhibited Kushigo",
    category: "Equipment",
    description: "Monk boots.",
    stats: ["Experienced Kushigo: Add Wisdom modifier to unarmed strike damage."],
    acquisition: "Act 3. Astral Plane. Looted from one of the Githyanki monks attacking the Emperor.",
    strategy: "Essential for endgame Monks to scale damage with WIS."
  },
  "vest of soul rejuvenation": {
    name: "Vest of Soul Rejuvenation",
    category: "Equipment",
    description: "Monk clothing.",
    stats: ["+2 AC.", "Defier's Rejuvenation: Heal 1d4 HP when you succeed a Saving Throw.", "Greater Kushigo Counter: Reaction to make an unarmed strike if an enemy misses you."],
    acquisition: "Act 3. Sold by Sorcerous Sundries (Rolan/Lorroakan Projection).",
    strategy: "Turns high AC/Evasion into free damage output."
  },
  "the graceful cloth": {
    name: "The Graceful Cloth",
    category: "Equipment",
    description: "Monk/Rogue clothing.",
    stats: ["+2 Dexterity (up to 20).", "Cat's Grace: Advantage on DEX checks (Stealth/Sleight of Hand).", "Increases Jump distance."],
    acquisition: "Act 1 (Mountain Pass). Sold by Lady Esther on the Rosymorn Monastery Trail.",
    strategy: "Best Act 1 armor for DEX builds."
  },
  "corellon's grace": {
    name: "Corellon's Grace",
    category: "Equipment",
    description: "Monk staff.",
    stats: ["Natural Pugilist: +1 to Unarmed Attack and Damage if not wearing armor.", "Unhampered Resistance: +2 to Saving Throws if not wearing armor."],
    acquisition: "Act 1. Emerald Grove. Sold by Auntie Ethel.",
    strategy: "Good early game stat stick for Monks. You don't need to attack with it."
  },
  "diadem of arcane synergy": {
    name: "Diadem of Arcane Synergy",
    category: "Equipment",
    description: "Gish headwear.",
    stats: ["Synergetic Moments: When you inflict a condition, gain Arcane Synergy (+Spell Mod to weapon damage) for 2 turns."],
    acquisition: "Act 1. Crèche Y'llek. Looted from the Githyanki Inquisitor's chamber.",
    strategy: "Inflict 'Threatened' just by walking up to someone, triggering the damage boost instantly."
  },
  "helm of arcane acuity": {
    name: "Helm of Arcane Acuity",
    category: "Equipment",
    description: "Battlemage helm.",
    stats: ["Battlemage's Acuity: Weapon attacks grant +2 Arcane Acuity (Max 10). Each stack gives +1 to Spell Save DC and Attack."],
    acquisition: "Act 2. Reithwin Town. In a locked chest in the Mason's Guild basement.",
    strategy: "The engine of the Swords Bard build. Attack -> Attack -> Unstoppable Spell."
  },
  "band of the mystic scoundrel": {
    name: "Band of the Mystic Scoundrel",
    category: "Equipment",
    description: "Illusionist ring.",
    stats: ["Illusion Quickening: After hitting a creature with a weapon attack, you can cast Illusion or Enchantment spells as a Bonus Action."],
    acquisition: "Act 3. Circus of the Last Days. Jungle area (transported by Akabi).",
    strategy: "Attack to build Acuity, then cast Hypnotic Pattern or Command as a Bonus Action."
  },
  "crimson mischief": {
    name: "Crimson Mischief",
    category: "Equipment",
    description: "Orin's shortsword.",
    stats: ["Prey on the Weak: +1d4 Piercing against targets with <50% HP.", "Main Hand: +7 Piercing damage on Advantage.", "Off Hand: Add Ability Mod to damage."],
    acquisition: "Act 3. Looted from Orin the Red.",
    strategy: "Insane main-hand weapon if you have consistent Advantage (Risky Ring)."
  },
  "phalar aluve": {
    name: "Phalar Aluve",
    category: "Equipment",
    description: "Drow singing sword.",
    stats: ["Melody: Sing (Buff allies +1d4 hit/save) or Shriek (Debuff enemies -1d4 save, take 1d4 Thunder damage on hit)."],
    acquisition: "Act 1. Underdark. Stuck in a stone near the Selunite Outpost.",
    strategy: "The best support weapon. Shriek adds damage to every single hit from your team (Magic Missile, Scorching Ray, etc)."
  },
  "armour of agility": {
    name: "Armour of Agility",
    category: "Equipment",
    description: "High DEX armour.",
    stats: ["AC 17 + Full Dexterity Modifier.", "+2 to Saving Throws.", "No Stealth Disadvantage."],
    acquisition: "Act 3. Sold by Gloomy Fentonson at Stormshore Armoury.",
    strategy: "The highest AC armour for DEX characters."
  },
  "yuan-ti scale mail": {
    name: "Yuan-Ti Scale Mail",
    category: "Equipment",
    description: "Medium armour.",
    stats: ["AC 15 + Full Dexterity Modifier.", "No Stealth Disadvantage."],
    acquisition: "Act 2. Sold by Quartermaster Talli at Last Light Inn.",
    strategy: "Essential for DEX characters in Act 2 to reach high AC."
  },
  "sarevok's horned helmet": {
    name: "Sarevok's Horned Helmet",
    category: "Equipment",
    description: "Bhaalist helm.",
    stats: ["Deathbringer's Sight: Darkvision and cannot be Frightened.", "Dauntless: -1 to Critical Hit Threshold."],
    acquisition: "Act 3. Murder Tribunal. Looted from Sarevok Anchev.",
    strategy: "Best in slot for Crit builds."
  },
  "bhaalist armour": {
    name: "Bhaalist Armour",
    category: "Equipment",
    description: "Murder armour.",
    stats: ["Aura of Murder: Enemies within 2m become Vulnerable to Piercing damage (Double Damage).", "+2 to Initiative."],
    acquisition: "Act 3. Murder Tribunal. Sold by Echo of Abazigal after becoming an Unholy Assassin.",
    strategy: "Doubles the damage of Archers/Rogues who stand close to enemies."
  },
  "knife of the undermountain king": {
    name: "Knife of the Undermountain King",
    category: "Equipment",
    description: "Crit shortsword.",
    stats: ["Organ Rearranger: Reduce Critical Hit threshold by 1.", "Reroll damage dice of 2 or less."],
    acquisition: "Act 1. Crèche Y'llek. Sold by A'jak'nir Jeera.",
    strategy: "Excellent off-hand stat stick for crit fishing."
  },
  "titanstring bow": {
    name: "Titanstring Bow",
    category: "Equipment",
    description: "Strength longbow.",
    stats: ["Titan Weapon: Deals additional damage equal to your Strength Modifier."],
    acquisition: "Act 1. Zhentarim Hideout. Sold by Brem (requires unlocking special stock).",
    strategy: "Combine with Hill Giant Elixirs to add +5 damage to every shot."
  },
  "gontr mael": {
    name: "Gontr Mael",
    category: "Equipment",
    description: "Legendary Longbow.",
    stats: ["Promised Victory: On hit, chance to inflict Guiding Bolt.", "Celestial Haste: Cast Haste on self (5 turns, no lethargy)."],
    acquisition: "Act 3. Steel Watch Foundry. Looted from the Steel Watcher Titan.",
    strategy: "The Haste capability alone makes this best in slot."
  },
  "mourning frost": {
    name: "Mourning Frost",
    category: "Equipment",
    description: "Ice staff.",
    stats: ["Heart of Ice: +1 Cold Damage.", "Insidious Cold: Dealing Cold damage can inflict Chilled (Vulnerable to Cold)."],
    acquisition: "Act 1. Underdark. Combine Icy Metal, Icy Helve, and Icy Crystal (found on Drow corpses/Spectator).",
    strategy: "Core item for Cold/Ice Wizard builds."
  },
  "adamantine splint": {
    name: "Adamantine Splint Armour",
    category: "Equipment",
    description: "Heavy armour.",
    stats: ["AC 18", "Magical Plate: -2 damage taken.", "Immune to Critical Hits.", "Attackers reel when hitting you."],
    acquisition: "Act 1. Grymforge. Crafted at the Adamantine Forge (Splint Mould + Mithral).",
    strategy: "Best Act 1 Heavy Armour. Crit immunity is huge."
  },
  "robe of the weave": {
    name: "Robe of the Weave",
    category: "Equipment",
    description: "Caster robe.",
    stats: ["AC +2", "+1 Spell Save DC", "+1 Spell Attack.", "Heal 1d6 when succeeding a save."],
    acquisition: "Act 3. Ramazith's Tower. Hidden on a lower level (Use 'See Invisibility').",
    strategy: "Standard endgame caster gear."
  },
  "boots of stormy clamour": {
    name: "Boots of Stormy Clamour",
    category: "Equipment",
    description: "Reverberation boots.",
    stats: ["Arcane Echomalefaction: When you inflict a condition, inflict 2 turns of Reverberation."],
    acquisition: "Act 1. Underdark. Sold by Omeluum in the Myconid Colony.",
    strategy: "Great for builds that apply many debuffs (Bleed, Radiating Orb, etc)."
  },
  "hood of the weave": {
    name: "Hood of the Weave",
    category: "Equipment",
    description: "Caster hood.",
    stats: ["+2 Spell Save DC", "+2 Spell Attack."],
    acquisition: "Act 3. Sold by Mystic Carrion in Philgrave's Mansion.",
    strategy: "Crucial for reaching high Spell DC."
  },
  "staff of cherished necromancy": {
    name: "Staff of Cherished Necromancy",
    category: "Equipment",
    description: "Necromancer staff.",
    stats: ["Heightened Necromancy: Enemies have Disadvantage on saves vs your Necromancy spells.", "Life Essence: Killing an enemy allows you to cast Necromancy spells without using a spell slot."],
    acquisition: "Act 3. Looted from Mystic Carrion.",
    strategy: "Allows infinite casting of Level 6 Blight or Circle of Death."
  },
  "circle of bones": {
    name: "Circle of Bones",
    category: "Equipment",
    description: "Necromancer helm.",
    stats: ["Undead Ward: Allied undead within 6m gain Resistance to physical damage.", "Cast Animate Dead."],
    acquisition: "Act 2. Gauntlet of Shar. Looted from Balthazar.",
    strategy: "Keeps your skeletons alive against bludgeoning/slashing."
  },
  "crypt lord ring": {
    name: "Crypt Lord Ring",
    category: "Equipment",
    description: "Necromancer ring.",
    stats: ["Create Undead: Cast the Level 6 spell once per Long Rest."],
    acquisition: "Act 3. Reward for returning Thrumbo to Mystic Carrion (or killing Carrion properly).",
    strategy: "Free high-level summon (Mummy)."
  },
  "nyrulna": {
    name: "Nyrulna",
    category: "Equipment",
    description: "Legendary Trident.",
    stats: ["Zephyr Connection: Returns to hand when thrown. Cannot be dropped.", "Nyrulna Glowing: 6m light.", "Veil of the Wind: +3m move, immune to fall damage.", "Explosive: Deals 3d4 Thunder AOE on hit."],
    acquisition: "Act 3. Circus of the Last Days. Win the jackpot from Akabi (requires pickpocketing his ring first) and survive the jungle.",
    strategy: "The best throwing weapon. Careful of friendly fire from the Thunder AOE."
  },
  "returning pike": {
    name: "Returning Pike",
    category: "Equipment",
    description: "Throwing weapon.",
    stats: ["Homing Weapon: Returns to hand when thrown."],
    acquisition: "Act 1. Goblin Camp. Sold by Grat the Trader.",
    strategy: "The only returning weapon until Act 3. Essential for Throwzerkers."
  },
  "gloves of uninhibited kushigo": {
    name: "Gloves of Uninhibited Kushigo",
    category: "Equipment",
    description: "Throwing gloves.",
    stats: ["Kushigo's Might: Throwing attacks deal +1d4 damage."],
    acquisition: "Act 1. Underdark. Reward for giving the Noblestalk to Derryth (or finding her husband).",
    strategy: "Damage rider for throw builds."
  },
  "ring of flinging": {
    name: "Ring of Flinging",
    category: "Equipment",
    description: "Throwing ring.",
    stats: ["Throwing attacks deal +1d4 damage."],
    acquisition: "Act 1. Emerald Grove. Sold by Arron.",
    strategy: "Combines with Gloves of Kushigo/Tavern Brawler for massive flat damage."
  },
  "luminous armour": {
    name: "Luminous Armour",
    category: "Equipment",
    description: "Radiant chest.",
    stats: ["Radiating Shockwave: When you deal Radiant damage, cause a shockwave applying Radiating Orb to enemies."],
    acquisition: "Act 1. Selunite Outpost (Underdark). In a hidden chest.",
    strategy: "Core item for the Radiant Orb Cleric build."
  },
  "luminous gloves": {
    name: "Luminous Gloves",
    category: "Equipment",
    description: "Radiant gloves.",
    stats: ["Radiating Orb Gloves: Dealing Radiant damage applies 1 turn of Radiating Orb."],
    acquisition: "Act 2. Ruined Battlefield. In a Potter's Chest.",
    strategy: "Stacks more Orbs to debuff enemy accuracy."
  },
  "coruscation ring": {
    name: "Coruscation Ring",
    category: "Equipment",
    description: "Radiant ring.",
    stats: ["Arcane Radiance: When dealing spell damage while illuminated, apply 2 turns of Radiating Orb."],
    acquisition: "Act 2. Last Light Inn. In the cellar (behind secret door).",
    strategy: "Cast Light on yourself to trigger this constantly."
  },
  "adamantine shield": {
    name: "Adamantine Shield",
    category: "Equipment",
    description: "Tank shield.",
    stats: ["Immune to Critical Hits.", "Shield Bash reaction.", "Attackers reel when they miss you."],
    acquisition: "Act 1. Grymforge. Crafted at Adamantine Forge.",
    strategy: "Great for avoiding burst damage from bosses."
  },
  "hat of fire acuity": {
    name: "Hat of Fire Acuity",
    category: "Equipment",
    description: "Fire caster hat.",
    stats: ["Fire Acuity: Dealing Fire damage grants Arcane Acuity (+Spell DC)."],
    acquisition: "Act 2. Last Light Inn. Dropped by the Strange Ox (must kill it).",
    strategy: "Used with Scorching Ray to max out Spell Save DC instantly."
  },
  "markoheshkir": {
    name: "Markoheshkir",
    category: "Equipment",
    description: "Legendary Staff.",
    stats: ["Arcane Battery: Cast a spell for free (Toggle).", "Kereska's Favor: Gain resistance and spells of an element (Fire/Ice/Lightning/Acid/Thunder/Poison).", "+1 Spell Save DC."],
    acquisition: "Act 3. Ramazith's Tower. Behind a force field (requires 'See Invisibility' to find levers).",
    strategy: "The strongest staff in the game."
  },
  "spineshudder amulet": {
    name: "Spineshudder Amulet",
    category: "Equipment",
    description: "Reverberation neck.",
    stats: ["Ranged spell attacks inflict 2 turns of Reverberation."],
    acquisition: "Act 2. Moonrise Towers. Looted from the Mimic in Ketheric's room (upstairs).",
    strategy: "Pairs well with Eldritch Blast or Scorching Ray."
  },
  "callous glow ring": {
    name: "Callous Glow Ring",
    category: "Equipment",
    description: "Damage ring.",
    stats: ["Deals +2 damage to creatures that are illuminated."],
    acquisition: "Act 2. Gauntlet of Shar. In the vault room (near Balthazar).",
    strategy: "Free damage rider. Works well with Coruscation Ring."
  },
  "potent robe": {
    name: "Potent Robe",
    category: "Equipment",
    description: "Charisma robe.",
    stats: ["Gregarious Caster: Cantrips deal additional damage equal to Charisma Modifier.", "Well-Liked: Temp HP at turn start."],
    acquisition: "Act 2. Reward from Alfira for rescuing the Tieflings from Moonrise Prison (Must accept quest in Last Light).",
    strategy: "Essential for Warlock Eldritch Blast builds."
  },
  "birthright": {
    name: "Birthright",
    category: "Equipment",
    description: "Charisma hat.",
    stats: ["+2 Charisma (up to 22)."],
    acquisition: "Act 3. Sorcerous Sundries. Purchase from image of Lorroakan.",
    strategy: "Best in slot for Warlocks/Sorcerers/Bards."
  },
  "amulet of the devout": {
    name: "Amulet of the Devout",
    category: "Equipment",
    description: "Cleric amulet.",
    stats: ["+2 Spell Save DC.", "Godswill: One extra use of Channel Divinity."],
    acquisition: "Act 3. Stormshore Tabernacle. Looted from the chest in the basement (beware curse).",
    strategy: "Allows for max damage Chain Lightning twice per short rest (Tempest Cleric)."
  },
  "gloves of belligerent skies": {
    name: "Gloves of Belligerent Skies",
    category: "Equipment",
    description: "Thunder gloves.",
    stats: ["Thunderous Conversion: Dealing Thunder/Lightning/Radiant damage inflicts 2 turns of Reverberation."],
    acquisition: "Act 1. Crèche Y'llek. In the Inquisitor's Captain's quarters.",
    strategy: "Great for Tempest Clerics or Storm Sorcerers."
  },
  "watersparkers": {
    name: "Watersparkers",
    category: "Equipment",
    description: "Lightning boots.",
    stats: ["Electrify Water: Standing in water electrifies it. You gain Lightning Charges if you start turn in electrified water."],
    acquisition: "Act 1. Shattered Sanctum. In a chest near Minthara.",
    strategy: "Combine with Spellsparkler for lightning charge generation."
  },
  "balduran's giantslayer": {
    name: "Balduran's Giantslayer",
    category: "Equipment",
    description: "Legendary Greatsword.",
    stats: ["Giantslayer: Double Strength modifier to damage.", "Giant Form: Grow size, +1d6 damage, +Temp HP, Advantage on STR checks."],
    acquisition: "Act 3. Dragon's Sanctum (Wym's Rock Prison). Looted from Ansur.",
    strategy: "The highest damage melee weapon for STR builds."
  },
  "everburn blade": {
    name: "Everburn Blade",
    category: "Equipment",
    description: "Fire Greatsword.",
    stats: ["+1d4 Fire damage permanently."],
    acquisition: "Act 1 (Prologue). Looted from Commander Zhalk on the Nautiloid.",
    strategy: "Best weapon for Act 1."
  },
  "helm of balduran": {
    name: "Helm of Balduran",
    category: "Equipment",
    description: "Legendary Helm.",
    stats: ["Balduran's Vitality: Heal 2 HP every turn.", "Balduran's Favour: +1 AC and Saving Throws.", "Stun Immunity. Crit Immunity."],
    acquisition: "Act 3. Dragon's Sanctum. On the altar near Ansur.",
    strategy: "Best defensive helmet in the game."
  },
  "gauntlets of hill giant strength": {
    name: "Gauntlets of Hill Giant Strength",
    category: "Equipment",
    description: "Strength gloves.",
    stats: ["Sets Strength to 23.", "+1 Strength Saving Throws."],
    acquisition: "Act 3. House of Hope. Stolen from the Archive.",
    strategy: "Allows you to dump STR stat to 8 and put points into CON/DEX."
  },
  "charge-bound warhammer": {
    name: "Charge-Bound Warhammer",
    category: "Equipment",
    description: "Warlock/EK hammer.",
    stats: ["Favoured Weapon: If Bound (Warlock/EK), deals +1d6 Lightning and +1 Enchantment."],
    acquisition: "Act 2. Last Light Inn. Sold by Dammon.",
    strategy: "Great mid-game weapon for Pact of the Blade."
  },
  "armour of moonbasking": {
    name: "Armour of Moonbasking",
    category: "Equipment",
    description: "Druid armour.",
    stats: ["+2 AC.", "Lunar Bestial Vitality: Gain 22 Temp HP when Wild Shaping.", "Reduce damage by 1 while Wild Shaped."],
    acquisition: "Act 3. Undercity Ruins. Sold by Voiceless Penitent Bareki.",
    strategy: "Huge survivability boost for Moon Druids."
  },
  "shapeshifter hat": {
    name: "Shapeshifter Hat",
    category: "Equipment",
    description: "Druid hat.",
    stats: ["+1 Wild Shape Charge.", "+1 Nature skill."],
    acquisition: "Act 3. Devil's Fee. Sold by Helsik.",
    strategy: "More Owlbear transformations per rest."
  },
  "ring of regeneration": {
    name: "Ring of Regeneration",
    category: "Equipment",
    description: "Healing ring.",
    stats: ["Combat Regeneration: Heal 1d4 HP at the start of your turn."],
    acquisition: "Act 3. Sorcerous Sundries. Sold by Rolan/Lorroakan Projection.",
    strategy: "Triggers 'on heal' effects (Bless/Blade Ward) automatically every turn."
  },
  "evasive shoes": {
    name: "Evasive Shoes",
    category: "Equipment",
    description: "Defensive boots.",
    stats: ["+1 AC.", "+1 Acrobatics."],
    acquisition: "Act 2. Last Light Inn. Sold by Mattis.",
    strategy: "Rare source of AC on boots."
  },
  "caustic band": {
    name: "Caustic Band",
    category: "Equipment",
    description: "Damage ring.",
    stats: ["Weapon attacks deal +2 Acid damage."],
    acquisition: "Act 1. Underdark. Sold by Derryth Bonecloak.",
    strategy: "Simple, effective damage boost."
  },
  "wondrous gloves": {
    name: "Wondrous Gloves",
    category: "Equipment",
    description: "Bard gloves.",
    stats: ["+1 AC.", "+1 Bardic Inspiration charge."],
    acquisition: "Act 1. Grymforge. Dropped by a Mimic near the Harper stash.",
    strategy: "Extra Inspiration is huge for Lore Bards."
  },
  "infernal rapier": {
    name: "Infernal Rapier",
    category: "Equipment",
    description: "Caster rapier.",
    stats: ["+1 Spell Save DC.", "Melee Caster: Uses Spellcasting Modifier for Attack/Damage.", "Planar Ally: Cambion spell."],
    acquisition: "Act 2. Mind Flayer Colony. Reward for rescuing Mizora (with Wyll in party/passing check).",
    strategy: "Free high level summon and allows Bards/Sorcerers to melee with CHA."
  },
  "sporekeeper armour": {
    name: "Sporekeeper Armour",
    category: "Equipment",
    description: "Spore druid armour.",
    stats: ["+1 Spell Save DC.", "Spore Sacks: Spread Bibberbang/Timmask/Haste spores."],
    acquisition: "Act 3. Mystic Carrion's basement.",
    strategy: "Haste Spores grant Haste to the whole team without Concentration or Lethargy."
  }
};
