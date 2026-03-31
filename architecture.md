# Architecture Overview

## Folder Structure
```
/app
  layout.tsx
  page.tsx
  /asset
    /[symbol]
      page.tsx

/components
  ErrorBoundary.tsx
  Layout.tsx
  Sidebar.tsx
  Topbar.tsx

/constants
  config.ts

/features
  /market
    MarketList.tsx
    MarketItem.tsx
    market.types.ts

  /chart
    Chart.tsx
    chart.types.ts

  /portfolio
    Portfolio.tsx
    TradePanel.tsx
    portfolio.types.ts

  /watchlist
    Watchlist.tsx
    watchlist.types.ts

/store
  useAppStore.ts

/lib
  /api
    client.ts
    coingecko.ts
  /websocket
    binance.ts
  /storage
    localStorage.ts

/hooks
  usePolling.ts
  useWebSocket.ts

/utils
  format.ts
  calculations.ts

/styles
  globals.css
  layout.css
  chart.css
```

## File Responsibilities

### /app
- `layout.tsx`: app shell, global layout and providers.
- `page.tsx`: dashboard entry (market list + default selected asset).
- `/asset/[symbol]/page.tsx`: asset details route (chart + asset controls).

### /components
- `ErrorBoundary.tsx`: error boundary wrapper for graceful error handling and fallback UI.
- `Layout.tsx`: top-level layout composition (sidebar + main content).
- `Sidebar.tsx`: watchlist and navigation UI.
- `Topbar.tsx`: asset selector and app controls.
constants
- `config.ts`: centralized configuration (asset list, polling interval, defaults, symbol mappers, timeframes).


### /features
- **/features/market**
  - `MarketList.tsx`: list UI for assets.
  - `MarketItem.tsx`: single asset row, price and 24h change.
  - `market.types.ts`: domain types (MarketAsset, PriceTick, etc.).

- **/features/chart**
  - `Chart.tsx`: candle/line chart component, handles real-time updates.
  - `chart.types.ts`: chart data shape and timeframe enums.

- **/features/portfolio**
  - `Portfolio.tsx`: portfolio summary, open positions, PnL.
  - `TradePanel.tsx`: buy/sell form and order simulation.
  - `portfolio.types.ts`: position, trade, portfolio model types.

- **/features/watchlist**
  - `Watchlist.tsx`: shouldShow list UI and add/remove actions.
  - `watchlist.types.ts`: watchlist item type definition.

### /store
- `useAppStorelient.ts**: base API client with retry logic, exponential backoff, timeout handling, and typed fetch methods.
- **/lib/api/c.ts`: single source of truth (Zustand store). manages selected asset, prices, watchlist, portfolio, and WebSocket/polling sync logic.

### /lib
- **/lib/api/coingecko.ts**: fetches market data and normalizes API responses.
- **/lib/websocket/binance.ts**: Binance websocket lifecycle, subscribe/unsubscribe, message mapping.
- **/lib/storage/localStorage.ts**: persistence helpers for watchlist and portfolio state.

### /hooks
- `usePolling.ts`: polling logic with configurable interval, retries, and refresh control.
- `useWebSocket.ts`: WebSocket connection manager with reconnect, status, event callbacks.

### /utils
- `format.ts`: pure utilities (currency, percent, date/time formatting).
- `calculations.ts`: PnL math, portfolio value, risk metrics.

### /styles
- `globals.css`: theme variables and base styles (dark theme config).
- `layout.css`: layout grid and panel styling.
- `chart.css`: chart wrapper styles and custom overlays.

## Architecture Flow
- UI Components (`/features` + `/components`) consume state from the Zustand store (`/store`).
- Store actions call service libs (`/lib`) to fetch/poll data and manage WebSocket updates.
- Side effects (polling/WebSocket/storage) are encapsulated in hooks (`/hooks`) to keep components presentation-only.
- Utility layer (`/utils`) provides deterministic, side-effect-free calculations.
- Persistence (/lib/storage) uses `localStorage` as the durable client-side store.

## Why this structure works
- Clear separation of concerns: routing, view, domain features, state, services.
- Scales without clutter and supports maintainable frontend expansion.
- Aligns with real-world Next.js + React architecture and interview best practices.
