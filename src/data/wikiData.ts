export type TierLevel = 'charter' | 'pillar' | 'guide';
export type CrestColor = 'crimson' | 'sapphire' | 'gold' | 'emerald' | 'slate';
export type StatusSymbol = 'essential' | 'friendly' | 'combat' | 'warning' | 'trade';
export type VisualScreenId =
  | 'ship-combat'
  | 'crew-combat'
  | 'orbital-ops'
  | 'ship-components'
  | 'star-map'
  | 'contact-services';

export interface TooltipMetaRow {
  label: string;
  value: string;
  highlight?: 'gold' | 'blue' | 'crimson' | 'emerald';
}

export interface WikiTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface WikiSection {
  heading: string;
  body: string[];
  bullets?: string[];
  tip?: {
    title: string;
    text: string;
    variant: 'do' | 'warning' | 'timing';
  };
  table?: WikiTable;
}

export interface WikiArticle {
  id: string;
  title: string;
  subtitle: string;
  tier: TierLevel;
  parentId: string | null;
  focusGroup: 'all' | 'beginner' | 'combat' | 'trade' | 'lore';
  crestColor: CrestColor;
  statusSymbol: StatusSymbol;
  glyph:
    | 'compass'
    | 'shield'
    | 'sword'
    | 'ship'
    | 'users'
    | 'coins'
    | 'scroll'
    | 'skull'
    | 'radio'
    | 'anchor'
    | 'star'
    | 'flame';
  category: string;
  eraTiming: string;
  difficulty: 'Essential' | 'Beginner' | 'Intermediate' | 'Advanced';
  readTime: string;
  keywords: string[];
  tooltipMeta: TooltipMetaRow[];
  visualScreenId?: VisualScreenId;
  checklistSteps?: { id: string; text: string; when: string }[];
  sections: WikiSection[];
}

export interface TimelinePhase {
  id: string;
  phaseLabel: string;
  years: string;
  title: string;
  goal: string;
  articleId: string;
  whatToDo: string[];
  howToDoIt: string;
  avoid: string;
}

export const FOCUS_VIEWS = [
  {
    id: 'all' as const,
    name: 'Grand Codex of the Void',
    subtitle: '5 Core Pillars · 18 Complete Guides · Offline Ready',
  },
  {
    id: 'beginner' as const,
    name: 'Beginner Survival Charter',
    subtitle: 'First 150 Turns · Early Escort · Avoiding Bankruptcy',
  },
  {
    id: 'combat' as const,
    name: 'Void & Boarding Doctrine',
    subtitle: 'Defense Dice · Range Control · 4v4 Crew Lineup',
  },
  {
    id: 'trade' as const,
    name: 'Houses, Permits & Trade',
    subtitle: '9 Factions · Rumors · Contacts · Legal Hauling',
  },
];

export const BEGINNER_TIMELINE: TimelinePhase[] = [
  {
    id: 'phase-0',
    phaseLabel: 'Phase 0 · Setup',
    years: 'Before Year 210.00',
    title: 'Captain Creation & Priority Order',
    goal: 'Start with balanced dice pools, safe starting contacts, and a forgiving template.',
    articleId: 'guide-creation',
    whatToDo: [
      'Choose a forgiving Difficulty (Normal or Basic — never Hard/Permadeath for your first run).',
      'Pick a high-value Template like Bounty Hunter, Smuggler, or Merchant for extra starting Talents.',
      'Set Priority A to Skills or Attributes, Priority B to Ship (or vice versa), and avoid starving Contacts.',
      'Select starting Contacts that recruit Specialists (Navigator, Spy, Military Officer) or grant Trade Permits.',
    ],
    howToDoIt:
      'Use the Custom Captain screen or a proven template. Put Fortitude and Quickness high if you plan to fight in Crew Combat, or Charisma/Wisdom if you stay on the bridge. Ensure your starting ship has at least 24 crew slots or solid Officer cabins.',
    avoid: 'Do not pick a tiny low-crew Scout with Priority E Contacts or enable Ironman/Hard on your first voyage.',
  },
  {
    id: 'phase-1',
    phaseLabel: 'Phase 1 · First 30 Turns',
    years: 'AE 210.00 – 210.30',
    title: 'Prove Your Charter & Fill Ship Skill Pools',
    goal: 'Stabilize finances via local missions without picking lethal fights.',
    articleId: 'guide-first-turns',
    whatToDo: [
      'Run short 1-hop courier, data, and passenger missions from your starting Contact.',
      'Check your Ship Skill Pools on the Bridge screen: push Piloting, Electronics, and Navigation above 100%.',
      'Hire 1 extra Navigator and 1 Pilot/E-Tech from local Spice Halls or Contacts if any pool is green-deficient.',
      'Always refuel before leaving orbit and keep Spice (Morale) above 60%.',
    ],
    howToDoIt:
      'Dock at your faction homeworld, open Contacts -> Missions, and take jobs that stay inside your home quadrant. Never accept missions against your own faction or into hostile blockades yet.',
    avoid: 'Do NOT haul heavy raw cargo in the first 150 turns — small cargo holds and lack of Trade Permits cause ruinous inspection fines and rep drops.',
  },
  {
    id: 'phase-2',
    phaseLabel: 'Phase 2 · Early Story',
    years: 'AE 210.30 – 212.00',
    title: 'Calagan Faen & Arbiter Estelle Brokstrom',
    goal: 'Follow the main Coalition Era thread to unlock Saere Vento, Permits, and Defense upgrades.',
    articleId: 'guide-faen-arbiter',
    whatToDo: [
      'Respond to Prince Calagan Faen when your proving missions wrap up.',
      'Pick up Arbiter Estelle Brokstrom and complete the Arbiter Neutrality escort missions.',
      'Unlock Saere Vento at the Faen court — she recruits Wardens, Navigators, and Merchants.',
      'Install 2–3 Defense Pattern Matrix / Pilot Assist modules to push Ship Defense above 20 dice.',
    ],
    howToDoIt:
      'Use Peaceful / Bribe / Surrender Cargo options if intercepted by powerful Bounty Hunters or Military patrols. Buy a Trade Permit Lv 1 & 2 from your highest-rep Contact before trading restricted goods.',
    avoid: 'Do not rush the combat-heavy Zette Faen or Duel of Assassins arcs before your 4-person Crew Combat squad has Level 4+ gear.',
  },
  {
    id: 'phase-3',
    phaseLabel: 'Phase 3 · Mid-Game Pivot',
    years: 'AE 212.00 – 215.00',
    title: '4v4 Crew Squad, Vatborn Boss & Ship Refit',
    goal: 'Build an elite boarding team, defeat the Vatborn Monster, and upgrade to a 3,400–5,000 Mass hull.',
    articleId: 'guide-ship-upgrades',
    whatToDo: [
      'Assemble a dedicated 4-Officer/Crew Combat team (Slots 1 to 4) with complimentary weapon ranges.',
      'Purchase Tier 4–5 Armor and Weapons from a high-Military-Rating faction world.',
      'Defeat the Vatborn Monster in the Faen arc (permanently unlocks the Assassin profession!).',
      'Save 450,000+ Credits to buy and fully upgrade a mid-game hull (Juror, Palace Interceptor, or Wolf Vector) in drydock.',
    ],
    howToDoIt:
      'Never fly a freshly bought hull straight out of the shipyard! Buy it into Drydock, swap out starter modules for upgraded Armor, Shields, Fuel Tanks, and Sensor/Pilot matrices over several weeks while still flying your old ship.',
    avoid: 'Never fly out with empty cargo/weapon upgrades and 0 credits left for crew wages and repairs.',
  },
  {
    id: 'phase-4',
    phaseLabel: 'Phase 4 · Late Eras',
    years: 'AE 215.00+',
    title: 'Coalition Dissension, Crimson Pox & Jyeeta Xeno',
    goal: 'Survive galactic plagues and lethal Xeno void vessels.',
    articleId: 'guide-xeno-eras',
    whatToDo: [
      'Level a Navigator to Rank 11 for Skip Off The Void (instant escape from non-story ship encounters).',
      'Train 1–2 Doctors / Combat Medics with Biochemist and Sanitation before the Plague Era spreads.',
      'Stack Command dice (from Commanders & Military Officers) to 30+ for massive ship defense scaling.',
      'Use Plasma / Torpedo builds or high-accuracy Railguns when hunting Jyeeta Brood ships.',
    ],
    howToDoIt:
      'Watch the Rumors feed every quadrant jump. When Crimson Pox or Xeno Rumors spawn, carry extra Medkits/Medical Supplies and keep Ship Combat escape talents off cooldown.',
    avoid: 'Never try to out-slug a Xeno ship at Range 1–2 unless your ship is specifically built for close-range boarding and carries 35+ Defense dice.',
  },
];

export const WIKI_ARTICLES: WikiArticle[] = [
  {
    id: 'charter-root',
    title: 'Star Traders: Frontiers',
    subtitle: '4 Pillars · 18 Guides · Complete Offline Reference',
    tier: 'charter',
    parentId: null,
    focusGroup: 'all',
    crestColor: 'crimson',
    statusSymbol: 'essential',
    glyph: 'compass',
    category: 'Core Charter',
    eraTiming: 'AE 210.00+',
    difficulty: 'Essential',
    readTime: '4 min read',
    keywords: ['start', 'overview', 'sandbox', 'rules', 'beginner', 'wiki', 'charter'],
    tooltipMeta: [
      { label: 'Scope', value: 'Complete Offline Wiki', highlight: 'gold' },
      { label: 'Core Rule', value: 'Survival > Greed', highlight: 'blue' },
      { label: 'First Goal', value: '100% Ship Skill Pools' },
      { label: 'Main Arc', value: 'Faen & Coalition Era' },
      { label: 'Golden Rule', value: 'Never Fight Without Escape' },
    ],
    sections: [
      {
        heading: 'How Star Traders: Frontiers Works',
        body: [
          'Star Traders: Frontiers is a turn-based tactical space RPG where every system—navigation, ship combat, crew combat, trade, and politics—resolves through Dice Pools generated by your crew’s skills and your ship’s components.',
          'Unlike linear RPGs, the galaxy moves forward on its own clock. Political Eras shift, factions wage wars, rumors spark shortages, and enemy power scales with calendar years (starting at AE 210.00). Your survival depends on pacing your economy and defenses ahead of that curve.',
        ],
        tip: {
          title: 'The Golden Beginner Rule',
          text: 'Your ship’s survival does not come from giant guns early on—it comes from Defense Dice (Piloting + Electronics + Command) and reliable Escape Talents. You can always run from a bad fight; you cannot reload a destroyed hull on higher difficulties.',
          variant: 'do',
        },
      },
      {
        heading: 'Your First 5 Priorities',
        body: ['Follow this exact order on every new campaign:'],
        bullets: [
          '1. Fill all Ship Skill Pools (Piloting, Electronics, Navigation, Ship Ops, Gunnery) above 100% on the Bridge.',
          '2. Run safe local Contact missions instead of hauling random cargo for your first 150 turns.',
          '3. Build positive Reputation with 2–3 friendly factions and earn Trade Permits + Military Ranks.',
          '4. Assemble a dedicated 4-person Crew Combat squad before accepting boarding or ruin exploration jobs.',
          '5. Never fly a newly purchased ship until you have refitted its components in Drydock.',
        ],
      },
    ],
  },

  // PILLAR 1: EARLY GAME ROADMAP
  {
    id: 'pillar-roadmap',
    title: 'Early Game Roadmap',
    subtitle: 'What To Do, When & How',
    tier: 'pillar',
    parentId: 'charter-root',
    focusGroup: 'beginner',
    crestColor: 'sapphire',
    statusSymbol: 'friendly',
    glyph: 'scroll',
    category: 'Beginner Guide',
    eraTiming: 'AE 210.00 – 215.00',
    difficulty: 'Essential',
    readTime: '5 min read',
    keywords: ['beginner', 'roadmap', 'when', 'what to do', 'early game', 'turns', 'walkthrough'],
    tooltipMeta: [
      { label: 'Timeframe', value: 'Years 210.00 – 215.00', highlight: 'blue' },
      { label: 'Priority', value: 'Missions & Skill Pools', highlight: 'gold' },
      { label: 'Target Defense', value: '18–24+ Dice' },
      { label: 'Target Cash', value: '450k Cr for Mid Hull' },
      { label: 'Avoid', value: 'Early Cargo Trading' },
    ],
    checklistSteps: [
      { id: 'c1', text: 'Verify all 5 Ship Skill Pools are 100%+ on Bridge', when: 'Turn 1' },
      { id: 'c2', text: 'Complete 3–5 local Contact courier/data missions', when: 'AE 210.00–210.30' },
      { id: 'c3', text: 'Escort Arbiter Estelle Brokstrom & unlock Saere Vento', when: 'AE 210.30–212.00' },
      { id: 'c4', text: 'Install 2+ Defense Pattern Matrix components', when: 'Before AE 212.00' },
      { id: 'c5', text: 'Equip Level 4+ weapons & armor on 4 Combat Crew', when: 'AE 212.00–214.00' },
      { id: 'c6', text: 'Defeat Vatborn Monster & refit a 3,400+ Mass hull', when: 'By AE 215.00' },
    ],
    sections: [
      {
        heading: 'Why Timing Matters in Frontiers',
        body: [
          'Every time you jump between quadrants, repair, or land on a planet, in-game weeks pass. Enemy ships and bounty hunters scale upward as years advance.',
          'The key to an effortless run is staying 1 step ahead of the timeline: stabilize crew skills in Year 210, build defensive dice and permits in Years 211–212, and upgrade both your crew gear and hull by Year 215.',
        ],
      },
      {
        heading: 'Chronological Action Matrix',
        body: ['Use this quick reference table to know exactly what to focus on at each stage:'],
        table: {
          headers: ['Game Year', 'Primary Objective', 'Best Income Source', 'Danger To Avoid'],
          rows: [
            ['210.00–210.30', 'Fill Skill Pools & Fuel', 'Local Contact Missions', 'Unpermitted Cargo Hauling'],
            ['210.30–212.00', 'Faen & Arbiter Escort', 'Faction Missions & Intel', 'Picking Fights with Military'],
            ['212.00–214.00', '4-Man Combat Squad', 'Salvage / Patrol / Missions', 'Vatborn Boss Undergeared'],
            ['214.00–215.50', 'Drydock Mid-Hull Refit', 'Permitted Trade & Bounties', 'Flying Un-upgraded New Hull'],
            ['216.00+', 'Era Crisis Readiness', 'Rare Trade & Xeno Hunt', 'No Skip Off The Void'],
          ],
        },
      },
    ],
  },

  {
    id: 'guide-creation',
    title: 'Captain & Ship Creation',
    subtitle: 'Templates, Priorities & Contacts',
    tier: 'guide',
    parentId: 'pillar-roadmap',
    focusGroup: 'beginner',
    crestColor: 'sapphire',
    statusSymbol: 'friendly',
    glyph: 'star',
    category: 'Beginner Guide',
    eraTiming: 'Before AE 210.00',
    difficulty: 'Beginner',
    readTime: '6 min read',
    keywords: ['character creation', 'template', 'priority', 'captain', 'contacts', 'bounty hunter', 'merchant', 'smuggler'],
    tooltipMeta: [
      { label: 'When', value: 'New Game Setup', highlight: 'blue' },
      { label: 'Top Templates', value: 'Bounty Hunter / Merchant', highlight: 'gold' },
      { label: 'Priority A', value: 'Skills or Attributes' },
      { label: 'Best Contacts', value: 'Spice Trader, Retired Capt.' },
      { label: 'Avoid', value: 'Hard / Ironman First Run' },
    ],
    sections: [
      {
        heading: 'What To Pick First',
        body: [
          'When starting your first game, choose a balanced Map (Default V2 Star Map) and Normal or Basic difficulty so Captain death is not permanent while you learn the interface.',
          'Templates are pre-configured Priority sets. Even if you plan to play a peaceful trader, the Bounty Hunter template is widely praised by wiki veterans because it grants high starting Experience (extra Talents) and a durable hull.',
        ],
        table: {
          headers: ['Template', 'Playstyle', 'Why It Excels For Beginners'],
          rows: [
            ['Bounty Hunter', 'Balanced / Combat', 'High starting Experience, solid ship & strong combat stats'],
            ['Merchant', 'Legal Trade / Missions', 'Extra credits, starting Trade Permit access & cargo space'],
            ['Smuggler', 'Fast & Evasive', 'High engine speed & Stealth/Escape talents early'],
            ['Explorer', 'Science & Salvage', 'Great for orbital exploration & early XP farming'],
          ],
        },
      },
      {
        heading: 'Custom Priority Order (A through E)',
        body: [
          'If building a Custom Captain, Priorities A–E determine Attributes, Skills, Ship, Contacts, and Experience. Never put Contacts at E if you want easy recruitment.',
        ],
        bullets: [
          'Priority A — Skills or Ship: Put A in Ship if you want a 3,400-mass Juror or Palace Interceptor on Turn 1; put A in Skills for higher early dice checks.',
          'Priority B — Attributes / Experience: High Quickness + Fortitude keeps a combat Captain alive; high Wisdom + Charisma empowers bridge Captains.',
          'Starting Contacts: Always pick contacts that offer Recruit Specialists (Military Officer, Spy, Navigator) or Faction Ranks / Trade Permits.',
        ],
      },
    ],
  },

  {
    id: 'guide-first-turns',
    title: 'First 30 Turns Survival',
    subtitle: 'Skill Pools, Fuel & Missions',
    tier: 'guide',
    parentId: 'pillar-roadmap',
    focusGroup: 'beginner',
    crestColor: 'crimson',
    statusSymbol: 'essential',
    glyph: 'anchor',
    category: 'Beginner Guide',
    eraTiming: 'AE 210.00 – 210.30',
    difficulty: 'Essential',
    readTime: '6 min read',
    keywords: ['first turns', 'cargo', 'proving', 'skill pool', 'fuel', 'spice', 'morale', 'recruiting'],
    tooltipMeta: [
      { label: 'When', value: 'AE 210.00 – 210.30', highlight: 'gold' },
      { label: 'Priority', value: '100%+ Skill Pools', highlight: 'blue' },
      { label: 'Income', value: 'Courier & Data Missions' },
      { label: 'Fuel Floor', value: 'Never Drop Below 40%' },
      { label: 'Avoid', value: 'Hauling Low-Value Goods' },
    ],
    visualScreenId: 'star-map',
    sections: [
      {
        heading: 'Step 1: Audit Your Bridge Skill Pools',
        body: [
          'Before undocking on Turn 1, open the Ship Status / Bridge screen and inspect the 5 core Ship Skill Pools: Piloting, Electronics, Navigation, Ship Ops, and Gunnery. If any number shows in red or below 100% of your ship component cap, your ship suffers severe dice penalties.',
          'How to fix it immediately: visit your starting Contact or the local Spice Hall -> Recruit Crew. Hire a Navigator, Electronics Tech, or Pilot until all critical navigation and defense pools sit at 100%–130%.',
        ],
        tip: {
          title: 'Why You Should NOT Trade Cargo Yet',
          text: 'Wiki veterans unanimously warn beginners: do not try to make money hauling cargo for your first 150 turns. Without Trade Permits and Merchant talents, planetary taxes and faction inspections eat your profits and wreck your reputation.',
          variant: 'warning',
        },
      },
      {
        heading: 'Step 2: Run "Proving" Missions',
        body: [
          'Talk to your starting Contacts and accept short-range jobs: Courier Deliveries, Diplomatic Envoys, or Passenger Escorts inside your starting quadrant.',
          'Always check mission target factions before accepting! Rejecting a mission has zero penalty, whereas attacking a major faction destroys your standing across dozens of worlds.',
        ],
        bullets: [
          'Keep Fuel at 50%+ and Refuel at every friendly Starport (it is cheap and prevents drifting).',
          'Visit the Spice Hall whenever crew Morale dips below 70% — unhappy crew desert or mutiny.',
          'Set your Doctor and Quartermaster talents to heal wounds and save wages automatically during travel.',
        ],
      },
    ],
  },

  {
    id: 'guide-faen-arbiter',
    title: 'Faen Court & Arbiter Arc',
    subtitle: 'Story Pacing & Key Unlocks',
    tier: 'guide',
    parentId: 'pillar-roadmap',
    focusGroup: 'beginner',
    crestColor: 'gold',
    statusSymbol: 'friendly',
    glyph: 'scroll',
    category: 'Story & Progression',
    eraTiming: 'AE 210.30 – 214.00',
    difficulty: 'Beginner',
    readTime: '7 min read',
    keywords: ['calagan faen', 'arbiter', 'estelle brokstrom', 'saere vento', 'zette faen', 'vatborn', 'char', 'neutrality'],
    tooltipMeta: [
      { label: 'When', value: 'AE 210.30 – 215.00', highlight: 'gold' },
      { label: 'Key NPC', value: 'Arbiter Brokstrom', highlight: 'blue' },
      { label: 'Vital Unlock', value: 'Saere Vento (Contact)' },
      { label: 'Boss Fight', value: 'Vatborn Monster' },
      { label: 'Reward', value: 'Assassin Class Unlock' },
    ],
    sections: [
      {
        heading: 'How the Opening Story Arc Unfolds',
        body: [
          'After completing several proving missions, Prince Calagan Faen summons you. His quest chain is the backbone of the Coalition Era and introduces you to the galactic Arbiter, Estelle Brokstrom.',
          'You do NOT have to finish every Faen mission immediately. The Arbiter pickup can wait while you earn credits and upgrade your ship, as long as you keep an eye on mission expiration dates once accepted.',
        ],
      },
      {
        heading: 'Step-by-Step Milestones',
        body: ['Follow this sequence to maximize unlocks and minimize casualties:'],
        bullets: [
          '1. Pick Up Arbiter Brokstrom: Transport her safely. Avoid picking fights along the route.',
          '2. Arbiter Neutrality: You are asked to prove the Arbiter’s impartiality across rival faction worlds. Choose diplomatic/passenger routes unless you already have an upgraded Spy/Combat team.',
          '3. Delayed Settlement & Saere Vento: Returning to Calagan Faen introduces Saere Vento — one of the best early Contacts in the game for recruiting Wardens, Navigators, and Merchants.',
          '4. Valencia & Duel of Assassins / Zette Faen: Wait until you have 4 dedicated Crew Combat fighters with Tier 4+ gear before confronting the Vatborn Monster!',
        ],
        tip: {
          title: 'Permanent Account Unlock',
          text: 'Defeating the Vatborn Monster in the Faen storyline permanently unlocks the Assassin job for future Captains. Rallying Princes to the Arbiter before Era 1 ends unlocks the Coalition Founder achievement.',
          variant: 'timing',
        },
      },
    ],
  },

  // PILLAR 2: SHIP & SPACE COMBAT
  {
    id: 'pillar-ship-combat',
    title: 'Ship & Space Combat',
    subtitle: 'Defense Dice, Range & Escape',
    tier: 'pillar',
    parentId: 'charter-root',
    focusGroup: 'combat',
    crestColor: 'crimson',
    statusSymbol: 'combat',
    glyph: 'ship',
    category: 'Ship Combat',
    eraTiming: 'All Eras',
    difficulty: 'Essential',
    readTime: '6 min read',
    keywords: ['ship combat', 'dice', 'strong dice', 'standard dice', 'range', 'escape', 'surrender', 'defense'],
    tooltipMeta: [
      { label: 'Core Stat', value: 'Defense Dice (Pilot+Elec)', highlight: 'crimson' },
      { label: 'Ideal Defense', value: '20+ Early / 35+ Late', highlight: 'gold' },
      { label: 'Ranges', value: '1 (Board) to 5 (Flee)' },
      { label: 'Escape Skill', value: 'Skip Off The Void' },
      { label: 'Key Rule', value: 'Bribe or Flee Bad Fights' },
    ],
    visualScreenId: 'ship-combat',
    sections: [
      {
        heading: 'How Ship Combat Dice Work',
        body: [
          'Every shot fired and every evasion check in Ship Combat rolls two kinds of dice: Strong Dice (green/gold, ~40% success per die) and Standard Dice (~20% success per die).',
          'Defense Dice come from your Ship Defense % (Piloting or Electronics, whichever is higher + Defense Pattern Matrix modules) combined with Command dice from Officers/Commanders. Because Piloting and Electronics protect you every single turn, stacking Defense Dice makes you nearly untouchable by early pirates.',
        ],
      },
      {
        heading: 'Range 1 to 5 Tactical Guide',
        body: ['Understanding Range decides whether you board, snipe, or escape:'],
        table: {
          headers: ['Range', 'Combat Role', 'Primary Weapons', 'Tactical Note'],
          rows: [
            ['Range 1', 'Boarding & Autocannons', 'Autocannon, Boarding', 'Crew Combat triggers here if you Advance'],
            ['Range 2', 'Close Brawl', 'Gravcannon, Plasma', 'High damage; dangerous against pirates'],
            ['Range 3', 'Mid-Range Standard', 'Plasma, Railgun, Lance', 'Balanced accuracy and moderate safety'],
            ['Range 4', 'Long-Range Artillery', 'Torpedo, Railgun', 'Great for kiting close-range brawlers'],
            ['Range 5', 'Escape Orbit', 'Torpedo (some)', 'Must reach Range 5 to Escape combat'],
          ],
        },
      },
      {
        heading: 'When & How To Escape or Surrender',
        body: [
          'Never fight a Military Officer patrol or Bounty Hunter ship that outclasses your hull.',
          'At the pre-combat hail screen, check your Reputation and Talents: use Diplomatic/Smuggler Talents to bribe or smooth-talk your way out, or use Surrender Cargo if carrying nothing precious. If combat begins, spam Range-increase Talents (All The Power, Twitch Surge, Evasive Maneuvers) until Range 5, or trigger Navigator Lv 11 Skip Off The Void to vanish immediately.',
        ],
      },
    ],
  },

  {
    id: 'guide-ship-upgrades',
    title: 'Ships & Upgrade Path',
    subtitle: 'Components, Drydock & Best Hulls',
    tier: 'guide',
    parentId: 'pillar-ship-combat',
    focusGroup: 'combat',
    crestColor: 'gold',
    statusSymbol: 'essential',
    glyph: 'shield',
    category: 'Ship Building',
    eraTiming: 'AE 211.00 – 218.00',
    difficulty: 'Intermediate',
    readTime: '7 min read',
    keywords: ['ships', 'juror', 'palace interceptor', 'galtak freighter', 'sword battlecruiser', 'wolf vector', 'components', 'drydock'],
    tooltipMeta: [
      { label: 'When To Upgrade', value: '350k–600k Credits Saved', highlight: 'gold' },
      { label: 'First Modules', value: 'Defense Pattern Matrix', highlight: 'blue' },
      { label: 'Top Mid Hulls', value: 'Juror / Wolf Vector' },
      { label: 'Top End Hulls', value: 'Sword Battlecruiser' },
      { label: 'Rule', value: 'Always Upgrade in Drydock' },
    ],
    visualScreenId: 'ship-components',
    sections: [
      {
        heading: 'Priority Component Upgrade Order',
        body: [
          'Before buying an expensive new hull, upgrade key internal components on your starter ship. Components transfer value poorly when sold, so focus on high-impact defensive and operational slots:',
        ],
        bullets: [
          '1. Defense Pattern Matrix (Small Slots): Stack 2–4 of these early. +Defense% and +Pilot/Electronics dice are the single highest-value survival upgrade.',
          '2. Fuel Tank & Engine: Ensure you can make 3–4 quadrant jumps without running dry, and pick an engine with high Agility/Speed for Range control.',
          '3. Officer Cabins & Crew Quarters: More Officer slots mean triple-job powerhouses (e.g., Commander/Military Officer/Zealot) generating huge Command dice.',
          '4. Weapons (Match Your Range!): Never mix Range 1 Autocannons with Range 4 Torpedoes unless building a specific hybrid. Pick one range band (e.g., Range 3–4 Torp/Plasma or Range 1–2 Boarding) and commit.',
        ],
      },
      {
        heading: 'Recommended Ship Progression',
        body: ['Popular hulls documented across the Star Traders community and wiki:'],
        table: {
          headers: ['Hull Name', 'Mass', 'Tier', 'Best Role'],
          rows: [
            ['Palace Interceptor', '2,400', 'Starter / Fast', 'Agile early mission runner & blockade dodger'],
            ['Galtak Freighter', '3,400', 'Starter', 'High cargo haulage once Trade Permits are earned'],
            ['Juror Class', '3,400', 'Early–Mid', 'All-rounder gunship & mission cruiser'],
            ['Wolf Vector', '5,000', 'Mid-Game', 'Fast interceptor/combat platform with 5–6 Officers'],
            ['Aegis Freighter', '6,000', 'Mid–Late Trade', 'Heavily armored merchant & salvage cruiser'],
            ['Sword Battlecruiser', '9,000', 'Endgame', 'Dominant warship for Jyeeta & Fleet combat'],
          ],
        },
        tip: {
          title: 'Drydock Golden Rule',
          text: 'Buy your second ship into Drydock at a high-tech Starport (Thulun, Alta Mesa, or Rychart). Keep flying your old ship to earn money while the new ship sits in Drydock getting upgraded over 20–40 weeks. Only switch active ships once every slot is properly fitted.',
          variant: 'do',
        },
      },
    ],
  },

  {
    id: 'guide-orbital-ops',
    title: 'Orbital Ops & Rumors',
    subtitle: 'Card Draw, Patrolling & Salvage',
    tier: 'guide',
    parentId: 'pillar-ship-combat',
    focusGroup: 'trade',
    crestColor: 'emerald',
    statusSymbol: 'trade',
    glyph: 'radio',
    category: 'Ship Operations',
    eraTiming: 'AE 210.30+',
    difficulty: 'Beginner',
    readTime: '5 min read',
    keywords: ['orbital ops', 'patrol', 'explore', 'spy', 'blockade', 'salvage', 'cards', 'rumors'],
    tooltipMeta: [
      { label: 'Mechanic', value: '5-Card Tactical Draw', highlight: 'gold' },
      { label: 'Patrolling', value: 'Fastest Legal Rep Gain', highlight: 'emerald' },
      { label: 'Exploring', value: 'Needs Doctor + Explorer' },
      { label: 'Key Talents', value: 'Card-Swap / Reroll' },
      { label: 'Rumors', value: 'Drive Prices & Hazards' },
    ],
    visualScreenId: 'orbital-ops',
    sections: [
      {
        heading: 'Mastering the 5-Card Orbital Draw',
        body: [
          'Patrolling, Exploring, Spying, Salvaging, and Blockading all use the 5-Card Draw minigame. Each turn, 5 cards appear in front of you—some good (Reputation, Loot, Rare Trade Goods, Mission Intel) and some terrible (Xeno Ambush, Radiation Storm, Ship Damage, Morale Loss).',
          'You draw 1 card at random unless you use Crew Talents that replace red/hazard cards with positive ones or reveal/remove bad draws!',
        ],
        bullets: [
          'Patrolling: Safest way to raise positive Reputation with a faction and clear negative rep. Bring Military Officer & Zealot card-manipulation talents.',
          'Exploring: High risk of Crew Injury and Xeno encounters. Always carry an Explorer, Scout, and Doctor with hazard-negation talents.',
          'Salvaging: Only appears during Orbital Salvage Rumors. Huge payouts in rare components and Xeno artifacts, but heavily guarded by scavengers.',
        ],
      },
      {
        heading: 'Using Rumors To Your Advantage',
        body: [
          'Rumors apply temporary modifiers to a Planet, Zone, or entire Quadrant. Check the Star Map Rumors panel before plotting long jumps:',
        ],
        table: {
          headers: ['Rumor Type', 'Effect On Galaxy', 'What You Should Do'],
          rows: [
            ['Merchant Fleet', 'Lowers Trade Laws & boosts supply', 'Ideal window for permitted cargo runs'],
            ['Trade Shortage', 'High demand & high Exchange prices', 'Sell matching goods at 2x–3x value'],
            ['Artifact Find', 'Spawns rare Exploration drops', 'Bring Explorer + Combat Squad if geared'],
            ['Crimson Pox / Plague', 'Crew infection & quarantines', 'Equip Doctor sanitation talents & Meds'],
            ['Solar War / Blockade', 'Heavy Military patrols & hostility', 'Avoid or bribe unless hunting targets'],
          ],
        },
      },
    ],
  },

  // PILLAR 3: CREW & BOARDING COMBAT
  {
    id: 'pillar-crew-combat',
    title: 'Crew & Boarding Combat',
    subtitle: '4v4 Positioning, Slots & Officers',
    tier: 'pillar',
    parentId: 'charter-root',
    focusGroup: 'combat',
    crestColor: 'crimson',
    statusSymbol: 'combat',
    glyph: 'sword',
    category: 'Crew Combat',
    eraTiming: 'AE 211.00+',
    difficulty: 'Essential',
    readTime: '6 min read',
    keywords: ['crew combat', 'boarding', 'slots', 'swordsman', 'pistoleer', 'soldier', 'doctor', 'combat medic', 'xeno hunter'],
    tooltipMeta: [
      { label: 'Format', value: '4v4 Turn-Based Slots', highlight: 'crimson' },
      { label: 'Front (1–2)', value: 'Swordsman / Shock Trooper', highlight: 'gold' },
      { label: 'Back (3–4)', value: 'Soldier / Medic / Sniper' },
      { label: 'Gear Rule', value: 'Upgrade Weapon & Armor Lv4+' },
      { label: 'Critical Heal', value: 'Doctor + Combat Medic' },
    ],
    visualScreenId: 'crew-combat',
    sections: [
      {
        heading: 'How 4v4 Slot Positioning Works',
        body: [
          'Crew Combat triggers during ship boarding, planetary exploration hazards, and storyline boss battles (like the Vatborn Monster). Both sides arrange 4 fighters in Slots 1 (Front) through 4 (Back).',
          'Weapons and Talents are strictly restricted by which Slot your fighter stands in and which enemy Slots they can target. If your Swordsman gets knocked back to Slot 4, they waste turns moving forward unless they have movement attacks!',
        ],
        table: {
          headers: ['Slot', 'Recommended Jobs', 'Weapon Type', 'Primary Job In Fight'],
          rows: [
            ['Slot 1 (Front)', 'Swordsman / Assassin / Zealot', 'Blades / Heavy', 'High Parry/Dodge tanking & Bleed/Stun'],
            ['Slot 2 (Mid-Front)', 'Shock Trooper / Pistoleer', 'Shotgun / Pistol', 'Armor shred, AoE shotgun & flexible target'],
            ['Slot 3 (Mid-Back)', 'Combat Medic / Doctor / Soldier', 'Pistol / Rifle', 'Healing, Debuff cleanse & Rifle fire'],
            ['Slot 4 (Rear)', 'Xeno Hunter / Bounty Hunter / Sniper', 'Sniper / Rifle', 'High-crit single target & anti-Xeno'],
          ],
        },
      },
      {
        heading: 'Why Officers Dominate Crew Combat',
        body: [
          'Regular crew can only hold 1 Job. Your Captain and Officers can hold up to 3 Jobs simultaneously! Combining complementary combat jobs creates unstoppable synergy:',
        ],
        bullets: [
          'Frontline Tank: Swordsman + Assassin + Zealot (stacks Parry, Stealth, and self-buffs).',
          'Team Sustain: Doctor + Combat Medic + Pistoleer (cleanses Bleed/Bio-Poison while still shooting).',
          'Boss Killer: Soldier + Xeno Hunter + Bounty Hunter (massive Rifle/Plasma accuracy + Stun/Armor piercing).',
        ],
      },
    ],
  },

  {
    id: 'guide-jobs-talents',
    title: 'Jobs & Essential Talents',
    subtitle: 'Must-Have Crew Abilities',
    tier: 'guide',
    parentId: 'pillar-crew-combat',
    focusGroup: 'all',
    crestColor: 'sapphire',
    statusSymbol: 'essential',
    glyph: 'users',
    category: 'Crew & Jobs',
    eraTiming: 'All Eras',
    difficulty: 'Beginner',
    readTime: '6 min read',
    keywords: ['jobs', 'classes', 'talents', 'skip off the void', 'saved by the bell', 'quartermaster', 'navigator', 'command'],
    tooltipMeta: [
      { label: 'Officer Cap', value: '3 Jobs Per Officer', highlight: 'gold' },
      { label: 'Crew Cap', value: '1 Job Per Crew Member' },
      { label: '#1 Talent', value: 'Skip Off The Void (Nav 11)', highlight: 'blue' },
      { label: '#2 Talent', value: 'Saved by the Bell (Doc 5)' },
      { label: 'Bridge King', value: 'Commander + Mil. Officer' },
    ],
    sections: [
      {
        heading: 'The Bridge & Utility Talents You Must Unlock',
        body: [
          'Your crew’s Talents save you hundreds of thousands of credits and prevent game-ending disasters. Make sure these jobs are always represented on your roster:',
        ],
        table: {
          headers: ['Job', 'Rank', 'Must-Have Talent', 'What It Does'],
          rows: [
            ['Navigator', '11', 'Skip Off The Void', 'Instant escape from non-story ship combat'],
            ['Doctor', '5', 'Saved by the Bell', 'Prevents a crew member from dying in combat'],
            ['Quartermaster', '1–5', 'Conscription / Vigilance', 'Recruits cheaper crew & boosts ship morale'],
            ['Engineer / Mechanic', '1–5', 'Patchwork / Void Resistant', 'Repairs hull for free after storms/combat'],
            ['Pilot / E-Tech', '5–8', 'Twitch Surge / Steady Hands', 'Boosts ship range movement & defense dice'],
            ['Merchant / Diplomat', '1–8', 'Favorable Terms', 'Increases mission payout & trade margins'],
          ],
        },
      },
      {
        heading: 'Command Dice Stacking',
        body: [
          'Command is the most underrated stat in Star Traders: Frontiers. Every Commander, Military Officer, and Zealot on your ship adds Command dice directly to your Ship Combat attack AND defense pools without taking up component slots!',
          'In mid-to-late game, keeping 3–5 Military Officers / Commanders on board easily adds 25–40 extra dice to every ship battle.',
        ],
      },
    ],
  },

  // PILLAR 4: FACTIONS, CONTACTS & TRADE
  {
    id: 'pillar-factions-trade',
    title: 'Factions, Contacts & Trade',
    subtitle: '9 Houses, Permits & Exchanges',
    tier: 'pillar',
    parentId: 'charter-root',
    focusGroup: 'trade',
    crestColor: 'emerald',
    statusSymbol: 'trade',
    glyph: 'coins',
    category: 'Economy & Politics',
    eraTiming: 'All Eras',
    difficulty: 'Essential',
    readTime: '6 min read',
    keywords: ['factions', 'houses', 'syndicates', 'contacts', 'trade', 'permits', 'reputation', 'black market'],
    tooltipMeta: [
      { label: 'Polities', value: '6 Great Houses · 3 Syndicates', highlight: 'gold' },
      { label: 'Contact Access', value: 'Effective Reputation', highlight: 'blue' },
      { label: 'Trade Key', value: 'Trade Permits Lv 1–4' },
      { label: 'Smuggling', value: 'Black Market Access' },
      { label: 'Warning', value: 'Rival Factions Lose Rep' },
    ],
    visualScreenId: 'contact-services',
    sections: [
      {
        heading: 'How Effective Reputation Works',
        body: [
          'Your ability to buy Trade Permits, Military Ranks, Ship Upgrades, or Elite Recruits from a Contact depends on Effective Reputation = (Your Faction Rep) + (Your Personal Rep with that Contact).',
          'If a Faction hates you (-50 Rep), even a friendly Contact from that Faction won’t sell you top services until you repair your standing by Patrolling or running missions for them.',
        ],
      },
      {
        heading: 'Trade Permits & Legal Hauling',
        body: [
          'Every Exchange classifies goods by Legality Level (1 to 10). Trying to sell Level 4+ goods without a Trade Permit triggers hefty fines, confiscations, and reputation penalties.',
        ],
        bullets: [
          'Purchase Trade Permit Level 1–2 early from any allied Politician, Spice Trader, or Prince Contact.',
          'Upgrade to Permit Level 3–4 once you have 100+ Cargo Hold and Merchant talents (Market Confidant, Blockade Runner).',
          'Smugglers bypass Permits entirely by selling restricted goods at Black Markets (unlocked via Smuggler/Fence Contacts).',
        ],
      },
    ],
  },

  {
    id: 'guide-all-factions',
    title: 'All 9 Factions Directory',
    subtitle: 'Great Houses & Syndicates',
    tier: 'guide',
    parentId: 'pillar-factions-trade',
    focusGroup: 'trade',
    crestColor: 'gold',
    statusSymbol: 'friendly',
    glyph: 'shield',
    category: 'Factions',
    eraTiming: 'All Eras',
    difficulty: 'Beginner',
    readTime: '7 min read',
    keywords: ['thulun', 'steel song', 'javat', 'alta mesa', 'moklumnue', 'zenrin', 'cadar', 'rychart', 'de valtos'],
    tooltipMeta: [
      { label: 'Great Houses', value: '6 Traditional Polities', highlight: 'gold' },
      { label: 'Syndicates', value: '3 Mercantile/Mil Powers', highlight: 'crimson' },
      { label: 'Best Defense Tech', value: 'Thulun & Alta Mesa' },
      { label: 'Best Crew Combat', value: 'Steel Song & Cadar' },
      { label: 'Best Trade/Spy', value: 'Moklumnue & Rychart' },
    ],
    sections: [
      {
        heading: 'The Six Great Houses',
        body: ['Traditional dynasties descended from the Exodus fleet:'],
        table: {
          headers: ['House', 'Creed / Focus', 'Signature Strength'],
          rows: [
            ['House Thulun', 'Tech & Pride', 'High-end fuel/reactor tech, diplomats & strong armor'],
            ['Clan Steel Song', 'Zealous Warriors', 'Elite Blade Dancers, Swordsmen & ground combat'],
            ['Clan Javat', 'Science & Lineage', 'Exploration, salvage modules & deep family networks'],
            ['Alta Mesa', 'Superiority in Flight', 'Agile ships, elite Pilots & Wing Leaders'],
            ['Clan Moklumnue', 'Trade Unites Us All', 'High-profit trading, Merchants & Mediators'],
            ['Clan Zenrin', 'We Are All Memories', 'Stealth, strict honor codes & Bodyguards'],
          ],
        },
      },
      {
        heading: 'The Three Syndicates',
        body: ['Ruthless corporate-military superpowers:'],
        table: {
          headers: ['Syndicate', 'Focus', 'Signature Strength'],
          rows: [
            ['Cadar Syndicate', 'Military Might', 'Shock Troopers, heavy torpedoes & warships'],
            ['Rychart Syndicate', 'Espionage & Intel', 'Spies, stealth sensors & covert operations'],
            ['De Valtos Syndicate', 'Ambition & Carriers', 'Heavy cargo liners, luxury cabins & battlecarriers'],
          ],
        },
      },
    ],
  },

  // PILLAR 5: GALACTIC ERAS & LORE
  {
    id: 'pillar-eras',
    title: 'Galactic Eras & Crisis Guide',
    subtitle: 'Coalition, Hunna, Plague & Jyeeta',
    tier: 'pillar',
    parentId: 'charter-root',
    focusGroup: 'lore',
    crestColor: 'crimson',
    statusSymbol: 'warning',
    glyph: 'skull',
    category: 'Eras & Endgame',
    eraTiming: 'AE 210.00 – 240.00+',
    difficulty: 'Intermediate',
    readTime: '6 min read',
    keywords: ['eras', 'coalition', 'hunna', 'plague', 'crimson pox', 'jyeeta', 'xeno', 'timeline'],
    tooltipMeta: [
      { label: 'Era 1', value: 'Coalition & Hunna', highlight: 'gold' },
      { label: 'Era 2', value: 'Coalition Dissension', highlight: 'blue' },
      { label: 'Era 3', value: 'Plague (Crimson Pox)' },
      { label: 'Era 4', value: 'Jyeeta Brood Awakening', highlight: 'crimson' },
      { label: 'Prep Rule', value: 'Doctors + Anti-Xeno Gear' },
    ],
    sections: [
      {
        heading: 'Chronological Progression of Galactic Eras',
        body: [
          'Eras reshape the entire Star Map—altering faction alliances, spawning unique story vignettes, and introducing new existential threats.',
        ],
        table: {
          headers: ['Era', 'Trigger Window', 'Main Threat', 'Required Preparation'],
          rows: [
            ['1. Coalition Era', 'AE 210.00–224', 'Hunna Rebels & Pirates', 'Defense Matrix, Local Missions, Faen Arc'],
            ['2. Coalition Dissension', 'Mid-Game (~AE 220+)', 'House Wars & Blockades', 'Permits, High Rep, Skip Off The Void'],
            ['3. Plague Era', 'Mid-Late Crisis', 'Crimson Pox Outbreak', 'Doctors (Biochemist), Meds, Quarantine ops'],
            ['4. Jyeeta Era', 'Endgame Crisis', 'Xeno Jyeeta Brood', '35+ Ship Defense, Xeno Hunters, Rail/Plasma'],
          ],
        },
      },
    ],
  },

  {
    id: 'guide-xeno-eras',
    title: 'Surviving Plague & Jyeeta',
    subtitle: 'Crimson Pox & Anti-Xeno Tactics',
    tier: 'guide',
    parentId: 'pillar-eras',
    focusGroup: 'lore',
    crestColor: 'crimson',
    statusSymbol: 'warning',
    glyph: 'flame',
    category: 'Late Game',
    eraTiming: 'AE 216.00+',
    difficulty: 'Advanced',
    readTime: '6 min read',
    keywords: ['jyeeta', 'xeno', 'crimson pox', 'plague', 'anti-xeno', 'avengent down', 'xeno hunter'],
    tooltipMeta: [
      { label: 'Bio Threat', value: 'Crimson Pox Quarantine', highlight: 'gold' },
      { label: 'Void Threat', value: 'Jyeeta Brood Ships', highlight: 'crimson' },
      { label: 'Required Job', value: 'Xeno Hunter + Doctor' },
      { label: 'Escape Key', value: 'Skip Off The Void' },
      { label: 'Avoid', value: 'Fighting Xeno Under-Buffed' },
    ],
    sections: [
      {
        heading: 'Handling the Plague Era (Crimson Pox)',
        body: [
          'When Crimson Pox erupts across quadrants, infected worlds restrict docking and crew can catch fatal contagion during orbital drops or Mob Attack vignettes.',
          'Before this era hits, recruit at least two Doctors or Combat Medics, train cure/sanitation Talents, and stock your cargo hold with Medical Supplies to profit safely from relief missions.',
        ],
      },
      {
        heading: 'Fighting or Escaping the Jyeeta Xeno',
        body: [
          'Jyeeta Brood vessels hit far harder than human pirates and inflict brutal radiation, bio-poison, and hull damage. In Crew Combat, Xeno Terrox and Jyeeta horrors deal massive Bleed/Poison.',
        ],
        bullets: [
          'If you are a Trader/Explorer: DO NOT fight Jyeeta ships. Keep Navigator Rank 11 Skip Off The Void ready and stack Range-increase Talents.',
          'If you are a Combat Hunter: Stack 35+ Defense Dice (Command + Electronics/Pilot), bring 2 Xeno Hunters in Slots 3–4, and equip Anti-Xeno gear from High Military worlds.',
        ],
      },
    ],
  },
];
