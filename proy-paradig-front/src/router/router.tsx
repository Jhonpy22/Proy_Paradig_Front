// src/router/router.tsx
import {
  createRouter,
  createRootRoute,
  createRoute,
  Outlet,
} from "@tanstack/react-router";
import HomePage from "../pages/Home";
import CrearSalaPage from "../pages/CrearSalaPage";
import UnirseSalaPage from "../pages/UnirseSalaPage";
import LobbyPage from "../pages/LobbyPage";
import NivelFacil from "../modules/partida/pages/nivelFacil";
import NivelMedio from "../modules/partida/pages/NivelMedio";
import NivelDificil from "../modules/partida/pages/nivelDificil";

const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

const homeRoute = createRoute({
  path: "/",
  getParentRoute: () => rootRoute,
  component: HomePage,
});

const crearSalaRoute = createRoute({
  path: "/crear-sala",
  getParentRoute: () => rootRoute,
  component: CrearSalaPage,
});

const unirseSalaRoute = createRoute({
  path: "/unirse-sala",
  getParentRoute: () => rootRoute,
  component: UnirseSalaPage,
});

const lobbyRoute = createRoute({
  path: "/lobby/$salaId",
  getParentRoute: () => rootRoute,
  component: LobbyPage,
});

const nivelFacilRoute = createRoute({
  path: "/nivel-facil",
  getParentRoute: () => rootRoute,
  component: NivelFacil,
});

const nivelMedioRoute = createRoute({
  path: "/nivel-medio",
  getParentRoute: () => rootRoute,
  component: NivelMedio,
});

const nivelDificilRoute = createRoute({
  path: "/nivel-dificil",
  getParentRoute: () => rootRoute,
  component: NivelDificil,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  crearSalaRoute,
  unirseSalaRoute,
  lobbyRoute,
  nivelFacilRoute,
  nivelMedioRoute,
  nivelDificilRoute,
]);

export const router = createRouter({ routeTree });
