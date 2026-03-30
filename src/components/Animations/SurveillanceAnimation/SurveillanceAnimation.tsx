import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface AnimationProps {
    isHovered: boolean;
    color: string;
}

const SurveillanceAnimation: React.FC<AnimationProps> = ({ isHovered, color }) => {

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

    const pulse: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: [0.3, 1, 0.3],
            transition: {
                repeat: Infinity,
                duration: 1.2,
                ease: "easeInOut"
            }
        }
    };

    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <svg width="200" height="200" viewBox="0 0 200 200">
                <motion.g initial="hidden" animate={isHovered ? "visible" : "hidden"}>

                    {/* 1. THE DUAL-LINE POLE (Extends higher than camera) */}
                    {/* Left Line - Goes up to y=40 (Camera top is at 60) */}
                    <motion.line
                        x1="55" y1="180" x2="55" y2="40"
                        stroke={color} strokeWidth="3" strokeLinecap="round"
                        variants={draw}
                    />
                    {/* Right Line - Goes up to y=40 */}
                    <motion.line
                        x1="75" y1="180" x2="75" y2="40"
                        stroke={color} strokeWidth="3" strokeLinecap="round"
                        variants={draw}
                    />

                    {/* Horizontal Mounting Bracket (Connects pole to camera) */}
                    <motion.line
                        x1="55" y1="40" x2="75" y2="40"
                        stroke={color} strokeWidth="3" strokeLinecap="round"
                        variants={draw}
                    />

                    {/* 2. THE CAMERA (Stationary) */}
                    <motion.g>
                        {/* Main Body - Centered vertically on the bracket at y=80 */}
                        <motion.rect
                            x="80" y="60" width="90" height="40" rx="4"
                            stroke={color} strokeWidth="4" fill="transparent"
                            variants={draw}
                        />

                        {/* Lens Detail */}
                        <motion.rect
                            x="170" y="65" width="10" height="30"
                            stroke={color} strokeWidth="3" fill="transparent"
                            variants={draw}
                        />

                        {/* Top Shield */}
                        <motion.path
                            d="M 75 60 H 180"
                            stroke={color} strokeWidth="3"
                            variants={draw}
                        />

                        {/* 3. RECORDING INDICATOR */}
                        <motion.circle
                            cx="150" cy="80" r="4"
                            fill="#FF0040"
                            variants={pulse}
                        />
                    </motion.g>

                </motion.g>
            </svg>
        </div>
    );
};

export default SurveillanceAnimation;