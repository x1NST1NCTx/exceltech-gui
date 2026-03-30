import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface AnimationProps {
    isHovered: boolean;
    color: string; // Should be the magenta color (e.g., "#D9367F")
}

const MagnifyingGlassAnimation: React.FC<AnimationProps> = ({ isHovered, color }) => {

    // Controls the "drawing" effect of the lines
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

    // The whole icon drifts slightly while hovered
    const searchMotion: Variants = {
        hidden: { x: 0, y: 0 },
        visible: {
            x: [0, 4, -4, 0],
            y: [0, -4, 4, 0],
            transition: {
                repeat: Infinity,
                duration: 3,
                ease: "easeInOut"
            }
        }
    };

    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <svg width="200" height="200" viewBox="0 0 200 200">
                <motion.g
                    initial="hidden"
                    animate={isHovered ? "visible" : "hidden"}
                    variants={searchMotion}
                >

                    {/* 1. THE MAIN THICK HANDLE (Grip) */}
                    <motion.line
                        x1="45" y1="155" x2="70" y2="130"
                        stroke={color}
                        strokeWidth="14"
                        strokeLinecap="round"
                        variants={draw}
                    />

                    {/* 2. THE THINNER NECK (Stem) */}
                    <motion.line
                        x1="70" y1="130" x2="88" y2="112"
                        stroke={color}
                        strokeWidth="5"
                        strokeLinecap="round"
                        variants={draw}
                    />

                    {/* 3. THE LENS FRAME (The main magenta circle) */}
                    {/* Positioned at (120, 80) with a 45px radius */}
                    <motion.circle
                        cx="120" cy="80" r="45"
                        stroke={color}
                        strokeWidth="6"
                        fill="transparent"
                        variants={draw}
                    />

                    {/* 4. THE LENS REFLECTION (Aligned to Frame) */}
                    {/* A concentric arc positioned on the top-right curve of the lens. */}
                    {/* cx/cy match the frame. Radius is slightly smaller to sit 'inside'. */}
                    <motion.path
                        d="M 146 54 A 37 37 0 0 1 146 106"
                        stroke={color} strokeWidth="3"
                        strokeLinecap="round"
                        fill="transparent"
                        variants={draw}
                    />

                </motion.g>
            </svg>
        </div>
    );
};

export default MagnifyingGlassAnimation;