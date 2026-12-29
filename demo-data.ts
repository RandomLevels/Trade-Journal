export const equityData = [
  { trade: "01", equity: 0 }, { trade: "02", equity: 42 }, { trade: "03", equity: 18 },
  { trade: "04", equity: 76 }, { trade: "05", equity: 54 }, { trade: "06", equity: 112 },
  { trade: "07", equity: 96 }, { trade: "08", equity: 151 }, { trade: "09", equity: 132 },
  { trade: "10", equity: 196 }, { trade: "11", equity: 224 }, { trade: "12", equity: 207 }
];

export const setupData = [
  { name: "Absorption Reversal", winRate: 64, trades: 25, expectancy: 0.42 },
  { name: "Failed Auction", winRate: 58, trades: 19, expectancy: 0.31 },
  { name: "Big Trades Rejection", winRate: 61, trades: 18, expectancy: 0.37 },
  { name: "Delta Divergence", winRate: 52, trades: 17, expectancy: 0.12 }
];

export const recentTrades = [
  { id: "TR-0012", date: "Dec 29, 2026", account: "Maven 2K", instrument: "MNQ", side: "Long", setup: "Absorption Reversal", pnl: 42, r: 2.1, result: "Win" },
  { id: "TR-0011", date: "Dec 29, 2026", account: "WSF 5K", instrument: "MNQ", side: "Short", setup: "Failed Auction", pnl: -20, r: -1, result: "Loss" },
  { id: "TR-0010", date: "Dec 26, 2026", account: "Maven 2K", instrument: "MNQ", side: "Long", setup: "Big Trades Rejection", pnl: 30, r: 1.5, result: "Win" },
  { id: "TR-0009", date: "Dec 26, 2026", account: "WSF 5K", instrument: "MNQ", side: "Short", setup: "Delta Divergence", pnl: -20, r: -1, result: "Loss" },
  { id: "TR-0008", date: "Dec 23, 2026", account: "Maven 2K", instrument: "MNQ", side: "Long", setup: "Absorption Reversal", pnl: 60, r: 3, result: "Win" }
];
