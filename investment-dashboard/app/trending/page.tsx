'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';
import Card from '@/components/Card';
import Loader from '@/components/Loader';
import ErrorMessage from '@/components/ErrorMessage';
import Sparkline from '@/components/Sparkline';
import { getTrendingCrypto } from '@/utils/api';
import { formatCurrency, formatPercentage } from '@/utils/formatters';

interface TrendingStock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  sector?: string;
  sparkline?: number[];
}

interface TrendingCrypto {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  sparkline?: number[];
}

export default function TrendingPage() {
  const router = useRouter();
  const [trendingStocks, setTrendingStocks] = useState<{
    gainers: TrendingStock[];
    losers: TrendingStock[];
    active: TrendingStock[];
  }>({ gainers: [], losers: [], active: [] });
  const [trendingCrypto, setTrendingCrypto] = useState<TrendingCrypto[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingCrypto, setLoadingCrypto] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<'stocks' | 'crypto'>('stocks');

  useEffect(() => {
    loadTrendingData();
    loadCryptoData();
  }, []);

  const loadTrendingData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Mock data structure - in production, replace with actual API calls
      // For demo purposes, we'll use mock data that mimics the structure
      const mockGainers: TrendingStock[] = [
        {
          symbol: 'AAPL',
          name: 'Apple Inc.',
          price: 175.43,
          change: 5.32,
          changePercent: 3.13,
          volume: 52345678,
          sector: 'Technology',
          sparkline: [170, 172, 171, 173, 174, 173, 175],
        },
        {
          symbol: 'MSFT',
          name: 'Microsoft Corporation',
          price: 378.85,
          change: 8.92,
          changePercent: 2.41,
          volume: 23456789,
          sector: 'Technology',
          sparkline: [370, 372, 371, 373, 375, 377, 378],
        },
        {
          symbol: 'TSLA',
          name: 'Tesla, Inc.',
          price: 245.67,
          change: 12.34,
          changePercent: 5.29,
          volume: 67890123,
          sector: 'Automotive',
          sparkline: [233, 235, 237, 240, 242, 244, 245],
        },
      ];

      const mockLosers: TrendingStock[] = [
        {
          symbol: 'XYZ',
          name: 'XYZ Corp',
          price: 45.23,
          change: -2.15,
          changePercent: -4.54,
          volume: 12345678,
          sector: 'Retail',
          sparkline: [47, 46, 45.5, 45, 45.2, 45.3, 45.2],
        },
        {
          symbol: 'ABC',
          name: 'ABC Industries',
          price: 78.90,
          change: -3.45,
          changePercent: -4.19,
          volume: 23456789,
          sector: 'Manufacturing',
          sparkline: [82, 81, 80, 79.5, 79, 78.5, 78.9],
        },
      ];

      const mockActive: TrendingStock[] = [
        {
          symbol: 'GOOGL',
          name: 'Alphabet Inc.',
          price: 142.56,
          change: 1.23,
          changePercent: 0.87,
          volume: 123456789,
          sector: 'Technology',
          sparkline: [141, 141.5, 142, 142.3, 142.5, 142.4, 142.5],
        },
        {
          symbol: 'AMZN',
          name: 'Amazon.com Inc.',
          price: 156.78,
          change: 0.45,
          changePercent: 0.29,
          volume: 98765432,
          sector: 'E-commerce',
          sparkline: [156, 156.3, 156.5, 156.7, 156.8, 156.7, 156.7],
        },
      ];

      setTrendingStocks({
        gainers: mockGainers,
        losers: mockLosers,
        active: mockActive,
      });
    } catch (err: any) {
      setError(err.message || 'Failed to load trending data');
    } finally {
      setLoading(false);
    }
  };

  const loadCryptoData = async () => {
    try {
      setLoadingCrypto(true);
      const data = await getTrendingCrypto();
      setTrendingCrypto(data.slice(0, 10));
    } catch (err: any) {
      console.error('Failed to load crypto data:', err);
      setTrendingCrypto([]);
    } finally {
      setLoadingCrypto(false);
    }
  };

  const handleStockClick = (symbol: string) => {
    router.push(`/?symbol=${encodeURIComponent(symbol)}`);
  };

  const renderStockCard = (stock: TrendingStock) => (
    <Card 
      key={stock.symbol} 
      hover 
      className="p-4 cursor-pointer"
      onClick={() => handleStockClick(stock.symbol)}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <h4 className="font-bold text-gray-900 dark:text-white">{stock.symbol}</h4>
            <span
              className={`text-xs px-2 py-0.5 rounded ${
                stock.changePercent >= 0
                  ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                  : 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300'
              }`}
            >
              {formatPercentage(stock.changePercent)}
            </span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{stock.name}</p>
          <div className="flex items-center space-x-4 text-sm">
            <div>
              <span className="text-gray-500 dark:text-gray-400">Price: </span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {formatCurrency(stock.price)}
              </span>
            </div>
            {stock.sector && (
              <div>
                <span className="text-gray-500 dark:text-gray-400">Sector: </span>
                <span className="text-gray-700 dark:text-gray-300">{stock.sector}</span>
              </div>
            )}
          </div>
        </div>
        <div className="ml-4">
          {stock.sparkline && (
            <Sparkline
              data={stock.sparkline}
              color={stock.changePercent >= 0 ? '#10b981' : '#ef4444'}
            />
          )}
        </div>
      </div>
    </Card>
  );

  const renderCryptoCard = (crypto: TrendingCrypto) => (
    <Card key={crypto.id} hover className="p-4">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <h4 className="font-bold text-gray-900 dark:text-white">{crypto.symbol}</h4>
            <span
              className={`text-xs px-2 py-0.5 rounded ${
                crypto.change24h >= 0
                  ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                  : 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300'
              }`}
            >
              {formatPercentage(crypto.change24h)}
            </span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{crypto.name}</p>
          <div className="text-sm">
            <span className="text-gray-500 dark:text-gray-400">Price: </span>
            <span className="font-semibold text-gray-900 dark:text-white">
              {formatCurrency(crypto.price)}
            </span>
          </div>
        </div>
        <div className="ml-4">
          {crypto.sparkline && (
            <Sparkline
              data={crypto.sparkline}
              color={crypto.change24h >= 0 ? '#10b981' : '#ef4444'}
            />
          )}
        </div>
      </div>
    </Card>
  );

  const getSectorPerformance = () => {
    const sectors: Record<string, { total: number; count: number }> = {};
    
    [...trendingStocks.gainers, ...trendingStocks.losers, ...trendingStocks.active].forEach(
      (stock) => {
        if (stock.sector) {
          if (!sectors[stock.sector]) {
            sectors[stock.sector] = { total: 0, count: 0 };
          }
          sectors[stock.sector].total += stock.changePercent;
          sectors[stock.sector].count += 1;
        }
      }
    );

    return Object.entries(sectors)
      .map(([sector, data]) => ({
        sector,
        avgChange: data.total / data.count,
      }))
      .sort((a, b) => b.avgChange - a.avgChange);
  };

  const sectorPerformance = getSectorPerformance();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Trending Investments
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Track top gainers, losers, and most active stocks and cryptocurrencies
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex space-x-4 mb-6">
        <button
          onClick={() => setSelectedCategory('stocks')}
          className={`px-6 py-2 rounded-lg font-medium transition-colors ${
            selectedCategory === 'stocks'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700'
          }`}
        >
          Stocks
        </button>
        <button
          onClick={() => setSelectedCategory('crypto')}
          className={`px-6 py-2 rounded-lg font-medium transition-colors ${
            selectedCategory === 'crypto'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700'
          }`}
        >
          Crypto
        </button>
      </div>

      {error && <ErrorMessage message={error} className="mb-6" />}

      {selectedCategory === 'stocks' ? (
        <>
          {/* Top Gainers */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" />
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                Top Gainers
              </h2>
            </div>
            {loading ? (
              <Loader className="py-12" />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {trendingStocks.gainers.map(renderStockCard)}
              </div>
            )}
          </div>

          {/* Top Losers */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <TrendingDown className="h-6 w-6 text-red-600 dark:text-red-400" />
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                Top Losers
              </h2>
            </div>
            {loading ? (
              <Loader className="py-12" />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {trendingStocks.losers.map(renderStockCard)}
              </div>
            )}
          </div>

          {/* Most Active */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Activity className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                Most Active
              </h2>
            </div>
            {loading ? (
              <Loader className="py-12" />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {trendingStocks.active.map(renderStockCard)}
              </div>
            )}
          </div>

          {/* Sector Heatmap */}
          {sectorPerformance.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Sector Performance Heatmap
              </h2>
              <Card>
                <div className="p-6">
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {sectorPerformance.map(({ sector, avgChange }) => {
                      const intensity = Math.min(Math.abs(avgChange) / 5, 1);
                      const bgColor =
                        avgChange >= 0
                          ? `rgba(16, 185, 129, ${0.3 + intensity * 0.5})`
                          : `rgba(239, 68, 68, ${0.3 + intensity * 0.5})`;
                      
                      return (
                        <div
                          key={sector}
                          className="p-4 rounded-lg text-center"
                          style={{ backgroundColor: bgColor }}
                        >
                          <div className="font-semibold text-gray-900 dark:text-white mb-1">
                            {sector}
                          </div>
                          <div
                            className={`text-sm font-medium ${
                              avgChange >= 0
                                ? 'text-green-700 dark:text-green-300'
                                : 'text-red-700 dark:text-red-300'
                            }`}
                          >
                            {formatPercentage(avgChange)}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Card>
            </div>
          )}
        </>
      ) : (
        /* Trending Crypto */
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Trending Cryptocurrencies
          </h2>
          {loadingCrypto ? (
            <Loader className="py-12" />
          ) : trendingCrypto.length === 0 ? (
            <Card>
              <div className="p-12 text-center text-gray-500 dark:text-gray-400">
                No trending crypto data available. Please check your API configuration.
              </div>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {trendingCrypto.map(renderCryptoCard)}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

