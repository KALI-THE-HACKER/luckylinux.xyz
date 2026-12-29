"use client"

import React, { useEffect, useState } from "react"
import { X, Send, CheckCircle2, Mail, AlertCircle } from "lucide-react"
import { IDEA_CATEGORIES, IDEA_FORM_CONFIG, type IdeaCategory } from "@/lib/ideas"

interface SubmitIdeaModalProps {
  isOpen: boolean
  onClose: () => void
}

interface FormState {
  name: string
  profileUrl: string
  email: string
  title: string
  category: IdeaCategory
  summary: string
  description: string
  tags: string
  openToCollab: boolean
  botcheck: string
}

const INITIAL_FORM: FormState = {
  name: "",
  profileUrl: "",
  email: "",
  title: "",
  category: "Developer Tools",
  summary: "",
  description: "",
  tags: "",
  openToCollab: true,
  botcheck: "",
}

export function SubmitIdeaModal({ isOpen, onClose }: SubmitIdeaModalProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "mailto" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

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

  const resetAndClose = () => {
    setForm(INITIAL_FORM)
    setStatus("idle")
    setErrorMessage("")
    onClose()
  }

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Project Idea] ${form.title.trim()}`)
    const lines = [
      `Contributor Name: ${form.name.trim()}`,
      form.profileUrl.trim() ? `Profile/Website: ${form.profileUrl.trim()}` : null,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      `Category: ${form.category}`,
      `Open to Collaborate: ${form.openToCollab ? "Yes" : "No"}`,
      form.tags.trim() ? `Tags: ${form.tags.trim()}` : null,
      "",
      `Summary:`,
      form.summary.trim(),
      "",
      `Full Description:`,
      form.description.trim(),
    ].filter((line) => line !== null)

    return `mailto:${IDEA_FORM_CONFIG.fallbackEmail}?subject=${subject}&body=${encodeURIComponent(lines.join("\n"))}`
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage("")

    // Honeypot check
    if (form.botcheck) return

    const accessKey = IDEA_FORM_CONFIG.web3formsAccessKey.trim()

    // Simplest zero-config path: if Web3Forms key isn't pasted yet, open pre-filled email draft
    if (!accessKey) {
      window.location.href = buildMailtoHref()
      setStatus("mailto")
      return
    }

    setStatus("submitting")

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[Ideas Archive] ${form.title.trim()} — by ${form.name.trim()}`,
          from_name: form.name.trim(),
          name: form.name.trim(),
          email: form.email.trim() || undefined,
          profile_url: form.profileUrl.trim() || "Not provided",
          idea_title: form.title.trim(),
          category: form.category,
          summary: form.summary.trim(),
          description: form.description.trim(),
          tags: form.tags.trim() || "None",
          open_to_collab: form.openToCollab ? "Yes" : "No",
        }),
      })

      const data = await response.json()
      if (!response.ok || !data.success) {
        throw new Error(data?.message || "Could not submit your idea right now.")
      }

      setStatus("success")
    } catch (err) {
      setStatus("error")
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again or send via email."
      )
    }
  }

  const inputClass =
    "w-full px-3.5 py-2.5 text-[14px] text-[#1C1C1C] bg-[#F9F7F3] border border-[rgba(0,0,0,0.12)] rounded-md placeholder:text-[#66635F]/60 focus:outline-none focus:border-[#B36A2E] focus:ring-2 focus:ring-[#B36A2E]/15 transition-colors"
  const labelClass =
    "block text-[11px] font-mono uppercase tracking-wider text-[#66635F] mb-1.5"

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md animate-fade-in"
      onClick={resetAndClose}
      role="dialog"
      aria-modal="true"
      aria-label="Share a project idea"
    >
      <div
        className="relative w-full max-w-2xl max-h-[90dvh] flex flex-col rounded-xl overflow-hidden bg-[#F9F7F3] border border-[rgba(0,0,0,0.12)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-4 bg-[#F6F3ED] border-b border-[rgba(0,0,0,0.08)]">
          <div className="space-y-1">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1C1C] font-normal">
              Share a Project Idea
            </h2>
            <p className="text-[13px] text-[#66635F] font-light">
              Submissions are reviewed before publishing. Accepted ideas are credited to your name.
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="p-1.5 rounded-full text-[#66635F] hover:text-[#1C1C1C] hover:bg-[rgba(0,0,0,0.06)] transition-colors cursor-pointer shrink-0"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-6">
          {status === "success" ? (
            <div className="py-10 text-center space-y-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#2B593F]/10 text-[#2B593F]">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl text-[#1C1C1C]">
                Idea received — thank you!
              </h3>
              <p className="text-[15px] text-[#66635F] font-light max-w-md mx-auto">
                I&apos;ll review your submission and add it to the archive with your name credited.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-2 inline-flex items-center justify-center px-5 py-2.5 text-[14px] font-medium bg-[#1C1C1C] text-[#F9F7F3] rounded-md hover:bg-[#333333] transition-colors cursor-pointer"
              >
                Back to Archive
              </button>
            </div>
          ) : status === "mailto" ? (
            <div className="py-10 text-center space-y-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#B36A2E]/10 text-[#B36A2E]">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl text-[#1C1C1C]">
                Email draft opened
              </h3>
              <p className="text-[15px] text-[#66635F] font-light max-w-md mx-auto">
                Just hit send in your email app to share{" "}
                <strong className="font-medium text-[#1C1C1C]">&ldquo;{form.title}&rdquo;</strong>.
                If it didn&apos;t open automatically, click below.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium bg-[#1C1C1C] text-[#F9F7F3] rounded-md hover:bg-[#333333] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Open Email Draft
                </a>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-2.5 text-[14px] font-mono text-[#66635F] hover:text-[#1C1C1C] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Honeypot field for spam bots */}
              <input
                type="checkbox"
                name="botcheck"
                checked={!!form.botcheck}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, botcheck: e.target.checked ? "1" : "" }))
                }
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="idea-name" className={labelClass}>
                    Your Name <span className="text-[#B36A2E]">*</span>
                  </label>
                  <input
                    id="idea-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Cited with the idea"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="idea-profile" className={labelClass}>
                    Profile / Website Link
                  </label>
                  <input
                    id="idea-profile"
                    type="url"
                    value={form.profileUrl}
                    onChange={(e) => setForm((p) => ({ ...p, profileUrl: e.target.value }))}
                    placeholder="https://github.com/you"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="idea-title" className={labelClass}>
                    Idea Title <span className="text-[#B36A2E]">*</span>
                  </label>
                  <input
                    id="idea-title"
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                    placeholder="e.g. Tiny Cron Visualizer"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="idea-category" className={labelClass}>
                    Category
                  </label>
                  <select
                    id="idea-category"
                    value={form.category}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, category: e.target.value as IdeaCategory }))
                    }
                    className={inputClass}
                  >
                    {IDEA_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="idea-summary" className={labelClass}>
                  One-line Summary <span className="text-[#B36A2E]">*</span>
                </label>
                <input
                  id="idea-summary"
                  type="text"
                  required
                  value={form.summary}
                  onChange={(e) => setForm((p) => ({ ...p, summary: e.target.value }))}
                  placeholder="Short hook shown when the idea is collapsed"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="idea-description" className={labelClass}>
                  Full Description <span className="text-[#B36A2E]">*</span>
                </label>
                <textarea
                  id="idea-description"
                  required
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  placeholder="What problem does it solve? How would you build it?"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="idea-tags" className={labelClass}>
                    Suggested Tech / Tags
                  </label>
                  <input
                    id="idea-tags"
                    type="text"
                    value={form.tags}
                    onChange={(e) => setForm((p) => ({ ...p, tags: e.target.value }))}
                    placeholder="Rust, SQLite, CLI"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="idea-email" className={labelClass}>
                    Your Email (optional)
                  </label>
                  <input
                    id="idea-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="Only if you want a reply"
                    className={inputClass}
                  />
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-[14px] text-[#1C1C1C] cursor-pointer select-none pt-1">
                <input
                  type="checkbox"
                  checked={form.openToCollab}
                  onChange={(e) => setForm((p) => ({ ...p, openToCollab: e.target.checked }))}
                  className="w-4 h-4 accent-[#B36A2E] rounded cursor-pointer"
                />
                <span>I&apos;m open to collaborating if someone picks this up</span>
              </label>

              {status === "error" && (
                <div className="flex items-start gap-2.5 p-3 rounded-md bg-red-500/8 border border-red-500/25 text-[13px] text-red-800">
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>
                    {errorMessage}{" "}
                    <a href={buildMailtoHref()} className="underline font-medium">
                      Send via email instead
                    </a>
                    .
                  </span>
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[rgba(0,0,0,0.08)]">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-2.5 text-[14px] font-mono text-[#66635F] hover:text-[#1C1C1C] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium bg-[#1C1C1C] text-[#F9F7F3] rounded-md hover:bg-[#333333] disabled:opacity-60 transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  {status === "submitting" ? "Submitting..." : "Submit Idea"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
