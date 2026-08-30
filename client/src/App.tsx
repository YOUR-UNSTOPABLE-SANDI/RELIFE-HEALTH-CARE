/**
 * Coastal Assurance design: the public-facing shell stays light, calm, and editorial.
 */
import { useEffect, useState } from "react";
import { Cross, HeartPulse } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import { SpeedInsights } from "@vercel/speed-insights/react";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 1900);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className="loading-screen"
      role="status"
      aria-label="Loading Relife Health Care"
    >
      <div className="loader-aura" />
      <div className="loader-cross">
        <Cross size={84} strokeWidth={1.35} />
        <span className="loader-heartbeat">
          <HeartPulse size={25} />
        </span>
      </div>
      <div className="loader-wordmark">
        <strong>RELIFE</strong>
        <span>HEALTH CARE</span>
      </div>
      <div className="loader-progress">
        <span />
      </div>
      <p>Preparing your care experience</p>
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <div
            className={loading ? "app-frame is-loading" : "app-frame is-ready"}
          >
            <Router />
          </div>
          {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
          <SpeedInsights />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
