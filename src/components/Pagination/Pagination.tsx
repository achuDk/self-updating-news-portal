/**
 * 分页组件
 */
import './Pagination.css';

interface PaginationProps {
  current: number;
  total: number;
  pageSize: number;
  onChange: (page: number) => void;
}

export default function Pagination({ current, total, pageSize, onChange }: PaginationProps) {
  const totalPages = Math.ceil(total / pageSize);

  if (totalPages <= 1) return null;

  /** 生成页码数组 */
  function getPageNumbers(): (number | '...')[] {
    const pages: (number | '...')[] = [];
    const delta = 2;

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= current - delta && i <= current + delta)
      ) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== '...') {
        pages.push('...');
      }
    }

    return pages;
  }

  return (
    <nav className="pagination" aria-label="分页导航">
      <button
        className="pagination-btn pagination-prev"
        onClick={() => onChange(current - 1)}
        disabled={current === 1}
        aria-label="上一页"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      <div className="pagination-pages">
        {getPageNumbers().map((page, index) =>
          page === '...' ? (
            <span key={`ellipsis-${index}`} className="pagination-ellipsis">
              ···
            </span>
          ) : (
            <button
              key={page}
              className={`pagination-btn pagination-page ${
                page === current ? 'active' : ''
              }`}
              onClick={() => onChange(page)}
              aria-label={`第 ${page} 页`}
              aria-current={page === current ? 'page' : undefined}
            >
              {page}
            </button>
          )
        )}
      </div>

      <button
        className="pagination-btn pagination-next"
        onClick={() => onChange(current + 1)}
        disabled={current === totalPages}
        aria-label="下一页"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </nav>
  );
}
