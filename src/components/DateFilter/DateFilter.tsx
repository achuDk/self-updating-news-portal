/**
 * 日期过滤组件
 * 支持按日/周/月/年过滤
 */
import { useState } from 'react';
import type { DateGranularity } from '../../types/news';
import './DateFilter.css';

interface DateFilterProps {
  availableDates: string[];
  availableMonths: string[];
  availableYears: string[];
  /** 当前粒度 */
  granularity: DateGranularity;
  onGranularityChange: (g: DateGranularity) => void;
  /** 当前选中的日期/月/年 */
  selectedValue: string;
  onValueChange: (v: string) => void;
}

const granularityLabels: Record<DateGranularity, string> = {
  day: '按天',
  week: '按周',
  month: '按月',
  year: '按年',
};

export default function DateFilter({
  availableDates,
  availableMonths,
  availableYears,
  granularity,
  onGranularityChange,
  selectedValue,
  onValueChange,
}: DateFilterProps) {
  const [dateInput, setDateInput] = useState(selectedValue || '');

  /** 获取当前粒度下的选项列表 */
  function getOptions(): string[] {
    switch (granularity) {
      case 'day':
        return availableDates;
      case 'week': {
        // 根据可用日期生成周选项
        const weeks = new Set<string>();
        for (const d of availableDates) {
          const date = new Date(d + 'T00:00:00');
          const year = date.getFullYear();
          const dayOfYear = Math.floor(
            (date.getTime() - new Date(year, 0, 1).getTime()) / 86400000
          );
          const weekNum = Math.ceil((dayOfYear + 1) / 7);
          weeks.add(`${year}-W${String(weekNum).padStart(2, '0')}`);
        }
        return Array.from(weeks).sort().reverse();
      }
      case 'month':
        return availableMonths;
      case 'year':
        return availableYears;
      default:
        return [];
    }
  }

  /** 格式化选项显示文本 */
  function formatOption(value: string): string {
    switch (granularity) {
      case 'day': {
        const d = new Date(value + 'T00:00:00');
        return `${d.getMonth() + 1}月${d.getDate()}日`;
      }
      case 'week':
        return `第 ${value.split('-W')[1]} 周`;
      case 'month': {
        const [y, m] = value.split('-');
        return `${y}年${parseInt(m)}月`;
      }
      case 'year':
        return `${value}年`;
      default:
        return value;
    }
  }

  const options = getOptions();

  return (
    <div className="date-filter" id="date-filter">
      {/* 粒度切换 */}
      <div className="date-filter-tabs">
        {(Object.keys(granularityLabels) as DateGranularity[]).map((g) => (
          <button
            key={g}
            className={`date-filter-tab ${granularity === g ? 'active' : ''}`}
            onClick={() => {
              onGranularityChange(g);
              onValueChange('');
            }}
          >
            {granularityLabels[g]}
          </button>
        ))}
      </div>

      {/* 日期选择 - 按天时使用日历输入 */}
      {granularity === 'day' && (
        <div className="date-filter-input-wrapper">
          <input
            type="date"
            className="date-filter-date-input"
            value={dateInput}
            onChange={(e) => {
              setDateInput(e.target.value);
              if (e.target.value) {
                onValueChange(e.target.value);
              }
            }}
            max={availableDates[0]}
            min={availableDates[availableDates.length - 1]}
          />
        </div>
      )}

      {/* 选项列表 */}
      <div className="date-filter-options">
        {options.map((opt) => (
          <button
            key={opt}
            className={`date-filter-option ${selectedValue === opt ? 'active' : ''}`}
            onClick={() => onValueChange(opt === selectedValue ? '' : opt)}
          >
            {formatOption(opt)}
          </button>
        ))}
        {options.length === 0 && (
          <p className="date-filter-empty">暂无可选日期</p>
        )}
      </div>
    </div>
  );
}
