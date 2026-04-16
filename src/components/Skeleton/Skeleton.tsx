/**
 * 骨架屏加载组件
 */
import './Skeleton.css';

interface SkeletonProps {
  /** 渲染卡片数量 */
  count?: number;
}

export default function Skeleton({ count = 6 }: SkeletonProps) {
  return (
    <div className="skeleton-grid">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton-card" style={{ animationDelay: `${i * 80}ms` }}>
          <div className="skeleton-image" />
          <div className="skeleton-body">
            <div className="skeleton-line skeleton-title" />
            <div className="skeleton-line skeleton-text" />
            <div className="skeleton-line skeleton-text short" />
            <div className="skeleton-meta">
              <div className="skeleton-badge" />
              <div className="skeleton-badge" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
