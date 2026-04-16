/**
 * 页面布局骨架组件
 */
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import BackToTop from '../BackToTop/BackToTop';
import './Layout.css';

export default function Layout() {
  return (
    <div className="layout">
      <Header />
      <main className="layout-main container">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
