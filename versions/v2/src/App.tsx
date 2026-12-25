import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { ScrollToTop } from "./components/ScrollToTop";
import { StudioShell } from "./components/StudioShell";
import { HomePage } from "./pages/HomePage";

const SkillsPage = lazy(() =>
  import("./pages/SkillsPage").then((m) => ({ default: m.SkillsPage })),
);
const ProjectsPage = lazy(() =>
  import("./pages/ProjectsPage").then((m) => ({ default: m.ProjectsPage })),
);
const ContactPage = lazy(() =>
  import("./pages/ContactPage").then((m) => ({ default: m.ContactPage })),
);
const NotFoundPage = lazy(() =>
  import("./pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage })),
);

function RouteLoadingFallback() {
  return (
    <div
      className="v2-route-loading"
      role="status"
      aria-live="polite"
    >
      A carregar secção…
    </div>
  );
}

export function AppRoutes() {
  const { pathname } = useLocation();

  return (
    <>
      <ScrollToTop />
      <StudioShell>
        <Suspense fallback={<RouteLoadingFallback />}>
          <div key={pathname} className="v2-route-stage">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/competencias" element={<SkillsPage />} />
              <Route path="/projetos" element={<ProjectsPage />} />
              <Route path="/contacto" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
        </Suspense>
      </StudioShell>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
