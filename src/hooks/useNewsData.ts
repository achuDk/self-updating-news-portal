/**
 * 新闻数据加载 Hook
 * 支持加载最新、按日期、按月份的新闻数据
 */
import { useState, useEffect, useCallback } from 'react';
import type { Article, ArticleSummary, LatestData, DailyData } from '../types/news';

interface UseNewsDataOptions {
  /** 数据类型 */
  type: 'latest' | 'daily';
  /** 日期（type 为 daily 时需要） */
  date?: string;
}

interface UseNewsDataReturn {
  articles: Article[];
  loading: boolean;
  error: string | null;
  reload: () => void;
}

export function useNewsData(options: UseNewsDataOptions): UseNewsDataReturn {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      let url: string;
      if (options.type === 'latest') {
        url = '/data/latest.json';
      } else {
        url = `/data/daily/${options.date}.json`;
      }

      const resp = await fetch(url);
      if (!resp.ok) {
        if (resp.status === 404) {
          setArticles([]);
          return;
        }
        throw new Error(`加载数据失败: ${resp.status}`);
      }

      const data: LatestData | DailyData = await resp.json();
      setArticles(data.articles.sort((a, b) => a.sortOrder - b.sortOrder));
    } catch (err) {
      setError(err instanceof Error ? err.message : '未知错误');
      setArticles([]);
    } finally {
      setLoading(false);
    }
  }, [options.type, options.date]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { articles, loading, error, reload: fetchData };
}

/**
 * 加载多个日期的文章（用于周视图）
 */
export function useMultiDayNews(dates: string[]) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (dates.length === 0) {
      setArticles([]);
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function fetchAll() {
      try {
        setLoading(true);
        const results = await Promise.allSettled(
          dates.map(async (date) => {
            const resp = await fetch(`/data/daily/${date}.json`);
            if (!resp.ok) return [];
            const data: DailyData = await resp.json();
            return data.articles;
          })
        );

        if (!cancelled) {
          const allArticles = results
            .filter((r): r is PromiseFulfilledResult<Article[]> => r.status === 'fulfilled')
            .flatMap((r) => r.value)
            .sort((a, b) => {
              // 先按日期降序，再按排序升序
              if (a.publishDate !== b.publishDate) {
                return b.publishDate.localeCompare(a.publishDate);
              }
              return a.sortOrder - b.sortOrder;
            });
          setArticles(allArticles);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : '未知错误');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchAll();
    return () => { cancelled = true; };
  }, [dates.join(',')]);

  return { articles, loading, error };
}

/**
 * 根据 ID 查找并加载文章完整内容
 */
export function useArticleById(id: string | undefined) {
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function findArticle() {
      try {
        setLoading(true);
        if (!id) return;

        // 从 ID 中提取日期部分（格式：YYYYMMDD-NNN）
        const dateStr = id.slice(0, 8);
        const date = `${dateStr.slice(0, 4)}-${dateStr.slice(4, 6)}-${dateStr.slice(6, 8)}`;

        // 先尝试从对应日期文件加载
        let resp = await fetch(`/data/daily/${date}.json`);
        if (resp.ok) {
          const data: DailyData = await resp.json();
          const found = data.articles.find((a) => a.id === id);
          if (found && !cancelled) {
            setArticle(found);
            setError(null);
            setLoading(false);
            return;
          }
        }

        // 回退到 latest.json
        resp = await fetch('/data/latest.json');
        if (resp.ok) {
          const data: LatestData = await resp.json();
          const found = data.articles.find((a) => a.id === id);
          if (found && !cancelled) {
            setArticle(found);
            setError(null);
            setLoading(false);
            return;
          }
        }

        if (!cancelled) {
          setError('文章未找到');
          setArticle(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : '未知错误');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    findArticle();
    return () => { cancelled = true; };
  }, [id]);

  return { article, loading, error };
}
