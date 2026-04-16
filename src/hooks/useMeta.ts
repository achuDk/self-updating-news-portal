/**
 * 站点元数据加载 Hook
 */
import { useState, useEffect } from 'react';
import type { SiteMeta } from '../types/news';

/** 默认元数据 */
const defaultMeta: SiteMeta = {
  lastUpdated: '',
  categories: [],
  tags: [],
  availableDates: [],
  availableMonths: [],
  availableYears: [],
  totalArticles: 0,
};

export function useMeta() {
  const [meta, setMeta] = useState<SiteMeta>(defaultMeta);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchMeta() {
      try {
        setLoading(true);
        const resp = await fetch('/data/meta.json');
        if (!resp.ok) throw new Error(`加载元数据失败: ${resp.status}`);
        const data: SiteMeta = await resp.json();
        if (!cancelled) {
          setMeta(data);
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

    fetchMeta();
    return () => { cancelled = true; };
  }, []);

  return { meta, loading, error };
}
