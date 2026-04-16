/**
 * 侧边栏组件
 */
import type { SiteMeta } from '../../types/news';
import TagCloud from '../TagCloud/TagCloud';
import CategoryFilter from '../CategoryFilter/CategoryFilter';
import './Sidebar.css';

interface SidebarProps {
  meta: SiteMeta;
  activeCategory?: string;
  activeTag?: string;
}

export default function Sidebar({ meta, activeCategory, activeTag }: SidebarProps) {
  return (
    <aside className="sidebar" id="sidebar">
      <CategoryFilter
        categories={meta.categories}
        activeId={activeCategory}
      />
      <TagCloud tags={meta.tags} activeTag={activeTag} />

      {/* 站点信息 */}
      <div className="sidebar-info">
        <div className="sidebar-info-item">
          <span className="sidebar-info-label">文章总数</span>
          <span className="sidebar-info-value">{meta.totalArticles}</span>
        </div>
        {meta.lastUpdated && (
          <div className="sidebar-info-item">
            <span className="sidebar-info-label">最后更新</span>
            <span className="sidebar-info-value">
              {new Date(meta.lastUpdated).toLocaleDateString('zh-CN')}
            </span>
          </div>
        )}
      </div>
    </aside>
  );
}
