import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import NetworkingAnimation from "../Animations/NetworkAnimation/NetworkAnimation";
import ServerAnimation from "../Animations/ServerAnimation/ServerAnimation";
import MicAnimation from "../Animations/MicAnimation/MicAnimation";
import SpeedtestAnimation from "../Animations/SpeedtestAnimation/SpeedtestAnimation";
import HardDiskAnimation from "../Animations/HardDiskAnimation/HardDiskAnimation";
import CyberSecurityAnimation from "../Animations/CyberSecuirtyAnimation/CyberSecurityAnimation";
import "./SolutionsGrid.css";
import ReportAnimation from "../Animations/ReportAnimation/ReportAnimation";
import LightBulbAnimation from "../Animations/LightBulbAnimation/LightBulbAnimation";
import SoftwareAnimation from "../Animations/SoftwareAnimation/SoftwareAnimation";
import SurveillanceAnimation from "../Animations/SurveillanceAnimation/SurveillanceAnimation";
import MagnifyingGlassAnimation from "../Animations/MagnifyingGlassAnimation/MagnifyingGlassAnimation";
import IDCardAnimation from "../Animations/IDCardAnimation/IDCardAnimation";
import LockdownAnimation from "../Animations/LockdownAnimation/LockdownAnimation";

interface SolutionItem {
    id: string;
    title: string;
    description: string;
    longDescription: string;
    features?: string[];
    color: string;
    icon: string;
    sizeClass?: string;
    Animation?: React.FC<AnimationProps>;
}

interface AnimationProps {
    isHovered: boolean;
    color: string;
}

const SOLUTIONS: SolutionItem[] = [
    {
        id: "networking",
        title: "Networking Services",
        description: "End-to-end connectivity solutions for modern enterprises.",
        longDescription: "Excel Tech provides comprehensive networking infrastructure, including structured cabling (Cat6/Fiber), LAN/WAN setup, and wireless solutions. We focus on high-speed data transmission and secure " +
            "network architecture tailored for refineries, power plants, and corporate offices.",
        features: [
            "Active",
            "Passive",
            "FFTX",
            "Wi-Fi"
        ],
        color: "#FF8C00",
        icon: "🌐",
        sizeClass: "",
        Animation: NetworkingAnimation
    },
    {
        id: "ithardware",
        title: "IT Hardware",
        description: "High-Performance Infrastructure for Mission-Critical Operations.",
        longDescription: "Our comprehensive IT hardware solutions encompass the provision and ongoing maintenance of servers, workstations, and peripheral devices. These tailored solutions address the specific needs of your " +
            "organization, ensuring seamless functionality and optimal performance.",
        features: [
            "Servers",
            "Workstations",
            "Peripheral devices",
        ],
        color: "#FF8C00",
        icon: "📈",
        sizeClass: "",
        Animation: ServerAnimation
    },
    {
        id: "voice",
        title: "Voice",
        description: "Reliable Voice Infrastructure Built for Scalable Growth.",
        longDescription: "Delivering cutting-edge VoIP technology that bridges the gap between your team and your clients. Experience HD-quality audio and intuitive management tools designed for high-performance environments.",
        features: [
            "IP-PBX",
            "EPABX",
            "Digital Antenna",
            "Intercoms"
        ],
        color: "#FF8C00",
        icon: "🆔",
        sizeClass: "",
        Animation: MicAnimation
    },
    {
        id: "fibreinfrastructure",
        title: "Fibre Infrastructure",
        description: "High-Capacity Fiber Solutions for High-Performance Environments..",
        longDescription: "Our customized solutions of Fiber to the Home (FTTH) is a cutting-edge technology that involves the installation of fiber optic cables directly to individual buildings or IT parks. This infrastructure" +
            " supports high-speed internet access, surpassing traditional copper wireline systems in both speed and reliability. This technology not only enhances user experience with faster download and upload speeds but also supports an array of services like high-definition video streaming, teleconferencing, and cloud computing.",
        features: [
            "Design",
            "Supply",
            "implementation",
            "Maintainence"
        ],
        color: "#FF8C00",
        icon: "🆔",
        sizeClass: "",
        Animation: SpeedtestAnimation
    },
    {
        id: "storage",
        title: "Storage",
        description: "Enterprise-Grade Data Integrity for Mission-Critical Assets.",
        longDescription: "Deploy meticulously engineered storage architecture designed for absolute resilience. Our solutions provide a secure, high-availability environment that ensures your organization’s most sensitive " +
            "information remains protected, compliant, and accessible at the speed of business.",
        features: [
            "NAS",
            "SAN",
            "DAS",
            "Backup & Recovery"
        ],
        color: "#FF8C00",
        icon: "🆔",
        sizeClass: "",
        Animation: HardDiskAnimation
    },
    {
        id: "cybersecurity",
        title: "Cyber Security",
        description: "Proactive Security Governance for High-Stakes Environments.",
        longDescription: "Beyond traditional firewalls—embrace an adaptive security posture. Utilizing predictive threat intelligence and zero-trust architecture, we safeguard your network perimeter and internal assets against " +
            "sophisticated ransomware and zero-day exploits.",
        features: [
            "SOC 2 Type II",
            "HIPAA Compliant",
            "PCI DSS",
            "ISO 27001",
            "GDPR Ready"
        ],
        color: "#FF8C00",
        icon: "🆔",
        sizeClass: "",
        Animation: CyberSecurityAnimation
    },
    {
        id: "testreports",
        title: "Test Reports",
        description: "Verifiable Performance. Documented Reliability..",
        longDescription: "We don't just claim excellence; we prove it. Access comprehensive test reports covering stress-testing, thermal efficiency, and hardware lifecycle analytics to ensure your infrastructure meets the " +
            "highest industrial standards..",
        features: [
            "Penetration Testing",
            "Vulnerability Scans",
            "Stress Testing",
            "Uptime Analytics",
            "Thermal Efficiency",
            "Latency Benchmarks"
        ],
        color: "#FF8C00",
        icon: "🆔",
        sizeClass: "",
        Animation: ReportAnimation
    },
    {
        id: "consultancy",
        title: "Consultancy",
        description: "Strategic Guidance for High-Stakes Decisions.",
        longDescription: "Leverage our deep industry expertise to navigate complex business challenges. From strategic planning to operational optimization, we provide actionable insights that drive measurable results.",
        features: [
            "Strategic Planning",
            "Operational Optimization",
            "Risk Management",
            "Performance Improvement"
        ],
        color: "#FF8C00",
        icon: "🆔",
        sizeClass: "",
        Animation: LightBulbAnimation
    },
    {
        id: "auditandstandards",
        title: "Audit & Standards",
        description: "Rigorous Auditing. Uncompromising Standards.",
        longDescription: "Excellence is built on standardized processes. Our dedicated Audit & Standards team provides the oversight necessary to mitigate risk, optimize workflows, and maintain a state of continuous " +
            "readiness for third-party certifications.",
        features: [
            "Gap Analysis",
            "Process Standardization",
            "Gap Analysis",
            "Performance Benchmarking",
            "Quality Assurance"
        ],
        color: "#FF8C00",
        icon: "🆔",
        sizeClass: "",
        Animation: MagnifyingGlassAnimation
    },
    {
        id: "surveillance",
        title: "Surveillance System",
        description: "Comprehensive Visual Intelligence for Enterprise Security.",
        longDescription: "Deploy a sophisticated, end-to-end surveillance ecosystem designed for high-stakes environments. Our solutions integrate high-definition optics with advanced management software to provide " +
            "total situational awareness and real-time threat detection.",
        features: [
            "HD Optics",
            "Night Vision",
            "Thermal Imaging",
            "Remote Monitoring",
            "Integration with Surveillance",
            "Command Center"
        ],
        color: "#FF8C00",
        icon: "🆔",
        sizeClass: "",
        Animation: SurveillanceAnimation
    },
    {
        id: "accesscontrol",
        title: "Access Control",
        description: "Sophisticated Identity Management for Secure Environments.",
        longDescription: "Implement a centralized access control architecture that balances seamless entry with rigorous security. From biometric verification to mobile-first credentials, our systems provide the " +
            "granular oversight required to protect your personnel and intellectual property.",
        features: [
            "Biometric Verification",
            "Mobile Credentials",
            "Anti-Passback",
            "Real-Time Monitoring",
            "Remote Lockdown",
            "Biometric Integration"

        ],
        color: "#FF8C00",
        icon: "🆔",
        sizeClass: "",
        Animation: IDCardAnimation
    },
    {
        id: "physicalsecurity",
        title: "Physical Security",
        description: "Comprehensive Security Solutions for High-Stakes Environments.",
        longDescription: "Eliminate blind spots in your physical security posture. From automated vehicle scanning to advanced baggage X-ray systems, we deliver customized, high-reliability solutions that detect " +
            "and neutralize threats in real-time.",
        features: [
            "Biometric Verification",
            "Mobile Credentials",
            "Anti-Passback",
            "Real-Time Monitoring",
            "Remote Lockdown",
            "Integration with Surveillance"
        ],
        color: "#FF8C00",
        icon: "🆔",
        sizeClass: "",
        Animation: LockdownAnimation
    },
    {
        id: "software",
        title: "Software",
        description: "Scalable Software Architecture Built for Future-Ready Growth.",
        longDescription: "Empower your team with agile, secure, and intuitive software platforms. From cloud-native migrations to proprietary tool development, we provide the technical expertise to turn " +
            "complex business challenges into streamlined digital advantages.",
        features: [
            "Cloud-Native Development",
            "API Integration",
            "Microservices",
            "Workflow Automation",
            "Data Analytics",
            "UI/UX Design"
        ],
        color: "#FF8C00",
        icon: "🆔",
        sizeClass: "",
        Animation: SoftwareAnimation
    }
];

const SolutionsGrid: React.FC = () => {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [hoveredId, setHoveredId] = useState<string | null>(null);

    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") setSelectedId(null);
        };
        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, []);
    const selectedItem = SOLUTIONS.find((s) => s.id === selectedId);
    return (
        <div className="solutions-section">
            <div className="solutions-container">
                <div className="solutions-header">
                    {/* <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="section-kicker"
                    >
                        Solutions
                    </motion.span> */}
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="section-title"
                    >
                        Flexible solutions for every business model.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="section-description"
                    >
                        Grow your business with a comprehensive set of IT and security tools —
                        designed to work individually or together.
                    </motion.p>
                </div>
                <div className="solutions-grid">
                    {SOLUTIONS.map((item) => (
                        <motion.div
                            layoutId={`card-${item.id}`}
                            key={item.id}
                            onClick={() => setSelectedId(item.id)}
                            className={`solution-card ${item.sizeClass || ""}`}
                            whileHover={{ y: -8 }}
                            onMouseEnter={() => setHoveredId(item.id)}
                            onMouseLeave={() => setHoveredId(null)}
                        >
                            {/* 1. Header at the top */}
                            <motion.h3 layoutId={`title-${item.id}`}>{item.title}</motion.h3>

                            {/* 2. Animation in the center */}
                            {item.Animation && (
                                <div className="animation-wrapper">
                                    <item.Animation
                                        isHovered={hoveredId === item.id}
                                        color="#FF8C00"
                                    />
                                </div>
                            )}

                            {/* 3. Description at the bottom */}
                            <motion.p layoutId={`desc-${item.id}`} className="card-description">
                                {item.description}
                            </motion.p>
                        </motion.div>
                    ))}
                </div>

                <AnimatePresence>
                    {selectedId && selectedItem && (
                        <>
                            <motion.div className="modal-backdrop" onClick={() => setSelectedId(null)} />
                            <div className="modal-wrapper">
                                <motion.div layoutId={`card-${selectedId}`} className="modal-card">
                                    <button className="close-button" onClick={() => setSelectedId(null)}>✕</button>

                                    <div className="modal-inner-content">
                                        <div className="modal-left">
                                            <motion.h2 layoutId={`title-${selectedId}`} className="modal-title">
                                                {selectedItem.title}
                                            </motion.h2>
                                            <motion.p layoutId={`desc-${selectedId}`} className="modal-subtitle">
                                                {selectedItem.longDescription}
                                            </motion.p>

                                            <div className="modal-actions">
                                                <button className="btn-primary" style={{ backgroundColor: selectedItem.color }}>
                                                    Explore {selectedItem.title.split(' ')[0]} ›
                                                </button>
                                                <button className="btn-secondary">View Documentation</button>
                                            </div>
                                        </div>

                                        <div className="modal-right">
                                            {/* Only render the list if features exists and has items */}
                                            {selectedItem.features && selectedItem.features.length > 0 ? (
                                                <ul className="bullet-list">
                                                    {selectedItem.features.map((feature, index) => (
                                                        <li key={index}>
                                                            <span
                                                                className="check-icon"
                                                                style={{ backgroundColor: `${selectedItem.color}15`, color: selectedItem.color }}
                                                            >
                                                                ✓
                                                            </span>
                                                            {feature}
                                                        </li>
                                                    ))}
                                                </ul>
                                            ) : (
                                                <p className="no-features">Contact us for more details on {selectedItem.title}.</p>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        </>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default SolutionsGrid;