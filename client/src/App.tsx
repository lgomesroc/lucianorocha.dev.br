import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AboutPage, AdminPage, ArticlePage, BlogPage, CategoryPage, ContactPage, HomePage, LegalPage, NotFoundPage, PartnershipsPage, ProjectPage, ProjectsPage } from "./pages/PortalPages";

function Router() {
  return <Switch>
    <Route path="/" component={HomePage} />
    <Route path="/blog" component={BlogPage} />
    <Route path="/categoria/:slug">{params => <CategoryPage slug={params.slug} />}</Route>
    <Route path="/artigo/:slug">{params => <ArticlePage slug={params.slug} />}</Route>
    <Route path="/projetos" component={ProjectsPage} />
    <Route path="/projeto/:slug">{params => <ProjectPage slug={params.slug} />}</Route>
    <Route path="/sobre" component={AboutPage} />
    <Route path="/parcerias" component={PartnershipsPage} />
    <Route path="/contato" component={ContactPage} />
    <Route path="/privacidade">{() => <LegalPage type="privacy" />}</Route>
    <Route path="/cookies">{() => <LegalPage type="cookies" />}</Route>
    <Route path="/termos-de-uso">{() => <LegalPage type="terms" />}</Route>
    <Route path="/admin" component={AdminPage} />
    <Route path="/404" component={NotFoundPage} />
    <Route component={NotFoundPage} />
  </Switch>;
}

export default function App() {
  return <ErrorBoundary><ThemeProvider defaultTheme="light"><TooltipProvider><Toaster /><Router /></TooltipProvider></ThemeProvider></ErrorBoundary>;
}
