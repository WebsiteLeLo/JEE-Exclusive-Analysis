import { useState, useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/Navbar";
import Overview from "@/pages/Overview";
import MainsAnalysis from "@/pages/MainsAnalysis";
import AdvancedAnalysis from "@/pages/AdvancedAnalysis";
import Cutoffs from "@/pages/Cutoffs";
import Trends from "@/pages/Trends";

const queryClient = new QueryClient();

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-foreground">404 — Page Not Found</h1>
        <p className="text-muted-foreground mt-2">The page you are looking for does not exist.</p>
      </div>
    </div>
  );
}

function Router({ darkMode, toggleDarkMode }: { darkMode: boolean; toggleDarkMode: () => void }) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <Switch>
          <Route path="/" component={Overview} />
          <Route path="/mains" component={MainsAnalysis} />
          <Route path="/advanced" component={AdvancedAnalysis} />
          <Route path="/cutoffs" component={Cutoffs} />
          <Route path="/trends" component={Trends} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <footer className="border-t border-border mt-16 py-8 text-center text-xs text-muted-foreground">
        <p>JEE Mains & Advanced 2024 Analysis — Data sourced from NTA, IIT Madras & JoSAA official reports</p>
        <p className="mt-1">For informational purposes only. Always verify cutoffs from official NTA/JoSAA websites.</p>
      </footer>
    </div>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("jee-dark-mode");
    if (saved === "true") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    localStorage.setItem("jee-dark-mode", String(next));
    if (next) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
