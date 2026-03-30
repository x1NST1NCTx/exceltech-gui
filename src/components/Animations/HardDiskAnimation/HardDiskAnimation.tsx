import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface AnimationProps {
    isHovered: boolean;
    color: string;
}

const HardDiskAnimation: React.FC<AnimationProps> = ({ isHovered, color }) => {

    // Standard drawing variant for the chassis and platter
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

    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <svg width="160" height="160" viewBox="0 0 200 200">
                <motion.g initial="hidden" animate={isHovered ? "visible" : "hidden"}>

                    {/* HDD Outer Chassis */}
                    <motion.rect
                        x="35" y="20" width="130" height="160" rx="8"
                        stroke={color} strokeWidth="4" fill="transparent"
                        variants={draw}
                    />

                    {/* The Platter (The Disk) */}
                    <motion.circle
                        cx="100" cy="110" r="60"
                        stroke={color} strokeWidth="4" fill="transparent"
                        variants={draw}
                    />

                    {/* The Spindle (Center of Disk) */}
                    <motion.circle
                        cx="100" cy="110" r="8"
                        stroke={color} strokeWidth="2" fill="transparent"
                        variants={draw}
                    />

                    {/* Actuator Pivot (Bottom Right) */}
                    <motion.circle
                        cx="135" cy="45" r="10"
                        stroke={color} strokeWidth="2" fill="transparent"
                        variants={draw}
                    />


                    {/* Mounting Screws (Details) */}
                    {[[55, 30], [145, 30], [55, 170], [145, 170]].map(([x, y], i) => (
                        <motion.circle
                            key={i}
                            cx={x} cy={y} r="3"
                            stroke={color} strokeWidth="1" fill="transparent"
                            variants={draw}
                        />
                    ))}
                </motion.g>
            </svg>
        </div>
    );
};

export default HardDiskAnimation;