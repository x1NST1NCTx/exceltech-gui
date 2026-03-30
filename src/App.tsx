import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import LiftoffLoader from "./components/LiftoffLoader/LiftoffLoader";
import Hero from "./components/Hero/Hero";
// import AboutUsStack from "./components/AboutUs/AboutUs";
import Footer from "./components/Footer/Footer";
import "./App.css";
import SolutionsGrid from "./components/Solutions/SolutionsGrid";



export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app-main-container">
      {/* mode="wait" ensures the exit finishes before Hero starts */}
      <AnimatePresence mode="wait">
        {loading ? (
          <LiftoffLoader key="loader" onComplete={() => { }} />
        ) : (
          <div key="main-site">
            <Hero />
            <SolutionsGrid />
            {/* <AboutUsStack /> */}

            <Footer />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}