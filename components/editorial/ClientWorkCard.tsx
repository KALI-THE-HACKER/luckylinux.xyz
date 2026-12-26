"use client"

import React from "react"
import { ArrowUpRight, ExternalLink, Globe, CheckCircle2 } from "lucide-react"
import { AnimatedText } from "./AnimatedText"

export interface TechStackGroup {
  label: string
  items: string[]
}

export interface ClientWorkCardProps {
  client: string
  role: string
  duration: string
  engagement: string
  status: string
  websiteUrl: string
  websiteDomain: string
  screenshotUrl?: string
  description: string
  highlights: string[]
  techStack: TechStackGroup[]
}

/**
 * Editorial card for paid freelance client work, featuring a compact
 * browser-frame preview, categorized tech stack, and prominent live link.
 */
export function ClientWorkCard({
  client,
  role,
  duration,
  engagement,
  status,
  websiteUrl,
  websiteDomain,
  screenshotUrl,
  description,
  highlights,
  techStack,
}: ClientWorkCardProps) {
  return (
    <AnimatedText
      delay={0.1}
      y={14}
      className="bg-[#F6F3ED] border border-[rgba(0,0,0,0.08)] rounded-md overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Details & Tech Stack */}
        <div className="lg:col-span-7 p-6 md:p-8 lg:p-10 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            {/* Metadata & Engagement Badges */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] font-mono uppercase tracking-widest">
              <span className="text-[#B36A2E] font-semibold">{duration}</span>
              <span className="text-[rgba(0,0,0,0.2)]">•</span>
              <span className="px-2 py-0.5 rounded-xs bg-[#F9F7F3] border border-[rgba(0,0,0,0.08)] text-[#1C1C1C] font-medium">
                {engagement}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#66635F]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                {status}
              </span>
            </div>

            {/* Client & Role */}
            <div className="space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h4 className="text-3xl md:text-4xl text-[#1C1C1C] font-serif font-normal tracking-tight">
                  {client}
                </h4>
                <a
                  href={websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[12px] font-mono text-[#B36A2E] hover:text-[#1C1C1C] transition-colors underline underline-offset-4"
                  aria-label={`Visit ${client} live website`}
                >
                  {websiteDomain}
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
              <p className="text-[16px] md:text-[17px] text-[#1C1C1C] font-sans font-medium">
                {role}
              </p>
            </div>

            {/* Description */}
            <p className="text-[15px] md:text-[16px] text-[#66635F] font-light leading-relaxed">
              {description}
            </p>

            {/* Highlights */}
            <ul className="space-y-2 pt-1">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[14px] md:text-[15px] text-[#66635F] font-light leading-relaxed"
                >
                  <span className="text-[#B36A2E]/75 mt-0.5 select-none font-mono text-xs">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Compact Technology Stack */}
          <div className="pt-5 border-t border-[rgba(0,0,0,0.08)] space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#66635F] block">
              Technology Stack
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {techStack.map((group) => (
                <div key={group.label} className="space-y-1.5">
                  <span className="text-[11px] font-mono text-[#1C1C1C] font-medium block">
                    {group.label}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-[11px] font-mono text-[#66635F] bg-[#F9F7F3] border border-[rgba(0,0,0,0.07)] rounded-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Scrollable Live Website Preview & CTA */}
        <div className="lg:col-span-5 bg-[#F2EEE6] border-t lg:border-t-0 lg:border-l border-[rgba(0,0,0,0.08)] p-6 md:p-8 flex flex-col gap-5">
          {/* Minimal Browser Frame */}
          <div className="rounded-md border border-[rgba(0,0,0,0.1)] bg-[#F9F7F3] overflow-hidden shadow-xs flex flex-col flex-1 min-h-0">
            {/* Browser Top Chrome */}
            <a
              href={websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between px-3.5 py-2.5 bg-[#EFECE5] border-b border-[rgba(0,0,0,0.08)] hover:bg-[#EAE6DC] transition-colors shrink-0"
              aria-label={`Open ${client} website at ${websiteDomain}`}
            >
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[rgba(0,0,0,0.18)]" />
                <span className="w-2 h-2 rounded-full bg-[rgba(0,0,0,0.18)]" />
                <span className="w-2 h-2 rounded-full bg-[rgba(0,0,0,0.18)]" />
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-xs bg-[#F9F7F3] border border-[rgba(0,0,0,0.06)] text-[11px] font-mono text-[#66635F] group-hover:text-[#1C1C1C] transition-colors">
                <Globe className="w-3 h-3 text-[#B36A2E]" />
                <span>{websiteDomain}</span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-[#66635F] group-hover:text-[#B36A2E] transition-colors" />
            </a>

            {screenshotUrl ? (
              <div className="flex flex-col flex-1 min-h-0">
                <div className="relative flex-1 min-h-[380px] sm:min-h-[420px] lg:min-h-0">
                  <div
                    className="h-[380px] sm:h-[420px] lg:h-auto lg:absolute lg:inset-0 overflow-y-auto overscroll-contain bg-[#FFFFFF]"
                    tabIndex={0}
                    aria-label={`Scrollable landing page preview of ${client}`}
                  >
                    <img
                      src={screenshotUrl}
                      alt={`${client} live website landing page screenshot`}
                      className="w-full h-auto block select-none"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="px-3.5 py-2 bg-[#EFECE5]/90 border-t border-[rgba(0,0,0,0.08)] flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#66635F] shrink-0">
                  <span>Scroll preview</span>
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <CheckCircle2 className="w-3 h-3" />
                    Live
                  </span>
                </div>
              </div>
            ) : (
              <div className="p-6 md:p-7 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#B36A2E] font-semibold">
                    Production Web Application
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-700">
                    <CheckCircle2 className="w-3 h-3" />
                    Live
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="font-serif text-2xl md:text-3xl text-[#1C1C1C] tracking-tight">
                    {client}
                  </div>
                  <p className="text-[13px] text-[#66635F] font-light leading-relaxed">
                    Full-stack production web platform built with React, TypeScript, Cloudflare Workers, Hono, and Neon PostgreSQL.
                  </p>
                </div>

                <div className="pt-3 border-t border-[rgba(0,0,0,0.06)] flex items-center justify-between text-[11px] font-mono text-[#66635F]">
                  <span>Cloudflare CDN · Turnstile · CI/CD</span>
                </div>
              </div>
            )}
          </div>

          {/* Prominent Live Website CTA */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
            <a
              href={websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1C1C1C] text-[#F9F7F3] rounded-md hover:bg-[#2c2c2c] transition-all duration-200 text-[14px] font-medium w-full"
            >
              Visit Live Website
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </AnimatedText>
  )
}
