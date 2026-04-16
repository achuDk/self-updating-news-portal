/**
 * 标签云组件
 */
import { Link } from 'react-router-dom';
import type { TagInfo } from '../../types/news';
import './TagCloud.css';

interface TagCloudProps {
  tags: TagInfo[];
  /** 当前选中的标签 */
  activeTag?: string;
  /** 最大显示数量 */
  maxCount?: number;
}

export default function TagCloud({ tags, activeTag, maxCount = 20 }: TagCloudProps) {
  if (tags.length === 0) return null;

  const displayTags = tags.slice(0, maxCount);
  const maxTagCount = Math.max(...displayTags.map((t) => t.count));
  const minTagCount = Math.min(...displayTags.map((t) => t.count));

  /**
   * 根据文章数量计算标签大小级别（1-5）
   */
  function getTagLevel(count: number): number {
    if (maxTagCount === minTagCount) return 3;
    const ratio = (count - minTagCount) / (maxTagCount - minTagCount);
    return Math.ceil(ratio * 4) + 1;
  }

  return (
    <div className="tag-cloud">
      <h3 className="tag-cloud-title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
          <circle cx="7" cy="7" r="1"/>
        </svg>
        热门标签
      </h3>
      <div className="tag-cloud-list">
        {displayTags.map((tag) => (
          <Link
            key={tag.name}
            to={`/tag/${encodeURIComponent(tag.name)}`}
            className={`tag-cloud-item level-${getTagLevel(tag.count)} ${
              activeTag === tag.name ? 'active' : ''
            }`}
            title={`${tag.name}（${tag.count} 篇）`}
          >
            {tag.name}
            <span className="tag-cloud-count">{tag.count}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
