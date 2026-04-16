/**
 * 分类筛选导航组件
 */
import { Link, useLocation } from 'react-router-dom';
import type { Category } from '../../types/news';
import './CategoryFilter.css';

interface CategoryFilterProps {
  categories: Category[];
  /** 当前选中的分类 ID */
  activeId?: string;
}

export default function CategoryFilter({ categories, activeId }: CategoryFilterProps) {
  const location = useLocation();

  return (
    <div className="category-filter">
      <h3 className="category-filter-title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="14" y="14" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
        </svg>
        新闻分类
      </h3>
      <nav className="category-filter-list">
        <Link
          to="/"
          className={`category-filter-item ${
            !activeId && location.pathname === '/' ? 'active' : ''
          }`}
        >
          <span className="category-filter-icon">📋</span>
          <span className="category-filter-name">全部</span>
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/category/${cat.id}`}
            className={`category-filter-item ${activeId === cat.id ? 'active' : ''}`}
          >
            <span className="category-filter-icon">{cat.icon}</span>
            <span className="category-filter-name">{cat.name}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
