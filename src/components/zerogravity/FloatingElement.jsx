import React from 'react';
import { motion } from 'framer-motion';

/**
 * FloatingElement
 * Organic anti-gravity hovering powered by Framer Motion.
 * Automatically honors MotionConfig reducedMotion="user".
 */
export default function FloatingElement({
  children,
  className = '',
  yOffset = 6,
  xOffset = 2,
  rotOffset = 1,
  duration = 5,
  delay = 0,
  style = {},
  ...props
}) {
  return (
    <motion.div
      className={`relative inline-block ${className}`}
      style={{ willChange: 'transform', ...style }}
      animate={{
        y: [0, -yOffset, yOffset * 0.45, 0],
        x: [0, xOffset, -xOffset * 0.5, 0],
        rotate: [0, rotOffset, -rotOffset * 0.7, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
