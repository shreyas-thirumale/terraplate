# Quick Start Guide

## Step 1: Install Dependencies

Run one of these commands in your terminal:

```bash
npm install
```

or

```bash
yarn install
```

or

```bash
pnpm install
```

## Step 2: Run the Development Server

After dependencies are installed, run:

```bash
npm run dev
```

or

```bash
yarn dev
```

or

```bash
pnpm dev
```

## Step 3: Open in Browser

Open your browser and navigate to:

**http://localhost:3000**

That's it! The app should now be running.

---

## Optional: Set Up API Keys (for Real Data)

The app works with mock data by default, but you can add real API keys for live data:

1. Copy the example environment file:
   ```bash
   cp .env.example .env.local
   ```

2. Edit `.env.local` and add your API keys:
   - Get free API keys from:
     - [Twelve Data](https://twelvedata.com/) - for stock data
     - [Finnhub](https://finnhub.io/) - for market indices and news
     - [NewsAPI](https://newsapi.org/) - for financial news

3. Restart the development server after adding API keys.

---

## Troubleshooting

- **Port 3000 already in use?** The dev server will automatically try the next available port (3001, 3002, etc.)
- **TypeScript errors?** Run `npm install` to ensure all type definitions are installed
- **Build errors?** Make sure you're using Node.js 18 or higher

