import { Outlet, useLocation } from "react-router-dom";
import { ScrollToTop } from "./ScrollToTop";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function Layout() {
  const { pathname } = useLocation();

  return (
    <div className="v1-app-shell">
      <ScrollToTop />
      <a href="#conteudo-principal" className="v1-skip-link">
        Saltar para o conteúdo principal
      </a>
      <SiteHeader />
      <main id="conteudo-principal" tabIndex={-1} className="v1-main">
        <div key={pathname} className="v1-route-stage">
          <Outlet />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
