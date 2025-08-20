import { Route, Switch, useLocation } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { TooltipProvider } from "@/components/ui/tooltip";
import InteractiveCursor from "@/components/ui/interactive-cursor";
import { useState, useEffect } from "react";

import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import Home from "@/pages/home";
import About from "@/pages/about";
import Programmes from "@/pages/programmes";
import Impact from "@/pages/impact";
import Donate from "@/pages/donate";
import Events from "@/pages/events";
import Blog from "@/pages/blog";
import Team from "@/pages/team";
import NotFound from "@/pages/not-found";

function App() {
  const [location] = useLocation();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayLocation, setDisplayLocation] = useState(location);

  useEffect(() => {
    if (location !== displayLocation) {
      setIsTransitioning(true);
      const timer = setTimeout(() => {
        setDisplayLocation(location);
        setIsTransitioning(false);
      }, 200); // Half of transition duration
      return () => clearTimeout(timer);
    }
  }, [location, displayLocation]);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="flex flex-col min-h-screen">
          <InteractiveCursor />
          <Navbar />
          <main className="flex-grow relative overflow-hidden">
            <div 
              className={`transition-all duration-500 ease-out ${
                isTransitioning 
                  ? 'opacity-0 transform scale-95 translate-y-8 blur-sm' 
                  : 'opacity-100 transform scale-100 translate-y-0 blur-0'
              }`}
              style={{
                transformOrigin: 'center top',
                filter: isTransitioning ? 'brightness(0.8)' : 'brightness(1)',
              }}
            >
              <Switch location={displayLocation}>
                <Route path="/" component={Home} />
                <Route path="/about" component={About} />
                <Route path="/programmes" component={Programmes} />
                <Route path="/impact" component={Impact} />
                <Route path="/donate" component={Donate} />
                <Route path="/events" component={Events} />
                <Route path="/blog" component={Blog} />
                <Route path="/team" component={Team} />
                <Route component={NotFound} />
              </Switch>
            </div>
          </main>
          <Footer />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
