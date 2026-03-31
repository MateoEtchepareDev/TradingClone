# Final Tech Stack

## Core Framework
- Next.js (App Router)
- React
- TypeScript

### Why
- Routing: `/asset/[symbol]`
- Component model for UI composition
- Type safety for real-time data

## State Management
- Zustand

### Responsibilities
- prices (polling + WebSocket merge)
- selected asset
- watchlist
- portfolio (paper trading)

## Charting
- Lightweight Charts

### Responsibilities
- time-series rendering
- real-time updates
- crosshair / tooltip
- performance (canvas-based)

## Data Sources

### Polling (market data)
- CoinGecko
- Used for:
  - asset list
  - base prices
  - 24h change

### Real-time (WebSocket)
- Binance
- Used for:
  - selected asset live price
  - feeding chart updates

## Persistence
- localStorage (browser API)

### Stores
- watchlist
- portfolio
- balance

## Data Fetching
- Native `fetch` (no React Query)

### Why
- Manual control of polling interval
- Simpler mental model for this project

## Hosting
- Vercel

### Benefits
- Zero-config deployment for Next.js App Router
- Built-in preview deployments
- Edge functions support for low-latency data endpoints
- Easy environment variable management