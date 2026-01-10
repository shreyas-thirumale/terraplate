/**
 * API utility functions for fetching stock, crypto, and news data
 */

import axios from 'axios';

// API Configuration - Using free/public APIs
const TWELVE_DATA_API_KEY = process.env.NEXT_PUBLIC_TWELVE_DATA_API_KEY || 'demo';
const FINNHUB_API_KEY = process.env.NEXT_PUBLIC_FINNHUB_API_KEY || 'demo';
const NEWS_API_KEY = process.env.NEXT_PUBLIC_NEWS_API_KEY || 'demo';

const TWELVE_DATA_BASE = 'https://api.twelvedata.com';
const FINNHUB_BASE = 'https://finnhub.io/api/v1';
const NEWS_API_BASE = 'https://newsapi.org/v2';

/**
 * Generic API fetch function with error handling
 */
async function fetchAPI(url: string, params?: Record<string, string>): Promise<any> {
  try {
    const response = await axios.get(url, { params, timeout: 10000 });
    return response.data;
  } catch (error: any) {
    console.error('API Error:', error);
    throw new Error(error.response?.data?.message || error.message || 'Failed to fetch data');
  }
}

/**
 * Stock API functions using Twelve Data (free tier)
 */
export async function getStockQuote(symbol: string) {
  const url = `${TWELVE_DATA_BASE}/quote`;
  return fetchAPI(url, {
    symbol: symbol.toUpperCase(),
    apikey: TWELVE_DATA_API_KEY,
  });
}

export async function getStockTimeSeries(symbol: string, interval: '1day' | '1week' | '1month' | '1year' = '1day') {
  const url = `${TWELVE_DATA_BASE}/time_series`;
  const intervalMap: Record<string, string> = {
    '1day': '5min',
    '1week': '1hour',
    '1month': '1day',
    '1year': '1week',
  };
  
  return fetchAPI(url, {
    symbol: symbol.toUpperCase(),
    interval: intervalMap[interval],
    outputsize: interval === '1year' ? '52' : interval === '1month' ? '30' : '100',
    apikey: TWELVE_DATA_API_KEY,
  });
}

export async function getMarketIndices() {
  // Using Finnhub for indices
  const indices = ['SPY', 'QQQ', 'DIA']; // S&P 500, NASDAQ, Dow
  const promises = indices.map(symbol => 
    fetchAPI(`${FINNHUB_BASE}/quote`, {
      symbol,
      token: FINNHUB_API_KEY,
    }).catch(() => null)
  );
  
  return Promise.all(promises).then(results => 
    results.map((data, idx) => ({
      symbol: indices[idx],
      name: indices[idx] === 'SPY' ? 'S&P 500' : indices[idx] === 'QQQ' ? 'NASDAQ' : 'Dow Jones',
      ...(data || {}),
    }))
  );
}

/**
 * Trending stocks API
 */
export async function getTrendingStocks() {
  // Using Finnhub for trending data
  try {
    const url = `${FINNHUB_BASE}/stock/screener`;
    const data = await fetchAPI(url, {
      criteria: 'price,volume,market_cap',
      token: FINNHUB_API_KEY,
    });
    
    // Return mock structure if API fails
    return {
      gainers: [],
      losers: [],
      active: [],
    };
  } catch {
    // Return mock data structure
    return {
      gainers: [],
      losers: [],
      active: [],
    };
  }
}

/**
 * Crypto API using CoinGecko
 */
export async function getTrendingCrypto() {
  try {
    const url = 'https://api.coingecko.com/api/v3/search/trending';
    const data = await fetchAPI(url);
    
    return data.coins?.map((coin: any) => ({
      id: coin.item.id,
      symbol: coin.item.symbol.toUpperCase(),
      name: coin.item.name,
      price: coin.item.data?.price || 0,
      change24h: coin.item.data?.price_change_percentage_24h?.usd || 0,
      sparkline: coin.item.data?.sparkline,
    })) || [];
  } catch {
    return [];
  }
}

/**
 * News API
 */
export async function getFinancialNews(category?: string, pageSize: number = 20) {
  try {
    const url = `${NEWS_API_BASE}/everything`;
    const query = category 
      ? `(${category.toLowerCase()} OR finance OR investment OR stock OR market)`
      : '(finance OR investment OR stock OR market OR economy)';
    
    return fetchAPI(url, {
      q: query,
      language: 'en',
      sortBy: 'publishedAt',
      pageSize: pageSize.toString(),
      apiKey: NEWS_API_KEY,
    });
  } catch {
    // Fallback to mock data structure
    return {
      articles: [],
      totalResults: 0,
    };
  }
}

/**
 * Alternative news source using Finnhub
 */
export async function getFinnhubNews(category?: string) {
  try {
    const url = `${FINNHUB_BASE}/news`;
    const categoryMap: Record<string, string> = {
      'stocks': 'general',
      'crypto': 'crypto',
      'economy': 'general',
      'technology': 'general',
    };
    
    const data = await fetchAPI(url, {
      category: categoryMap[category || ''] || 'general',
      token: FINNHUB_API_KEY,
    });
    
    return {
      articles: Array.isArray(data) ? data.slice(0, 20) : [],
      totalResults: Array.isArray(data) ? data.length : 0,
    };
  } catch {
    return {
      articles: [],
      totalResults: 0,
    };
  }
}

