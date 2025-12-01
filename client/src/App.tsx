import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { SessionProvider, useSession } from "./contexts/SessionContext";
import Home from "./pages/Home";
import Consent from "./pages/Consent";
import Quiz from "./pages/Quiz";
import Results from "./pages/Results";
import Privacy from "./pages/Privacy";
import Contact from "./pages/Contact";
import ProfessionalConnect from "./pages/ProfessionalConnect";
import ProfessionalProfile from "./pages/ProfessionalProfile";

function Router() {
  const { consentGiven } = useSession();

  return (
    <Switch>
      <Route path={"\\"} component={consentGiven ? Quiz : Consent} />
      <Route path="/quiz" component={Quiz} />
      <Route path="/results" component={Results} />
      <Route path="/consent" component={Consent} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/contact" component={Contact} />
      <Route path="/professional-connect" component={ProfessionalConnect} />
      <Route path="/professional-profile" component={ProfessionalProfile} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <SessionProvider>
        <ThemeProvider
          defaultTheme="light"
          // switchable
        >
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </ThemeProvider>
      </SessionProvider>
    </ErrorBoundary>
  );
}

export default App;
