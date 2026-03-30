import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

interface LiftoffProps {
    onComplete: () => void;
}

// Letter animation settings
const letterVariants: Variants = {
    initial: { opacity: 0, y: 10, filter: "blur(10px)" },
    animate: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 1, ease: [0.2, 0.65, 0.3, 0.9] }
    },
    // exit: {
    //     opacity: 0,
    //     scale: 3, // Fly toward the camera
    //     filter: "blur(15px)",
    //     transition: { duration: 0.8, ease: "easeIn" }
    // }
};

export default function LiftoffLoader({ onComplete }: LiftoffProps) {
    const brandName = "EXCELTECH";

    return (
        <motion.div
            style={containerStyle}
            exit={{ opacity: 0 }}
            onAnimationComplete={onComplete}
        >
            {/* Background Atmosphere */}
            <motion.div
                animate={{ opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 4, repeat: Infinity }}
                style={glowStyle}
            />

            {/* The Text Reveal */}
            <motion.div
                layoutId="main-logo"
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
                style={{ zIndex: 10 }}
            >
                <motion.h1
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ staggerChildren: 0.05, delayChildren: 0.5 }}
                    style={titleStyle}
                >
                    {brandName.split("").map((char, i) => (
                        <motion.span key={i} variants={letterVariants} style={{ display: "inline-block" }}>
                            {char === " " ? "\u00A0" : char}
                        </motion.span>
                    ))}
                </motion.h1>

            </motion.div>

        </motion.div>
    );
}

//--- Styles-- -
const containerStyle: React.CSSProperties = {
    position: "fixed",
    inset: 0,
    backgroundColor: "#050505",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10000,
    overflow: "hidden"
};

const glowStyle: React.CSSProperties = {
    position: "absolute",
    width: "100vw",
    height: "100vh",
    background: "radial-gradient(circle, rgba(25,45,100,0.3) 0%, rgba(0,0,0,1) 70%)",
};

const titleStyle: React.CSSProperties = {
    color: "white",
    fontSize: "clamp(2rem, 10vw, 8rem)",
    fontWeight: 900,
    letterSpacing: "0.2em",
    zIndex: 10,
    position: "relative"
};

