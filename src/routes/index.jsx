import { Navigate, createBrowserRouter } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout.jsx';
import About from '../pages/About/About.jsx';
import BusinessFlow from '../pages/BusinessFlow/BusinessFlow.jsx';
import Home from '../pages/Home/Home.jsx';
import Owner from '../pages/Owner/Owner.jsx';
import Portfolio from '../pages/Portfolio/Portfolio.jsx';
import Quote from '../pages/Quote/Quote.jsx';
import ServiceCategory from '../pages/Services/ServiceCategory.jsx';
import Services from '../pages/Services/Services.jsx';

const routes = [
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/services', element: <Services /> },
      { path: '/services/:slug', element: <ServiceCategory /> },
      { path: '/quote', element: <Quote /> },
      { path: '/about', element: <About /> },
      { path: '/portfolio', element: <Portfolio /> },
      { path: '/business-flow', element: <BusinessFlow /> },
      { path: '/owner', element: <Owner /> },
      // Pages from the previous site, and unknown addresses.
      { path: '/banners', element: <Navigate replace to="/services/flex-banner-printing" /> },
      { path: '/order-online', element: <Navigate replace to="/quote" /> },
      { path: '/contact', element: <Navigate replace to="/about" /> },
      { path: '/experience', element: <Navigate replace to="/about" /> },
      { path: '*', element: <Navigate replace to="/" /> },
    ],
  },
];

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

export const router = createBrowserRouter(routes, { basename });
