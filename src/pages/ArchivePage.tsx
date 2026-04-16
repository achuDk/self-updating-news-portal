/**
 * 归档页 — 按日期浏览历史新闻
 */
import { useState, useMemo } from 'react';
import { useMeta } from '../hooks/useMeta';
import { useNewsData, useMultiDayNews } from '../hooks/useNewsData';
import type { DateGranularity } from '../types/news';
import DateFilter from '../components/DateFilter/DateFilter';
import NewsCard from '../components/NewsCard/NewsCard';
import Skeleton from '../components/Skeleton/Skeleton';
import { formatDate, getWeekRange, isDateInRange } from '../utils/dateUtils';
import './ArchivePage.css';

export default function ArchivePage() {
  const { meta } = useMeta();
  const [granularity, setGranularity] = useState<DateGranularity>('day');
  const [selectedValue, setSelectedValue] = useState('');

  // 根据选择确定需要加载的日期
  const datesToLoad = useMemo((): string[] => {
    if (!selectedValue) return [];

    switch (granularity) {
      case 'day':
        return [selectedValue];
      case 'week': {
        // 解析周数，获取该周的所有日期
        const [yearStr, weekStr] = selectedValue.split('-W');
        const year = parseInt(yearStr);
        const week = parseInt(weekStr);
        // 简化：从可用日期中筛选该周的日期
        return meta.availableDates.filter((d) => {
          const date = new Date(d + 'T00:00:00');
          if (date.getFullYear() !== year) return false;
          const dayOfYear = Math.floor(
            (date.getTime() - new Date(year, 0, 1).getTime()) / 86400000
          );
          const weekNum = Math.ceil((dayOfYear + 1) / 7);
          return weekNum === week;
        });
      }
      case 'month':
        return meta.availableDates.filter((d) => d.startsWith(selectedValue));
      case 'year':
        return meta.availableDates.filter((d) => d.startsWith(selectedValue));
      default:
        return [];
    }
  }, [granularity, selectedValue, meta.availableDates]);

  const { articles, loading } = useMultiDayNews(datesToLoad);

  return (
    <div className="archive-page">
      <div className="archive-header animate-fade-in">
        <h1 className="archive-title">
          📅 新闻<span className="gradient-text">归档</span>
        </h1>
        <p className="archive-subtitle">
          浏览历史新闻，支持按天、周、月、年筛选
        </p>
      </div>

      <div className="archive-filter-section animate-fade-in">
        <DateFilter
          availableDates={meta.availableDates}
          availableMonths={meta.availableMonths}
          availableYears={meta.availableYears}
          granularity={granularity}
          onGranularityChange={setGranularity}
          selectedValue={selectedValue}
          onValueChange={setSelectedValue}
        />
      </div>

      {!selectedValue ? (
        <div className="archive-hint animate-fade-in">
          <span className="archive-hint-icon">👆</span>
          <p>请选择日期范围以查看新闻</p>
        </div>
      ) : loading ? (
        <Skeleton count={4} />
      ) : articles.length === 0 ? (
        <div className="archive-empty animate-fade-in">
          <span className="archive-empty-icon">📭</span>
          <p>该时间段暂无新闻</p>
        </div>
      ) : (
        <div className="archive-results animate-fade-in">
          <p className="archive-results-count">
            共 <strong>{articles.length}</strong> 篇新闻
          </p>
          <div className="news-grid">
            {articles.map((article, index) => (
              <NewsCard
                key={article.id}
                article={article}
                categories={meta.categories}
                index={index}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
