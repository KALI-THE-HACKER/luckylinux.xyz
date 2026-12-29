"use client"

import React, { useEffect, useMemo, useState } from "react"
import { Plus, Search, X } from "lucide-react"
import {
  PROJECT_IDEAS,
  IDEA_STATUSES,
  IDEA_CATEGORIES,
  type IdeaStatus,
  type IdeaCategory,
} from "@/lib/ideas"
import { IdeaRow } from "./IdeaRow"
import { SubmitIdeaModal } from "./SubmitIdeaModal"
import { cn } from "@/lib/utils"

export function IdeasArchiveClient() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedStatus, setSelectedStatus] = useState<IdeaStatus | "All">("All")
  const [selectedCategory, setSelectedCategory] = useState<IdeaCategory | "All">("All")
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({})
  const [isSubmitOpen, setIsSubmitOpen] = useState(false)

  // Auto-expand and scroll to idea when visiting /#<idea-id>
  useEffect(() => {
    const hash = window.location.hash.replace("#", "").trim()
    if (!hash) return
    const match = PROJECT_IDEAS.find((idea) => idea.id === hash)
    if (!match) return

    setExpandedIds((prev) => ({ ...prev, [match.id]: true }))
    requestAnimationFrame(() => {
      document.getElementById(match.id)?.scrollIntoView({ behavior: "smooth", block: "center" })
    })
  }, [])

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const filteredIdeas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return PROJECT_IDEAS.filter((idea) => {
      if (selectedStatus !== "All" && idea.status !== selectedStatus) return false
      if (selectedCategory !== "All" && idea.category !== selectedCategory) return false
      if (!q) return true

      const haystack = [
        idea.title,
        idea.summary,
        idea.category,
        idea.author.name,
        ...idea.tags,
        ...idea.description,
      ]
        .join(" ")
        .toLowerCase()

      return haystack.includes(q)
    })
  }, [searchQuery, selectedStatus, selectedCategory])

  const hasActiveFilters =
    searchQuery.trim() !== "" || selectedStatus !== "All" || selectedCategory !== "All"

  const resetFilters = () => {
    setSearchQuery("")
    setSelectedStatus("All")
    setSelectedCategory("All")
  }

  const collabCount = PROJECT_IDEAS.filter((i) => i.openToCollab).length
  const communityCount = PROJECT_IDEAS.filter((i) => !i.author.isOwner).length

  return (
    <>
      <div className="space-y-0">
        {/* Compact Action & Stats Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[rgba(0,0,0,0.08)]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 text-[12px] font-mono text-[#66635F]">
            <span>
              <strong className="text-[#1C1C1C] font-medium">{PROJECT_IDEAS.length}</strong>{" "}
              {PROJECT_IDEAS.length === 1 ? "idea" : "ideas"}
            </span>
            <span>
              <strong className="text-[#1C1C1C] font-medium">{collabCount}</strong> open to collab
            </span>
            <span>
              <strong className="text-[#1C1C1C] font-medium">{communityCount}</strong> community
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsSubmitOpen(true)}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-[13px] font-medium bg-[#1C1C1C] text-[#F9F7F3] rounded-md hover:bg-[#333333] transition-all hover:scale-[1.01] active:scale-[0.99] shrink-0 cursor-pointer w-fit"
          >
            <Plus className="w-3.5 h-3.5" />
            Share an Idea
          </button>
        </div>

        {/* Compact Filter & Search Bar */}
        <div className="py-5 space-y-3 border-b border-[rgba(0,0,0,0.08)]">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#66635F] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ideas, tags, or contributors..."
                aria-label="Search ideas"
                className="w-full pl-9 pr-8 py-2 text-[14px] text-[#1C1C1C] bg-[#F9F7F3] border border-[rgba(0,0,0,0.08)] rounded-md placeholder:text-[#66635F]/70 focus:outline-none focus:border-[#B36A2E] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#66635F] hover:text-[#1C1C1C] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as IdeaCategory | "All")}
              aria-label="Filter by category"
              className="px-3 py-2 text-[12px] font-mono text-[#1C1C1C] bg-[#F9F7F3] border border-[rgba(0,0,0,0.08)] rounded-md focus:outline-none focus:border-[#B36A2E] cursor-pointer sm:w-48"
            >
              <option value="All">All Categories</option>
              {IDEA_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["All", ...IDEA_STATUSES] as const).map((status) => {
              const isActive = selectedStatus === status
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setSelectedStatus(status)}
                  className={cn(
                    "px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider rounded-xs border transition-colors cursor-pointer",
                    isActive
                      ? "bg-[#1C1C1C] text-[#F9F7F3] border-[#1C1C1C]"
                      : "bg-[#F9F7F3]/60 text-[#66635F] border-[rgba(0,0,0,0.1)] hover:border-[rgba(0,0,0,0.28)] hover:text-[#1C1C1C]"
                  )}
                >
                  {status}
                </button>
              )
            })}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="ml-auto text-[11px] font-mono uppercase tracking-wider text-[#B36A2E] hover:underline cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Expandable Ideas List */}
        <div className="bg-[#F9F7F3] border border-t-0 border-[rgba(0,0,0,0.08)] rounded-b-md divide-y divide-[rgba(0,0,0,0.08)]">
          {filteredIdeas.length > 0 ? (
            filteredIdeas.map((idea, index) => (
              <IdeaRow
                key={idea.id}
                idea={idea}
                index={index}
                isExpanded={!!expandedIds[idea.id]}
                onToggle={() => toggleExpanded(idea.id)}
              />
            ))
          ) : (
            <div className="py-12 px-6 text-center space-y-2">
              <p className="font-serif text-xl text-[#1C1C1C]">
                No ideas match your filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="text-[12px] font-mono text-[#B36A2E] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </div>

      <SubmitIdeaModal isOpen={isSubmitOpen} onClose={() => setIsSubmitOpen(false)} />
    </>
  )
}
