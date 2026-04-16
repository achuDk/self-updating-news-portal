/**
 * 前端搜索 Hook
 */
import { useState, useMemo } from 'react';
import type { Article, ArticleSummary } from '../types/news';
import { searchArticles } from '../utils/searchUtils';

export function useSearch<T extends Article | ArticleSummary>(articles: T[]) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (!query.trim()) return articles;
    return searchArticles(articles, { query });
  }, [articles, query]);

  return {
    query,
    setQuery,
    results,
    isSearching: query.trim().length > 0,
    resultCount: results.length,
  };
}
