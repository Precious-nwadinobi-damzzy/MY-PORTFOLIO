import { useEffect, useState } from "react";
import "./App.css";
import Home from "./LandingPage/LandingPageUI/home";
import Sidebar from "./LandingPage/landingPageSections/sidebar";
import { Toaster } from "@/components/ui/toast";

function App() {
  const [heroReady, setHeroReady] = useState(false);

  useEffect(() => {
    const heroImage = new Image();
    let active = true;
    let imageLoaded = false;
    let hideTimer;
    const startedAt = Date.now();
    const finishLoading = () => {
      if (!active || imageLoaded) return;
      imageLoaded = true;
      const visibleFor = Date.now() - startedAt;
      hideTimer = window.setTimeout(
        () => active && setHeroReady(true),
        Math.max(0, 600 - visibleFor),
      );
    };

    heroImage.onload = finishLoading;
    heroImage.onerror = finishLoading;
    heroImage.src = "/myHerobg.png";

    if (heroImage.complete) finishLoading();

    return () => {
      active = false;
      window.clearTimeout(hideTimer);
      heroImage.onload = null;
      heroImage.onerror = null;
    };
  }, []);

  return (
    <Toaster>
      {!heroReady && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white dark:bg-slate-950" role="status" aria-label="Loading page">
          <div className="size-10 animate-spin rounded-full border-4 border-[var(--subtle-purple)] border-t-[var(--primary)]" />
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-[250px_minmax(0,1fr)] gap-2 lg:pl-2 mt-0">
        <Sidebar />
        <Home />
      </div>
    </Toaster>
  );
}

export default App;
