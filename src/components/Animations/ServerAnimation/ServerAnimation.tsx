import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface AnimationProps {
    isHovered: boolean;
    color: string;
}

const ServerAnimation: React.FC<AnimationProps> = ({ isHovered, color }) => {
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

    const nodeScale = {
        hidden: { scale: 0, opacity: 0 },
        visible: (i: number) => ({
            scale: 1,
            opacity: 1,
            transition: { delay: 0.5 + (i * 0.1) }
        })
    };

    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <svg width="160" height="140" viewBox="0 0 200 160">
                {[0, 1, 2].map((blockIndex) => (
                    <motion.g key={blockIndex} animate={isHovered ? "visible" : "hidden"}>
                        {/* Chassis Outline */}
                        <motion.rect
                            x="15" y={10 + blockIndex * 50} width="170" height="40" rx="4"
                            stroke={color} strokeWidth="2" fill="transparent"
                            variants={draw}
                        />
                        {/* Panel Outline */}
                        <motion.rect
                            x="30" y={20 + blockIndex * 50} width="70" height="20" rx="2"
                            stroke={color} strokeWidth="1.5" fill="transparent"
                            variants={draw}
                        />
                        {/* Circles - Transparent Fill */}
                        {[0, 1, 2].map((circleIndex) => (
                            <motion.circle
                                key={circleIndex}
                                cx={130 + circleIndex * 20} cy={30 + blockIndex * 50} r="6"
                                stroke={color} strokeWidth="1.5" fill="transparent"
                                variants={nodeScale} custom={circleIndex}
                            />
                        ))}
                        {/* Connectors */}
                        {blockIndex < 2 && (
                            <motion.line
                                x1="100" y1={50 + blockIndex * 50} x2="100" y2={60 + blockIndex * 50}
                                stroke={color} strokeWidth="2" variants={draw}
                            />
                        )}
                    </motion.g>
                ))}
            </svg>
        </div>
    );
};

export default ServerAnimation;