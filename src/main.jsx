import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ReactLenis } from "lenis/react";
import { OverlayScrollbars } from "overlayscrollbars";
import "overlayscrollbars/overlayscrollbars.css";
import "./index.css";
import App from "./App";
import { ProductsProvider } from "./context/ProductsContext";

// Overlay scrollbar style for the page (applied to body)
OverlayScrollbars(document.body, {
  scrollbars: {
    theme: "os-theme-dark",
    autoHide: "scroll",      // shows while scrolling, hides when scrolling stops
    autoHideDelay: 800,
    clickScroll: true,       // clicking the track jumps to that position
  },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ReactLenis root options={{ lerp: 0.1, duration: 1.2, smoothWheel: true, anchors: true }}>
        <ProductsProvider>
          <App />
        </ProductsProvider>
      </ReactLenis>
    </BrowserRouter>
  </StrictMode>
);