/**
 * 页脚组件
 */
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="site-footer">
      <div className="footer-inner container">
        <div className="footer-brand">
          <span className="footer-logo">⚡ AI News</span>
          <p className="footer-desc">
            每日精选 AI 领域最新资讯，由 AI Agent 自动采编。
          </p>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {year} AI News Portal. 内容由 AI 自动生成。
          </p>
          <p className="footer-powered">
            Powered by React + Vite · Deployed on Vercel
          </p>
        </div>
      </div>
    </footer>
  );
}
