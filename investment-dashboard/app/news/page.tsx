'use client';

import { useState, useEffect } from 'react';
import { Calendar, ExternalLink, Image as ImageIcon } from 'lucide-react';
import Card from '@/components/Card';
import Loader from '@/components/Loader';
import ErrorMessage from '@/components/ErrorMessage';
import { getFinancialNews, getFinnhubNews } from '@/utils/api';
import { formatRelativeTime } from '@/utils/formatters';

interface NewsArticle {
  title: string;
  description: string;
  url: string;
  urlToImage?: string;
  publishedAt: string;
  source: {
    name: string;
  };
  category?: string;
}

export default function NewsPage() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'stocks', label: 'Stocks' },
    { id: 'crypto', label: 'Crypto' },
    { id: 'economy', label: 'Economy' },
    { id: 'technology', label: 'Technology' },
  ];

  useEffect(() => {
    loadNews();
  }, [selectedCategory]);

  const loadNews = async () => {
    try {
      setLoading(true);
      setError(null);
      
      let newsData;
      
          // Try Finnhub first (more reliable for financial news)
      try {
        const finnhubData = await getFinnhubNews(selectedCategory === 'all' ? undefined : selectedCategory);
        if (finnhubData.articles && finnhubData.articles.length > 0) {
          newsData = {
            articles: finnhubData.articles
              .filter((article: any) => article.url && article.url !== '#') // Filter out invalid URLs
              .map((article: any) => ({
                title: article.headline || article.title || 'No Title',
                description: article.summary || article.description || '',
                url: article.url || article.link || 'https://finnhub.io/',
                urlToImage: article.image || undefined,
                publishedAt: article.datetime ? new Date(article.datetime * 1000).toISOString() : new Date().toISOString(),
                source: {
                  name: article.source || 'Unknown Source',
                },
                category: selectedCategory === 'all' ? undefined : selectedCategory,
              })),
            totalResults: finnhubData.totalResults,
          };
        }
      } catch (err) {
        console.error('Finnhub API failed, trying alternative:', err);
      }

      // Fallback to NewsAPI if Finnhub fails
      if (!newsData || newsData.articles.length === 0) {
        try {
          const newsApiData = await getFinancialNews(selectedCategory === 'all' ? undefined : selectedCategory);
          if (newsApiData && newsApiData.articles) {
            // Filter and validate articles
            newsData = {
              ...newsApiData,
              articles: (newsApiData.articles || [])
                .filter((article: any) => article.url && article.url !== '#' && article.url.startsWith('http'))
                .map((article: any) => ({
                  ...article,
                  url: article.url || 'https://newsapi.org/',
                })),
            };
          }
        } catch (err) {
          console.error('NewsAPI also failed:', err);
        }
      }

      // Mock data as final fallback - using real financial news sources
      if (!newsData || newsData.articles.length === 0) {
        const mockArticles: NewsArticle[] = [
          {
            title: 'Stock Market Reaches New Highs Amid Economic Growth',
            description: 'The stock market continues to show strong performance as economic indicators point to sustained growth. Investors are optimistic about the economic outlook as major indices reach record highs.',
            url: 'https://www.reuters.com/business/finance/',
            urlToImage: 'https://via.placeholder.com/400x250?text=Stock+Market',
            publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
            source: { name: 'Reuters' },
            category: selectedCategory === 'all' ? 'stocks' : selectedCategory,
          },
          {
            title: 'Cryptocurrency Adoption Sees Significant Increase',
            description: 'Major corporations are increasingly adopting cryptocurrency as a payment method. This trend signals growing mainstream acceptance of digital currencies.',
            url: 'https://www.coindesk.com/',
            urlToImage: 'https://via.placeholder.com/400x250?text=Crypto',
            publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
            source: { name: 'CoinDesk' },
            category: selectedCategory === 'all' ? 'crypto' : selectedCategory,
          },
          {
            title: 'Technology Sector Leads Innovation in 2024',
            description: 'Technology companies continue to drive innovation across various industries. AI and automation are transforming business operations and creating new opportunities.',
            url: 'https://techcrunch.com/',
            urlToImage: 'https://via.placeholder.com/400x250?text=Technology',
            publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
            source: { name: 'TechCrunch' },
            category: selectedCategory === 'all' ? 'technology' : selectedCategory,
          },
          {
            title: 'Economic Indicators Show Positive Outlook',
            description: 'Key economic indicators suggest a positive outlook for the coming quarters. Unemployment rates are declining and consumer confidence remains strong.',
            url: 'https://www.bloomberg.com/markets',
            urlToImage: 'https://via.placeholder.com/400x250?text=Economy',
            publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
            source: { name: 'Bloomberg' },
            category: selectedCategory === 'all' ? 'economy' : selectedCategory,
          },
          {
            title: 'Federal Reserve Policy Changes Impact Markets',
            description: 'Recent Federal Reserve policy announcements have influenced market movements. Investors are closely watching interest rate decisions and their economic implications.',
            url: 'https://www.wsj.com/finance',
            urlToImage: 'https://via.placeholder.com/400x250?text=Federal+Reserve',
            publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
            source: { name: 'Wall Street Journal' },
            category: selectedCategory === 'all' ? 'economy' : selectedCategory,
          },
        ];

        // Filter by category if not 'all'
        const filtered = selectedCategory === 'all'
          ? mockArticles
          : mockArticles.filter((article) => article.category === selectedCategory);

        setArticles(filtered);
        return;
      }

      setArticles(newsData.articles || []);
    } catch (err: any) {
      setError(err.message || 'Failed to load news articles');
      setArticles([]);
    } finally {
      setLoading(false);
    }
  };

  const renderArticleCard = (article: NewsArticle) => (
    <Card key={article.url} hover className="h-full">
      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full"
      >
        <div className={viewMode === 'grid' ? '' : 'flex'}>
          {article.urlToImage && viewMode === 'grid' && (
            <div className="relative w-full h-48 bg-gray-200 dark:bg-gray-700 rounded-t-lg overflow-hidden">
              <img
                src={article.urlToImage}
                alt={article.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
            </div>
          )}
          
          {article.urlToImage && viewMode === 'list' && (
            <div className="relative w-48 h-48 bg-gray-200 dark:bg-gray-700 rounded-l-lg overflow-hidden flex-shrink-0">
              <img
                src={article.urlToImage}
                alt={article.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
            </div>
          )}

          <div className="p-6 flex-1">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              {article.title}
            </h3>
            
            <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
              {article.description || 'No description available.'}
            </p>

            <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>{formatRelativeTime(article.publishedAt)}</span>
                </div>
                <span className="font-medium">{article.source.name}</span>
              </div>
              <ExternalLink className="h-4 w-4" />
            </div>
          </div>
        </div>
      </a>
    </Card>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Financial News
          </h1>
          
          {/* View Mode Toggle */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'grid'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'list'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              List
            </button>
          </div>
        </div>
        <p className="text-gray-600 dark:text-gray-400">
          Stay updated with the latest financial and investment news
        </p>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedCategory === category.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {error && <ErrorMessage message={error} className="mb-6" />}

      {loading ? (
        <Loader className="py-12" />
      ) : articles.length === 0 ? (
        <Card>
          <div className="p-12 text-center text-gray-500 dark:text-gray-400">
            No news articles found. Please try a different category or check back later.
          </div>
        </Card>
      ) : (
        <div
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-6'
          }
        >
          {articles.map(renderArticleCard)}
        </div>
      )}
    </div>
  );
}

