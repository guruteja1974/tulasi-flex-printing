import { useLayoutEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { LanguageProvider } from '../../context/LanguageContext.jsx';
import { OrderProvider } from '../../context/OrderContext.jsx';
import { ToastProvider } from '../../context/ToastContext.jsx';
import { OwnerProvider } from '../../owner/OwnerContext.jsx';
import Header from './Header.jsx';
import TopBar from './TopBar.jsx';

export default function AppLayout() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <LanguageProvider>
      <ToastProvider>
        <OrderProvider>
          <OwnerProvider>
            <TopBar />
            <Header />
            <main><Outlet /></main>
          </OwnerProvider>
        </OrderProvider>
      </ToastProvider>
    </LanguageProvider>
  );
}
