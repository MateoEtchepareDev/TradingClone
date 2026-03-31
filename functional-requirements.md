Functional Requirements — Trading Dashboard (MVP, Frontend Only)
1. Asset Scope (Fixed Set)

FR1.1 The system shall support a fixed set of assets:

Bitcoin (BTC)
Ethereum (ETH)
XRP
Solana (SOL)
BNB

FR1.2 The system shall display these assets in a market list view

FR1.3 Each asset shall display:

Name
Symbol
Current price
24h percentage change

FR1.4 Market data shall be retrieved via polling from Binance REST API

2. Market Data Updates (Binance-Only Model)

FR2.1 The system shall fetch asset prices and 24h data using periodic HTTP requests (polling) from Binance REST API

FR2.2 The polling interval shall be configurable (default: 5–10 seconds) (configurable in code, not by final user)

FR2.3 The system shall fetch historical candlestick data from Binance REST API (klines endpoint) for the selected timeframe

FR2.4 When an asset is selected, the system shall open a WebSocket connection to Binance

FR2.5 The WebSocket connection shall:

Stream real-time price updates for the selected asset
Update the UI without full re-fetch

FR2.6 When the selected asset changes:

The previous WebSocket connection shall be closed
A new connection shall be established

FR2.7 The system shall handle WebSocket failures:

Show error and apology
Attempt reconnection
Provide fallback to last known price
3. Chart Visualization

FR3.1 The system shall display a price chart for the selected asset

FR3.2 The chart shall support:

Time-based visualization (historical data)
Real-time updates via WebSocket

FR3.3 The user shall be able to select timeframes:

1m / 5m / 15m
1h / 4h
1d

FR3.4 The chart shall support:

Hover tooltips (price + timestamp)
Zoom interaction
4. Watchlist (local persistence)

FR4.1 The user shall be able to add/remove assets from a watchlist

FR4.2 The watchlist shall be stored in browser localStorage

FR4.3 The watchlist shall persist across:

Page reloads
Browser sessions

FR4.4 The watchlist shall display:

Asset symbol
Current price
5. Paper Trading (Simulated Portfolio)

FR5.1 The system shall provide a simulated trading feature (paper trading)

FR5.2 The user shall be able to:

Buy an asset
Sell an asset

FR5.3 The system shall maintain:

Virtual balance (default: 10,000 USD)
Open positions
Trade history

FR5.4 The system shall calculate:

Profit and Loss (PnL) per position
Total portfolio value

FR5.5 All portfolio data shall be stored in localStorage

FR5.6 Portfolio data shall persist across browser sessions

6. Navigation

FR6.1 The system shall provide a main dashboard view:

Asset list
Selected asset chart

FR6.2 The system may provide route-based navigation:

/asset/[symbol]

FR6.3 Navigation shall be client-side (SPA behavior via Next.js)

7. UI / UX Requirements

FR7.1 The system shall implement a dark theme

FR7.2 The layout shall include:

Sidebar (watchlist)
Main panel (chart)
Topbar (asset selector / controls)

FR7.3 The system shall display loading states:

Skeleton loaders for data fetch

FR7.4 The system shall provide visual feedback for:

Buy/sell actions
Errors (API/WebSocket failures)
8. State Management

FR8.1 The system shall manage global state for:

Selected asset
Market data
Watchlist
Portfolio

FR8.2 The system shall merge data sources:

Polling (base prices)
WebSocket (real-time updates)

FR8.3 The system shall avoid unnecessary re-renders during high-frequency updates

9. Error Handling

FR9.1 The system shall handle API request failures:

Display fallback UI
Retry on next interval

FR9.2 The system shall handle WebSocket disconnections:

Attempt reconnection
Preserve last known state