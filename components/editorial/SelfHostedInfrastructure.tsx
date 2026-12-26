"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowRight,
  Cloud,
  Cpu,
  FolderSync,
  Globe,
  HardDrive,
  Lock,
  Network,
  Server,
  Shield,
  Terminal,
  Activity,
  Bot,
  Boxes,
  KeyRound,
  Play,
  RotateCcw,
  Sparkles,
  ShieldAlert,
} from "lucide-react"
import { AnimatedText } from "./AnimatedText"
import { PenguinMascot, PenguinMood } from "./PenguinMascot"
import {
  ComicSticker,
  ComicSfx,
  GraffitiTag,
  ServerFaceBadge,
} from "./ComicDecor"

type NodeId =
  | "internet"
  | "cloudflare"
  | "pages"
  | "nginx"
  | "tailscale"
  | "server1"
  | "server2"
  | "ssd"

type ScenarioId = "public" | "hermes" | "attack" | null

interface ServiceCategory {
  title: string
  icon: React.ReactNode
  items: string[]
  description: string
  targetNode: NodeId
  sticker: string
}

const serviceCategories: ServiceCategory[] = [
  {
    title: "Cloud & File Management",
    icon: <FolderSync className="w-4 h-4 text-[#B36A2E]" />,
    items: ["Nextcloud", "Docker", "MySQL", "Redis"],
    description:
      "Private file storage and synchronization deployed via Docker with MySQL and Redis.",
    targetNode: "server1",
    sticker: "SYNC!",
  },
  {
    title: "Application Hosting",
    icon: <Boxes className="w-4 h-4 text-[#B36A2E]" />,
    items: ["Docker", "Docker Compose", "Nginx"],
    description:
      "Containerized multi-service hosting and reverse-proxied web applications.",
    targetNode: "server1",
    sticker: "CONTAINERS",
  },
  {
    title: "AI & Automation",
    icon: <Bot className="w-4 h-4 text-[#B36A2E]" />,
    items: ["Hermes Agent", "n8n"],
    description:
      "Hermes Agent hosted on the secondary Linux server alongside n8n workflows and other applications.",
    targetNode: "server2",
    sticker: "AI AGENT",
  },
  {
    title: "Networking & Infrastructure",
    icon: <Network className="w-4 h-4 text-[#B36A2E]" />,
    items: ["Pi-hole", "OpenWISP", "Tailscale"],
    description:
      "DNS filtering, network management, internal service discovery, and private mesh access.",
    targetNode: "tailscale",
    sticker: "MESH",
  },
  {
    title: "Monitoring & Analytics",
    icon: <Activity className="w-4 h-4 text-[#B36A2E]" />,
    items: ["Plausible Analytics"],
    description:
      "Privacy-first web analytics alongside infrastructure and application monitoring capabilities.",
    targetNode: "server1",
    sticker: "TELEMETRY",
  },
  {
    title: "Development Environment",
    icon: <Terminal className="w-4 h-4 text-[#B36A2E]" />,
    items: ["code-server"],
    description:
      "Remote browser-accessible development environments and self-hosted developer tooling.",
    targetNode: "server1",
    sticker: "REMOTE IDE",
  },
]

const nodeInfo: Record<
  NodeId,
  { title: string; mood: PenguinMood; message: string }
> = {
  internet: {
    title: "Internet / Visitors",
    mood: "idle",
    message:
      "All public traffic hits Cloudflare Edge first — nobody ever touches my home router IP directly!",
  },
  cloudflare: {
    title: "Cloudflare Edge + Tunnel",
    mood: "cool",
    message:
      "Zero Trust + Cloudflare Tunnel = zero open inbound ports. Bots get bonked at Layer 7 before they even reach Linux!",
  },
  pages: {
    title: "Cloudflare Pages",
    mood: "happy",
    message:
      "Static sites live on Cloudflare's global edge, completely decoupled from my two Linux boxes.",
  },
  nginx: {
    title: "Nginx Reverse Proxy",
    mood: "cool",
    message:
      "Nginx checks the Host header, verifies Cloudflare Origin Certs, and routes traffic cleanly across both servers.",
  },
  tailscale: {
    title: "Tailscale Private Mesh",
    mood: "shield",
    message:
      "Private encrypted WireGuard mesh! Only my devices can reach admin panels, SSH, and internal tooling.",
  },
  server1: {
    title: "Server 01 — Ubuntu Server",
    mood: "happy",
    message:
      "The primary workhorse! Runs Docker, Nginx, Nextcloud, n8n, Plausible, Pi-hole, and code-server.",
  },
  server2: {
    title: "Server 02 — Secondary Linux",
    mood: "wizard",
    message:
      "Home of Hermes Agent (my AI assistant) and extra container workloads, sharing SSD storage with Server 01!",
  },
  ssd: {
    title: "Shared SSD Storage",
    mood: "happy",
    message:
      "Fast persistent SSD layer wired to both Server 01 and Server 02 so containers and AI state stay in sync.",
  },
}

interface ScenarioStep {
  node: NodeId
  sfx: string
  sfxTone: "amber" | "emerald" | "red" | "sky"
  mood: PenguinMood
  message: string
}

const scenarios: Record<Exclude<ScenarioId, null>, ScenarioStep[]> = {
  public: [
    {
      node: "internet",
      sfx: "GET /app",
      sfxTone: "sky",
      mood: "idle",
      message: "Step 1/4: A visitor sends an HTTPS request to a public self-hosted app!",
    },
    {
      node: "cloudflare",
      sfx: "ENCRYPTED!",
      sfxTone: "amber",
      mood: "cool",
      message: "Step 2/4: Cloudflare Edge terminates TLS, checks WAF rules, and sends it down the Tunnel.",
    },
    {
      node: "nginx",
      sfx: "ROUTED!",
      sfxTone: "amber",
      mood: "cool",
      message: "Step 3/4: Nginx verifies the Cloudflare Origin Cert and matches the Host header.",
    },
    {
      node: "server1",
      sfx: "200 OK!",
      sfxTone: "emerald",
      mood: "happy",
      message: "Step 4/4: Server 01 serves the Dockerized app — zero open router ports!",
    },
  ],
  hermes: [
    {
      node: "tailscale",
      sfx: "MESH UP!",
      sfxTone: "emerald",
      mood: "shield",
      message: "Step 1/3: Connecting privately over Tailscale WireGuard mesh — invisible to the public internet!",
    },
    {
      node: "server2",
      sfx: "AI READY!",
      sfxTone: "amber",
      mood: "wizard",
      message: "Step 2/3: Request lands on Server 02 where Hermes Agent processes the task.",
    },
    {
      node: "ssd",
      sfx: "SSD SYNC!",
      sfxTone: "sky",
      mood: "happy",
      message: "Step 3/3: Hermes reads/writes persistent state on the 2-Node Shared SSD!",
    },
  ],
  attack: [
    {
      node: "internet",
      sfx: "BOT SCAN!",
      sfxTone: "red",
      mood: "shield",
      message: "Step 1/2: Incoming automated port-scanner / credential-stuffing probe detected!",
    },
    {
      node: "cloudflare",
      sfx: "BLOCKED!",
      sfxTone: "red",
      mood: "shield",
      message: "Step 2/2: Bonk! Rate limiting & Layer 7 WAF drop it at Cloudflare Edge. My servers never even see it!",
    },
  ],
}

interface TopologyDiagramProps {
  selectedNode: NodeId | null
  onSelectNode: (node: NodeId) => void
  activeScenario: ScenarioId
  scenarioStepIndex: number
  onStartScenario: (scenario: Exclude<ScenarioId, null>) => void
  onReset: () => void
}

/**
 * Interactive, comic-styled two-server infrastructure topology diagram
 * with animated packet tracer, clickable node inspector, and Tux mascot.
 */
function InfrastructureArchitectureDiagram({
  selectedNode,
  onSelectNode,
  activeScenario,
  scenarioStepIndex,
  onStartScenario,
  onReset,
}: TopologyDiagramProps) {
  const currentStep =
    activeScenario && scenarios[activeScenario][scenarioStepIndex]
      ? scenarios[activeScenario][scenarioStepIndex]
      : null

  const highlightedNode = currentStep ? currentStep.node : selectedNode

  const penguinMood: PenguinMood = currentStep
    ? currentStep.mood
    : selectedNode
      ? nodeInfo[selectedNode].mood
      : "idle"

  const penguinMessage = currentStep
    ? currentStep.message
    : selectedNode
      ? nodeInfo[selectedNode].message
      : "Click any node below to inspect it, or fire a packet trace to watch traffic hop across my two-server lab!"

  const penguinSublabel = currentStep
    ? `Trace: ${activeScenario?.toUpperCase()}`
    : selectedNode
      ? nodeInfo[selectedNode].title
      : "Tux-chan · Lab Guide"

  const nodeCardClass = (id: NodeId, baseBg = "bg-[#FFFDF8]") => {
    const isActive = highlightedNode === id
    return `relative ${baseBg} border-2 rounded-sm transition-all duration-200 cursor-pointer text-left ${
      isActive
        ? "border-[#B36A2E] ring-2 ring-[#F59E0B]/50 shadow-[5px_5px_0px_#B36A2E] -translate-y-0.5"
        : "border-[#1C1C1C] shadow-[3px_3px_0px_#1C1C1C] hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#1C1C1C]"
    }`
  }

  return (
    <div className="relative bg-[#F6F3ED] border-2 border-[#1C1C1C] shadow-[6px_6px_0px_#1C1C1C] rounded-md p-5 sm:p-6 md:p-8 text-[#1C1C1C] font-mono space-y-6 overflow-hidden">
      {/* Subtle comic halftone dots in corner */}
      <div
        className="pointer-events-none absolute -top-6 -right-6 w-40 h-40 opacity-15"
        style={{
          backgroundImage: "radial-gradient(#1C1C1C 1.5px, transparent 1.5px)",
          backgroundSize: "8px 8px",
        }}
        aria-hidden="true"
      />

      {/* Diagram Header + Tux Mascot */}
      <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-5 border-b-2 border-[#1C1C1C]/15">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <GraffitiTag text="ARCH_TOPOLOGY // 0xLUCKY" />
            <ComicSticker rotate={2} variant="amber">
              Interactive Map
            </ComicSticker>
          </div>
          <h4 className="text-2xl md:text-3xl font-serif font-normal text-[#1C1C1C] tracking-tight">
            Two-Server Hybrid Edge &amp; Private Mesh
          </h4>

          {/* Packet Tracer Controls */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-[10px] uppercase tracking-wider text-[#66635F] font-bold mr-1">
              Packet Tracer:
            </span>
            <button
              type="button"
              onClick={() => onStartScenario("public")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold border-2 border-[#1C1C1C] rounded-xs transition-all cursor-pointer ${
                activeScenario === "public"
                  ? "bg-[#F59E0B] text-[#1C1C1C] shadow-[2px_2px_0px_#1C1C1C]"
                  : "bg-[#FFFDF8] text-[#1C1C1C] hover:bg-[#EFECE5] shadow-[2px_2px_0px_#1C1C1C]"
              }`}
            >
              <Play className="w-3 h-3" />
              Public App
            </button>
            <button
              type="button"
              onClick={() => onStartScenario("hermes")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold border-2 border-[#1C1C1C] rounded-xs transition-all cursor-pointer ${
                activeScenario === "hermes"
                  ? "bg-emerald-300 text-[#1C1C1C] shadow-[2px_2px_0px_#1C1C1C]"
                  : "bg-[#FFFDF8] text-[#1C1C1C] hover:bg-[#EFECE5] shadow-[2px_2px_0px_#1C1C1C]"
              }`}
            >
              <Sparkles className="w-3 h-3" />
              Hermes AI Mesh
            </button>
            <button
              type="button"
              onClick={() => onStartScenario("attack")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold border-2 border-[#1C1C1C] rounded-xs transition-all cursor-pointer ${
                activeScenario === "attack"
                  ? "bg-rose-400 text-[#1C1C1C] shadow-[2px_2px_0px_#1C1C1C]"
                  : "bg-[#FFFDF8] text-[#1C1C1C] hover:bg-[#EFECE5] shadow-[2px_2px_0px_#1C1C1C]"
              }`}
            >
              <ShieldAlert className="w-3 h-3" />
              Bot Attack
            </button>
            {(activeScenario || selectedNode) && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-bold border-2 border-[#1C1C1C] bg-[#EFECE5] hover:bg-[#FFFDF8] rounded-xs cursor-pointer"
                title="Reset selection"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Linux Penguin Companion */}
        <PenguinMascot
          mood={penguinMood}
          message={penguinMessage}
          sublabel={penguinSublabel}
          theme="light"
          size="md"
          bubbleSide="left"
          onClick={() => onSelectNode("server1")}
          className="self-start lg:self-center"
        />
      </div>

      {/* Layer 1: External & Edge Layer */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#66635F] font-bold">
            01 / External &amp; Edge Layer
          </span>
          <span className="text-[10px] text-[#66635F]">Click any node to inspect</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Internet / Visitors */}
          <button
            type="button"
            onClick={() => onSelectNode("internet")}
            className={`lg:col-span-3 p-4 flex flex-col justify-between gap-2 ${nodeCardClass("internet")}`}
          >
            <AnimatePresence>
              {currentStep?.node === "internet" && (
                <div className="absolute -top-3 right-2 z-10">
                  <ComicSfx text={currentStep.sfx} tone={currentStep.sfxTone} />
                </div>
              )}
            </AnimatePresence>
            <div className="flex items-center gap-2 text-[#1C1C1C] text-[12px] font-bold">
              <Globe className="w-4 h-4 text-[#B36A2E]" />
              <span>Internet / Visitors</span>
            </div>
            <p className="text-[11px] text-[#66635F] font-sans leading-relaxed">
              Public requests to selected self-hosted apps and static sites.
            </p>
          </button>

          {/* Cloudflare Edge */}
          <button
            type="button"
            onClick={() => onSelectNode("cloudflare")}
            className={`lg:col-span-6 p-4 space-y-3 ${nodeCardClass("cloudflare")}`}
          >
            <AnimatePresence>
              {currentStep?.node === "cloudflare" && (
                <div className="absolute -top-3 right-3 z-10">
                  <ComicSfx text={currentStep.sfx} tone={currentStep.sfxTone} />
                </div>
              )}
            </AnimatePresence>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[#1C1C1C] text-[12px] font-bold">
                <Cloud className="w-4 h-4 text-[#B36A2E]" />
                <span>Cloudflare Edge</span>
              </div>
              <ComicSticker rotate={-2} variant="amber">
                No Port Forwarding
              </ComicSticker>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px]">
              <div className="px-2.5 py-1.5 bg-[#EFECE5] border border-[#1C1C1C]/20 rounded-xs text-[#1C1C1C] font-semibold">
                Cloudflare DNS
              </div>
              <div className="px-2.5 py-1.5 bg-[#EFECE5] border border-[#1C1C1C]/20 rounded-xs text-[#1C1C1C] font-semibold">
                Cloudflare Tunnel
              </div>
              <div className="px-2.5 py-1.5 bg-[#EFECE5] border border-[#1C1C1C]/20 rounded-xs text-[#1C1C1C] font-semibold col-span-2 sm:col-span-1">
                Zero Trust
              </div>
            </div>
            <div className="text-[11px] text-[#66635F] font-sans">
              Layer 7 firewall, rate limiting, and application traffic controls at the edge.
            </div>
          </button>

          {/* Cloudflare Pages */}
          <button
            type="button"
            onClick={() => onSelectNode("pages")}
            className={`lg:col-span-3 p-4 flex flex-col justify-between gap-2 border-dashed ${nodeCardClass("pages")}`}
          >
            <div className="flex items-center justify-between gap-2 w-full">
              <span className="text-[12px] font-bold text-[#1C1C1C]">
                Cloudflare Pages
              </span>
              <ComicSticker rotate={2} variant="paper">
                Edge Static
              </ComicSticker>
            </div>
            <p className="text-[11px] text-[#66635F] font-sans leading-relaxed">
              Separate edge/static hosting capability outside the Linux servers.
            </p>
          </button>
        </div>
      </div>

      {/* Connectors: Edge -> Networking Layer */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-8 flex items-center justify-center gap-3 py-1">
          <motion.div
            animate={{
              scaleY: activeScenario === "public" ? [1, 1.3, 1] : 1,
            }}
            transition={{ repeat: activeScenario === "public" ? Infinity : 0, duration: 0.9 }}
            className="h-6 w-0.5 bg-[#B36A2E]"
          />
          <span className="text-[10px] uppercase tracking-wider text-[#B36A2E] font-bold">
            Encrypted Tunnel · HTTPS Origin Certs
          </span>
          <div className="h-6 w-0.5 bg-[#B36A2E]" />
        </div>
        <div className="md:col-span-4 flex items-center justify-center gap-3 py-1">
          <div className="h-6 w-0.5 bg-emerald-600" />
          <span className="text-[10px] uppercase tracking-wider text-emerald-700 font-bold">
            Private Access Path
          </span>
          <div className="h-6 w-0.5 bg-emerald-600" />
        </div>
      </div>

      {/* Layer 2: Networking & Security Layer */}
      <div className="space-y-3">
        <div className="text-[10px] uppercase tracking-[0.2em] text-[#66635F] font-bold">
          02 / Networking &amp; Access Control Layer
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Nginx Reverse Proxy */}
          <button
            type="button"
            onClick={() => onSelectNode("nginx")}
            className={`md:col-span-8 p-4 space-y-2.5 ${nodeCardClass("nginx")}`}
          >
            <AnimatePresence>
              {currentStep?.node === "nginx" && (
                <div className="absolute -top-3 right-3 z-10">
                  <ComicSfx text={currentStep.sfx} tone={currentStep.sfxTone} />
                </div>
              )}
            </AnimatePresence>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[12px] font-bold text-[#1C1C1C]">
                <Shield className="w-4 h-4 text-[#B36A2E]" />
                <span>Nginx Reverse Proxy (Primary Server)</span>
              </div>
              <span className="text-[10px] text-[#66635F] font-semibold">
                TLS / Cloudflare Origin Certificates
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
              <div className="px-3 py-2 bg-[#EFECE5] border border-[#1C1C1C]/15 rounded-xs text-[#1C1C1C]">
                Public-facing application routes (selected services only)
              </div>
              <div className="px-3 py-2 bg-[#EFECE5] border border-[#1C1C1C]/15 rounded-xs text-[#1C1C1C]">
                Internal service routing across both hosts
              </div>
            </div>
          </button>

          {/* Tailscale Private Network */}
          <button
            type="button"
            onClick={() => onSelectNode("tailscale")}
            className={`md:col-span-4 p-4 space-y-2 ${nodeCardClass("tailscale")}`}
          >
            <AnimatePresence>
              {currentStep?.node === "tailscale" && (
                <div className="absolute -top-3 right-3 z-10">
                  <ComicSfx text={currentStep.sfx} tone={currentStep.sfxTone} />
                </div>
              )}
            </AnimatePresence>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[12px] font-bold text-emerald-700">
                <KeyRound className="w-4 h-4" />
                <span>Tailscale Private Network</span>
              </div>
              <ComicSticker rotate={3} variant="emerald">
                WireGuard
              </ComicSticker>
            </div>
            <p className="text-[11px] text-[#66635F] font-sans leading-relaxed">
              Separate encrypted mesh path for remote administration and private-only services.
            </p>
          </button>
        </div>
      </div>

      {/* Connectors: Networking -> Two Servers */}
      <div className="grid grid-cols-2 gap-4 py-1">
        <div className="flex flex-col items-center">
          <div className="h-5 w-0.5 bg-[#1C1C1C]/35" />
          <span className="text-[10px] text-[#1C1C1C] font-bold">▼</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="h-5 w-0.5 bg-[#1C1C1C]/35" />
          <span className="text-[10px] text-[#1C1C1C] font-bold">▼</span>
        </div>
      </div>

      {/* Layer 3: Infrastructure Layer (2 Servers) */}
      <div className="space-y-3">
        <div className="text-[10px] uppercase tracking-[0.2em] text-[#66635F] font-bold">
          03 / Infrastructure Layer — Compute Hosts
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Server 01 */}
          <button
            type="button"
            onClick={() => onSelectNode("server1")}
            className={`p-5 space-y-4 ${nodeCardClass("server1")}`}
          >
            <AnimatePresence>
              {currentStep?.node === "server1" && (
                <div className="absolute -top-3 right-3 z-10">
                  <ComicSfx text={currentStep.sfx} tone={currentStep.sfxTone} />
                </div>
              )}
            </AnimatePresence>
            <div className="flex items-start justify-between gap-3 pb-3 border-b-2 border-[#1C1C1C]/10">
              <div className="flex items-center gap-2.5">
                <Server className="w-4 h-4 text-[#B36A2E] shrink-0" />
                <div>
                  <div className="text-[11px] uppercase tracking-widest text-[#B36A2E] font-bold">
                    Server 01 — Ubuntu Server
                  </div>
                  <div className="text-[12px] text-[#66635F]">
                    Primary Application &amp; Proxy Host
                  </div>
                </div>
              </div>
              <ServerFaceBadge
                expression={
                  currentStep?.node === "server1"
                    ? "active"
                    : activeScenario === "attack"
                      ? "happy"
                      : "happy"
                }
              />
            </div>

            <ul className="space-y-1.5 text-[11px] text-[#66635F]">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B36A2E]" />
                Docker &amp; Docker Compose runtime
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B36A2E]" />
                Nginx reverse proxy &amp; origin TLS
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B36A2E]" />
                Core self-hosted application workloads
              </li>
            </ul>

            <div className="pt-2 border-t border-[#1C1C1C]/10 flex flex-wrap gap-1.5 text-[10px]">
              {[
                "Cloud & File Management",
                "Application Hosting",
                "Networking & Infrastructure",
                "Monitoring & Analytics",
                "Development Environment",
              ].map((group) => (
                <span
                  key={group}
                  className="px-2 py-0.5 bg-[#EFECE5] border border-[#1C1C1C]/20 rounded-xs text-[#1C1C1C] font-semibold"
                >
                  {group}
                </span>
              ))}
            </div>
          </button>

          {/* Server 02 */}
          <button
            type="button"
            onClick={() => onSelectNode("server2")}
            className={`p-5 space-y-4 ${nodeCardClass("server2")}`}
          >
            <AnimatePresence>
              {currentStep?.node === "server2" && (
                <div className="absolute -top-3 right-3 z-10">
                  <ComicSfx text={currentStep.sfx} tone={currentStep.sfxTone} />
                </div>
              )}
            </AnimatePresence>
            <div className="flex items-start justify-between gap-3 pb-3 border-b-2 border-[#1C1C1C]/10">
              <div className="flex items-center gap-2.5">
                <Server className="w-4 h-4 text-[#B36A2E] shrink-0" />
                <div>
                  <div className="text-[11px] uppercase tracking-widest text-[#B36A2E] font-bold">
                    Server 02 — Secondary Linux Server
                  </div>
                  <div className="text-[12px] text-[#66635F]">
                    General-Purpose Application Host
                  </div>
                </div>
              </div>
              <ServerFaceBadge
                expression={currentStep?.node === "server2" ? "alert" : "happy"}
              />
            </div>

            <ul className="space-y-1.5 text-[11px] text-[#66635F]">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B36A2E]" />
                Hermes Agent (personal AI assistant)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B36A2E]" />
                Other application workloads &amp; containers
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B36A2E]" />
                Supporting services &amp; shared storage consumer
              </li>
            </ul>

            <div className="pt-2 border-t border-[#1C1C1C]/10 flex flex-wrap gap-1.5 text-[10px]">
              {[
                "AI & Automation",
                "Application Hosting",
                "Supporting Services",
              ].map((group) => (
                <span
                  key={group}
                  className="px-2 py-0.5 bg-[#EFECE5] border border-[#1C1C1C]/20 rounded-xs text-[#1C1C1C] font-semibold"
                >
                  {group}
                </span>
              ))}
            </div>
          </button>
        </div>
      </div>

      {/* Connectors: Both Servers -> Shared Storage */}
      <div className="grid grid-cols-2 gap-4 pt-1">
        <div className="flex flex-col items-center">
          <div className="h-5 w-0.5 bg-sky-600" />
        </div>
        <div className="flex flex-col items-center">
          <div className="h-5 w-0.5 bg-sky-600" />
        </div>
      </div>

      {/* Layer 4: Shared Storage Layer */}
      <button
        type="button"
        onClick={() => onSelectNode("ssd")}
        className={`w-full p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${nodeCardClass("ssd")}`}
      >
        <AnimatePresence>
          {currentStep?.node === "ssd" && (
            <div className="absolute -top-3 right-4 z-10">
              <ComicSfx text={currentStep.sfx} tone={currentStep.sfxTone} />
            </div>
          )}
        </AnimatePresence>
        <div className="flex items-center gap-3">
          <HardDrive className="w-5 h-5 text-sky-700 shrink-0" />
          <div>
            <div className="text-[12px] font-bold text-[#1C1C1C] uppercase tracking-wider">
              Shared SSD Storage Layer
            </div>
            <p className="text-[11px] text-[#66635F] font-sans">
              Connected to both Server 01 (Ubuntu Server) and Server 02 (Linux) for shared persistent data.
            </p>
          </div>
        </div>
        <ComicSticker rotate={-2} variant="sky">
          2-Node Shared SSD
        </ComicSticker>
      </button>
    </div>
  )
}

export function SelfHostedInfrastructure() {
  const [selectedNode, setSelectedNode] = useState<NodeId | null>(null)
  const [activeScenario, setActiveScenario] = useState<ScenarioId>(null)
  const [scenarioStepIndex, setScenarioStepIndex] = useState(0)

  useEffect(() => {
    if (!activeScenario) return
    const steps = scenarios[activeScenario]
    if (scenarioStepIndex >= steps.length - 1) return

    const timer = setTimeout(() => {
      setScenarioStepIndex((prev) => prev + 1)
    }, 1800)

    return () => clearTimeout(timer)
  }, [activeScenario, scenarioStepIndex])

  const handleStartScenario = (scenario: Exclude<ScenarioId, null>) => {
    setSelectedNode(null)
    setActiveScenario(scenario)
    setScenarioStepIndex(0)
  }

  const handleSelectNode = (node: NodeId) => {
    setActiveScenario(null)
    setScenarioStepIndex(0)
    setSelectedNode(node)
  }

  const handleReset = () => {
    setActiveScenario(null)
    setScenarioStepIndex(0)
    setSelectedNode(null)
  }

  return (
    <div className="space-y-16 md:space-y-20">
      {/* 1. Two-Server Overview Cards (Comic Sticker Edition) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        <AnimatedText
          delay={0.05}
          y={12}
          className="relative p-6 md:p-8 bg-[#FFFDF8] border-2 border-[#1C1C1C] shadow-[5px_5px_0px_#1C1C1C] rounded-md space-y-4"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ComicSticker rotate={-2} variant="amber">
                Primary Server
              </ComicSticker>
              <ComicSticker rotate={2} variant="ink">
                DOCKER + NGINX
              </ComicSticker>
            </div>
            <Cpu className="w-5 h-5 text-[#B36A2E]" />
          </div>
          <h3 className="text-2xl md:text-3xl text-[#1C1C1C] font-serif font-normal">
            Ubuntu Server
          </h3>
          <p className="text-[15px] text-[#66635F] font-light leading-relaxed">
            Primary infrastructure and application host running core self-hosted services, Docker and Docker Compose workloads, and Nginx reverse proxy routing.
          </p>
        </AnimatedText>

        <AnimatedText
          delay={0.1}
          y={12}
          className="relative p-6 md:p-8 bg-[#FFFDF8] border-2 border-[#1C1C1C] shadow-[5px_5px_0px_#1C1C1C] rounded-md space-y-4"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ComicSticker rotate={-2} variant="emerald">
                Secondary Server
              </ComicSticker>
              <ComicSticker rotate={2} variant="sky">
                HERMES AI
              </ComicSticker>
            </div>
            <Server className="w-5 h-5 text-[#B36A2E]" />
          </div>
          <h3 className="text-2xl md:text-3xl text-[#1C1C1C] font-serif font-normal">
            Linux Application Host
          </h3>
          <p className="text-[15px] text-[#66635F] font-light leading-relaxed">
            General-purpose Linux host sharing SSD storage with the primary Ubuntu server. Runs Hermes Agent (personal AI assistant) alongside other applications and supporting services.
          </p>
        </AnimatedText>
      </div>

      {/* 2. Interactive Architecture Diagram */}
      <AnimatedText delay={0.12} y={14}>
        <InfrastructureArchitectureDiagram
          selectedNode={selectedNode}
          onSelectNode={handleSelectNode}
          activeScenario={activeScenario}
          scenarioStepIndex={scenarioStepIndex}
          onStartScenario={handleStartScenario}
          onReset={handleReset}
        />
      </AnimatedText>

      {/* 3. Hosted Services by Category (Interactive Sticker Deck) */}
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <GraffitiTag text="REPRESENTATIVE_WORKLOADS" />
            <h3 className="text-3xl md:text-4xl text-[#1C1C1C] font-serif font-normal tracking-tight">
              Hosted Services &amp; Categories
            </h3>
            <p className="text-[15px] md:text-[16px] text-[#66635F] font-light leading-relaxed">
              Logical application groups running across the two-server environment. Click any card to spotlight its host on the topology map above!
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <ComicSticker rotate={-2} variant="amber">
              35+ DNS CNAMEs Live
            </ComicSticker>
            <ComicSticker rotate={2} variant="paper">
              Click card → Locate on Map
            </ComicSticker>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceCategories.map((cat, idx) => {
            const isHighlighted = selectedNode === cat.targetNode
            return (
              <motion.button
                type="button"
                key={cat.title}
                onClick={() => handleSelectNode(cat.targetNode)}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.04 * idx }}
                whileHover={{ y: -3, rotate: idx % 2 === 0 ? -0.6 : 0.6 }}
                whileTap={{ scale: 0.98 }}
                className={`relative text-left p-6 bg-[#FFFDF8] border-2 rounded-sm flex flex-col justify-between gap-4 cursor-pointer transition-all ${
                  isHighlighted
                    ? "border-[#B36A2E] shadow-[5px_5px_0px_#B36A2E]"
                    : "border-[#1C1C1C] shadow-[4px_4px_0px_#1C1C1C]"
                }`}
              >
                <div className="space-y-3 w-full">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      {cat.icon}
                      <h4 className="text-xl text-[#1C1C1C] font-serif font-normal">
                        {cat.title}
                      </h4>
                    </div>
                    <ComicSticker
                      rotate={idx % 2 === 0 ? 3 : -3}
                      variant={isHighlighted ? "amber" : "paper"}
                    >
                      {cat.sticker}
                    </ComicSticker>
                  </div>
                  <p className="text-[14px] text-[#66635F] font-light leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-3 border-t-2 border-[#1C1C1C]/10 w-full">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="px-2 py-0.5 text-[11px] font-mono font-semibold text-[#1C1C1C] bg-[#EFECE5] border border-[#1C1C1C]/25 rounded-xs"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* 4. Link to Existing Self-Hosted Documentation */}
      <div className="pt-6 border-t-2 border-[#1C1C1C]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-[14px] text-[#66635F] font-light">
          <Lock className="w-4 h-4 text-[#B36A2E] shrink-0" />
          <span>
            Want to inspect the Nginx hardening, Cloudflare Tunnel ingress, and security matrix?
          </span>
        </div>
        <Link
          href="#systems-lab"
          className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-mono font-bold text-[#1C1C1C] bg-[#F59E0B] border-2 border-[#1C1C1C] shadow-[3px_3px_0px_#1C1C1C] hover:-translate-y-0.5 transition-all rounded-xs w-fit shrink-0"
        >
          Jump to Systems Lab
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  )
}
