import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface AnimationProps {
    isHovered: boolean;
    color: string;
}

const FingerprintAnimation: React.FC<AnimationProps> = ({ isHovered, color }) => {

    const draw: Variants = {
        hidden: { pathLength: 0, opacity: 0 },
        visible: (i: number) => ({
            pathLength: 1,
            opacity: 1,
            transition: {
                pathLength: { delay: i * 0.08, type: "spring", duration: 1.5, bounce: 0 },
                opacity: { delay: i * 0.08, duration: 0.2 }
            }
        })
    };

    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <svg width="160" height="160" viewBox="0 0 200 200" fill="none">
                <motion.g initial="hidden" animate={isHovered ? "visible" : "hidden"}>

                    {/* Central Core Loop */}
                    <motion.path
                        d="M 100 130 C 100 110, 115 110, 115 130 C 115 155, 85 155, 85 120 C 85 90, 130 90, 130 130"
                        stroke={color} strokeWidth="5" strokeLinecap="round"
                        variants={draw} custom={0.1}
                    />

                    {/* Middle Ridges - Left Side */}
                    <motion.path
                        d="M 70 145 C 65 110, 85 80, 115 75"
                        stroke={color} strokeWidth="5" strokeLinecap="round"
                        variants={draw} custom={0.2}
                    />

                    {/* Middle Ridges - Right Side */}
                    <motion.path
                        d="M 145 145 C 150 110, 130 80, 100 70"
                        stroke={color} strokeWidth="5" strokeLinecap="round"
                        variants={draw} custom={0.3}
                    />

                    {/* Outer Arch Top */}
                    <motion.path
                        d="M 50 150 C 50 80, 100 50, 150 150"
                        stroke={color} strokeWidth="5" strokeLinecap="round"
                        variants={draw} custom={0.4}
                    />

                    {/* Inner Whorl Detail */}
                    <motion.path
                        d="M 100 115 A 15 20 0 1 1 99 115"
                        stroke={color} strokeWidth="5" strokeLinecap="round"
                        variants={draw} custom={0.5}
                    />

                    {/* Bottom Horizontal Ridges */}
                    <motion.path
                        d="M 60 170 Q 100 155 140 170"
                        stroke={color} strokeWidth="5" strokeLinecap="round"
                        variants={draw} custom={0.6}
                    />

                    <motion.path
                        d="M 75 185 Q 100 175 125 185"
                        stroke={color} strokeWidth="5" strokeLinecap="round"
                        variants={draw} custom={0.7}
                    />

                    {/* Side Detail Ridges */}
                    <motion.path
                        d="M 40 130 V 110"
                        stroke={color} strokeWidth="5" strokeLinecap="round"
                        variants={draw} custom={0.8}
                    />

                    <motion.path
                        d="M 160 130 V 110"
                        stroke={color} strokeWidth="5" strokeLinecap="round"
                        variants={draw} custom={0.9}
                    />

                </motion.g>
            </svg>
        </div>
    );
};

export default FingerprintAnimation;