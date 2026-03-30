import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface AnimationProps {
    isHovered: boolean;
    color: string;
}

const IDCardAnimation: React.FC<AnimationProps> = ({ isHovered, color }) => {

    // Main Card Body Animation (Slide & Fade)
    const cardVariants: Variants = {
        hidden: { y: 20, opacity: 0, scale: 0.9 },
        visible: {
            y: 0,
            opacity: 1,
            scale: 1,
            transition: { duration: 0.5, ease: "easeOut" }
        }
    };

    // Profile Photo Animation (Pop in)
    const photoVariants: Variants = {
        hidden: { scale: 0, opacity: 0 },
        visible: {
            scale: 1,
            opacity: 1,
            transition: { delay: 0.3, type: "spring", stiffness: 200 }
        }
    };

    // Text Lines Drawing (Staggered)
    const lineVariants: Variants = {
        hidden: { pathLength: 0, opacity: 0 },
        visible: (i: number) => ({
            pathLength: 1,
            opacity: 1,
            transition: { delay: 0.4 + (i * 0.1), duration: 0.8 }
        })
    };

    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <svg width="180" height="180" viewBox="0 0 200 200">
                <motion.g
                    initial="hidden"
                    animate={isHovered ? "visible" : "hidden"}
                    variants={cardVariants}
                >
                    {/* The Card Outer Frame */}
                    <rect
                        x="30" y="50" width="140" height="100" rx="8"
                        stroke={color} strokeWidth="4" fill="transparent"
                    />

                    {/* Top Magnetic Strip / Header Section */}
                    <line x1="30" y1="75" x2="170" y2="75" stroke={color} strokeWidth="2" strokeDasharray="4 2" />

                    {/* Profile Photo Placeholder (Left Side) */}
                    <motion.rect
                        variants={photoVariants}
                        x="45" y="85" width="35" height="45" rx="4"
                        stroke={color} strokeWidth="3" fill="transparent"
                    />

                    {/* Identity Text Lines (Right Side) */}
                    <motion.path
                        d="M 95 95 L 155 95"
                        stroke={color} strokeWidth="4" strokeLinecap="round"
                        variants={lineVariants} custom={1}
                    />
                    <motion.path
                        d="M 95 110 L 140 110"
                        stroke={color} strokeWidth="4" strokeLinecap="round"
                        variants={lineVariants} custom={2}
                    />
                    <motion.path
                        d="M 95 125 L 120 125"
                        stroke={color} strokeWidth="4" strokeLinecap="round"
                        variants={lineVariants} custom={3}
                    />

                    {/* Scanning Progress Bar (Bottom) */}
                    <motion.rect
                        x="45" y="140" width="110" height="4" rx="2"
                        stroke={color} strokeWidth="1" fill="transparent"
                        opacity={0.3}
                    />
                    <motion.rect
                        x="45" y="140" width="110" height="4" rx="2"
                        fill={color}
                        initial={{ width: 0 }}
                        animate={isHovered ? { width: 110 } : { width: 0 }}
                        transition={{ delay: 1, duration: 1.5, ease: "easeInOut" }}
                    />
                </motion.g>
            </svg>
        </div>
    );
};

export default IDCardAnimation;