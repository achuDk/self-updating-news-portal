/**
 * 新闻详情页 — 图文混排
 */
import { useParams, Link } from 'react-router-dom';
import { useArticleById } from '../hooks/useNewsData';
import { useMeta } from '../hooks/useMeta';
import { formatDate } from '../utils/dateUtils';
import Skeleton from '../components/Skeleton/Skeleton';
import ImageWithFallback from '../components/ImageWithFallback/ImageWithFallback';
import './ArticlePage.css';

export default function ArticlePage() {
  const { id } = useParams<{ id: string }>();
  const { article, loading, error } = useArticleById(id);
  const { meta } = useMeta();

  if (loading) {
    return (
      <div className="article-page">
        <Skeleton count={1} />
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="article-page">
        <div className="article-not-found animate-fade-in">
          <span className="article-not-found-icon">🔍</span>
          <h2>文章未找到</h2>
          <p>您访问的文章可能已被移除或链接有误</p>
          <Link to="/" className="article-back-home">返回首页</Link>
        </div>
      </div>
    );
  }

  const category = meta.categories.find((c) => c.id === article.category);

  return (
    <article className="article-page animate-fade-in" id={`article-${article.id}`}>
      {/* 面包屑 */}
      <nav className="article-breadcrumb">
        <Link to="/">首页</Link>
        <span className="article-breadcrumb-sep">/</span>
        {category && (
          <>
            <Link to={`/category/${category.id}`}>{category.name}</Link>
            <span className="article-breadcrumb-sep">/</span>
          </>
        )}
        <span className="article-breadcrumb-current">正文</span>
      </nav>

      {/* 封面图 */}
      <div className="article-cover">
        <ImageWithFallback
          src={article.coverImage}
          alt={article.title}
          categoryIcon={category?.icon}
          aspectRatio="21/9"
        />
      </div>

      {/* 文章头部 */}
      <header className="article-header">
        {category && (
          <Link to={`/category/${category.id}`} className="article-category-badge">
            <span>{category.icon}</span>
            <span>{category.name}</span>
          </Link>
        )}

        <h1 className="article-title">{article.title}</h1>

        <div className="article-meta">
          <div className="article-meta-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
            {article.sourceUrl ? (
              <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer">
                {article.source}
              </a>
            ) : (
              <span>{article.source}</span>
            )}
          </div>
          <div className="article-meta-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>{formatDate(article.publishDate)}</span>
          </div>
        </div>
      </header>

      {/* 文章摘要 */}
      <div className="article-summary">
        {article.summary}
      </div>

      {/* 文章正文 */}
      <div
        className="article-content"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />

      {/* 标签 */}
      <div className="article-tags">
        {article.tags.map((tag) => (
          <Link
            key={tag}
            to={`/tag/${encodeURIComponent(tag)}`}
            className="article-tag"
          >
            # {tag}
          </Link>
        ))}
      </div>

      {/* 底部导航 */}
      <div className="article-footer">
        <Link to="/" className="article-back-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          返回新闻列表
        </Link>
      </div>
    </article>
  );
}
