// Supported assets
export const SUPPORTED_ASSETS = ['BTC', 'ETH', 'XRP', 'SOL', 'BNB'] as const

export type SupportedAsset = (typeof SUPPORTED_ASSETS)[number]

// Asset metadata
export const ASSET_METADATA: Record<SupportedAsset, { name: string; symbol: string }> = {
  BTC: { name: 'Bitcoin', symbol: 'BTC' },
  ETH: { name: 'Ethereum', symbol: 'ETH' },
  XRP: { name: 'XRP', symbol: 'XRP' },
  SOL: { name: 'Solana', symbol: 'SOL' },
  BNB: { name: 'Binance Coin', symbol: 'BNB' },
}

// Polling configuration
export const POLLING_CONFIG = {
  interval: 7500, // 7.5 seconds (configurable in code)
  retries: 3,
  timeout: 5000, // 5 seconds per request
}

// Paper trading defaults
export const PAPER_TRADING_CONFIG = {
  initialBalance: 10000, // USD
  minOrderSize: 0.001,
  maxOrderSize: 999999,
}

// Chart timeframes
export const CHART_TIMEFRAMES = ['1m', '5m', '15m', '1h', '4h', '1d'] as const

export type ChartTimeframe = (typeof CHART_TIMEFRAMES)[number]

// Binance symbol mapping (convert BTC -> BTCUSDT)
export const getBinanceSymbol = (asset: SupportedAsset): string => `${asset}USDT`

// CoinGecko ID mapping
export const getCoinGeckoId = (asset: SupportedAsset): string => {
  const idMap: Record<SupportedAsset, string> = {
    BTC: 'bitcoin',
    ETH: 'ethereum',
    XRP: 'ripple',
    SOL: 'solana',
    BNB: 'binancecoin',
  }
  return idMap[asset]
}