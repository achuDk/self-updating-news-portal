/**
 * 图片容错组件
 * 加载失败时显示渐变色背景 + 分类图标
 */
import { useState, useCallback } from 'react';
import './ImageWithFallback.css';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  categoryIcon?: string;
  className?: string;
  aspectRatio?: string;
}

export default function ImageWithFallback({
  src,
  alt,
  categoryIcon = '📰',
  className = '',
  aspectRatio = '16/9',
}: ImageWithFallbackProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  const handleLoad = useCallback(() => setStatus('loaded'), []);
  const handleError = useCallback(() => setStatus('error'), []);

  return (
    <div
      className={`image-fallback-wrapper ${className}`}
      style={{ aspectRatio }}
    >
      {/* 加载中的脉冲动画 */}
      {status === 'loading' && (
        <div className="image-fallback-skeleton">
          <div className="image-fallback-shimmer" />
        </div>
      )}

      {/* 加载失败的优雅降级 */}
      {status === 'error' && (
        <div className="image-fallback-error">
          <span className="image-fallback-icon">{categoryIcon}</span>
          <span className="image-fallback-text">{alt}</span>
        </div>
      )}

      {/* 实际图片 */}
      {status !== 'error' && (
        <img
          src={src}
          alt={alt}
          className={`image-fallback-img ${status === 'loaded' ? 'loaded' : ''}`}
          onLoad={handleLoad}
          onError={handleError}
          loading="lazy"
        />
      )}
    </div>
  );
}
