export interface GlossaryEntry {
  term: string;
  category: 'Ship & Flight' | 'Crew & Combat' | 'Economy & Politics' | 'World & Eras';
  shortAnswer: string;
  whenToCare: string;
  howToHandle: string;
}

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: 'Strong Dice vs Standard Dice',
    category: 'Ship & Flight',
    shortAnswer: 'Strong Dice succeed on ~40% of rolls (from Ship Components & Weapons); Standard Dice succeed on ~20% (from Crew Skills).',
    whenToCare: 'Every ship battle, boarding check, and skill save.',
    howToHandle: 'Always push Ship Skill Pools to 100%+ so your ship components contribute full Strong Dice instead of suffering red penalties.',
  },
  {
    term: 'Effective Reputation',
    category: 'Economy & Politics',
    shortAnswer: 'Combined score of your Faction Standing + Personal Standing with a specific Contact.',
    whenToCare: 'Whenever buying Trade Permits, Military Ranks, Ship Upgrades, or Specialist Recruits.',
    howToHandle: 'Run missions for that Contact AND Patrol in their faction’s orbit to boost both halves quickly.',
  },
  {
    term: 'Skip Off The Void',
    category: 'Ship & Flight',
    shortAnswer: 'Rank 11 Navigator Talent that lets you immediately escape non-story ship combat.',
    whenToCare: 'Mid-to-late game (AE 214+) when Xeno or elite Bounty Hunters ambush you.',
    howToHandle: 'Always keep at least 1–2 Navigators leveled to Rank 11 and avoid wasting this talent cooldown on trivial pirates.',
  },
  {
    term: 'Saved by the Bell',
    category: 'Crew & Combat',
    shortAnswer: 'Rank 5 Doctor Talent that prevents a crew member from permanently dying when reduced to 0 HP.',
    whenToCare: 'All Crew Combat, boarding fights, and exploration hazards.',
    howToHandle: 'Train 1–2 Doctors to Rank 5 early; it acts as life insurance for your irreplaceable Officers.',
  },
  {
    term: 'Spice & Morale',
    category: 'Crew & Combat',
    shortAnswer: 'Crew happiness resource. Low Morale (<50%) causes failed skill checks, desertions, and mutiny.',
    whenToCare: 'After long hyperwarp jumps, storms, or taking hull/crew damage.',
    howToHandle: 'Buy Spice at any planet’s Spice Hall, or use Quartermaster/Officer morale-boost talents between jumps.',
  },
  {
    term: 'Drydock Refitting',
    category: 'Ship & Flight',
    shortAnswer: 'Storing a newly purchased ship in port while swapping its components before making it your active vessel.',
    whenToCare: 'When upgrading from your starter ship (around 400k–600k Credits saved).',
    howToHandle: 'Keep flying your old ship to earn cash while the new ship upgrades week-by-week in Drydock.',
  },
  {
    term: 'Trade Permits (Lv 1–4)',
    category: 'Economy & Politics',
    shortAnswer: 'Legal licenses purchased from Contacts allowing you to trade higher-legality Exchange goods.',
    whenToCare: 'Before hauling any cargo rated Legality 3 or higher.',
    howToHandle: 'Buy Lv 1–2 from allied Politician/Merchant Contacts; without permits, patrols fine or confiscate your cargo.',
  },
  {
    term: 'Command Dice',
    category: 'Ship & Flight',
    shortAnswer: 'Extra universal Ship Combat dice contributed by Commanders, Military Officers, and Zealots.',
    whenToCare: 'From Year 212 onward as ship fights intensify.',
    howToHandle: 'Assign Officer jobs like Military Officer + Commander so their Command dice boost both Attack and Defense pools.',
  },
  {
    term: 'Crimson Pox',
    category: 'World & Eras',
    shortAnswer: 'Galactic plague during the Plague Era that infects worlds, blocks docking, and sickens crew.',
    whenToCare: 'Era 3 (Mid-late game).',
    howToHandle: 'Carry Doctors with Biochemist/Sanitation talents and trade Medical Supplies to quarantined worlds.',
  },
  {
    term: 'Water-Fuel & Hyperwarp',
    category: 'Ship & Flight',
    shortAnswer: 'Ship fuel consumed by quadrant jumps and orbital maneuvers.',
    whenToCare: 'Every single flight.',
    howToHandle: 'Never drop below 40% fuel before entering an unaligned or wild quadrant; stranded jumps destroy hull & crew.',
  },
];
