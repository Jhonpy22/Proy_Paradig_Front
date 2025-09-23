import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "@tanstack/react-router";
import { router } from "././router/router";
import { SignalRProvider } from "./providers/SignalRProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// Debug removido para producción

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <SignalRProvider>
        <RouterProvider router={router} />
      </SignalRProvider>
    </QueryClientProvider>
  </StrictMode>
);
