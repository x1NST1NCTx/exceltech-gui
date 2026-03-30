import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

// 1. Define the shape of your data
interface AboutUsProps {
    item: {
        id: string;
        title: string;
        color: string;
        description: string;
    };
    index: number;
    total: number;
    scrollYProgress: MotionValue<number>;
}

// 2. Apply the interface to the component
function AboutUsItem({ item, index, scrollYProgress, total }: AboutUsProps) {

    // const start = index * 0.25;
    // const end = (index + 1) * 0.25;

    // // The "Peel" animation: Slide the card UP and rotate it slightly
    // const y = useTransform(scrollYProgress, [start, end], ["0%", "-200%"]);
    // const rotateX = useTransform(scrollYProgress, [start, end], [0, 25]);

    const prevStep = (index - 1) * (1 / total); // When the card above starts moving
    const currStep = index * (1 / total);       // When THIS card starts its exit
    const nextStep = (index + 1) * (1 / total); // When THIS card is finished exiting

    // 1. EXIT ANIMATION: Vertical lift + 3D Tilt
    // These only trigger during the 'currStep' to 'nextStep' phase
    const y = useTransform(scrollYProgress, [currStep, nextStep], ["0%", "-150%"]);
    const rotateX = useTransform(scrollYProgress, [currStep, nextStep], [0, 25]);

    // 2. GROWTH & EXIT SCALE:
    // [0 to prevStep]: Sitting in back (Small: 0.9)
    // [prevStep to currStep]: Growing to front (0.9 -> 1.0)
    // [currStep to nextStep]: Exiting (1.0 -> 1.05)
    const scale = useTransform(
        scrollYProgress,
        [0, Math.max(0, prevStep), currStep, nextStep],
        [0.9, 0.9, 1, 1.05]
    );

    return (
        <motion.div
            style={{
                position: "absolute",
                width: "90vw",
                maxWidth: "1100px",
                height: "65vh",
                backgroundColor: item.color,
                borderRadius: "32px",
                padding: "60px",
                color: "white",
                y,
                rotateX,
                zIndex: 20 - index,
                display: "flex",
                flexDirection: "column",
                boxShadow: "0 30px 60px rgba(0,0,0,0.4)",
                transformOrigin: "center", // Crucial: Flips from the top edge
                willChange: "transform",      // Optimization for smooth scrolling
                top: `calc(10vh + ${index * 30}px)`,
                scale
            }}
        >
            <div className="card-content">
                <span style={{ opacity: 0.7, fontFamily: "monospace", fontSize: "1.2rem" }}>
                    ({item.id})
                </span>
                <h2 style={{ fontSize: "clamp(2rem, 5vw, 4rem)", fontWeight: 900, margin: "20px 0" }}>
                    {item.title}
                </h2>
                <p style={{ fontSize: "1.2rem", maxWidth: "500px", lineHeight: "1.6" }}>
                    {item.description}
                </p>
            </div>
        </motion.div>
    );
}

export default function AboutUsStack() {
    const containerRef = useRef<HTMLDivElement>(null);

    // Track scroll for the WHOLE 300vh section
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const ABOUTUS = [
        {
            id: "01",
            title: "Product experiences users adopt",
            color: "#FF6B00",
            description: "We start from business goals, map the critical journeys, and prototype what actually moves the needle."
        },
        {
            id: "02",
            title: "Aerospace Systems Integration",
            color: "#E63946",
            description: "Every sprint ships clear flows, a reusable UI library, and a dev-ready infrastructure."
        },
        {
            id: "03",
            title: "Mission Critical Connectivity",
            color: "#707070",
            description: "Expect time-to-value down, UX friction down, and retention/NPS up."
        }
    ];

    return (
        /* 1. The Scroll Track: Height determines how much scrolling is needed to flip all cards */
        <div ref={containerRef} style={{ height: "300vh", position: "relative" }}>

            <div style={{
                position: "sticky",
                top: 0,
                height: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "flex-end",
                overflow: "hidden",
                perspective: "400px",
                background: "white"
            }}>
                {ABOUTUS.map((item, i) => (
                    <AboutUsItem
                        key={item.id}
                        item={item}
                        index={i}
                        total={ABOUTUS.length}
                        scrollYProgress={scrollYProgress}
                    />
                ))}
            </div>
        </div>
    );
}