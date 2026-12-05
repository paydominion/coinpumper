import { UTILITY_COIN } from './utilityCoin';

export interface SocialChannel {
  id: 'pumpfun' | 'x' | 'teams';
  label: string;
  shortLabel: string;
  href: string;
  description: string;
}

export const SOCIAL_LINKS: SocialChannel[] = [
  {
    id: 'pumpfun',
    label: `pump.fun (${UTILITY_COIN.ticker})`,
    shortLabel: 'pump.fun',
    href: UTILITY_COIN.pumpFunUrl,
    description: `Trade ${UTILITY_COIN.name} (${UTILITY_COIN.ticker}) on pump.fun`,
  },
  {
    id: 'x',
    label: `X (${UTILITY_COIN.xHandle})`,
    shortLabel: 'X',
    href: UTILITY_COIN.xUrl,
    description: `Follow ${UTILITY_COIN.xHandle} for live updates`,
  },
  {
    id: 'teams',
    label: 'Microsoft Teams',
    shortLabel: 'Teams',
    href: 'https://teams.microsoft.com',
    description: 'Connect with our desk on Microsoft Teams',
  },
];
