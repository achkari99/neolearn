import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Dashboard from "@/pages/dashboard";
import UnitPage from "@/pages/unit";
import SkillTree from "@/pages/skill-tree";
import ProfilePage from "@/pages/profile";
import LeaderboardPage from "@/pages/leaderboard";
import InstructorStudio from "@/pages/instructor-studio";
import CurriculumPage from "@/pages/curriculum";
import UnitsPage from "@/pages/units";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/unit/:id" component={UnitPage} />
      <Route path="/skills" component={SkillTree} />
      <Route path="/profile" component={ProfilePage} />
      <Route path="/leaderboard" component={LeaderboardPage} />
      <Route path="/studio" component={InstructorStudio} />
      <Route path="/curriculum" component={CurriculumPage} />
      <Route path="/curriculum/:pathId/units" component={UnitsPage} />
      <Route path="/units">
        <Redirect to="/curriculum/1/units" />
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster />
      <Router />
    </QueryClientProvider>
  );
}

export default App;
