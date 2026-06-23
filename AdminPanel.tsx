import AnimatedBackground from "./components/ui/AnimatedBackground";
import BackToTop from "./components/ui/BackToTop";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Marquee from "./components/sections/Marquee";
import Services from "./components/sections/Services";
import DevelopmentFeatures from "./components/sections/DevelopmentFeatures";
import VSCodeTool from "./components/sections/VSCodeTool";
import YouTubeLessons from "./components/sections/YouTubeLessons";
import Courses from "./components/sections/Courses";
import CoursePage from "./components/sections/CoursePage";
import Tutorials from "./components/sections/Tutorials";
import TutorialPlayer from "./components/sections/TutorialPlayer";
import Languages from "./components/sections/Languages";
import Process from "./components/sections/Process";
import Projects from "./components/sections/Projects";
import Pricing from "./components/sections/Pricing";
import Testimonials from "./components/sections/Testimonials";
import CTA from "./components/sections/CTA";
import Contact from "./components/sections/Contact";
import AdminPanel from "./components/admin/AdminPanel";
import { ToastProvider } from "./hooks/useToast";
import { AuthProvider } from "./hooks/useAuth";
import { useEffect, useState } from "react";
import { seedDemoAccount } from "./lib/auth";

/** Hash route parser */
type Route =
  | { type: "course"; courseId: string; day?: number }
  | { type: "tutorial"; langId: string; levelId: string; stepIndex: number }
  | { type: "admin" }
  | null;

function parseRoute(hash: string): Route {
  const courseMatch = hash.match(/^#course\/([^/]+)(?:\/day\/(\d+))?/);
  if (courseMatch) {
    return { type: "course", courseId: courseMatch[1], day: courseMatch[2] ? Number(courseMatch[2]) : undefined };
  }
  const tutoMatch = hash.match(/^#tutorial\/([^/]+)\/([^/]+)(?:\/(\d+))?/);
  if (tutoMatch) {
    return { type: "tutorial", langId: tutoMatch[1], levelId: tutoMatch[2], stepIndex: tutoMatch[3] ? Number(tutoMatch[3]) : 0 };
  }
  if (hash === "#admin") {
    return { type: "admin" };
  }
  return null;
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.hash));

  useEffect(() => {
    seedDemoAccount();
    const onHashChange = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  function backToHome(anchor = "cours") {
    window.location.hash = "";
    setRoute(null);
    setTimeout(() => {
      document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }

  return (
    <ToastProvider>
      <AuthProvider>
        <div className="relative min-h-screen bg-bg-900 text-white overflow-x-hidden">
          {/* Animated background canvas (fixed) */}
          <AnimatedBackground />

          {/* Layout */}
          <Navbar />

          {route?.type === "course" ? (
            <CoursePage
              courseId={route.courseId}
              initialDay={route.day}
              onBack={() => backToHome("cours")}
            />
          ) : route?.type === "tutorial" ? (
            <TutorialPlayer
              langId={route.langId}
              levelId={route.levelId}
              stepIndex={route.stepIndex}
              onBack={() => backToHome("tutoriels")}
            />
          ) : route?.type === "admin" ? (
            <AdminPanel onBack={() => backToHome("accueil")} />
          ) : (
            /* === HOME PAGE === */
            <main className="relative">
              <Hero />
              <Marquee />
              <Services />
              <DevelopmentFeatures />
              <VSCodeTool />
              <YouTubeLessons />
              <Tutorials />
              <Courses />
              <Languages />
              <Process />
              <Projects />
              <Pricing />
              <Testimonials />
              <CTA />
              <Contact />
            </main>
          )}

          {!route && <Footer />}

          <BackToTop />
        </div>
      </AuthProvider>
    </ToastProvider>
  );
}
