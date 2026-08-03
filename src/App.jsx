import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, Link } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Loader from "./components/common/Loader";

// التحميل الكسول (Lazy Loading) لتحسين الأداء الأولي
const Home = lazy(() => import("./pages/Home.jsx"));
const FieldsOverview = lazy(() => import("./pages/FieldsOverview.jsx"));
const FieldDetail = lazy(() => import("./pages/FieldDetail.jsx"));
const Roadmap = lazy(() => import("./pages/Roadmap.jsx"));
const About = lazy(() => import("./pages/About.jsx"));

/** صفحة 404 بسيطة */
function NotFound() {
  const { t } = useLanguage();
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="font-display text-8xl font-extrabold text-gradient">404</h1>
      <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{t("notFound.title")}</p>
      <Link
        to="/"
        className="mt-6 rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3 font-bold text-white shadow-glow transition-transform hover:scale-105"
      >
        {t("notFound.back")}
      </Link>
    </section>
  );
}

/** المكوّن الداخلي الذي يملك إمكانية الوصول للمسار الحالي */
function AppRoutes() {
  const location = useLocation();

  // التمرير لأعلى عند كل تنقل
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <Suspense fallback={<Loader />}>
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/fields" element={<FieldsOverview />} />
            <Route path="/fields/:fieldId" element={<FieldDetail />} />
            <Route path="/roadmaps" element={<Roadmap />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </Suspense>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </ThemeProvider>
    </LanguageProvider>
  );
}
