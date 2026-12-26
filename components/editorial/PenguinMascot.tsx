"use client"

import React from "react"
import { AnimatePresence, motion } from "framer-motion"

export type PenguinMood = "idle" | "cool" | "shield" | "wizard" | "happy"

interface PenguinMascotProps {
  mood?: PenguinMood
  message?: string
  sublabel?: string
  theme?: "light" | "dark"
  size?: "sm" | "md" | "lg"
  bubbleSide?: "left" | "right" | "bottom"
  onClick?: () => void
  className?: string
}

const sizeMap = {
  sm: "w-14 h-14",
  md: "w-20 h-20",
  lg: "w-24 h-24",
}

/**
 * Expressive anime/cartoon Linux Penguin mascot ("Tux-chan") with reactive
 * moods and a comic-book speech bubble.
 */
export function PenguinMascot({
  mood = "idle",
  message,
  sublabel,
  theme = "light",
  size = "md",
  bubbleSide = "right",
  onClick,
  className = "",
}: PenguinMascotProps) {
  const isDark = theme === "dark"

  const bubbleBg = isDark
    ? "bg-[#1D1D1D] text-[#F7F5F1] border-[#B36A2E] shadow-[4px_4px_0px_#B36A2E]"
    : "bg-[#FFFDF8] text-[#1C1C1C] border-[#1C1C1C] shadow-[4px_4px_0px_#1C1C1C]"

  const tailBorder = isDark ? "border-[#B36A2E]" : "border-[#1C1C1C]"
  const tailFill = isDark ? "bg-[#1D1D1D]" : "bg-[#FFFDF8]"

  const layoutDirection =
    bubbleSide === "left"
      ? "flex-row-reverse"
      : bubbleSide === "bottom"
        ? "flex-col"
        : "flex-row"

  return (
    <div className={`inline-flex items-center gap-3 ${layoutDirection} ${className}`}>
      {/* Penguin Character */}
      <motion.button
        type="button"
        onClick={onClick}
        aria-label="Linux Penguin Mascot"
        whileHover={{ scale: 1.08, rotate: -3 }}
        whileTap={{ scale: 0.94, rotate: 3 }}
        animate={{ y: [0, -4, 0] }}
        transition={{
          y: { duration: 2.6, repeat: Infinity, ease: "easeInOut" },
          scale: { type: "spring", stiffness: 360, damping: 18 },
        }}
        className={`relative shrink-0 cursor-pointer focus:outline-none ${sizeMap[size]}`}
      >
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-[2px_3px_0px_rgba(0,0,0,0.28)]">
          {/* Wizard / AI Aura */}
          {mood === "wizard" && (
            <motion.circle
              cx="60"
              cy="62"
              r="50"
              fill="none"
              stroke="#B36A2E"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "60px 62px" }}
            />
          )}

          {/* Feet */}
          <ellipse cx="44" cy="106" rx="13" ry="6" fill="#F59E0B" stroke="#1C1C1C" strokeWidth="3" />
          <ellipse cx="76" cy="106" rx="13" ry="6" fill="#F59E0B" stroke="#1C1C1C" strokeWidth="3" />

          {/* Left Flipper */}
          <motion.path
            d={
              mood === "happy" || mood === "wizard"
                ? "M25 60 C10 46, 12 34, 28 44 Z"
                : "M27 56 C13 64, 15 84, 30 78 Z"
            }
            fill="#1E242B"
            stroke="#1C1C1C"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Right Flipper */}
          <motion.path
            d={
              mood === "happy"
                ? "M95 60 C110 46, 108 34, 92 44 Z"
                : "M93 56 C107 64, 105 84, 90 78 Z"
            }
            fill="#1E242B"
            stroke="#1C1C1C"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Main Body */}
          <ellipse cx="60" cy="64" rx="34" ry="40" fill="#1E242B" stroke="#1C1C1C" strokeWidth="3.5" />

          {/* White Belly */}
          <ellipse cx="60" cy="70" rx="23" ry="29" fill="#FFFDF8" />

          {/* Head White Face Mask */}
          <path
            d="M36 46 C36 28, 84 28, 84 46 C84 56, 74 60, 60 60 C46 60, 36 56, 36 46 Z"
            fill="#FFFDF8"
          />

          {/* Head Tuft (Anime hair spike) */}
          <path
            d="M55 24 L60 12 L64 23 L70 15 L67 26 Z"
            fill="#1E242B"
            stroke="#1C1C1C"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Blush Cheeks */}
          <ellipse cx="41" cy="52" rx="4.5" ry="2.5" fill="#F472B6" opacity="0.55" />
          <ellipse cx="79" cy="52" rx="4.5" ry="2.5" fill="#F472B6" opacity="0.55" />

          {/* Eyes by Mood */}
          {mood === "cool" ? (
            /* Anime Kamina-style / Cool Shades */
            <g>
              <path
                d="M37 40 L57 43 L54 51 L38 49 Z"
                fill="#111111"
                stroke="#B36A2E"
                strokeWidth="2"
              />
              <path
                d="M83 40 L63 43 L66 51 L82 49 Z"
                fill="#111111"
                stroke="#B36A2E"
                strokeWidth="2"
              />
              <line x1="57" y1="44" x2="63" y2="44" stroke="#B36A2E" strokeWidth="2.5" />
              <line x1="41" y1="42" x2="47" y2="48" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.7" />
              <line x1="68" y1="42" x2="74" y2="48" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.7" />
            </g>
          ) : mood === "happy" ? (
            /* Happy ^ ^ eyes */
            <g fill="none" stroke="#1C1C1C" strokeWidth="3" strokeLinecap="round">
              <path d="M43 46 Q48 39 53 46" />
              <path d="M67 46 Q72 39 77 46" />
            </g>
          ) : (
            /* Big Expressive Anime Eyes */
            <g>
              <circle cx="48" cy="45" r="5.5" fill="#1C1C1C" />
              <circle cx="72" cy="45" r="5.5" fill="#1C1C1C" />
              <circle cx="46.5" cy="43" r="2" fill="#FFFFFF" />
              <circle cx="70.5" cy="43" r="2" fill="#FFFFFF" />
              <circle cx="50" cy="47" r="1" fill="#FFFFFF" />
              <circle cx="74" cy="47" r="1" fill="#FFFFFF" />
              {mood === "shield" && (
                /* Determined anime eyebrows */
                <g stroke="#1C1C1C" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="42" y1="36" x2="53" y2="39" />
                  <line x1="78" y1="36" x2="67" y2="39" />
                </g>
              )}
            </g>
          )}

          {/* Beak */}
          <path
            d="M52 51 Q60 47 68 51 Q64 59 60 59 Q56 59 52 51 Z"
            fill="#F59E0B"
            stroke="#1C1C1C"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Tiny Linux Scarf */}
          <path
            d="M36 60 Q60 68 84 60 L82 67 Q60 75 38 67 Z"
            fill="#B36A2E"
            stroke="#1C1C1C"
            strokeWidth="2.5"
          />

          {/* Shield Prop */}
          {mood === "shield" && (
            <g transform="translate(74, 58)">
              <path
                d="M16 2 L30 8 V20 C30 29 16 36 16 36 C16 36 2 29 2 20 V8 Z"
                fill="#10B981"
                stroke="#1C1C1C"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              <path
                d="M11 19 L15 23 L22 14"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}

          {/* Wizard / Hermes Sparkle Prop */}
          {mood === "wizard" && (
            <g transform="translate(8, 22)">
              <path
                d="M14 2 L16.5 9.5 L24 12 L16.5 14.5 L14 22 L11.5 14.5 L4 12 L11.5 9.5 Z"
                fill="#F59E0B"
                stroke="#1C1C1C"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </g>
          )}
        </svg>
      </motion.button>

      {/* Comic Speech Bubble */}
      <AnimatePresence mode="wait">
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, scale: 0.9, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -4 }}
            transition={{ type: "spring", stiffness: 380, damping: 24 }}
            className={`relative border-2 rounded-md px-3.5 py-2.5 max-w-xs sm:max-w-sm ${bubbleBg}`}
          >
            {/* Bubble tail */}
            {bubbleSide === "right" && (
              <span
                className={`hidden sm:block absolute -left-2 top-1/2 -translate-y-1/2 w-3 h-3 rotate-45 border-l-2 border-b-2 ${tailBorder} ${tailFill}`}
              />
            )}
            {bubbleSide === "left" && (
              <span
                className={`hidden sm:block absolute -right-2 top-1/2 -translate-y-1/2 w-3 h-3 rotate-45 border-r-2 border-t-2 ${tailBorder} ${tailFill}`}
              />
            )}

            {sublabel && (
              <span className="block font-mono text-[10px] uppercase tracking-widest text-[#B36A2E] font-bold mb-0.5">
                {sublabel}
              </span>
            )}
            <p className="font-sans text-[12.5px] leading-snug font-medium">
              {message}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
