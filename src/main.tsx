import { createRoot } from "react-dom/client";
import { initOutboundTracking, initPageTracking } from "./lib/track";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import "./index.css";

initPageTracking();
initOutboundTracking();

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <App />
  </HelmetProvider>
);
