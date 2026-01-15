import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Countries from "./pages/Countries";
import Country from "./pages/Country";
import City from "./pages/City";
import Business from "./pages/Business";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/countries" component={Countries} />
      <Route path="/:countryCode" component={Country} />
      <Route path="/:countryCode/:city" component={City} />
      <Route path="/:countryCode/:city/:businessId/:slug" component={Business} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

/*
 * DESIGN: Dark Atlas Interface
 * Default theme: dark (premium dashboard aesthetic)
 * Theme toggle: enabled for user preference
 */
function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
