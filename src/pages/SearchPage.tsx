/**
 * 搜索页 — 前端全文搜索
 */
import { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useNewsData } from '../hooks/useNewsData';
import { useMeta } from '../hooks/useMeta';
import { searchArticles } from '../utils/searchUtils';
import Sidebar from '../components/Layout/Sidebar';
import NewsCard from '../components/NewsCard/NewsCard';
import Skeleton from '../components/Skeleton/Skeleton';
import './HomePage.css';
import './SearchPage.css';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { meta } = useMeta();
  const { articles, loading } = useNewsData({ type: 'latest' });

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchArticles(articles, { query });
  }, [articles, query]);

  return (
    <div className="page-with-sidebar">
      <div className="page-content">
        <div className="home-header animate-fade-in">
          <nav className="article-breadcrumb" style={{ marginBottom: 'var(--space-4)' }}>
            <Link to="/">首页</Link>
            <span className="article-breadcrumb-sep">/</span>
            <span className="article-breadcrumb-current">搜索结果</span>
          </nav>

          {query ? (
            <>
              <h1 className="home-title">
                搜索「<span className="gradient-text">{query}</span>」
              </h1>
              <p className="home-subtitle">
                {loading ? '搜索中...' : `找到 ${results.length} 条结果`}
              </p>
            </>
          ) : (
            <>
              <h1 className="home-title">搜索新闻</h1>
              <p className="home-subtitle">请在顶部搜索栏输入关键词</p>
            </>
          )}
        </div>

        {loading ? (
          <Skeleton count={4} />
        ) : !query ? (
          <div className="search-hint animate-fade-in">
            <span className="search-hint-icon">🔍</span>
            <p>在搜索栏输入关键词开始搜索</p>
            <p className="search-hint-tip">
              支持搜索标题、摘要、标签、来源
            </p>
          </div>
        ) : results.length === 0 ? (
          <div className="home-empty animate-fade-in">
            <span className="home-empty-icon">😔</span>
            <p>未找到与「{query}」相关的新闻</p>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginTop: 'var(--space-2)' }}>
              试试其他关键词？
            </p>
          </div>
        ) : (
          <div className="news-grid">
            {results.map((article, index) => (
              <NewsCard
                key={article.id}
                article={article}
                categories={meta.categories}
                index={index}
                highlightQuery={query}
              />
            ))}
          </div>
        )}
      </div>

      <Sidebar meta={meta} />
    </div>
  );
}
