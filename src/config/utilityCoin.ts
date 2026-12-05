export interface UtilityCoinLiveStats {
  priceUsd: number;
  priceNative: number;
  marketCap: number;
  liquidityUsd: number;
  volume24h: number;
  priceChange1h: number;
  priceChange6h: number;
  priceChange24h: number;
  buys24h: number;
  sells24h: number;
  holderCount: number;
  mintAuthorityDisabled: boolean;
  freezeAuthorityDisabled: boolean;
  devBalancePct: number;
  topHoldersPct: number;
  createdAt: string;
}

export const UTILITY_COIN = {
  name: 'Veltron',
  symbol: 'VLT55',
  ticker: '$VLT55',
  mint: 'EEdZywu9P4bsaJtjUP4p85wHtBbmZVrgmMBS7dZppump',
  pairAddress: '7w2sR3YEUvBdMzZ7yWVuEEf2QuXMdNDyroV7MJyeFaaj',
  logo: './coins/vlt55.jpg',
  network: 'Solana',
  launchpad: 'pump.fun',
  tokenStandard: 'Token-2022',
  totalSupply: 1_000_000_000,
  pumpFunUrl: 'https://pump.fun/coin/EEdZywu9P4bsaJtjUP4p85wHtBbmZVrgmMBS7dZppump',
  dexScreenerUrl:
    'https://dexscreener.com/solana/7w2sR3YEUvBdMzZ7yWVuEEf2QuXMdNDyroV7MJyeFaaj',
  solscanUrl:
    'https://solscan.io/token/EEdZywu9P4bsaJtjUP4p85wHtBbmZVrgmMBS7dZppump',
  xUrl: 'https://x.com/veltronvlt55',
  xHandle: '@veltronvlt55',
  dexScreenerApi:
    'https://api.dexscreener.com/latest/dex/tokens/EEdZywu9P4bsaJtjUP4p85wHtBbmZVrgmMBS7dZppump',
  jupiterApi:
    'https://api.jup.ag/tokens/v2/search?query=EEdZywu9P4bsaJtjUP4p85wHtBbmZVrgmMBS7dZppump',
} as const;

// Verified on-chain snapshot used for instant initial paint before live hydration
export const INITIAL_UTILITY_STATS: UtilityCoinLiveStats = {
  priceUsd: 0.000001653,
  priceNative: 0.00000002991,
  marketCap: 1653.68,
  liquidityUsd: 1716.4,
  volume24h: 34.69,
  priceChange1h: -14.29,
  priceChange6h: -14.29,
  priceChange24h: -18.7,
  buys24h: 14,
  sells24h: 3,
  holderCount: 6,
  mintAuthorityDisabled: true,
  freezeAuthorityDisabled: true,
  devBalancePct: 2.16,
  topHoldersPct: 3.51,
  createdAt: '2026-11-29T07:49:43Z',
};

export const UTILITY_PERKS = [
  {
    title: 'Priority Raid Routing',
    detail:
      'Hold $VLT55 to jump the Auto Group Raiding queue and unlock higher concurrent squad throughput.',
  },
  {
    title: 'Free Forever Access',
    detail:
      'Every CoinPumper tool is 100% free. Verified $VLT55 holders get priority routing and extra perks on top.',
  },
  {
    title: 'Hype AI Pro Credits',
    detail:
      'Unlock unlimited CT reply scripts, meme packs, and custom campaign voices inside Hype AI.',
  },
  {
    title: 'Community Boost Alignment',
    detail:
      'CoinPumper’s native ecosystem token—built transparently on pump.fun with zero hidden minting.',
  },
] as const;

export function getDexScreenerEmbedUrl(
  chartType: 'marketCap' | 'price',
  interval: '5' | '15' | '60' | '240'
): string {
  const params = new URLSearchParams({
    embed: '1',
    loadChartSettings: '0',
    trades: '0',
    tabs: '0',
    info: '0',
    chartLeftToolbar: '0',
    chartDefaultOnMobile: '1',
    chartTheme: 'dark',
    theme: 'dark',
    chartStyle: '1',
    chartType,
    interval,
  });
  return `https://dexscreener.com/solana/${UTILITY_COIN.pairAddress}?${params.toString()}`;
}
