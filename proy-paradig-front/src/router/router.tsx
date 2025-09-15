// src/router/router.tsx
import { createRouter, createRootRoute, createRoute, Outlet } from '@tanstack/react-router';
import HomePage from '../pages/Home';
import CrearSalaPage from '../pages/CrearSalaPage';
import UnirseSalaPage from '../pages/UnirseSalaPage';
import LobbyPage from '../pages/LobbyPage';

const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

const homeRoute = createRoute({
  path: '/',
  getParentRoute: () => rootRoute,
  component: HomePage,
});

const crearSalaRoute = createRoute({
  path: '/crear-sala',
  getParentRoute: () => rootRoute,
  component: CrearSalaPage,
});

const unirseSalaRoute = createRoute({
  path: '/unirse-sala',
  getParentRoute: () => rootRoute,
  component: UnirseSalaPage,
});

const lobbyRoute = createRoute({
  path: '/lobby/$salaId',
  getParentRoute: () => rootRoute,
  component: LobbyPage,
});

const routeTree = rootRoute.addChildren([homeRoute, crearSalaRoute, unirseSalaRoute, lobbyRoute]);

export const router = createRouter({ routeTree });
