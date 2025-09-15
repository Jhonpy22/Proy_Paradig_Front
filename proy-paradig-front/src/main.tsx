import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "@tanstack/react-router";
import { router } from "././router/router";  
import { SignalRProvider } from "./providers/SignalRProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SignalRProvider>
      <RouterProvider router={router} />
    </SignalRProvider>
  </StrictMode>
);
