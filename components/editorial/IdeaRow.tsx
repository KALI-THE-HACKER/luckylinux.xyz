"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ChevronDown,
  Mail,
  Link2,
  Check,
  ExternalLink,
  Github,
  FileText,
  Users,
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { ProjectIdea, IdeaStatus } from "@/lib/ideas"
import { IDEA_FORM_CONFIG } from "@/lib/ideas"

interface IdeaRowProps {
  idea: ProjectIdea
  index: number
  isExpanded: boolean
  onToggle: () => void
}

const STATUS_STYLES: Record<IdeaStatus, string> = {
  Concept:
    "text-[#66635F] border-[rgba(0,0,0,0.12)] bg-[#F9F7F3]",
  Exploring:
    "text-[#5B4D36] border-[#B36A2E]/25 bg-[#F6F3ED]",
  "In Progress":
    "text-[#B36A2E] border-[#B36A2E]/35 bg-[#B36A2E]/8",
  "Open for Collab":
    "text-[#1C1C1C] border-[#B36A2E]/45 bg-[#B36A2E]/10",
  Built:
    "text-[#2B593F] border-[#2B593F]/30 bg-[#2B593F]/8",
}

export function IdeaRow({ idea, index, isExpanded, onToggle }: IdeaRowProps) {
  const [copied, setCopied] = useState(false)

  const handleCopyLink = async (e: React.MouseEvent) => {
    e.stopPropagation()
    const shareUrl = `${window.location.origin}/#${idea.id}`
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Fallback: update hash so user can copy from address bar
      window.history.replaceState(null, "", `#${idea.id}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    }
  }

  const collabSubject = encodeURIComponent(`Collaborating on: ${idea.title}`)
  const collabBody = encodeURIComponent(
    `Hi Lucky,\n\nI saw "${idea.title}" in your Project Ideas Archive and would love to collaborate or discuss it.\n\nA bit about what I'd like to help with:\n\n`
  )
  const collabMailto = `mailto:${IDEA_FORM_CONFIG.fallbackEmail}?subject=${collabSubject}&body=${collabBody}`

  return (
    <article
      id={idea.id}
      className={cn(
        "scroll-mt-28 border-b border-[rgba(0,0,0,0.08)] transition-colors duration-200",
        isExpanded ? "bg-[#F6F3ED]/70" : "hover:bg-[#F6F3ED]/40"
      )}
    >
      {/* Collapsed Header Trigger */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={`idea-panel-${idea.id}`}
        className="w-full text-left px-4 sm:px-6 py-6 flex items-start gap-4 sm:gap-6 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B36A2E]/40 focus-visible:ring-inset"
      >
        {/* Index Number */}
        <span className="font-mono text-[12px] text-[#66635F] pt-1.5 w-6 shrink-0 tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Main Content */}
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="font-serif text-2xl sm:text-[26px] text-[#1C1C1C] font-normal leading-snug group-hover:text-[#B36A2E] transition-colors">
              {idea.title}
            </h3>
            <span
              className={cn(
                "px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider border rounded-xs whitespace-nowrap",
                STATUS_STYLES[idea.status]
              )}
            >
              {idea.status}
            </span>
          </div>

          <p className="text-[15px] text-[#66635F] font-light leading-relaxed max-w-3xl">
            {idea.summary}
          </p>

          {/* Compact Metadata Row */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-[12px] font-mono text-[#66635F]">
            <span>{idea.category}</span>
            <span className="text-[rgba(0,0,0,0.2)]">·</span>
            <span>
              by{" "}
              <span className="text-[#1C1C1C] font-medium">
                {idea.author.name}
              </span>
            </span>
            {idea.openToCollab && (
              <>
                <span className="text-[rgba(0,0,0,0.2)]">·</span>
                <span className="inline-flex items-center gap-1 text-[#B36A2E]">
                  <Users className="w-3 h-3" />
                  Open to collab
                </span>
              </>
            )}
          </div>
        </div>

        {/* Expand Toggle Icon */}
        <span
          className={cn(
            "mt-1.5 p-1.5 rounded-full border border-[rgba(0,0,0,0.08)] text-[#66635F] group-hover:text-[#1C1C1C] group-hover:border-[rgba(0,0,0,0.2)] transition-all duration-200 shrink-0",
            isExpanded && "rotate-180 bg-[#1C1C1C] text-[#F9F7F3] border-[#1C1C1C] group-hover:text-[#F9F7F3]"
          )}
          aria-hidden="true"
        >
          <ChevronDown className="w-4 h-4" />
        </span>
      </button>

      {/* Expanded Details Panel */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            id={`idea-panel-${idea.id}`}
            role="region"
            aria-label={`${idea.title} details`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-4 sm:px-6 pb-7 pt-1 pl-14 sm:pl-[72px] space-y-6">
              {/* Detailed Description */}
              <div className="space-y-3 text-[15px] sm:text-[16px] text-[#3F3D3A] font-light leading-relaxed max-w-3xl">
                {idea.description.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {/* Meta Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[rgba(0,0,0,0.07)] max-w-3xl">
                <div className="space-y-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#66635F] block">
                    Tech &amp; Topics
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {idea.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-[11px] font-mono text-[#66635F] bg-[#F9F7F3] border border-[rgba(0,0,0,0.08)] rounded-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {(idea.lookingFor?.length || idea.difficulty) && (
                  <div className="space-y-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#66635F] block">
                      Collaboration Scope
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {idea.difficulty && (
                        <span className="px-2 py-0.5 text-[11px] font-mono text-[#B36A2E] bg-[#B36A2E]/8 border border-[#B36A2E]/25 rounded-xs">
                          {idea.difficulty}
                        </span>
                      )}
                      {idea.lookingFor?.map((role) => (
                        <span
                          key={role}
                          className="px-2 py-0.5 text-[11px] font-mono text-[#1C1C1C] bg-[#F9F7F3] border border-[rgba(0,0,0,0.08)] rounded-xs"
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Existing Projects & References */}
              {idea.references && idea.references.length > 0 && (
                <div className="space-y-2 pt-3 border-t border-[rgba(0,0,0,0.07)] max-w-3xl">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#66635F] block">
                    Existing Projects &amp; References
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {idea.references.map((ref) => (
                      <a
                        key={ref.url}
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[12px] font-mono text-[#1C1C1C] bg-[#F9F7F3] border border-[rgba(0,0,0,0.1)] rounded-xs hover:border-[#B36A2E]/60 hover:text-[#B36A2E] transition-colors"
                      >
                        <Github className="w-3 h-3" />
                        {ref.label}
                        <ExternalLink className="w-3 h-3 opacity-60" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Row */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={collabMailto}
                  className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium bg-[#1C1C1C] text-[#F9F7F3] rounded-md hover:bg-[#333333] transition-all hover:scale-[1.01] active:scale-[0.99]"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Collaborate on this
                </a>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-mono text-[#1C1C1C] bg-[#F9F7F3] border border-[rgba(0,0,0,0.12)] rounded-md hover:border-[#B36A2E]/60 hover:text-[#B36A2E] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#2B593F]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="w-3.5 h-3.5" />
                      <span>Copy link</span>
                    </>
                  )}
                </button>

                {idea.links?.github && (
                  <a
                    href={idea.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-mono text-[#66635F] hover:text-[#1C1C1C] transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    Repo
                  </a>
                )}

                {idea.links?.live && (
                  <a
                    href={idea.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-mono text-[#66635F] hover:text-[#1C1C1C] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Live
                  </a>
                )}

                {idea.links?.notes && (
                  <a
                    href={idea.links.notes}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-mono text-[#66635F] hover:text-[#1C1C1C] transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    Notes
                  </a>
                )}
              </div>

              {/* Citation Footer */}
              <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] font-mono text-[#66635F]">
                <span>
                  Idea contributed by{" "}
                  {idea.author.url ? (
                    <a
                      href={idea.author.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1C1C1C] underline decoration-[rgba(0,0,0,0.2)] underline-offset-4 hover:text-[#B36A2E] hover:decoration-[#B36A2E] transition-colors inline-flex items-center gap-1"
                    >
                      {idea.author.name}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-[#1C1C1C]">{idea.author.name}</span>
                  )}
                </span>
                <span className="text-[rgba(0,0,0,0.2)]">·</span>
                <span>Added {idea.createdAt}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  )
}
