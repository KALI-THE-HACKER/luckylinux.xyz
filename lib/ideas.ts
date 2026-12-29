export type IdeaStatus =
  | "Concept"
  | "Exploring"
  | "In Progress"
  | "Open for Collab"
  | "Built"

export type IdeaCategory =
  | "Systems & Infra"
  | "AI & Agents"
  | "Developer Tools"
  | "Web Apps"
  | "Hardware / IoT"
  | "Other"

export interface IdeaAuthor {
  name: string
  url?: string
  isOwner?: boolean
}

export interface ProjectIdea {
  id: string
  title: string
  summary: string
  description: string[]
  status: IdeaStatus
  category: IdeaCategory
  tags: string[]
  author: IdeaAuthor
  openToCollab: boolean
  lookingFor?: string[]
  difficulty?: "Weekend" | "Medium" | "Ambitious"
  links?: {
    github?: string
    live?: string
    notes?: string
  }
  references?: {
    label: string
    url: string
  }[]
  createdAt: string
}

/**
 * Frontend-only idea submission form configuration.
 *
 * Simplest setup (free, zero backend):
 * 1. Visit https://web3forms.com and enter admin@luckylinux.dev to get a free public access key.
 * 2. Paste it into `web3formsAccessKey` below.
 *
 * While `web3formsAccessKey` is empty, submitting the form gracefully opens a
 * pre-filled mailto draft to `fallbackEmail` so visitors can still contribute.
 */
export const IDEA_FORM_CONFIG = {
  web3formsAccessKey: "63e92637-265b-4743-923b-b100a5ea0454",
  fallbackEmail: "admin@luckylinux.dev",
} as const

export const IDEA_STATUSES: IdeaStatus[] = [
  "Concept",
  "Exploring",
  "In Progress",
  "Open for Collab",
  "Built",
]

export const IDEA_CATEGORIES: IdeaCategory[] = [
  "Systems & Infra",
  "AI & Agents",
  "Developer Tools",
  "Web Apps",
  "Hardware / IoT",
  "Other",
]

export const PROJECT_IDEAS: ProjectIdea[] = [
  {
    id: "rustybridge-worker-tunnel",
    title: "Rustunnel — Cloudflare Tunnel Alternative in Rust (Using Workers as a Relay)",
    summary:
      "A lightweight Cloudflare Tunnel alternative written in Rust that routes traffic through Cloudflare Workers when standard tunnels are blocked or restricted.",
    description: [
      "In some networks and hosting environments, standard Cloudflare Tunnel (cloudflared) connections are blocked or restricted. Rustunnel rethinks the path by using a Cloudflare Worker as a stateless relay server paired with a minimal, fast Rust daemon running next to your local services.",
      "The agent maintains an outbound connection to your own Worker endpoint and multiplexes incoming requests back to local ports—giving you full control over framing, auth, and transport without relying on the official tunnel binary. Ideal if you love Rust async networking, edge runtimes, and self-hosting.",
    ],
    status: "In Progress",
    category: "Systems & Infra",
    tags: ["Rust", "Cloudflare Workers", "WebSockets", "Networking", "Self-Hosted"],
    author: {
      name: "Lucky Verma",
      url: "https://github.com/KALI-THE-HACKER",
      isOwner: true,
    },
    openToCollab: true,
    lookingFor: ["Rust Networking", "Cloudflare Workers", "Auth & TLS"],
    difficulty: "Medium",
    createdAt: "Dec 2026",
  },
  {
    id: "cross-platform-ai-desktop-controller",
    title: "Cross-Platform On-Device AI Desktop Controller (Skydive Alternative Using Laya for Fast On-Device Performance)",
    summary:
      "An on-device AI desktop agent (Skydive alternative using Laya for fast local execution) that breaks complex natural-language instructions into subtasks across macOS and Windows.",
    description: [
      "Think of it as a Skydive alternative, powered by Laya for fast on-device performance instead of relying on slow cloud round-trips. It converts complex, long-running natural-language instructions into smaller, structured, executable subtasks—with on-device Laya acting as the decision-making and orchestration engine to manage dependencies, execution order, and progress.",
      "A local execution layer then performs each action using native OS APIs, accessibility tools, keyboard/mouse events, and computer vision across macOS and Windows, combining fast on-device planning with reliable OS-level automation.",
    ],
    status: "Exploring",
    category: "AI & Agents",
    tags: ["AI Agents", "On-Device AI", "MCP", "macOS", "Windows", "Computer Vision"],
    author: {
      name: "Lucky Verma",
      url: "https://github.com/KALI-THE-HACKER",
      isOwner: true,
    },
    openToCollab: true,
    lookingFor: ["On-Device Orchestration", "macOS / Windows APIs", "Computer Vision"],
    difficulty: "Ambitious",
    references: [
      { label: "Laya", url: "https://github.com/NandhaKishorM/laya" },
      { label: "Laya-MLX", url: "https://github.com/mizorewww/laya-mlx" },
      { label: "mac-mcp", url: "https://github.com/CursorTouch/MacOS-MCP" },
      { label: "Windows-MCP", url: "https://github.com/cursortouch/windows-mcp" },
    ],
    createdAt: "Dec 2026",
  },
  {
    id: "pocketmentor-offline-llm",
    title: "Offline LoRA/QLoRA Fine-Tuned LLM for Rust & CS Fundamentals",
    summary:
      "Fine-tune a compact 4-bit quantized LLM with LoRA/QLoRA on Rust and CS fundamentals—built for coding and learning offline while traveling.",
    description: [
      "When you're on a flight or traveling with zero internet, you still want a fast, reliable reference for syntax, idioms, debugging, and core CS concepts. Instead of chasing giant general-purpose models, this idea focuses on fine-tuning a small base model using LoRA/QLoRA tailored to Rust and foundational computer science.",
      "Quantized down to 4-bit (or tuned to match your laptop's RAM/VRAM), it runs smoothly right on your device. It's also a hands-on playground if you simply want to learn the full LoRA/QLoRA dataset, training, evaluation, and quantization workflow end to end.",
    ],
    status: "Concept",
    category: "AI & Agents",
    tags: ["LoRA", "QLoRA", "LLM", "Rust", "Quantization", "Local-First", "CS Fundamentals"],
    author: {
      name: "Lucky Verma",
      url: "https://github.com/KALI-THE-HACKER",
      isOwner: true,
    },
    openToCollab: true,
    lookingFor: ["Dataset Curation", "Training Pipeline", "Eval Benchmarks"],
    difficulty: "Medium",
    createdAt: "Dec 2026",
  },
  {
    id: "chatgpt-inline-selection-popup",
    title: "Quick Pop-Up Q&A for Highlighted Text in ChatGPT",
    summary:
      "A lightweight browser extension that opens a quick pop-up next to highlighted text in ChatGPT so you can ask follow-up questions without losing your place or cluttering the main thread.",
    description: [
      "When reading a long ChatGPT response, asking a clarifying question about one specific paragraph forces you to scroll all the way down, break the flow of the main conversation, and then scroll back up to find where you were.",
      "This idea adds a floating pop-up right beside any selected text so you can ask scoped follow-up questions inline—keeping the primary thread clean and structured while preserving your reading position.",
    ],
    status: "Open for Collab",
    category: "Developer Tools",
    tags: ["Browser Extension", "TypeScript", "ChatGPT", "UX", "DOM"],
    author: {
      name: "Lucky Verma",
      url: "https://github.com/KALI-THE-HACKER",
      isOwner: true,
    },
    openToCollab: true,
    lookingFor: ["Chrome/Firefox Extension", "Inline Pop-Up UI", "Context Threading"],
    difficulty: "Weekend",
    createdAt: "Dec 2026",
  },
]
