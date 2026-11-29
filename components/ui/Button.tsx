"use client";

import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "outline";
  href?: string;
  onClick?: () => void;
  className?: string;
  external?: boolean;
  disabled?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
  external = false,
  disabled = false,
}: ButtonProps) {
  const cls = `${variant === "primary" ? "btn-primary" : "btn-outline"} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={cls}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        aria-disabled={disabled}
      >
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={cls} disabled={disabled}>
      {children}
    </button>
  );
}
