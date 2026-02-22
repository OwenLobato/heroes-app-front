import { test, describe, expect, vi } from 'vitest';
import { appRouter } from './app.router';
import { render, screen } from '@testing-library/react';
import {
  createMemoryRouter,
  Outlet,
  RouterProvider,
  useParams,
} from 'react-router';

vi.mock('@/heroes/layouts/HeroesLayout', () => ({
  HeroesLayout: () => (
    <div data-testid='heroes-layout'>
      {/* Renderiza los componentes hijos de las rutas anidadas */}
      <Outlet />
    </div>
  ),
}));

// Mock del componente HomePage para evitar problemas de importación (dependencias) en el test
vi.mock('@/heroes/pages/home/HomePage', () => ({
  HomePage: () => <div data-testid='home-page'></div>,
}));

// Mock de HeroPage para checar que se renderiza correctamente con el parámetro de ruta
vi.mock('@/heroes/pages/hero/HeroPage', () => ({
  HeroPage: () => {
    const { idSlug = '' } = useParams();

    return <div data-testid='hero-page'>HeroPage - {idSlug}</div>;
  },
}));

vi.mock('@/heroes/pages/search/SearchPage', () => ({
  default: () => <div data-testid='search-page'></div>,
}));

describe('AppRouter', () => {
  test('should be configured as expected', () => {
    // console.log(appRouter.routes); // Imprime la configuración de rutas para verificarla
    expect(appRouter.routes).toMatchSnapshot();
  });

  test('should render home page at root path', () => {
    const router = createMemoryRouter(appRouter.routes, {
      initialEntries: ['/'], // Simula la navegación a la ruta raíz
    });

    render(<RouterProvider router={router} />);

    expect(screen.getByTestId('home-page')).toBeDefined();
    screen.debug();
  });

  test('should render hero page at /heroes/:idSlug path', () => {
    const router = createMemoryRouter(appRouter.routes, {
      initialEntries: ['/heroes/superman'], // Simula la navegación a la ruta de un héroe específico
    });

    render(<RouterProvider router={router} />);

    expect(screen.getByTestId('hero-page').innerHTML).toContain('superman');
  });

  test('should render search page at /search path', async () => {
    const router = createMemoryRouter(appRouter.routes, {
      initialEntries: ['/search'], // Simula la navegación a la ruta de búsqueda (lazy loading)
    });

    render(<RouterProvider router={router} />);

    // Espera a que el componente SearchPage se cargue y renderice
    expect(await screen.findByTestId('search-page')).toBeDefined();

    // screen.debug();
  });

  test('should redirect to home page for unknown routes', () => {
    const router = createMemoryRouter(appRouter.routes, {
      initialEntries: ['/unknown'], // Simula la navegación a una ruta desconocida
    });

    render(<RouterProvider router={router} />);

    expect(screen.findByTestId('home-page')).toBeDefined();
  });
});
