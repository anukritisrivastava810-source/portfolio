"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string; // e.g. "rgba(202, 40, 81, 0.15)"
  enableTilt?: boolean;
  [key: string]: any;
}

export default function GlowCard({
  children,
  className = "",
  glowColor = "rgba(202, 40, 81, 0.15)",
  enableTilt = true,
  ...props
}: GlowCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [glowPos, setGlowPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Motion values for 3D tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 20 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate mouse position relative to card boundaries
    const relativeX = e.clientX - rect.left;
    const relativeY = e.clientY - rect.top;

    setGlowPos({ x: relativeX, y: relativeY });

    if (enableTilt) {
      // Calculate normalized mouse positions from -0.5 to 0.5
      const normX = relativeX / width - 0.5;
      const normY = relativeY / height - 0.5;
      x.set(normX);
      y.set(normY);
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (enableTilt) {
      x.set(0);
      y.set(0);
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: enableTilt ? rotateX : 0,
        rotateY: enableTilt ? rotateY : 0,
        transformStyle: "preserve-3d",
      }}
      className={`card relative overflow-hidden ${className}`}
      {...props}
    >
      {/* Ambient background glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-inherit opacity-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(400px circle at ${glowPos.x}px ${glowPos.y}px, ${glowColor}, transparent 80%)`,
        }}
      />
      
      {/* Light border glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-inherit opacity-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(120px circle at ${glowPos.x}px ${glowPos.y}px, rgba(255, 255, 255, 0.12), transparent 80%)`,
        }}
      />

      <div style={{ transform: "translateZ(10px)" }} className="relative z-10 h-full w-full">
        {children}
      </div>
    </motion.div>
  );
}
