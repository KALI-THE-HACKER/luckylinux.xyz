"use client"

import React, { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Github, Linkedin, Menu, X, ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { ResumeModal } from "./ResumeModal"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isResumeOpen, setIsResumeOpen] = useState(false)
  const [isDarkSection, setIsDarkSection] = useState(false)
  const [isInHero, setIsInHero] = useState(true)
  const [isActivelyScrolling, setIsActivelyScrolling] = useState(false)
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
      setIsActivelyScrolling(true)
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }
      scrollTimeoutRef.current = setTimeout(() => {
        setIsActivelyScrolling(false)
      }, 650)
    }

    const observerOptions = {
      root: null,
      rootMargin: "-10% 0px -80% 0px", // triggers when section is in top viewport area
      threshold: 0
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const theme = entry.target.getAttribute("data-theme")
          setIsDarkSection(theme === "dark")
          setIsInHero(entry.target.hasAttribute("data-hero"))
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)
    const sections = document.querySelectorAll("section")
    sections.forEach((section) => observer.observe(section))

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }
      sections.forEach((section) => observer.unobserve(section))
    }
  }, [])

  const useLightNav = isDarkSection || isInHero
  const showFloatingResume = !isInHero && !isMobileMenuOpen

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 border-b select-none theme-transition",
          isScrolled
            ? isInHero
              ? "py-3 bg-black/30 backdrop-blur-md border-[rgba(255,255,255,0.12)]"
              : isDarkSection
                ? "py-3 bg-[#0D0D0D]/85 backdrop-blur-md border-[rgba(255,255,255,0.08)]"
                : "py-3 bg-[#F9F7F3]/80 backdrop-blur-md border-[rgba(0,0,0,0.08)]"
            : "py-3 bg-black/15 border-transparent"
        )}
      >
        <div className="max-w-5xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link href="/" className="group flex flex-col animate-fade-in">
            <span className={cn(
              "font-serif text-2xl font-normal tracking-tight group-hover:opacity-85 transition-opacity theme-transition",
              isInHero ? "text-white/65" : isDarkSection ? "text-[#F7F5F1]" : "text-[#1C1C1C]"
            )}>
              luckylinux
            </span>
            <span className={cn(
              "text-[10px] tracking-widest uppercase font-mono mt-[-2px] theme-transition",
              isInHero ? "text-white/65" : isDarkSection ? "text-[rgba(255,255,255,0.45)]" : "text-[#66635F]"
            )}>
              Systems & Infrastructure
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className={cn(
            "hidden md:flex items-center gap-8 text-[15px] font-medium theme-transition",
            isInHero ? "text-white/65" : isDarkSection ? "text-[rgba(255,255,255,0.68)]" : "text-[#66635F]"
          )}>
            <Link
              href="#about"
              className={cn("transition-colors", useLightNav ? "hover:text-white" : "hover:text-[#1C1C1C]")}
            >
              About
            </Link>
            <Link
              href="#experience"
              className={cn("transition-colors", useLightNav ? "hover:text-white" : "hover:text-[#1C1C1C]")}
            >
              Experience
            </Link>
            <Link
              href="#projects"
              className={cn("transition-colors", useLightNav ? "hover:text-white" : "hover:text-[#1C1C1C]")}
            >
              Projects
            </Link>
            <Link
              href="#infrastructure"
              className={cn("transition-colors", useLightNav ? "hover:text-white" : "hover:text-[#1C1C1C]")}
            >
              Systems Lab
            </Link>
            <Link
              href="#contact"
              className={cn("transition-colors", useLightNav ? "hover:text-white" : "hover:text-[#1C1C1C]")}
            >
              Contact
            </Link>
            <a
              href="https://blog.luckylinux.dev"
              target="_blank"
              rel="noopener noreferrer"
              className={cn("inline-flex items-center gap-1 transition-colors", useLightNav ? "hover:text-white" : "hover:text-[#1C1C1C]")}
            >
              Blog
              <ArrowUpRight className="w-3.5 h-3.5 text-[#B36A2E]" />
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Link
              href="https://github.com/KALI-THE-HACKER"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "transition-colors theme-transition",
                isInHero
                  ? "text-white/65 hover:text-white"
                  : isDarkSection
                    ? "text-[rgba(255,255,255,0.68)] hover:text-[#F7F5F1]"
                    : "text-[#66635F] hover:text-[#1C1C1C]"
              )}
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </Link>
            <Link
              href="https://linkedin.com/in/luckylinux"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "transition-colors theme-transition",
                isInHero
                  ? "text-white/65 hover:text-white"
                  : isDarkSection
                    ? "text-[rgba(255,255,255,0.68)] hover:text-[#F7F5F1]"
                    : "text-[#66635F] hover:text-[#1C1C1C]"
              )}
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </Link>
            <button
              type="button"
              onClick={() => setIsResumeOpen(true)}
              className={cn(
                "hidden sm:inline-flex items-center justify-center px-4 py-2 text-[14px] font-medium rounded-md transition-all hover:scale-[1.02] active:scale-[0.98] duration-200 theme-transition cursor-pointer",
                isInHero
                  ? "bg-white/65 text-[#0D0D0D] hover:bg-white/90"
                  : isDarkSection
                    ? "bg-[#F7F5F1] text-[#0D0D0D] hover:bg-[#F7F5F1]/90"
                    : "bg-[#1C1C1C] text-[#F9F7F3] hover:bg-[#333333]"
              )}
            >
              Resume
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                "md:hidden p-1 transition-colors theme-transition",
                isInHero
                  ? "text-white/65 hover:text-white"
                  : isDarkSection
                    ? "text-[#F7F5F1] hover:text-[#B36A2E]"
                    : "text-[#1C1C1C] hover:text-[#B36A2E]"
              )}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#F9F7F3] pt-28 px-8 flex flex-col md:hidden">
          <nav className="flex flex-col gap-6 text-2xl font-serif text-[#1C1C1C]">
            <Link
              href="#about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-[#B36A2E] transition-colors"
            >
              About
            </Link>
            <Link
              href="#experience"
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-[#B36A2E] transition-colors"
            >
              Experience
            </Link>
            <Link
              href="#projects"
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-[#B36A2E] transition-colors"
            >
              Projects
            </Link>
            <Link
              href="#infrastructure"
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-[#B36A2E] transition-colors"
            >
              Systems Lab
            </Link>
            <Link
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-[#B36A2E] transition-colors"
            >
              Contact
            </Link>
            <a
              href="https://blog.luckylinux.dev"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="inline-flex items-center gap-2 hover:text-[#B36A2E] transition-colors"
            >
              Blog
              <ArrowUpRight className="w-5 h-5 text-[#B36A2E]" />
            </a>
          </nav>

          <div className="mt-12 pt-8 border-t border-[rgba(0,0,0,0.08)] flex flex-col gap-4">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false)
                setIsResumeOpen(true)
              }}
              className="w-full inline-flex items-center justify-center py-3 text-base font-medium bg-[#1C1C1C] text-[#F9F7F3] rounded-md hover:bg-[#333333] transition-all hover:scale-[1.02] cursor-pointer"
            >
              Resume
            </button>
          </div>
        </div>
      )}

      {/* Floating Resume button for small screens (hidden in hero bg video section, compresses on scroll) */}
      <button
        type="button"
        onClick={() => setIsResumeOpen(true)}
        aria-label="Open Resume"
        aria-hidden={!showFloatingResume}
        tabIndex={showFloatingResume ? 0 : -1}
        className={cn(
          "fixed bottom-6 right-6 z-50 flex items-center p-1.5 rounded-full backdrop-blur-xl transition-all duration-300 ease-out sm:hidden group border theme-transition cursor-pointer",
          "hover:scale-105 active:scale-95",
          showFloatingResume
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-4 scale-90 pointer-events-none",
          isDarkSection
            ? "bg-[#F7F5F1]/90 text-[#1C1C1C] border-[rgba(28,28,28,0.12)] ring-1 ring-inset ring-white/60 shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
            : "bg-[#141414]/90 text-[#F7F5F1] border-[rgba(255,255,255,0.14)] ring-1 ring-inset ring-white/10 shadow-[0_12px_32px_rgba(28,28,28,0.22)]"
        )}
      >
        <div className="relative w-9 h-9 rounded-full overflow-hidden ring-1 ring-[#B36A2E]/75 flex-shrink-0">
          <img
            src="https://cdn.luckylinux.dev/portfolio-assets/profile_img.png"
            alt="Lucky Verma"
            className="w-full h-full object-cover"
          />
        </div>
        <span
          className={cn(
            "overflow-hidden whitespace-nowrap flex items-center gap-1.5 text-[13px] font-medium font-mono tracking-wide transition-all duration-300 ease-out",
            isActivelyScrolling
              ? "max-w-0 opacity-0 pl-0 pr-0"
              : "max-w-[110px] opacity-100 pl-2.5 pr-2.5"
          )}
        >
          Resume
          <ArrowUpRight className="w-3.5 h-3.5 text-[#B36A2E] flex-shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </span>
      </button>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </>
  )
}
