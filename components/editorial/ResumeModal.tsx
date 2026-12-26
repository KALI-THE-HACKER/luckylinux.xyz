"use client"

import React, { useEffect } from "react"
import { X, Download, ExternalLink } from "lucide-react"

export const RESUME_URL = "https://cdn.luckylinux.dev/portfolio-assets/lucky-resume-1.pdf"

interface ResumeModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", handleKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Resume viewer"
    >
      <div
        className="relative w-full max-w-5xl h-[90dvh] flex flex-col rounded-xl overflow-hidden bg-[#F9F7F3] border border-[rgba(0,0,0,0.12)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2 sm:gap-4 px-3 sm:px-6 py-3 bg-[#F6F3ED] border-b border-[rgba(0,0,0,0.08)]">
          <div className="flex items-baseline gap-3 min-w-0">
            <h2 className="font-serif text-xl sm:text-2xl text-[#1C1C1C] font-normal truncate">
              Resume
            </h2>
            <span className="hidden md:inline font-mono text-[11px] uppercase tracking-widest text-[#66635F]">
              Lucky Verma · PDF
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href={RESUME_URL}
              download="Lucky-Verma-Resume.pdf"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-[12px] font-mono font-medium text-[#1C1C1C] bg-[#F9F7F3] border border-[rgba(0,0,0,0.12)] rounded-md hover:border-[#B36A2E]/60 hover:text-[#B36A2E] transition-colors"
              aria-label="Download resume"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download</span>
            </a>

            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-[12px] font-mono font-medium text-[#F9F7F3] bg-[#1C1C1C] rounded-md hover:bg-[#333333] transition-colors"
              aria-label="Open resume in new tab"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">New Tab</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full text-[#66635F] hover:text-[#1C1C1C] hover:bg-[rgba(0,0,0,0.06)] transition-colors cursor-pointer"
              aria-label="Close resume"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PDF Canvas */}
        <div className="flex-1 relative bg-[#EAE6DF]">
          <iframe
            src={`${RESUME_URL}#view=FitH`}
            title="Lucky Verma Resume"
            className="w-full h-full border-0 block"
          />
        </div>
      </div>
    </div>
  )
}
