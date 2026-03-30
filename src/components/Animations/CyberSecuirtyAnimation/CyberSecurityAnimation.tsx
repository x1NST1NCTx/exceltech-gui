import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface AnimationProps {
    isHovered: boolean;
    color: string;
}

const SecurityAnimation: React.FC<AnimationProps> = ({ isHovered, color }) => {

    // Drawing the Shield outline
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

    // Scaling the Lock into the center
    const lockScale: Variants = {
        hidden: { scale: 0, opacity: 0 },
        visible: {
            scale: 1,
            opacity: 1,
            transition: { delay: 0.8, type: "spring", stiffness: 200, damping: 15 }
        }
    };

    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <svg width="160" height="160" viewBox="0 0 200 200">
                <motion.g initial="hidden" animate={isHovered ? "visible" : "hidden"}>

                    {/* The Shield Outline - Classic Security Shape */}
                    <motion.path
                        d="M 100 30 
                           C 100 30 50 40 50 50 
                           V 100 
                           C 50 140 100 170 100 170 
                           C 100 170 150 140 150 100 
                           V 50 
                           C 150 40 100 30 100 30 Z"
                        stroke={color}
                        strokeWidth="8"
                        fill="transparent"
                        strokeLinecap="round"
                        variants={draw}
                    />

                    {/* The Padlock Group (Center Piece) */}
                    <motion.g variants={lockScale}>
                        {/* Lock Body */}
                        <motion.rect
                            x="80" y="95" width="40" height="30" rx="4"
                            stroke={color} strokeWidth="4" fill="transparent"
                        />
                        {/* Lock Shackle (The U-part) */}
                        <motion.path
                            d="M 88 95 V 82 A 12 12 0 0 1 112 82 V 95"
                            stroke={color} strokeWidth="4" fill="transparent"
                        />
                        {/* Keyhole Detail */}
                        <motion.circle
                            cx="100" cy="110" r="3"
                            fill={color}
                        />
                    </motion.g>

                </motion.g>
            </svg>
        </div>
    );
};

export default SecurityAnimation;