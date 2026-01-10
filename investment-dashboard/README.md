# Investment Insights Dashboard

A modern, multi-page web application for tracking stocks, trending investments, and financial news. Built with Next.js 14, TypeScript, Tailwind CSS, and Recharts.

## Features

### 🏠 Stock Market Tracker
- **Search Functionality**: Search for stocks by ticker symbol (e.g., AAPL, MSFT, TSLA)
- **Stock Summary Card**: Displays current price, price change (color-coded), volume, market cap, and 52-week high/low
- **Interactive Price Charts**: Line charts with multiple time ranges (1D, 1W, 1M, 1Y)
- **Market Overview**: Real-time data for major indices (S&P 500, NASDAQ, Dow Jones)
- **Watchlist**: Local-only watchlist stored in localStorage with add/remove functionality

### 📈 Trending Investments
- **Top Gainers**: Stocks with the highest price increases
- **Top Losers**: Stocks with the highest price decreases
- **Most Active**: Stocks with the highest trading volume
- **Trending Cryptocurrencies**: Real-time crypto trending data from CoinGecko
- **Sector Heatmap**: Visual representation of sector performance
- **Sparkline Charts**: Mini charts showing price trends for each item

### 📰 Financial News
- **News Feed**: Latest financial and investment news articles
- **Category Filtering**: Filter by Stocks, Crypto, Economy, and Technology
- **View Modes**: Toggle between grid and list views
- **Article Cards**: Display title, summary, image, publish date, and source
- **External Links**: Click articles to open original source in new tab

### 🎨 Additional Features
- **Light/Dark Theme**: Toggle between light and dark modes with persistent preference
- **Responsive Design**: Fully responsive for mobile, tablet, and desktop
- **Loading States**: Loading indicators for all async operations
- **Error Handling**: User-friendly error messages for failed API calls
- **Modern UI**: Clean, intuitive interface with smooth animations

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Date Formatting**: date-fns

## APIs Used

- **Twelve Data**: Stock quotes and time series data
- **Finnhub**: Market indices and financial news
- **CoinGecko**: Cryptocurrency trending data
- **NewsAPI**: Financial news articles (optional)

Note: The application includes fallback mock data when APIs are unavailable, making it fully functional even without API keys for development purposes.

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- (Optional) API keys for enhanced data:
  - [Twelve Data](https://twelvedata.com/) - Free tier available
  - [Finnhub](https://finnhub.io/) - Free tier available
  - [NewsAPI](https://newsapi.org/) - Free tier available

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd investment-dashboard
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. (Optional) Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` and add your API keys:
```env
NEXT_PUBLIC_TWELVE_DATA_API_KEY=your_twelve_data_api_key
NEXT_PUBLIC_FINNHUB_API_KEY=your_finnhub_api_key
NEXT_PUBLIC_NEWS_API_KEY=your_news_api_key
```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
investment-dashboard/
├── app/
│   ├── api/              # API route handlers (proxy)
│   ├── news/             # News page
│   ├── trending/         # Trending investments page
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout with Navbar
│   └── page.tsx          # Stock tracker page (home)
├── components/
│   ├── Card.tsx          # Reusable card component
│   ├── ErrorMessage.tsx  # Error display component
│   ├── Loader.tsx        # Loading spinner
│   ├── Navbar.tsx        # Navigation bar
│   ├── Sparkline.tsx     # Mini chart component
│   ├── StockChart.tsx    # Price history chart
│   └── ThemeProvider.tsx # Theme initialization
├── utils/
│   ├── api.ts            # API integration functions
│   ├── formatters.ts     # Number/currency/date formatters
│   ├── localStorage.ts   # Watchlist storage utilities
│   └── theme.ts          # Theme management
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Key Features Explained

### Watchlist
The watchlist is stored in localStorage, so it persists across browser sessions. Add stocks by clicking the star icon on any stock card, and manage your watchlist from the sidebar.

### Theme Toggle
The theme preference is saved in localStorage and persists across sessions. The app also respects system preferences on first visit.

### API Proxy
API routes in `/app/api/` act as proxies to avoid CORS issues when fetching data from external APIs. This also allows for server-side caching and API key security.

### Responsive Design
The application is fully responsive:
- **Mobile**: Single column layout, optimized for touch
- **Tablet**: 2-column grid layouts
- **Desktop**: 3-column grid layouts with sidebar

## Limitations

- **No User Authentication**: All data is fetched from public APIs
- **Free Tier Limits**: API free tiers may have rate limits
- **Local Storage Only**: Watchlist is stored locally and not synced across devices
- **Demo Mode**: Without API keys, some features use mock data

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available for personal use.

## Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [Recharts](https://recharts.org/) - Chart library
- [Lucide](https://lucide.dev/) - Icon library
- API providers: Twelve Data, Finnhub, CoinGecko, NewsAPI

