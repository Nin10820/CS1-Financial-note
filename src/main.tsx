import { StrictMode, Suspense, lazy } from "react"
import { createRoot } from "react-dom/client"
import "./styles/index.css"
import App from "./App"
import { applyAppearance, savedAppearance } from "./lib/theme"

// The design-system page reads every source file to see which tokens are used: load it only there.
const DesignSystem = lazy(() => import("./pages/DesignSystem"))

applyAppearance(savedAppearance())

/* #/design-system opens the component reference; everything else is the app. */
const Root = () =>
  location.hash === "#/design-system" ? (
    <Suspense fallback={null}>
      <DesignSystem />
    </Suspense>
  ) : (
    <App />
  )

window.addEventListener("hashchange", () => location.reload())

// Offline support for the installed app. Only in production builds — in dev it would cache stale code.
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}))
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
