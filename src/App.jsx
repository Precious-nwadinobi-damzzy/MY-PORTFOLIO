import { useState } from "react";
import "./App.css";
import Home from "./LandingPage/LandingPageUI/home";
import Sidebar from "./LandingPage/landingPageSections/sidebar";
import { Toaster } from "@/components/ui/toast";

function App() {
  const [heroReady, setHeroReady] = useState(false);

  return (
    <Toaster>
      {!heroReady && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white dark:bg-slate-950" role="status" aria-label="Loading page">
          <div className="size-10 animate-spin rounded-full border-4 border-purple-200 border-t-purple-600" />
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-[250px_minmax(0,1fr)] gap-2 lg:pl-2 mt-0">
        <Sidebar />
        <Home onHeroReady={() => setHeroReady(true)} />
      </div>
    </Toaster>
  );
}

export default App;
