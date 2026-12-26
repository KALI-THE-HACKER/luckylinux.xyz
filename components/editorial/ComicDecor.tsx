"use client"

import React from "react"
import { motion } from "framer-motion"

interface ComicStickerProps {
  children: React.ReactNode
  rotate?: number
  variant?: "amber" | "ink" | "emerald" | "sky" | "paper"
  className?: string
  onClick?: () => void
}

const stickerVariants = {
  amber: "bg-[#F59E0B] text-[#1C1C1C] border-[#1C1C1C] shadow-[2px_2px_0px_#1C1C1C]",
  ink: "bg-[#1C1C1C] text-[#FFFDF8] border-[#1C1C1C] shadow-[2px_2px_0px_#B36A2E]",
  emerald: "bg-emerald-400 text-[#1C1C1C] border-[#1C1C1C] shadow-[2px_2px_0px_#1C1C1C]",
  sky: "bg-sky-300 text-[#1C1C1C] border-[#1C1C1C] shadow-[2px_2px_0px_#1C1C1C]",
  paper: "bg-[#FFFDF8] text-[#1C1C1C] border-[#1C1C1C] shadow-[2px_2px_0px_#1C1C1C]",
}

/**
 * Playful tilted vinyl sticker badge with thick comic border and hover peel.
 */
export function ComicSticker({
  children,
  rotate = -3,
  variant = "amber",
  className = "",
  onClick,
}: ComicStickerProps) {
  return (
    <motion.span
      onClick={onClick}
      style={{ rotate }}
      whileHover={{ rotate: 0, scale: 1.07, y: -1 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 18 }}
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider border-2 rounded-xs select-none ${stickerVariants[variant]} ${onClick ? "cursor-pointer" : ""} ${className}`}
    >
      {children}
    </motion.span>
  )
}

interface ComicSfxProps {
  text: string
  tone?: "amber" | "emerald" | "red" | "sky"
  className?: string
}

const sfxTones = {
  amber: "bg-[#F59E0B] text-[#1C1C1C] border-[#1C1C1C] shadow-[3px_3px_0px_#1C1C1C]",
  emerald: "bg-emerald-400 text-[#1C1C1C] border-[#1C1C1C] shadow-[3px_3px_0px_#1C1C1C]",
  red: "bg-rose-500 text-white border-[#1C1C1C] shadow-[3px_3px_0px_#1C1C1C]",
  sky: "bg-sky-400 text-[#1C1C1C] border-[#1C1C1C] shadow-[3px_3px_0px_#1C1C1C]",
}

/**
 * Comic-book action SFX burst badge (e.g. "200 OK!", "BLOCKED!", "ZAP!").
 */
export function ComicSfx({ text, tone = "amber", className = "" }: ComicSfxProps) {
  return (
    <motion.span
      initial={{ scale: 0.4, rotate: -10, opacity: 0 }}
      animate={{ scale: 1, rotate: -4, opacity: 1 }}
      exit={{ scale: 0.5, opacity: 0 }}
      transition={{ type: "spring", stiffness: 450, damping: 16 }}
      className={`inline-block px-2.5 py-0.5 font-mono text-[11px] font-black uppercase tracking-wider border-2 rounded-xs select-none ${sfxTones[tone]} ${className}`}
    >
      {text}
    </motion.span>
  )
}

interface GraffitiTagProps {
  text: string
  theme?: "light" | "dark"
  className?: string
}

/**
 * Stencil / spray-paint street tag with hand-drawn underline.
 */
export function GraffitiTag({ text, theme = "light", className = "" }: GraffitiTagProps) {
  const color = theme === "dark" ? "text-[#F59E0B]/85" : "text-[#B36A2E]/85"
  return (
    <span className={`relative inline-block font-mono font-black uppercase tracking-[0.18em] text-[11px] select-none -rotate-2 ${color} ${className}`}>
      {text}
      <svg
        viewBox="0 0 120 12"
        preserveAspectRatio="none"
        className="w-full h-2.5 -mt-0.5 overflow-visible"
        aria-hidden="true"
      >
        <path
          d="M2 7 Q 35 2, 65 6 T 118 4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  )
}

interface ServerFaceBadgeProps {
  expression?: "happy" | "alert" | "active" | "blocked"
}

/**
 * Cute anime LED face badge for Server 01 / Server 02.
 */
export function ServerFaceBadge({ expression = "happy" }: ServerFaceBadgeProps) {
  const map = {
    happy: { face: "^‿^", bg: "bg-emerald-300 text-[#1C1C1C]" },
    active: { face: "⊙_⊙", bg: "bg-[#F59E0B] text-[#1C1C1C]" },
    alert: { face: "⚡_⚡", bg: "bg-sky-300 text-[#1C1C1C]" },
    blocked: { face: "x_x", bg: "bg-rose-400 text-[#1C1C1C]" },
  }
  const current = map[expression]
  return (
    <motion.span
      key={expression}
      initial={{ scale: 0.8 }}
      animate={{ scale: 1 }}
      className={`inline-flex items-center justify-center px-2 py-0.5 text-[10px] font-mono font-black border-2 border-[#1C1C1C] rounded-xs shadow-[2px_2px_0px_#1C1C1C] ${current.bg}`}
      title="Server status mood"
    >
      {current.face}
    </motion.span>
  )
}
