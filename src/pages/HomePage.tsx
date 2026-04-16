/**
 * 首页 — 最新新闻列表
 */
import { useState, useMemo } from 'react';
import { useNewsData } from '../hooks/useNewsData';
import { useMeta } from '../hooks/useMeta';
import Sidebar from '../components/Layout/Sidebar';
import NewsCard from '../components/NewsCard/NewsCard';
import Pagination from '../components/Pagination/Pagination';
import Skeleton from '../components/Skeleton/Skeleton';
import './HomePage.css';

const PAGE_SIZE = 9;

export default function HomePage() {
  const { meta } = useMeta();
  const { articles, loading } = useNewsData({ type: 'latest' });
  const [currentPage, setCurrentPage] = useState(1);

  // 分页
  const paginatedArticles = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return articles.slice(start, start + PAGE_SIZE);
  }, [articles, currentPage]);

  return (
    <div className="page-with-sidebar">
      <div className="page-content">
        {/* 页面标题 */}
        <div className="home-header animate-fade-in">
          <h1 className="home-title">
            最新 <span className="gradient-text">AI 资讯</span>
          </h1>
          <p className="home-subtitle">
            每日精选人工智能领域最新动态，涵盖大模型、计算机视觉、机器人等热门方向
          </p>
        </div>

        {/* 新闻列表 */}
        {loading ? (
          <Skeleton count={6} />
        ) : articles.length === 0 ? (
          <div className="home-empty animate-fade-in">
            <span className="home-empty-icon">📭</span>
            <p>暂无新闻内容</p>
          </div>
        ) : (
          <>
            <div className="news-grid">
              {paginatedArticles.map((article, index) => (
                <NewsCard
                  key={article.id}
                  article={article}
                  categories={meta.categories}
                  featured={currentPage === 1 && index === 0}
                  index={index}
                />
              ))}
            </div>

            <Pagination
              current={currentPage}
              total={articles.length}
              pageSize={PAGE_SIZE}
              onChange={(page) => {
                setCurrentPage(page);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </>
        )}
      </div>

      <Sidebar meta={meta} />
    </div>
  );
}
