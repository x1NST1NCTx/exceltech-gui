import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface AnimationProps {
    isHovered: boolean;
    // We'll default to a cyber blue if no color is passed
    color?: string;
}

const LaserGridAnimation: React.FC<AnimationProps> = ({ isHovered, color = "#00D2FF" }) => {

    // Emitters (The dots)
    const emitterVariants: Variants = {
        hidden: { scale: 0, opacity: 0 },
        visible: (i: number) => ({
            scale: 1,
            opacity: 0.6,
            transition: { delay: i * 0.05, type: "spring", stiffness: 200 }
        })
    };

    // The Blue Laser Beams
    const beamVariants: Variants = {
        hidden: { pathLength: 0, opacity: 0 },
        visible: (i: number) => ({
            pathLength: 1,
            // Flickering effect common in blue laser interfaces
            opacity: [0.3, 1, 0.3],
            transition: {
                pathLength: { delay: 0.1 + (i * 0.05), duration: 0.5 },
                opacity: { repeat: Infinity, duration: 1.5, ease: "linear" }
            }
        })
    };

    // The Vertical Detection Sweep
    const sweepVariants: Variants = {
        hidden: { x: -60, opacity: 0 },
        visible: {
            x: [-60, 60, -60],
            opacity: [0, 0.8, 0.8, 0],
            transition: {
                delay: 0.8,
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
            }
        }
    };

    const coords = [60, 80, 100, 120, 140];

    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <svg width="180" height="180" viewBox="0 0 200 200">

                {/* Static Ghost Frame - Always visible at very low blue opacity */}
                <rect
                    x="40" y="40" width="120" height="120" rx="4"
                    stroke={color} strokeWidth="2" fill="transparent" opacity="0.15"
                />

                <motion.g initial="hidden" animate={isHovered ? "visible" : "hidden"}>

                    {/* Horizontal Beams & Emitters */}
                    {coords.map((y, i) => (
                        <React.Fragment key={`h-${y}`}>
                            <motion.circle cx="40" cy={y} r="2" fill={color} variants={emitterVariants} custom={i} />
                            <motion.circle cx="160" cy={y} r="2" fill={color} variants={emitterVariants} custom={i} />
                            <motion.line
                                x1="40" y1={y} x2="160" y2={y}
                                stroke={color} strokeWidth="1.5"
                                variants={beamVariants} custom={i}
                            />
                        </React.Fragment>
                    ))}

                    {/* Vertical Beams & Emitters */}
                    {coords.map((x, i) => (
                        <React.Fragment key={`v-${x}`}>
                            <motion.circle cx={x} cy="40" r="2" fill={color} variants={emitterVariants} custom={i + 5} />
                            <motion.circle cx={x} cy="160" r="2" fill={color} variants={emitterVariants} custom={i + 5} />
                            <motion.line
                                x1={x} y1="40" x2={x} y2="160"
                                stroke={color} strokeWidth="1.5"
                                variants={beamVariants} custom={i + 5}
                            />
                        </React.Fragment>
                    ))}

                    {/* The Blue "Detection" Sweep (Blurry bar) */}
                    <motion.rect
                        x="98" y="40" width="4" height="120"
                        fill={color}
                        style={{ filter: `drop-shadow(0px 0px 8px ${color})` }}
                        variants={sweepVariants}
                    />

                </motion.g>
            </svg>
        </div>
    );
};

export default LaserGridAnimation;