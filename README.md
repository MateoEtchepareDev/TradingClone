# Trading Clone

A frontend-only trading dashboard MVP built with Next.js, React, and TypeScript. Monitor real-time cryptocurrency prices, manage a watchlist, and simulate paper trading on cryptocurrencies like Bitcoin, Ethereum, and more.

## 🎯 Project Overview

**Trading Clone** is a modern, responsive trading dashboard that allows users to:
- View real-time cryptocurrency market data
- Track favorite assets in a persistent watchlist
- Analyze price movements with interactive charts
- Simulate trading with paper trading (virtual portfolio)

This is a **frontend MVP** focusing on UI/UX, state management, and real-time data syncing from public APIs.

## ✨ Features

### Market List
- Display a curated set of assets: Bitcoin (BTC), Ethereum (ETH), XRP, Solana (SOL), and BNB
- Show real-time prices and 24-hour percentage change
- Polling via Binance REST API (24h ticker data) + WebSocket for real-time updates

### Charts
- Interactive price chart with candle/line visualization
- Support multiple timeframes: 1m, 5m, 15m, 1h, 4h, 1d
- Real-time updates via WebSocket when an asset is selected
- Hover tooltips and zoom interactions

### Watchlist
- Add/remove assets from your personal watchlist
- Persistent storage using browser's `localStorage`
- Survives page reloads and browser sessions

### Paper Trading (Simulated Portfolio)
- Start with a virtual balance of $10,000 USD
- Buy and sell assets to simulate real trading
- Track open positions and trade history
- Calculate profit/loss (PnL) per position and total portfolio value
- All portfolio data persists in `localStorage`

## 🛠 Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Framework** | Next.js (App Router) + React + TypeScript | Routing, component model, type safety |
| **State Management** | Zustand | Global state for prices, assets, watchlist, portfolio |
| **Charting** | Lightweight Charts | High-performance, canvas-based time-series visualization |
| **Data Fetching** | Native `fetch` API | Manual polling control and simplicity |
| **Market Data (Polling)** | Binance REST API | Asset list, prices, 24h ticker data |
| **Real-time Data (WebSocket)** | Binance WebSocket | Live price stream for selected asset |
| **Historical Data (Chart)** | Binance REST API (klines) | Candlestick data for 1m, 5m, 15m, 1h, 4h, 1d timeframes |
| **Persistence** | Browser `localStorage` | Watchlist and portfolio durability |
| **Styling** | CSS & CSS variables | Dark theme configuration |
| **Deployment** | Vercel | Zero-config Next.js deployment |

## 📁 Project Structure

```
trading-clone/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Global layout & providers
│   ├── page.tsx             # Dashboard entry point
│   └── asset/[symbol]/      # Asset detail route
├── components/              # Reusable UI components
│   ├── ErrorBoundary.tsx
│   ├── Layout.tsx
│   ├── Sidebar.tsx
│   └── Topbar.tsx
├── features/                # Feature modules
│   ├── market/              # Market list components
│   ├── chart/               # Chart components
│   ├── portfolio/           # Paper trading components
│   └── watchlist/           # Watchlist components
├── store/                   # Zustand store
│   └── useAppStore.ts       # Central state management
├── lib/                     # Service libraries
│   ├── api/                 # HTTP clients (CoinGecko, base client)
│   ├── websocket/           # WebSocket handlers (Binance)
│   └── storage/             # localStorage utilities
├── hooks/                   # Custom React hooks
│   ├── usePolling.ts        # Polling logic with retry
│   └── useWebSocket.ts      # WebSocket connection manager
├── utils/                   # Pure utility functions
│   ├── format.ts            # Currency, percent, date formatting
│   └── calculations.ts      # PnL, portfolio math
├── styles/                  # CSS & theming
│   ├── globals.css
│   ├── layout.css
│   └── chart.css
└── constants/
    └── config.ts            # App configuration (assets, polling interval, defaults)
```

## 📚 Documentation Guide

### [architecture.md](architecture.md)
**What it contains:**
- Detailed folder structure with file responsibilities
- Component relationships and data flow
- Separation of concerns
- Why each architectural decision was made

**When to read:** Understanding code organization, adding new features, or refactoring.

---

### [functional-requirements.md](functional-requirements.md)
**What it contains:**
- Complete feature specifications (FR1–FR9)
- User stories for each major feature (market data, charts, watchlist, paper trading)
- Error handling and state management requirements
- UI/UX specifications

**When to read:** Planning features, validating implementations, writing tests.

---

### [tech-stack.md](tech-stack.md)
**What it contains:**
- Technology choices (Next.js, Zustand, Lightweight Charts, etc.)
- Justification for each tool
- Data source details (CoinGecko, Binance)
- Hosting and deployment strategy (Vercel)

**When to read:** Setting up the dev environment, understanding deployment, evaluating alternatives.

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** 16.x or higher
- **npm** or **yarn**

### Install Dependencies

```bash
npm install
# or
yarn install
```

### Run Development Server

```bash
npm run dev
# or
yarn dev
```

The app will be available at [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
# or
yarn build
yarn start
```

### Lint Code

```bash
npm run lint
# or
yarn lint
```

## 📋 Available Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create optimized production build |
| `npm start` | Run production build |
| `npm run lint` | Run ESLint checks |

## 🎮 How to Use

1. **View Market Data:** The dashboard displays real-time prices for Bitcoin, Ethereum, XRP, Solana, and BNB.

2. **Select an Asset:** Click any asset to view its detailed chart and switch the WebSocket connection to stream live updates.

3. **Manage Watchlist:** Use the sidebar to add assets to your watchlist. Changes persist across sessions.

4. **Paper Trading:**
   - View your portfolio summary and open positions
   - Use the Trade Panel to buy or sell assets
   - Monitor PnL calculations in real-time

5. **Analyze Charts:** Use timeframe buttons to switch between 1m, 5m, 15m, 1h, 4h, and 1d views.

## 🔄 Data Flow

```
┌─────────────────────────────────────────┐
│  UI Components (features + components)  │
└────────────────────┬────────────────────┘
                     │ consume
                     ▼
        ┌─────────────────────────┐
        │   Zustand Store         │
        │  (Global State)          │
        └────────────┬────────────┘
                     │ calls
          ┌──────────┴──────────┐
          ▼                     ▼
    ┌──────────────┐    ┌──────────────────┐
    │ Polling Hook │    │ WebSocket Hook   │
    │ (5-10s)      │    │ (Real-time)      │
    └──────┬───────┘    └────────┬─────────┘
           │                     │
    ┌──────▼──────┐    ┌────────▼──────────┐
    │  CoinGecko  │    │ Binance WebSocket │
    │   API       │    │                   │
    └─────────────┘    └───────────────────┘
           │                     │
           └──────────┬──────────┘
                      ▼
            ┌──────────────────┐
            │  localStorage    │
            │ (Watchlist, PF)  │
            └──────────────────┘
```

## 🌐 Deployment

The app is configured for **Vercel** deployment (zero-config for Next.js):

```bash
vercel deploy
```

Or connect your GitHub repository to Vercel for automatic deployments.

## 🐛 Error Handling

- **API Failures:** Automatic retry with exponential backoff; fallback to last known price
- **WebSocket Disconnection:** Automatic reconnection attempts with status feedback
- **Error Boundaries:** Graceful error UI with recovery options

## 🔒 State Persistence

- **Watchlist:** Synced to `localStorage` automatically
- **Portfolio & Balance:** Persisted across sessions
- **Market Data:** Continuously synced via polling and WebSocket

## 📝 Notes

- This is a **frontend-only MVP**. No backend API is required for core functionality.
- Market data is fetched from **public APIs** (CoinGecko, Binance).
- Paper trading is **simulated only**—no real trades are executed.
- All state is stored in the **browser** (`localStorage` and Zustand).

## 🚦 Future Enhancements

- Backend API for multi-user support
- Advanced charting indicators (moving averages, RSI, MACD)
- News feed integration
- Mobile-responsive improvements
- Database persistence for unlimited trade history

## 📄 License

This project is open-source and available for educational and development purposes.

---

**Happy trading!** 🚀