export interface CandlePoint {
  o: number;
  h: number;
  l: number;
  c: number;
  v: number;
  t: number;
}

export interface PumpComment {
  id: string;
  user: string;
  handle?: string;
  timeAgo: string;
  coinSymbol: string;
  text: string;
  position: string;
  profit: string;
  profitPositive: boolean;
  avgEntry: string;
  likes: number;
  views: string;
  hypeAiReply: string;
}

export interface PumpCoin {
  id: string;
  name: string;
  symbol: string;
  mint: string;
  logo: string;
  hot?: boolean;
  priceDisplay: string;
  marketCap: string;
  changeLabel: string;
  changePositive: boolean;
  holders: string;
  lore: string;
  accentHex: string;
  candles: CandlePoint[];
}

// Real captured pump.fun trending tokens, local high-res logos, and OHLCV candles
export const PUMP_COINS: PumpCoin[] = [
  {
    id: 'jellykit',
    name: 'Jellykit',
    symbol: '$Jellykit',
    mint: 'As3rxG4S3zAfWiKfxdJmZNP2YERkif94yio9MZ7Jpump',
    logo: './coins/jellykit.webp',
    hot: true,
    priceDisplay: '$0.0₃7740',
    marketCap: '$745K',
    changeLabel: '+24,591%',
    changePositive: true,
    holders: '4,514',
    lore: 'Viral X toolkit phenomenon—most bookmarked post on X, dev claimed & dropped CA.',
    accentHex: '#3B82F6',
    // Real 15m parabolic breakout candles captured directly from pump.fun
    candles: [
      { o: 0.00000246, h: 0.00000334, l: 0.00000202, c: 0.00000289, v: 4358, t: 92 },
      { o: 0.00000289, h: 0.00001028, l: 0.00000284, c: 0.00000981, v: 7791, t: 196 },
      { o: 0.00000981, h: 0.00002797, l: 0.00000690, c: 0.00002467, v: 40640, t: 1003 },
      { o: 0.00002467, h: 0.00004044, l: 0.00001771, c: 0.00002751, v: 60969, t: 1919 },
      { o: 0.00002751, h: 0.00004955, l: 0.00001872, c: 0.00004131, v: 42758, t: 1106 },
      { o: 0.00004131, h: 0.00005346, l: 0.00003284, c: 0.00004321, v: 25625, t: 594 },
      { o: 0.00004321, h: 0.00007390, l: 0.00003873, c: 0.00004836, v: 105458, t: 2336 },
      { o: 0.00004836, h: 0.00014300, l: 0.00003206, c: 0.00012607, v: 146090, t: 3549 },
      { o: 0.00012607, h: 0.00028610, l: 0.00010827, c: 0.00025203, v: 246848, t: 5143 },
      { o: 0.00025203, h: 0.00037817, l: 0.00023692, c: 0.00032478, v: 181627, t: 3944 },
      { o: 0.00032478, h: 0.00037230, l: 0.00022400, c: 0.00032650, v: 138616, t: 3359 },
      { o: 0.00032650, h: 0.00042900, l: 0.00020830, c: 0.00040823, v: 174608, t: 3699 },
      { o: 0.00040823, h: 0.00062479, l: 0.00039072, c: 0.00051321, v: 199587, t: 4584 },
      { o: 0.00051321, h: 0.00073826, l: 0.00046820, c: 0.00061539, v: 151080, t: 3544 },
      { o: 0.00061539, h: 0.00112132, l: 0.00061539, c: 0.00099754, v: 376246, t: 5352 },
      { o: 0.00099754, h: 0.00101678, l: 0.00067907, c: 0.00081731, v: 160068, t: 3068 },
      { o: 0.00081731, h: 0.00096698, l: 0.00063235, c: 0.00090974, v: 148747, t: 2501 },
      { o: 0.00090974, h: 0.00152207, l: 0.00087524, c: 0.00122164, v: 298207, t: 4201 },
    ],
  },
  {
    id: 'sie',
    name: 'SIE',
    symbol: '$SIE',
    mint: 'FiZoArfghnSgPHbzbTSFtBJnn9nWEYZc4uJAp8vmpump',
    logo: './coins/sie.jpg',
    hot: true,
    priceDisplay: '$0.0₃1047',
    marketCap: '$98K',
    changeLabel: '+5,326%',
    changePositive: true,
    holders: '1,290',
    lore: 'Explosive microcap sprint—15 consecutive 5m momentum waves from $2K floor.',
    accentHex: '#3B82F6',
    candles: [
      { o: 0.00000209, h: 0.00000517, l: 0.00000209, c: 0.00000470, v: 4769, t: 102 },
      { o: 0.00000470, h: 0.00000757, l: 0.00000375, c: 0.00000712, v: 4530, t: 168 },
      { o: 0.00000712, h: 0.00001225, l: 0.00000626, c: 0.00001183, v: 5472, t: 201 },
      { o: 0.00001183, h: 0.00001186, l: 0.00000757, c: 0.00000782, v: 5257, t: 172 },
      { o: 0.00000782, h: 0.00001559, l: 0.00000739, c: 0.00001489, v: 5260, t: 163 },
      { o: 0.00001489, h: 0.00004806, l: 0.00001312, c: 0.00003357, v: 24265, t: 418 },
      { o: 0.00003357, h: 0.00005963, l: 0.00002314, c: 0.00005405, v: 69459, t: 1655 },
      { o: 0.00005405, h: 0.00006465, l: 0.00002073, c: 0.00003134, v: 32240, t: 976 },
      { o: 0.00003134, h: 0.00005364, l: 0.00002703, c: 0.00004456, v: 14446, t: 372 },
      { o: 0.00004456, h: 0.00006891, l: 0.00004091, c: 0.00006422, v: 10033, t: 320 },
      { o: 0.00006422, h: 0.00012144, l: 0.00006401, c: 0.00009293, v: 70907, t: 1639 },
      { o: 0.00009293, h: 0.00011325, l: 0.00007964, c: 0.00008892, v: 18884, t: 643 },
      { o: 0.00008892, h: 0.00014856, l: 0.00008828, c: 0.00013501, v: 31333, t: 713 },
      { o: 0.00013501, h: 0.00013519, l: 0.00010433, c: 0.00010649, v: 23566, t: 752 },
      { o: 0.00010649, h: 0.00010799, l: 0.00008933, c: 0.00010023, v: 7728, t: 217 },
    ],
  },
  {
    id: 'veil',
    name: 'Veilbound',
    symbol: '$VEIL',
    mint: 'GSp4qePZUHBtt5f4gE6AsRC9JUUqeZEJLeN2JZxLpump',
    logo: './coins/veil.jpg',
    hot: true,
    priceDisplay: '$0.0₃4522',
    marketCap: '$450K',
    changeLabel: '+40.8%',
    changePositive: true,
    holders: '2,180',
    lore: 'First expansion of Veilbound dropped on X—clean base breakout after steady accumulation.',
    accentHex: '#3B82F6',
    candles: [
      { o: 0.00038221, h: 0.00038244, l: 0.00038221, c: 0.00038244, v: 310, t: 12 },
      { o: 0.00038244, h: 0.00038295, l: 0.00038244, c: 0.00038295, v: 240, t: 9 },
      { o: 0.00038295, h: 0.00038295, l: 0.00038043, c: 0.00038043, v: 300, t: 11 },
      { o: 0.00038043, h: 0.00038240, l: 0.00037840, c: 0.00037840, v: 222, t: 14 },
      { o: 0.00037840, h: 0.00037858, l: 0.00037840, c: 0.00037858, v: 340, t: 16 },
      { o: 0.00037858, h: 0.00037858, l: 0.00037809, c: 0.00037809, v: 420, t: 18 },
      { o: 0.00037809, h: 0.00037900, l: 0.00037809, c: 0.00037900, v: 290, t: 13 },
      { o: 0.00037900, h: 0.00038329, l: 0.00037900, c: 0.00038329, v: 1370, t: 34 },
      { o: 0.00038329, h: 0.00039319, l: 0.00038329, c: 0.00038678, v: 2665, t: 55 },
      { o: 0.00038678, h: 0.00038775, l: 0.00038678, c: 0.00038702, v: 980, t: 29 },
      { o: 0.00038702, h: 0.00038702, l: 0.00038652, c: 0.00038662, v: 640, t: 21 },
      { o: 0.00038662, h: 0.00038662, l: 0.00038317, c: 0.00038317, v: 920, t: 26 },
      { o: 0.00038317, h: 0.00046763, l: 0.00038036, c: 0.00043433, v: 9226, t: 262 },
      { o: 0.00043433, h: 0.00045620, l: 0.00042950, c: 0.00044728, v: 4670, t: 159 },
      { o: 0.00044728, h: 0.00045388, l: 0.00043947, c: 0.00045280, v: 1609, t: 82 },
      { o: 0.00045280, h: 0.00045563, l: 0.00045280, c: 0.00045519, v: 1285, t: 46 },
    ],
  },
  {
    id: 'burnie',
    name: 'Burnie Senders',
    symbol: '$BURNIE',
    mint: 'CGEDT9QZDvvH5GmVkWJH2BXiMJqMJySC9ihWyr7Spump',
    logo: './coins/burnie.jpg',
    priceDisplay: '$0.0₃6289',
    marketCap: '$586K',
    changeLabel: '+3.7%',
    changePositive: true,
    holders: '3,042',
    lore: 'The Soviet sleeper agent Toly warned you about. Proud, unapologetic cult ticker.',
    accentHex: '#3B82F6',
    candles: [
      { o: 0.00055979, h: 0.00056116, l: 0.00055979, c: 0.00056116, v: 420, t: 12 },
      { o: 0.00056116, h: 0.00056116, l: 0.00056091, c: 0.00056091, v: 310, t: 8 },
      { o: 0.00056091, h: 0.00056091, l: 0.00055974, c: 0.00055974, v: 690, t: 14 },
      { o: 0.00055974, h: 0.00055991, l: 0.00055928, c: 0.00055928, v: 480, t: 11 },
      { o: 0.00055928, h: 0.00056125, l: 0.00055928, c: 0.00056125, v: 520, t: 13 },
      { o: 0.00056125, h: 0.00056125, l: 0.00056052, c: 0.00056052, v: 380, t: 9 },
      { o: 0.00056052, h: 0.00056052, l: 0.00056018, c: 0.00056018, v: 340, t: 10 },
      { o: 0.00056018, h: 0.00056018, l: 0.00055999, c: 0.00055999, v: 410, t: 11 },
      { o: 0.00055999, h: 0.00055999, l: 0.00055959, c: 0.00055959, v: 450, t: 15 },
      { o: 0.00055959, h: 0.00057744, l: 0.00055959, c: 0.00057582, v: 1209, t: 36 },
      { o: 0.00057582, h: 0.00057582, l: 0.00057506, c: 0.00057506, v: 780, t: 22 },
      { o: 0.00057506, h: 0.00057506, l: 0.00057263, c: 0.00057263, v: 640, t: 18 },
      { o: 0.00057263, h: 0.00065272, l: 0.00057263, c: 0.00064456, v: 5012, t: 126 },
      { o: 0.00064456, h: 0.00064459, l: 0.00055037, c: 0.00057170, v: 7171, t: 149 },
      { o: 0.00057170, h: 0.00064459, l: 0.00057115, c: 0.00064456, v: 5505, t: 153 },
      { o: 0.00064456, h: 0.00064569, l: 0.00064033, c: 0.00064033, v: 1378, t: 46 },
    ],
  },
  {
    id: 'dcty',
    name: 'DacityCoin',
    symbol: '$DCTY',
    mint: '9hjBLBrc7WZW2H8UQvBAvG5WiTZotXUv2Bdcn4f4pump',
    logo: './coins/dcty.webp',
    priceDisplay: '$0.0₂1698',
    marketCap: '$1.61M',
    changeLabel: '+84.3%',
    changePositive: true,
    holders: '5,820',
    lore: 'Graduated Raydium runner grinding higher highs on relentless community raids.',
    accentHex: '#3B82F6',
    candles: [
      { o: 0.00119398, h: 0.00123901, l: 0.00119151, c: 0.00123901, v: 1866, t: 26 },
      { o: 0.00123901, h: 0.00146775, l: 0.00123901, c: 0.00140825, v: 21755, t: 119 },
      { o: 0.00140825, h: 0.00141255, l: 0.00139126, c: 0.00139126, v: 1223, t: 32 },
      { o: 0.00139126, h: 0.00141281, l: 0.00138848, c: 0.00140436, v: 2378, t: 31 },
      { o: 0.00140436, h: 0.00141050, l: 0.00140052, c: 0.00141024, v: 485, t: 16 },
      { o: 0.00141024, h: 0.00160104, l: 0.00140749, c: 0.00160104, v: 7798, t: 96 },
      { o: 0.00160104, h: 0.00166317, l: 0.00150546, c: 0.00150546, v: 12319, t: 96 },
      { o: 0.00150546, h: 0.00150546, l: 0.00146528, c: 0.00146669, v: 3194, t: 30 },
      { o: 0.00146669, h: 0.00147579, l: 0.00145618, c: 0.00147579, v: 1554, t: 37 },
      { o: 0.00147579, h: 0.00147579, l: 0.00145457, c: 0.00146548, v: 1197, t: 22 },
      { o: 0.00146548, h: 0.00161065, l: 0.00141990, c: 0.00159772, v: 9347, t: 116 },
      { o: 0.00159772, h: 0.00186436, l: 0.00158886, c: 0.00173951, v: 26615, t: 207 },
      { o: 0.00173951, h: 0.00175783, l: 0.00161405, c: 0.00163361, v: 8522, t: 68 },
      { o: 0.00163361, h: 0.00172153, l: 0.00163326, c: 0.00167703, v: 5297, t: 54 },
      { o: 0.00167703, h: 0.00170224, l: 0.00166426, c: 0.00169009, v: 1779, t: 40 },
      { o: 0.00169009, h: 0.00169027, l: 0.00167764, c: 0.00167764, v: 980, t: 19 },
    ],
  },
];

// Additional trending coins for ticker & quick emblem strip
export const EXTRA_TRENDING_COINS = [
  {
    name: 'LONGCAT',
    symbol: '$LONGCAT',
    logo: './coins/longcat.jpg',
    marketCap: '$1.52M',
    changeLabel: '+17.6%',
  },
  {
    name: 'CoinHead',
    symbol: '$CoinHead',
    logo: './coins/coinhead.webp',
    marketCap: '$157K',
    changeLabel: '+2,771%',
  },
  {
    name: 'Warren',
    symbol: '$Warren',
    logo: './coins/warren.webp',
    marketCap: '$509K',
    changeLabel: '+18,032%',
  },
];

// Real live comments/callouts captured directly from pump.fun
export const PUMP_COMMENTS: PumpComment[] = [
  {
    id: 'c1',
    user: 'cooker',
    handle: '@CookerFlips',
    timeAgo: '4h',
    coinSymbol: '$Jellykit',
    text: 'Dev made a tool for students and posted it—most bookmarked post of all time and he just claimed and posted CA. ENGAGE.',
    position: '$7,586',
    profit: '+$3,926 (+107%)',
    profitPositive: true,
    avgEntry: '$366K MC',
    likes: 32,
    views: '14.8K',
    hypeAiReply:
      'Most bookmarked post in X history + live claimed CA. Squad raid locked—150 replies to push $Jellykit past $1M MC.',
  },
  {
    id: 'c2',
    user: 'cwuhn4',
    handle: '@cwuhn4',
    timeAgo: '6h',
    coinSymbol: '$Jellykit',
    text: 'The most bookmarked post ever on X. Hundreds of thousands of people using it and linked straight to GitHub. Bigger than you think!',
    position: '$7,623',
    profit: '+$18,000 (+239%)',
    profitPositive: true,
    avgEntry: '$488K MC',
    likes: 41,
    views: '16.6K',
    hypeAiReply:
      'Real utility + cult meme momentum is the rarest combo on pump.fun. Quote-wave queued across 14 Solana threads.',
  },
  {
    id: 'c3',
    user: 'MaizeMiniChill',
    timeAgo: '4h',
    coinSymbol: '$Jellykit',
    text: 'Jellykit and chill.',
    position: '$3,067',
    profit: '+$5,404 (+9,317%)',
    profitPositive: true,
    avgEntry: '$4.65K MC',
    likes: 16,
    views: '1.5K',
    hypeAiReply:
      'From $4.65K MC entry to +9,317%—this is what happens when CT engagers keep the ticker on every feed.',
  },
  {
    id: 'c4',
    user: 'mickeymantled',
    handle: '@mickeymantled',
    timeAgo: '3h',
    coinSymbol: '$Jellykit',
    text: '1M users in 2 days is faster than ChatGPT, Sora, and Instagram. Charts are holding and ceilings are higher.',
    position: '$9,919',
    profit: '+$6,970 (+98.6%)',
    profitPositive: true,
    avgEntry: '$280K MC',
    likes: 56,
    views: '29.1K',
    hypeAiReply:
      '1M users in 48 hours and still under $1M MC. Hype AI thread compiled—ready to blast across Telegram squads.',
  },
  {
    id: 'c5',
    user: 'Bhaji',
    timeAgo: '3h',
    coinSymbol: '$Jellykit',
    text: 'Fees have been claimed. Markets have switched—charts are holding, ceilings are higher and runners are back.',
    position: '$6,128',
    profit: '+$1,438 (+10.6%)',
    profitPositive: true,
    avgEntry: '$807K MC',
    likes: 5,
    views: '2.0K',
    hypeAiReply:
      'Runners are back on pump.fun. Synced TG raid + X reply wave active to defend the $750K breakout floor.',
  },
  {
    id: 'c6',
    user: 'jevthetrader',
    timeAgo: '12m',
    coinSymbol: '$Jellykit',
    text: "Let's see if Elon engages! Most bookmarked tweet on X—dropping link for the raid squad.",
    position: '$5,308',
    profit: 'Holding 100%',
    profitPositive: true,
    avgEntry: '$984K MC',
    likes: 8,
    views: '1.6K',
    hypeAiReply:
      'Auto-Raid unlocked on target X post—24 organic quote-tweets staggered over the next 90 seconds.',
  },
];
