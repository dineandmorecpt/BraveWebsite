import { Route, Switch } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { TooltipProvider } from "@/components/ui/tooltip";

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
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Switch>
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
          </main>
          <Footer />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
