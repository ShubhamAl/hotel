"use client";

import { motion } from "framer-motion";
import { ReactNode, ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  loading?: boolean;
}

export default function Button({
  variant = "primary",
  size = "md",
  children,
  loading,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const base =
    "relative inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/40 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-[#FF6B35] hover:bg-[#e05520] text-white hover:shadow-lg hover:shadow-[#FF6B35]/30 hover:scale-[1.03] active:scale-[0.97]",
    secondary:
      "bg-[#FFC857] hover:bg-[#e6b340] text-black hover:shadow-lg hover:shadow-[#FFC857]/25 hover:scale-[1.03] active:scale-[0.97]",
    outline:
      "border border-[#FF6B35] text-[#FF6B35] hover:bg-[#FF6B35]/10 hover:scale-[1.03] active:scale-[0.97]",
    ghost:
      "text-[#9A9A9A] hover:text-white hover:bg-white/5 active:scale-[0.97]",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    <motion.button
      whileTap={{ scale: disabled || loading ? 1 : 0.97 }}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || loading}
      {...(props as object)}
    >
      {loading ? (
        <>
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          <span>Loading...</span>
        </>
      ) : (
        children
      )}
    </motion.button>
  );
}
