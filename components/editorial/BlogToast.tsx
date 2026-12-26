"use client"

import React, { useEffect, useState } from "react"
import { ArrowUpRight, BookOpen, X } from "lucide-react"

const DISMISS_STORAGE_KEY = "luckylinux_blog_toast_dismissed"
const BLOG_URL = "https://blog.luckylinux.dev"

export function BlogToast() {
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(true)

  useEffect(() => {
    try {
      const dismissed = sessionStorage.getItem(DISMISS_STORAGE_KEY) === "1"
      if (dismissed) return
    } catch {
      // Ignore storage access errors
    }

    setIsDismissed(false)

    const checkPosition = () => {
      const systemsLab = document.getElementById("systems-lab")
      if (!systemsLab) return
      const rect = systemsLab.getBoundingClientRect()
      setIsVisible(rect.bottom <= window.innerHeight * 0.75)
    }

    checkPosition()
    window.addEventListener("scroll", checkPosition, { passive: true })
    window.addEventListener("resize", checkPosition, { passive: true })

    return () => {
      window.removeEventListener("scroll", checkPosition)
      window.removeEventListener("resize", checkPosition)
    }
  }, [])

  const handleDismiss = () => {
    setIsVisible(false)
    setIsDismissed(true)
    try {
      sessionStorage.setItem(DISMISS_STORAGE_KEY, "1")
    } catch {
      // Ignore storage access errors
    }
  }

  if (isDismissed) return null

  return (
    <aside
      aria-label="Technical blog notification"
      className={`fixed top-20 right-4 w-[calc(100vw-2rem)] max-w-[340px] sm:top-auto sm:bottom-6 sm:right-6 sm:w-[360px] sm:max-w-none z-30 transition-all duration-500 ease-out ${
        isVisible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 -translate-y-4 sm:translate-y-4 pointer-events-none"
      }`}
    >
      <div className="relative rounded-xl bg-[#F9F7F3]/95 backdrop-blur-xl border border-[rgba(28,28,28,0.12)] shadow-[0_16px_40px_rgba(28,28,28,0.18)] ring-1 ring-inset ring-white/70 p-4 sm:p-5 text-[#1C1C1C]">
        {/* Header row */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B36A2E] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B36A2E]" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#B36A2E] font-semibold">
              Engineering Blog
            </span>
          </div>

          <button
            type="button"
            onClick={handleDismiss}
            className="p-1 -mr-1 -mt-1 rounded-full text-[#66635F] hover:text-[#1C1C1C] hover:bg-[rgba(0,0,0,0.06)] transition-colors cursor-pointer"
            aria-label="Dismiss blog notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-1.5 pr-2">
          <h3 className="font-serif text-[19px] leading-snug text-[#1C1C1C] font-normal">
            Want to read technical blogs &amp; implementations?
          </h3>
          <p className="text-[13px] text-[#66635F] font-light leading-relaxed">
            Explore write-ups on Linux, self-hosted infrastructure, backend architecture, and real-world engineering notes.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <a
            href={BLOG_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleDismiss}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[12px] font-mono font-medium bg-[#1C1C1C] text-[#F9F7F3] rounded-md hover:bg-[#2c2c2c] transition-all hover:scale-[1.02] active:scale-[0.98] group"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#B36A2E]" />
            <span>blog.luckylinux.dev</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#B36A2E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          <button
            type="button"
            onClick={handleDismiss}
            className="text-[12px] font-mono text-[#66635F] hover:text-[#1C1C1C] transition-colors cursor-pointer px-1 py-1"
          >
            Dismiss
          </button>
        </div>
      </div>
    </aside>
  )
}
