import React from 'react';
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion';

interface AnimationProps {
    isHovered: boolean;
    color: string;
}

const SpeedtestAnimation: React.FC<AnimationProps> = ({ isHovered, color }) => {

    const drawArc: Variants = {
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

    const needleVariants: Variants = {
        hidden: {
            rotate: -90,
            opacity: 0,
            originX: "50%",
            originY: "100%"
        },
        visible: {
            rotate: 60,
            opacity: 1,
            originX: "50%",
            originY: "100%",
            transition: {
                rotate: {
                    type: "spring",
                    stiffness: 100,
                    damping: 15,
                    delay: 0.6
                },
                opacity: { duration: 0.2 }
            }
        }
    };

    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <svg width="160" height="140" viewBox="0 0 200 160">
                <motion.g initial="hidden" animate={isHovered ? "visible" : "hidden"}>

                    {/* The Outer Gauge Arc - Line Art Style */}
                    <motion.path
                        d="M 40 120 A 70 70 0 1 1 160 120"
                        stroke={color}
                        strokeWidth="8"
                        fill="transparent"
                        strokeLinecap="round"
                        variants={drawArc}
                    />

                    {/* The Center Pivot Point */}
                    <motion.circle
                        cx="100" cy="100" r="4"
                        fill={color}
                        variants={drawArc}
                    />

                    {/* LONGER NEEDLE: y2 changed from 65 to 50 */}
                    <motion.line
                        x1="100" y1="100" x2="100" y2="50"
                        stroke={color}
                        strokeWidth="8"
                        strokeLinecap="round"
                        variants={needleVariants}
                    />
                </motion.g>
            </svg>
        </div>
    );
};

export default SpeedtestAnimation;