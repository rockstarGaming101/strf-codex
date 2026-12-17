import React from 'react';
import {
  Anchor,
  Coins,
  Compass,
  Crown,
  Flame,
  Heart,
  Radio,
  ScrollText,
  Shield,
  Skull,
  Star,
  Sword,
  Swords,
  Users,
  Zap,
} from 'lucide-react';
import type { CrestColor, StatusSymbol, WikiArticle } from '../data/wikiData';

export const CREST_PALETTE: Record<
  CrestColor,
  { shieldBg: string; shieldBorder: string; ringGlow: string; emblem: string }
> = {
  crimson: {
    shieldBg: '#7E211D',
    shieldBorder: '#C8A252',
    ringGlow: 'rgba(139, 38, 34, 0.35)',
    emblem: '#F4EDE0',
  },
  sapphire: {
    shieldBg: '#1D4468',
    shieldBorder: '#C8A252',
    ringGlow: 'rgba(59, 130, 196, 0.3)',
    emblem: '#E8F2FC',
  },
  gold: {
    shieldBg: '#6A511D',
    shieldBorder: '#DFBE74',
    ringGlow: 'rgba(200, 162, 82, 0.32)',
    emblem: '#FFF4D6',
  },
  emerald: {
    shieldBg: '#1F4D3A',
    shieldBorder: '#C8A252',
    ringGlow: 'rgba(46, 125, 92, 0.3)',
    emblem: '#E3F7EC',
  },
  slate: {
    shieldBg: '#2F3338',
    shieldBorder: '#9A8866',
    ringGlow: 'rgba(154, 136, 102, 0.25)',
    emblem: '#E7E0D3',
  },
};

export const HeraldicShield: React.FC<{
  color: CrestColor;
  crown?: boolean;
  size?: 'sm' | 'md' | 'lg';
}> = ({ color, crown = false, size = 'md' }) => {
  const palette = CREST_PALETTE[color];
  const dims =
    size === 'lg' ? 'w-9 h-11' : size === 'sm' ? 'w-6 h-7' : 'w-7 h-8';

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${dims}`}>
      {crown && (
        <Crown
          className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 text-[#E5C16C] drop-shadow"
          strokeWidth={2.2}
        />
      )}
      <svg viewBox="0 0 36 42" className="w-full h-full drop-shadow-md" aria-hidden="true">
        <path
          d="M3 4 L18 1 L33 4 L33 20 C33 31 24 37.5 18 40.5 C12 37.5 3 31 3 20 Z"
          fill={palette.shieldBg}
          stroke={palette.shieldBorder}
          strokeWidth="2"
        />
        <path
          d="M18 7 L21 15 L29 18 L21 21 L18 31 L15 21 L7 18 L15 15 Z"
          fill={palette.emblem}
          opacity="0.92"
        />
      </svg>
    </div>
  );
};

export const NodeGlyph: React.FC<{
  glyph: WikiArticle['glyph'];
  className?: string;
}> = ({ glyph, className = 'w-7 h-7 text-[#E8DEC8]' }) => {
  switch (glyph) {
    case 'compass':
      return <Compass className={className} strokeWidth={1.6} />;
    case 'shield':
      return <Shield className={className} strokeWidth={1.6} />;
    case 'sword':
      return <Sword className={className} strokeWidth={1.6} />;
    case 'ship':
      return <Anchor className={className} strokeWidth={1.6} />;
    case 'users':
      return <Users className={className} strokeWidth={1.6} />;
    case 'coins':
      return <Coins className={className} strokeWidth={1.6} />;
    case 'scroll':
      return <ScrollText className={className} strokeWidth={1.6} />;
    case 'skull':
      return <Skull className={className} strokeWidth={1.6} />;
    case 'radio':
      return <Radio className={className} strokeWidth={1.6} />;
    case 'anchor':
      return <Anchor className={className} strokeWidth={1.6} />;
    case 'flame':
      return <Flame className={className} strokeWidth={1.6} />;
    case 'star':
    default:
      return <Star className={className} strokeWidth={1.6} />;
  }
};

export const StatusRimIcon: React.FC<{
  status: StatusSymbol;
}> = ({ status }) => {
  switch (status) {
    case 'friendly':
      return (
        <span
          title="Beginner Friendly"
          className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#151210] border border-[#5B4B2E] text-[#4C9BE8] shadow"
        >
          <Heart className="w-3 h-3 fill-current" />
        </span>
      );
    case 'combat':
      return (
        <span
          title="Combat Doctrine"
          className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#151210] border border-[#7E211D] text-[#E06C65] shadow"
        >
          <Swords className="w-3 h-3" />
        </span>
      );
    case 'warning':
      return (
        <span
          title="High Risk / Late Era"
          className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#151210] border border-[#8A4B1B] text-[#E58D44] shadow"
        >
          <Zap className="w-3 h-3 fill-current" />
        </span>
      );
    case 'trade':
      return (
        <span
          title="Trade & Economy"
          className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#151210] border border-[#2E6A52] text-[#60B892] shadow"
        >
          <Coins className="w-3 h-3" />
        </span>
      );
    case 'essential':
    default:
      return (
        <span
          title="Core Essential"
          className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#151210] border border-[#C8A252] text-[#E2BD6B] shadow"
        >
          <Crown className="w-3 h-3" />
        </span>
      );
  }
};
