import { motion } from "framer-motion";
import "./Hero.css";
import LogoBar from "../LogoBar./LogoBar";

export default function Hero() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="hero-page-root"
    >
      <header className="site-header">
        <div className="header-container">
          <motion.div
            layoutId="main-logo"
            className="site-logo-small"
            transition={{ type: "spring", stiffness: 70, damping: 15 }}
          >
            EXCELTECH
          </motion.div>

          <nav className="site-nav-links">
            <span>Solutions</span>
            <span>Infrastructure</span>
            <span>Security</span>
            <span>Company</span>
          </nav>

          <div className="header-actions">
            <button className="btn-contact">Get a Quote</button>
          </div>
        </div>
      </header>

      <main className="hero-wrapper">
        <div className="hero-content">
          {/* Trust Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="iso-badge"
          >
            ISO 9001:2015 CERTIFIED
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="hero-title"
          >
            Distinguished IT & <br />
            <span className="text-gradient">Security Solutions.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="hero-description"
          >
            Transforming complex technology landscapes into streamlined,
            high-performing ecosystems since 2007. We deliver tailored solutions
            that drive innovation and ensure the security of your critical infrastructure.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="hero-cta-group"
          >
            <button className="btn-primary">View Solutions</button>
            <button className="btn-secondary">Meet Our Professionals</button>
          </motion.div>
        </div>

        {/* Animated Background Element */}
        <div className="hero-visual">
          <div className="gradient-sphere"></div>
        </div>
      </main>
      <LogoBar />
    </motion.div>
  );
}