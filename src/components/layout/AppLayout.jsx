import { useLayoutEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header.jsx';
import SiteFooter from './SiteFooter.jsx';

export default function AppLayout() {
  const { hash, pathname } = useLocation();

  useLayoutEffect(() => {
    if (!hash) {
      return;
    }

    document.getElementById(hash.slice(1))?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }, [hash, pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main className="min-h-screen" id="main-content" tabIndex="-1">
        <Outlet />
      </main>
      <SiteFooter />
    </>
  );
}
