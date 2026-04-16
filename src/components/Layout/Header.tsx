/**
 * 顶部导航栏组件
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

export default function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  return (
    <header className="header" id="site-header">
      <div className="header-inner container">
        {/* Logo */}
        <Link to="/" className="header-logo" aria-label="首页">
          <span className="header-logo-icon">⚡</span>
          <span className="header-logo-text">
            AI <span className="gradient-text">News</span>
          </span>
        </Link>

        {/* 桌面端导航 */}
        <nav className="header-nav">
          <Link to="/" className="header-nav-link">首页</Link>
          <Link to="/archive" className="header-nav-link">归档</Link>
        </nav>

        {/* 桌面端搜索 */}
        <form className="header-search" onSubmit={handleSearch}>
          <svg className="header-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            className="header-search-input"
            placeholder="搜索新闻..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            id="desktop-search-input"
          />
        </form>

        {/* 移动端按钮组 */}
        <div className="header-mobile-actions">
          <button
            className="header-icon-btn"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="搜索"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
          <button
            className={`header-icon-btn hamburger ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="菜单"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* 移动端搜索栏 */}
      {searchOpen && (
        <div className="header-mobile-search animate-fade-in">
          <form className="header-mobile-search-form container" onSubmit={handleSearch}>
            <input
              type="search"
              placeholder="搜索新闻..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              id="mobile-search-input"
            />
            <button type="submit" aria-label="提交搜索">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* 移动端菜单 */}
      {mobileMenuOpen && (
        <nav className="header-mobile-menu animate-fade-in">
          <div className="container">
            <Link to="/" className="header-mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>
              <span>🏠</span> 首页
            </Link>
            <Link to="/archive" className="header-mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>
              <span>📅</span> 归档
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
