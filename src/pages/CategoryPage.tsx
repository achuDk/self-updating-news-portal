/**
 * 分类页 — 按分类筛选新闻
 */
import { useParams, Link } from 'react-router-dom';
import { useMemo } from 'react';
import { useNewsData } from '../hooks/useNewsData';
import { useMeta } from '../hooks/useMeta';
import Sidebar from '../components/Layout/Sidebar';
import NewsCard from '../components/NewsCard/NewsCard';
import Skeleton from '../components/Skeleton/Skeleton';
import './HomePage.css';

export default function CategoryPage() {
  const { id } = useParams<{ id: string }>();
  const { meta } = useMeta();
  const { articles, loading } = useNewsData({ type: 'latest' });

  const category = meta.categories.find((c) => c.id === id);

  const filteredArticles = useMemo(() => {
    return articles.filter((a) => a.category === id);
  }, [articles, id]);

  return (
    <div className="page-with-sidebar">
      <div className="page-content">
        <div className="home-header animate-fade-in">
          <nav className="article-breadcrumb" style={{ marginBottom: 'var(--space-4)' }}>
            <Link to="/">首页</Link>
            <span className="article-breadcrumb-sep">/</span>
            <span className="article-breadcrumb-current">分类</span>
          </nav>
          <h1 className="home-title">
            {category?.icon} {category?.name || id}
          </h1>
          <p className="home-subtitle">
            共 {filteredArticles.length} 篇相关新闻
          </p>
        </div>

        {loading ? (
          <Skeleton count={4} />
        ) : filteredArticles.length === 0 ? (
          <div className="home-empty animate-fade-in">
            <span className="home-empty-icon">📭</span>
            <p>暂无该分类的新闻</p>
            <Link to="/" style={{ color: 'var(--color-accent-start)', marginTop: 'var(--space-2)' }}>
              返回首页
            </Link>
          </div>
        ) : (
          <div className="news-grid">
            {filteredArticles.map((article, index) => (
              <NewsCard
                key={article.id}
                article={article}
                categories={meta.categories}
                index={index}
              />
            ))}
          </div>
        )}
      </div>

      <Sidebar meta={meta} activeCategory={id} />
    </div>
  );
}
