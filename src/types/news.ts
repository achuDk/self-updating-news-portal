/**
 * 新闻门户系统 — TypeScript 类型定义
 */

/** 新闻文章 */
export interface Article {
  /** 文章唯一标识，格式：YYYYMMDD-NNN */
  id: string;
  /** 文章标题 */
  title: string;
  /** 文章摘要 */
  summary: string;
  /** 文章正文（HTML 格式，支持图文混排） */
  content: string;
  /** 分类 ID，对应 meta.json 中的分类 */
  category: string;
  /** 标签列表 */
  tags: string[];
  /** 新闻来源名称 */
  source: string;
  /** 新闻来源链接 */
  sourceUrl?: string;
  /** 封面图片地址 */
  coverImage: string;
  /** 发布日期，格式：YYYY-MM-DD */
  publishDate: string;
  /** 排序权重，数字越小越靠前 */
  sortOrder: number;
}

/** 文章摘要（月度/年度归档用，不含 content） */
export type ArticleSummary = Omit<Article, 'content'>;

/** 分类定义 */
export interface Category {
  /** 分类 ID */
  id: string;
  /** 分类名称 */
  name: string;
  /** 分类图标（emoji） */
  icon: string;
}

/** 标签统计 */
export interface TagInfo {
  /** 标签名 */
  name: string;
  /** 文章数量 */
  count: number;
}

/** 站点元数据 */
export interface SiteMeta {
  /** 最后更新时间 */
  lastUpdated: string;
  /** 分类列表 */
  categories: Category[];
  /** 标签列表（含数量） */
  tags: TagInfo[];
  /** 可用日期列表 */
  availableDates: string[];
  /** 可用月份列表 */
  availableMonths: string[];
  /** 可用年份列表 */
  availableYears: string[];
  /** 文章总数 */
  totalArticles: number;
}

/** 最新新闻数据 */
export interface LatestData {
  lastUpdated: string;
  articles: Article[];
}

/** 每日新闻数据 */
export interface DailyData {
  date: string;
  articles: Article[];
}

/** 月度归档数据 */
export interface MonthlyData {
  month: string;
  articles: ArticleSummary[];
}

/** 年度归档数据 */
export interface YearlyData {
  year: string;
  articles: ArticleSummary[];
}

/** 日期过滤粒度 */
export type DateGranularity = 'day' | 'week' | 'month' | 'year';
