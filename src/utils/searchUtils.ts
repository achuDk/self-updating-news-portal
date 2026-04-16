/**
 * 前端搜索工具函数
 */
import type { Article, ArticleSummary } from '../types/news';

/** 搜索选项 */
interface SearchOptions {
  /** 搜索关键词 */
  query: string;
  /** 是否模糊匹配 */
  fuzzy?: boolean;
}

/**
 * 对文章进行全文搜索
 * 搜索范围：标题、摘要、标签、来源
 */
export function searchArticles<T extends Article | ArticleSummary>(
  articles: T[],
  options: SearchOptions
): T[] {
  const { query, fuzzy = true } = options;
  if (!query.trim()) return articles;

  const keywords = query.toLowerCase().trim().split(/\s+/);

  return articles.filter((article) => {
    const searchText = [
      article.title,
      article.summary,
      article.source,
      ...article.tags,
    ]
      .join(' ')
      .toLowerCase();

    if (fuzzy) {
      // 模糊匹配：所有关键词都需要出现
      return keywords.every((kw) => searchText.includes(kw));
    } else {
      // 精确匹配：完整的搜索词需要出现
      return searchText.includes(query.toLowerCase().trim());
    }
  });
}

/**
 * 高亮搜索关键词
 * 返回包含 <mark> 标签的 HTML 字符串
 */
export function highlightText(text: string, query: string): string {
  if (!query.trim()) return text;

  const keywords = query.trim().split(/\s+/);
  let result = text;

  for (const keyword of keywords) {
    if (!keyword) continue;
    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escaped})`, 'gi');
    result = result.replace(regex, '<mark>$1</mark>');
  }

  return result;
}
