import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface AnimationProps {
    isHovered: boolean;
    color: string; // Should be the magenta color (e.g., "#D9367F")
}

const LightBulbAnimation: React.FC<AnimationProps> = ({ isHovered, color }) => {

    // Standard drawing variant for lines and outlines
    const draw: Variants = {
        hidden: { pathLength: 0, opacity: 0 },
        visible: {
            pathLength: 1,
            opacity: 1,
            transition: {
                pathLength: { type: "spring", duration: 1.5, bounce: 0 },
                opacity: { duration: 0.01 }
            }
        }
    };

    // Subtle glow variant for the bulb glass - now completely transparent
    const bulbGlow: Variants = {
        hidden: { fill: "rgba(0,0,0,0)" },
        visible: {
            fill: "rgba(0,0,0,0)", // Explicitly set to fully transparent
            transition: { duration: 0 } // Immediate transition
        }
    };

    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <svg width="200" height="200" viewBox="0 0 200 200">
                <motion.g
                    initial="hidden"
                    animate={isHovered ? "visible" : "hidden"}
                >
                    {/* 1. THE BULB GLASS (Teardrop shape outline) */}
                    <motion.path
                        d="M 100 40 
               C 130 40 155 70 140 110 
               C 135 125 120 135 120 145 
               H 80 
               C 80 135 65 125 60 110 
               C 45 70 70 40 100 40 Z"
                        stroke={color}
                        strokeWidth="8" // Bold outline
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="transparent" // Ensures no fill initially
                        variants={draw}
                        animate={isHovered ? "visible" : "hidden"} // Triggers draw animation
                    />

                    {/* 2. INNER GLOW LAYER (Applying bulbGlow, ensuring transparency) */}
                    <motion.path
                        d="M 100 40 C 130 40 155 70 140 110 C 135 125 120 135 120 145 H 80 C 80 135 65 125 60 110 C 45 70 70 40 100 40 Z"
                        variants={bulbGlow} // Ensures transparency on hover
                        animate={isHovered ? "visible" : "hidden"}
                    />

                    {/* 3. REFLECTION (Following the teardrop curve) */}
                    <motion.path
                        d="M 125 65 A 25 35 0 0 1 135 100"
                        stroke={color}
                        strokeWidth="5" // Thinner reflection line
                        strokeLinecap="round"
                        fill="transparent"
                        variants={draw}
                    />

                    {/* 4. SOLID BASE (Filled magenta shape) */}
                    <motion.g>
                        {/* The main threaded base block */}
                        <motion.path
                            d="M 75 145 Q 75 135 100 135 Q 125 135 125 145 V 170 H 75 Z"
                            fill={color}
                            initial={{ opacity: 0 }}
                            animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
                        />
                        {/* The rounded bottom tip */}
                        <motion.path
                            d="M 85 170 Q 100 185 115 170 Z"
                            fill={color}
                            initial={{ opacity: 0 }}
                            animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
                        />
                    </motion.g>
                </motion.g>
            </svg>
        </div>
    );
};

export default LightBulbAnimation;