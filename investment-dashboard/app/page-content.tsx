'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, TrendingUp, TrendingDown, Volume2, DollarSign, Calendar, Plus, X, Star } from 'lucide-react';
import Card from '@/components/Card';
import Loader from '@/components/Loader';
import ErrorMessage from '@/components/ErrorMessage';
import StockChart from '@/components/StockChart';
import { getStockQuote, getStockTimeSeries, getMarketIndices } from '@/utils/api';
import {
  formatCurrency,
  formatPercentage,
  formatVolume,
  formatMarketCap,
} from '@/utils/formatters';
import {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
  isInWatchlist,
} from '@/utils/localStorage';

interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap?: number;
  high52Week?: number;
  low52Week?: number;
  previousClose?: number;
}

interface ChartData {
  time: string;
  price: number;
}

export default function StockTrackerPageContent() {
  const searchParams = useSearchParams();
  const [searchSymbol, setSearchSymbol] = useState('');
  const [currentSymbol, setCurrentSymbol] = useState('');
  const [stockData, setStockData] = useState<StockData | null>(null);
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [timeRange, setTimeRange] = useState<'1day' | '1week' | '1month' | '1year'>('1day');
  const [loading, setLoading] = useState(false);
  const [loadingChart, setLoadingChart] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [indices, setIndices] = useState<any[]>([]);
  const [loadingIndices, setLoadingIndices] = useState(true);

  useEffect(() => {
    setWatchlist(getWatchlist());
    loadIndices();
    
    // Check for symbol in URL query params
    const symbolFromUrl = searchParams?.get('symbol');
    if (symbolFromUrl) {
      setCurrentSymbol(symbolFromUrl.toUpperCase());
    }
  }, [searchParams]);

  useEffect(() => {
    if (currentSymbol) {
      loadStockData(currentSymbol);
      loadChartData(currentSymbol, timeRange);
    }
  }, [currentSymbol, timeRange]);

  const loadIndices = async () => {
    try {
      setLoadingIndices(true);
      const data = await getMarketIndices();
      setIndices(data);
    } catch (err: any) {
      console.error('Failed to load indices:', err);
    } finally {
      setLoadingIndices(false);
    }
  };

  const loadStockData = async (symbol: string) => {
    try {
      setLoading(true);
      setError(null);
      const quote = await getStockQuote(symbol);
      
      if (quote && !quote.code) {
        setStockData({
          symbol: quote.symbol || symbol.toUpperCase(),
          name: quote.name || symbol.toUpperCase(),
          price: parseFloat(quote.close || quote.price || '0'),
          change: parseFloat(quote.change || '0'),
          changePercent: parseFloat(quote.percent_change || '0'),
          volume: parseFloat(quote.volume || '0'),
          marketCap: quote.market_cap ? parseFloat(quote.market_cap) : undefined,
          high52Week: quote.fifty_two_week?.high ? parseFloat(quote.fifty_two_week.high) : undefined,
          low52Week: quote.fifty_two_week?.low ? parseFloat(quote.fifty_two_week.low) : undefined,
          previousClose: quote.previous_close ? parseFloat(quote.previous_close) : undefined,
        });
      } else {
        throw new Error('Stock not found or invalid symbol');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load stock data');
      setStockData(null);
    } finally {
      setLoading(false);
    }
  };

  const loadChartData = async (symbol: string, range: typeof timeRange) => {
    try {
      setLoadingChart(true);
      const data = await getStockTimeSeries(symbol, range);
      
      if (data && data.values && Array.isArray(data.values)) {
        const formatted = data.values
          .map((item: any) => ({
            time: item.datetime || item.date || '',
            price: parseFloat(item.close || item.price || '0'),
          }))
          .reverse()
          .filter((item: ChartData) => item.price > 0);
        
        setChartData(formatted);
      } else {
        setChartData([]);
      }
    } catch (err: any) {
      console.error('Failed to load chart data:', err);
      setChartData([]);
    } finally {
      setLoadingChart(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchSymbol.trim()) {
      setCurrentSymbol(searchSymbol.trim().toUpperCase());
      setSearchSymbol('');
    }
  };

  const handleWatchlistToggle = (symbol: string) => {
    if (isInWatchlist(symbol)) {
      removeFromWatchlist(symbol);
    } else {
      addToWatchlist(symbol);
    }
    setWatchlist(getWatchlist());
  };

  const handleWatchlistSelect = (symbol: string) => {
    setCurrentSymbol(symbol);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Stock Market Tracker
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Search for stocks by ticker symbol and track their performance
        </p>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="mb-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            value={searchSymbol}
            onChange={(e) => setSearchSymbol(e.target.value.toUpperCase())}
            placeholder="Search for stocks (e.g., AAPL, MSFT, TSLA)"
            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white"
          />
        </div>
      </form>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stock Summary Card */}
          {loading && <Loader className="py-12" />}
          {error && <ErrorMessage message={error} />}
          
          {stockData && !loading && (
            <Card>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {stockData.symbol}
                      </h2>
                      <button
                        onClick={() => handleWatchlistToggle(stockData.symbol)}
                        className="p-1 hover:opacity-70 transition-opacity"
                        aria-label="Toggle watchlist"
                      >
                        <Star
                          className={`h-5 w-5 ${
                            isInWatchlist(stockData.symbol)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-400'
                          }`}
                        />
                      </button>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">{stockData.name}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                      {formatCurrency(stockData.price)}
                    </div>
                    <div
                      className={`flex items-center space-x-1 ${
                        stockData.change >= 0
                          ? 'text-green-600 dark:text-green-400'
                          : 'text-red-600 dark:text-red-400'
                      }`}
                    >
                      {stockData.change >= 0 ? (
                        <TrendingUp className="h-4 w-4" />
                      ) : (
                        <TrendingDown className="h-4 w-4" />
                      )}
                      <span className="font-semibold">
                        {formatCurrency(stockData.change)} ({formatPercentage(stockData.changePercent)})
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <div>
                    <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400 text-sm mb-1">
                      <Volume2 className="h-4 w-4" />
                      <span>Volume</span>
                    </div>
                    <div className="text-lg font-semibold text-gray-900 dark:text-white">
                      {formatVolume(stockData.volume)}
                    </div>
                  </div>
                  
                  {stockData.marketCap && (
                    <div>
                      <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400 text-sm mb-1">
                        <DollarSign className="h-4 w-4" />
                        <span>Market Cap</span>
                      </div>
                      <div className="text-lg font-semibold text-gray-900 dark:text-white">
                        {formatMarketCap(stockData.marketCap)}
                      </div>
                    </div>
                  )}

                  {stockData.high52Week && (
                    <div>
                      <div className="text-gray-600 dark:text-gray-400 text-sm mb-1">52W High</div>
                      <div className="text-lg font-semibold text-gray-900 dark:text-white">
                        {formatCurrency(stockData.high52Week)}
                      </div>
                    </div>
                  )}

                  {stockData.low52Week && (
                    <div>
                      <div className="text-gray-600 dark:text-gray-400 text-sm mb-1">52W Low</div>
                      <div className="text-lg font-semibold text-gray-900 dark:text-white">
                        {formatCurrency(stockData.low52Week)}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          )}

          {/* Price Chart */}
          {currentSymbol && (
            <Card>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Price History
                  </h3>
                  <div className="flex space-x-2">
                    {(['1day', '1week', '1month', '1year'] as const).map((range) => (
                      <button
                        key={range}
                        onClick={() => setTimeRange(range)}
                        className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                          timeRange === range
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                        }`}
                      >
                        {range === '1day' ? '1D' : range === '1week' ? '1W' : range === '1month' ? '1M' : '1Y'}
                      </button>
                    ))}
                  </div>
                </div>
                {loadingChart ? (
                  <Loader className="py-12" />
                ) : (
                  <StockChart
                    data={chartData}
                    color={stockData?.changePercent && stockData.changePercent >= 0 ? '#10b981' : '#ef4444'}
                  />
                )}
              </div>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Watchlist */}
          <Card>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Watchlist
              </h3>
              {watchlist.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  No stocks in watchlist. Add stocks by clicking the star icon.
                </p>
              ) : (
                <div className="space-y-2">
                  {watchlist.map((symbol) => (
                    <div
                      key={symbol}
                      className="flex items-center justify-between p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors"
                      onClick={() => handleWatchlistSelect(symbol)}
                    >
                      <span className="text-gray-900 dark:text-white font-medium">{symbol}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleWatchlistToggle(symbol);
                        }}
                        className="p-1 hover:opacity-70 transition-opacity"
                        aria-label="Remove from watchlist"
                      >
                        <X className="h-4 w-4 text-gray-400" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>

          {/* Market Overview */}
          <Card>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Market Overview
              </h3>
              {loadingIndices ? (
                <Loader size="sm" />
              ) : (
                <div className="space-y-4">
                  {indices.map((index: any) => {
                    const change = index.c ? (index.c - index.pc) / index.pc * 100 : 0;
                    return (
                      <div key={index.symbol} className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-white">
                            {index.name}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            {index.symbol}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-gray-900 dark:text-white">
                            {formatCurrency(index.c || index.price || 0)}
                          </div>
                          <div
                            className={`text-sm ${
                              change >= 0
                                ? 'text-green-600 dark:text-green-400'
                                : 'text-red-600 dark:text-red-400'
                            }`}
                          >
                            {formatPercentage(change)}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

