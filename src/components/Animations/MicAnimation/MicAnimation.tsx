import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface AnimationProps {
    isHovered: boolean;
    color: string;
}

const MicrophoneAnimation: React.FC<AnimationProps> = ({ isHovered, color }) => {

    // Variant for transparent line-art (Yoke, Stand, Base)
    const drawLine: Variants = {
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

    // Variant specifically for the solid, slim capsule
    const drawSolid: Variants = {
        hidden: { pathLength: 0, opacity: 0, fill: "rgba(0,0,0,0)" },
        visible: {
            pathLength: 1,
            opacity: 1,
            fill: color,
            transition: {
                pathLength: { type: "spring", duration: 1.5, bounce: 0 },
                fill: { delay: 0.8, duration: 0.5 },
                opacity: { duration: 0.01 }
            }
        }
    };

    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <svg width="160" height="160" viewBox="0 0 200 200">
                <motion.g initial="hidden" animate={isHovered ? "visible" : "hidden"}>

                    {/* Thinner and Longer Mic Capsule - Solid Fill */}
                    <motion.rect
                        x="77.5" y="20" width="45" height="110" rx="22.5"
                        stroke={color} strokeWidth="2"
                        variants={drawSolid}
                    />

                    {/* Adjusted Yoke - Stays transparent line-art */}
                    <motion.path
                        d="M 65 85 Q 65 145 100 145 Q 135 145 135 85"
                        stroke={color} strokeWidth="6" fill="transparent"
                        variants={drawLine}
                    />

                    {/* Stand Stem and Base - Stays transparent line-art */}
                    <motion.line
                        x1="100" y1="145" x2="100" y2="175"
                        stroke={color} strokeWidth="6" variants={drawLine}
                    />
                    <motion.line
                        x1="75" y1="175" x2="125" y2="175"
                        stroke={color} strokeWidth="6" variants={drawLine}
                    />
                </motion.g>
            </svg>
        </div>
    );
};

export default MicrophoneAnimation;