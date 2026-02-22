import {
  //  createBrowserRouter,
  createHashRouter,
  Navigate,
} from 'react-router';
import { AdminLayout } from '@/admin/layouts/AdminLayout';
import { HeroesLayout } from '@/heroes/layouts/HeroesLayout';
import { AdminPage } from '@/admin/pages/AdminPage';
import { HeroPage } from '@/heroes/pages/hero/HeroPage';
import { HomePage } from '@/heroes/pages/home/HomePage';
import { lazy } from 'react';
// import { SearchPage } from '@/heroes/pages/search/SearchPage';
// const SearchPage = lazy(() =>
//   import('@/heroes/pages/search/SearchPage').then((module) => ({
//     default: module.SearchPage,
//   }))
// );
const SearchPage = lazy(() => import('@/heroes/pages/search/SearchPage')); // Se agrego exportacion por default al componente

// export const appRouter = createBrowserRouter([
export const appRouter = createHashRouter([
  {
    path: '/',
    element: <HeroesLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: '/heroes/:idSlug',
        element: <HeroPage />,
      },
      {
        path: '/search',
        element: <SearchPage />,
      },
      {
        path: '*',
        // element: <h1>404</h1>,
        element: <Navigate to={'/'} />,
      },
    ],
  },
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <AdminPage />,
      },
    ],
  },
]);
