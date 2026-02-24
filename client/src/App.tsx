import { Route, Switch, useLocation } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState, useEffect } from "react";

import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import PageTransitionWrapper from "@/components/ui/page-transition-wrapper";
import Home from "@/pages/home";
import About from "@/pages/about";
import Programmes from "@/pages/programmes";
import Impact from "@/pages/impact";
import Donate from "@/pages/donate";
import Events from "@/pages/events";
import Blog from "@/pages/blog";
import Team from "@/pages/team";
import NotFound from "@/pages/not-found";

import homeBgImage from "@assets/about-hero-bg.jpg";
import aboutBgImage from "@assets/home-hero-bg.jpg";
import programmesBgImage from "@assets/programmes-hero-bg.jpg";
import donateBgImage from "@assets/donate-hero-bg.jpg";
import eventsBgImage from "@assets/events-hero-bg-new.jpg";
import impactBgImage from "@assets/impact-hero-bg.jpg";

const preloadImages = [
  homeBgImage,
  aboutBgImage,
  programmesBgImage,
  donateBgImage,
  eventsBgImage,
  impactBgImage,
  "/attached_assets/IMG_1476_1754904869466.JPG",
];

function App() {
  const [location] = useLocation();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayLocation, setDisplayLocation] = useState(location);

  useEffect(() => {
    preloadImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    if (location !== displayLocation) {
      setIsTransitioning(true);
      const timer = setTimeout(() => {
        setDisplayLocation(location);
        setIsTransitioning(false);
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [location, displayLocation]);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow relative overflow-hidden">
            <PageTransitionWrapper location={displayLocation}>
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
            </PageTransitionWrapper>
          </main>
          <Footer />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
