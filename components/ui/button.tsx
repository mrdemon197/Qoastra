"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "inverse";

type ButtonProps = {
  children: React.ReactNode;
  className?: string;
  variant?: Variant;
  href?: string;
  type?: "button" | "submit" | "reset";
  onClick?: React.MouseEventHandler;
  disabled?: boolean;
  "aria-label"?: string;
};

const variantStyles: Record<Variant, React.CSSProperties> = {
  primary: {
    background: "var(--navy)",
    color: "#ffffff",
    boxShadow: "0 1px 2px rgba(11,31,58,0.3), 0 14px 28px -10px rgba(11,31,58,0.45)",
  },
  inverse: {
    background: "#ffffff",
    color: "var(--navy)",
    boxShadow: "0 1px 2px rgba(0,0,0,0.15), 0 14px 28px -10px rgba(0,0,0,0.35)",
  },
  secondary: {
    background: "#ffffff",
    color: "var(--navy)",
    border: "1.5px solid var(--navy)",
  },
};

const baseClass =
  "focus-ring group inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-[15px] font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:pointer-events-none disabled:translate-y-0";

const variantClass: Record<Variant, string> = {
  primary: "hover:brightness-110 active:brightness-95",
  inverse: "hover:brightness-95",
  secondary: "hover:bg-[var(--bg-alt)]",
};

/**
 * Every CTA on the site renders through this component so contrast and
 * hover behavior stay consistent. Renders a Next.js <Link> for internal
 * hrefs, a plain <a> for external/mailto/tel/anchor hrefs, or a <button>
 * when no href is given.
 */
export function Button({
  children,
  className = "",
  variant = "primary",
  href,
  type = "button",
  onClick,
  disabled,
  ...rest
}: ButtonProps) {
  const style = variantStyles[variant];
  const classes = cn(baseClass, variantClass[variant], className);

  if (href) {
    const isHttpExternal = /^https?:\/\//.test(href);
    const isMailOrTel = href.startsWith("mailto:") || href.startsWith("tel:");
    const isAnchor = href.startsWith("#");

    if (isHttpExternal) {
      return (
        <a href={href} className={classes} style={style} target="_blank" rel="noopener noreferrer" {...rest}>
          {children}
        </a>
      );
    }
    if (isMailOrTel || isAnchor) {
      return (
        <a href={href} className={classes} style={style} onClick={onClick} {...rest}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} style={style} onClick={onClick} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} style={style} onClick={onClick} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}
