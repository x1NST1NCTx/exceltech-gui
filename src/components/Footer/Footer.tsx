import { motion } from "framer-motion";
import { Globe, ArrowRight, MapPin, Mail, Phone } from "lucide-react";
import "./Footer.css";

// Brand SVGs
const TwitterIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.045 4.126H5.078z" /></svg>
);

const LinkedInIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" /></svg>
);

export default function Footer() {
    return (
        <motion.footer
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="site-footer"
        >
            <div className="footer-container">
                <div className="footer-main-grid">

                    {/* Section A: Brand & Address (Takes more space) */}
                    <div className="footer-brand-section">
                        <div className="site-logo-small">EXCELTECH</div>

                        <div className="contact-details">
                            <div className="contact-row">
                                <MapPin size={16} className="accent-icon" />
                                <a
                                    href="https://www.google.com/maps/search/?api=1&query=Centura+Square+Unit+401+Wagle+Estate+Thane+West+400604"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="address-link"
                                >
                                    Centura Square, Unit No.401, Plot No B44, B44A, Road No.27, <br />
                                    Opp Lanxess House, S.G.Barve Road, Wagle Estate, Thane West – 400604
                                </a>
                            </div>

                            <div className="contact-row">
                                <Phone size={16} className="accent-icon" />
                                <a href="tel:+912266666108">+91 (22) 66666108</a>
                            </div>

                            <div className="contact-row">
                                <Mail size={16} className="accent-icon" />
                                <div className="email-group">
                                    <a href="mailto:inquire@exceltech.co.in">inquire@exceltech.co.in</a>
                                    <span className="divider">|</span>
                                    <a href="mailto:sales@exceltech.co.in">sales@exceltech.co.in</a>
                                </div>
                            </div>
                        </div>

                        <div className="social-box">
                            <a href="#" className="social-link"><TwitterIcon /></a>
                            <a href="#" className="social-link"><LinkedInIcon /></a>
                        </div>
                    </div>

                    {/* Section B: Navigation Links (Grouped for alignment) */}
                    <div className="footer-nav-wrapper">
                        <div className="nav-column">
                            <h4>Solutions</h4>
                            <nav>
                                <a href="#">Network Infrastructure</a>
                                <a href="#">Cybersecurity</a>
                                <a href="#">Cloud Computing</a>
                            </nav>
                        </div>

                        <div className="nav-column">
                            <h4>Company</h4>
                            <nav>
                                <a href="#">About Us</a>
                                <a href="#">ISO Certs</a>
                                <a href="#">Careers</a>
                            </nav>
                        </div>

                        <div className="nav-column">
                            <h4>Quick Links</h4>
                            <nav>
                                <a href="#">Documentation</a>
                                <div className="portal-link group">
                                    <span>Portal</span>
                                    <ArrowRight size={14} className="arrow" />
                                </div>
                            </nav>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="footer-legal-bar">
                    <p>© {new Date().getFullYear()} ExcelTech. All rights reserved.</p>
                    <div className="legal-right">
                        <a href="#">Privacy</a>
                        <a href="#">Terms</a>
                        <div className="region">
                            <Globe size={14} />
                            <span>India</span>
                        </div>
                    </div>
                </div>
            </div>
        </motion.footer>
    );
}