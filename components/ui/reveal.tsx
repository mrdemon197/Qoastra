"use client";

import React from "react";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      className={cn(className, visible && "animate-fadeUp")}
      style={{ opacity: visible ? undefined : 0, animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
