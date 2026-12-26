"use client"

import React, { useEffect, useRef } from "react"
import { ArrowDown } from "lucide-react"
import styles from "./Hero.module.css"

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const ensurePlay = () => {
      video.defaultMuted = true
      video.muted = true
      video.playsInline = true
      video.loop = true
      video.setAttribute("muted", "")
      video.setAttribute("playsinline", "")
      if (video.paused) {
        video.play().catch(() => { })
      }
    }

    ensurePlay()

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        ensurePlay()
      }
    }

    document.addEventListener("visibilitychange", handleVisibility)
    return () => document.removeEventListener("visibilitychange", handleVisibility)
  }, [])

  const handleCanPlay = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget
    video.muted = true
    if (video.paused) {
      video.play().catch(() => { })
    }
  }

  const handleEnded = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget
    video.currentTime = 0
    video.play().catch(() => {
      video.load()
      video.play().catch(() => { })
    })
  }

  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget
    if (video.duration && video.currentTime >= video.duration - 0.08) {
      video.currentTime = 0
      if (video.paused) {
        video.play().catch(() => { })
      }
    }
  }

  return (
    <section className={styles.hero} data-hero="true">
      <video
        ref={videoRef}
        src="https://cdn.luckylinux.dev/portfolio-assets/hero-video.webm"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        suppressHydrationWarning
        onCanPlay={handleCanPlay}
        onLoadedData={handleCanPlay}
        onEnded={handleEnded}
        onTimeUpdate={handleTimeUpdate}
        aria-hidden="true"
        className={styles.video}
      />

      <div className={styles.content}>
        <h1 className={styles.heading}>
          Documenting the things I build, deploy, and continuously improve.
        </h1>
        <div className={styles.divider} aria-hidden="true" />
      </div>

      <a
        href="#about"
        aria-label="Scroll down"
        className={styles.scrollHelper}
      >
        <ArrowDown className={styles.scrollIcon} aria-hidden="true" />
      </a>
    </section>
  )
}
