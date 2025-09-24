import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, createRouter, createRoute, createRootRoute } from "@tanstack/react-router";
import Home from "./Home";

// Создаем корневой роут
const rootRoute = createRootRoute();

// Дочерний роут "/"
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});

// Создаем роутер
const router = createRouter({
  routeTree: rootRoute.addChildren([indexRoute]),
});

// Рендер приложения
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

