/**
 * 新闻卡片组件
 */
import { Link } from 'react-router-dom';
import type { Article, ArticleSummary, Category } from '../../types/news';
import { getRelativeTime } from '../../utils/dateUtils';
import ImageWithFallback from '../ImageWithFallback/ImageWithFallback';
import './NewsCard.css';

interface NewsCardProps {
  article: Article | ArticleSummary;
  categories: Category[];
  /** 是否为精选（首条大卡片） */
  featured?: boolean;
  /** 动画延迟序号 */
  index?: number;
  /** 搜索高亮 */
  highlightQuery?: string;
}

export default function NewsCard({
  article,
  categories,
  featured = false,
  index = 0,
  highlightQuery,
}: NewsCardProps) {
  const category = categories.find((c) => c.id === article.category);
  const categoryIcon = category?.icon || '📰';
  const categoryName = category?.name || article.category;

  const renderTitle = () => {
    if (highlightQuery) {
      const escaped = highlightQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const parts = article.title.split(new RegExp(`(${escaped})`, 'gi'));
      return parts.map((part, i) =>
        part.toLowerCase() === highlightQuery.toLowerCase()
          ? <mark key={i}>{part}</mark>
          : part
      );
    }
    return article.title;
  };

  return (
    <Link
      to={`/article/${article.id}`}
      className={`news-card ${featured ? 'featured' : ''} animate-fade-in-up`}
      style={{ animationDelay: `${index * 60}ms` }}
      id={`news-card-${article.id}`}
    >
      <div className="news-card-image">
        <ImageWithFallback
          src={article.coverImage}
          alt={article.title}
          categoryIcon={categoryIcon}
        />
        <div className="news-card-category-badge">
          <span>{categoryIcon}</span>
          <span>{categoryName}</span>
        </div>
      </div>

      <div className="news-card-body">
        <h3 className="news-card-title">{renderTitle()}</h3>
        <p className="news-card-summary">{article.summary}</p>

        <div className="news-card-meta">
          <div className="news-card-source">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
            <span>{article.source}</span>
          </div>
          <span className="news-card-date">{getRelativeTime(article.publishDate)}</span>
        </div>

        <div className="news-card-tags">
          {article.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="news-card-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
