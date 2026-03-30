import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface AnimationProps {
    isHovered: boolean;
    color: string;
}

const CodeAnimation: React.FC<AnimationProps> = ({ isHovered, color }) => {

    const draw: Variants = {
        hidden: { pathLength: 0, opacity: 0 },
        visible: {
            pathLength: 1,
            opacity: 1,
            transition: {
                pathLength: { type: "spring", duration: 1.2, bounce: 0 },
                opacity: { duration: 0.01 }
            }
        }
    };

    const slashDraw: Variants = {
        hidden: { pathLength: 0, opacity: 0 },
        visible: {
            pathLength: 1,
            opacity: 1,
            transition: {
                delay: 0.5,
                pathLength: { type: "spring", duration: 1, bounce: 0.2 },
                opacity: { duration: 0.01 }
            }
        }
    };

    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <svg width="160" height="160" viewBox="0 0 200 200">
                <motion.g initial="hidden" animate={isHovered ? "visible" : "hidden"}>

                    {/* Left Bracket < - Moved further left (x=20) */}
                    <motion.path
                        d="M 60 60 L 20 100 L 60 140"
                        stroke={color}
                        strokeWidth="10"
                        fill="transparent"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        variants={draw}
                    />

                    {/* Right Bracket > - Moved further right (x=180) */}
                    <motion.path
                        d="M 140 60 L 180 100 L 140 140"
                        stroke={color}
                        strokeWidth="10"
                        fill="transparent"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        variants={draw}
                    />

                    {/* The Forward Slash / - Centered and steepened for more air */}
                    <motion.line
                        x1="120" y1="50" x2="80" y2="150"
                        stroke={color}
                        strokeWidth="10"
                        strokeLinecap="round"
                        variants={slashDraw}
                    />

                </motion.g>
            </svg>
        </div>
    );
};

export default CodeAnimation;