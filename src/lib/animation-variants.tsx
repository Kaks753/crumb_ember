"use client";

import React from "react";
import { cn } from "./utils";

export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <div
      className={cn("reveal", className)}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function StaggerReveal({ children, staggerDelay = 100, className = "" }: { children: React.ReactNode; staggerDelay?: number; className?: string }) {
  return (
    <div className={cn("stagger-reveal", className)}>
      {children}
    </div>
  );
}

export function MagneticButton({ children, magneticStrength = 0.2, className = "" }: { children: React.ReactNode; magneticStrength?: number; className?: string }) {
  const [position, setPosition] = React.useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = React.useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!isHovered) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPosition({ x: x * magneticStrength, y: y * magneticStrength });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  return (
    <button
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn("magnetic-button", className)}
      style={{ transform: isHovered ? `translate(${position.x}px, ${position.y}px)` : "translate(0, 0)", transition: "transform 0.1s ease-out" }}
    >
      {children}
    </button>
  );
}

export function LoadingSkeleton({ className = "" }: { className?: string }) {
  return <div className={cn("loading-skeleton", className)} />;
}

// Define animation objects for use with animation libraries or CSS
export const fadeVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export const slideVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export const scaleVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
};
