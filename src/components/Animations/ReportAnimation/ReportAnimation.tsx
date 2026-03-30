import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface AnimationProps {
    isHovered: boolean;
    color: string;
}

const ReportAnimation: React.FC<AnimationProps> = ({ isHovered, color }) => {

    // Page outline drawing
    const drawPage: Variants = {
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

    // Staggered text lines
    const textLines: Variants = {
        hidden: { pathLength: 0, opacity: 0 },
        visible: (i: number) => ({
            pathLength: 1,
            opacity: 1,
            transition: {
                delay: 0.8 + (i * 0.15),
                duration: 0.5,
                ease: "easeInOut"
            }
        })
    };

    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <svg width="160" height="160" viewBox="0 0 200 200">
                <motion.g initial="hidden" animate={isHovered ? "visible" : "hidden"}>

                    {/* The Page Outline with Dog-Ear Corner */}
                    <motion.path
                        d="M 60 30 
                           H 125 
                           L 145 50 
                           V 170 
                           H 60 
                           Z"
                        stroke={color}
                        strokeWidth="4"
                        fill="transparent"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        variants={drawPage}
                    />

                    {/* The Dog-Ear Fold Detail */}
                    <motion.path
                        d="M 125 30 V 50 H 145"
                        stroke={color}
                        strokeWidth="3"
                        fill="transparent"
                        variants={drawPage}
                    />

                    {/* Animated Text Lines */}
                    {[0, 1, 2, 3, 4].map((i) => (
                        <motion.line
                            key={i}
                            x1="75"
                            y1={75 + (i * 18)}
                            x2={i % 2 === 0 ? "130" : "110"} // Varying line lengths for realism
                            y2={75 + (i * 18)}
                            stroke={color}
                            strokeWidth="2"
                            strokeLinecap="round"
                            variants={textLines}
                            custom={i}
                        />
                    ))}

                    {/* Small "Header" box or stamp detail */}
                    <motion.rect
                        x="75" y="45" width="30" height="15" rx="2"
                        stroke={color} strokeWidth="2" fill="transparent"
                        variants={textLines} custom={-1} // Appears first
                    />
                </motion.g>
            </svg>
        </div>
    );
};

export default ReportAnimation;