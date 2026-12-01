import { lazy, Suspense, useLayoutEffect, useRef } from "react";
import {
  Link,
  Route,
  Routes,
  useLocation,
  useNavigationType,
} from "react-router";
import { MotionConfig } from "motion/react";
import { Header } from "./components/navigation/Header";
import { PageTransition } from "./components/animations/PageTransition";
import { Footer } from "./sections/Footer/Footer";
import Home from "./pages/Home";

const Works = lazy(() => import("./pages/Works"));
const About = lazy(() => import("./pages/About"));
const MiniBank = lazy(() => import("./pages/MiniBank"));

export function App() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const main = useRef<HTMLElement>(null);
  const lastPath = useRef(location.pathname);

  useLayoutEffect(() => {
    if (lastPath.current === location.pathname) return;
    lastPath.current = location.pathname;
    if (navigationType !== "POP")
      window.scrollTo({ top: 0, behavior: "instant" });
    main.current?.focus({ preventScroll: true });
  }, [location.pathname, navigationType]);

  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main id="conteudo" tabIndex={-1} ref={main}>
        <Suspense
          fallback={
            <p className="shell route-loading" role="status">
              Carregando…
            </p>
          }
        >
          <PageTransition key={location.pathname}>
            <Routes location={location}>
              <Route index element={<Home />} />
              <Route path="works" element={<Works />} />
              <Route path="works/minibank" element={<MiniBank />} />
              <Route path="about" element={<About />} />
              <Route
                path="*"
                element={
                  <div className="shell page-intro">
                    <h1>Página indisponível</h1>
                    <Link to="/">Voltar para Home</Link>
                  </div>
                }
              />
            </Routes>
          </PageTransition>
        </Suspense>
      </main>
      <Footer />
    </MotionConfig>
  );
}
