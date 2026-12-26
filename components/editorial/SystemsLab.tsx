"use client"

import React, { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  Check,
  Copy,
  ExternalLink,
  Play,
  ShieldAlert,
  ShieldCheck,
  Sun,
  Moon,
  Terminal,
} from "lucide-react"
import { PenguinMascot, PenguinMood } from "./PenguinMascot"
import { ComicSfx, ComicSticker, GraffitiTag } from "./ComicDecor"

type TabId = "overview" | "routing" | "security" | "why-self-host"

const flowHops = [
  {
    id: "users",
    label: "Users",
    color: "text-[#F7F5F1]",
    sfx: "HTTPS GET",
    mood: "idle" as PenguinMood,
    tip: "User hits *.luckylinux.dev from anywhere in the world over HTTPS.",
  },
  {
    id: "edge",
    label: "Cloudflare Edge",
    color: "text-amber-400",
    sfx: "WAF CHECK!",
    mood: "cool" as PenguinMood,
    tip: "Cloudflare terminates public TLS, runs DDoS/rate-limit rules, and hides my real IP.",
  },
  {
    id: "tunnel",
    label: "Cloudflare Tunnel",
    color: "text-amber-500",
    sfx: "ENCRYPTED!",
    mood: "cool" as PenguinMood,
    tip: "cloudflared keeps an outbound-only encrypted tunnel — zero inbound router ports open!",
  },
  {
    id: "nginx",
    label: "Nginx Reverse Proxy",
    color: "text-[#B36A2E]",
    sfx: "HOST MATCH!",
    mood: "wizard" as PenguinMood,
    tip: "Nginx on localhost:443 checks Origin Certs and routes by Host header.",
  },
  {
    id: "services",
    label: "Internal Services",
    color: "text-emerald-400",
    sfx: "200 OK!",
    mood: "happy" as PenguinMood,
    tip: "Dockerized apps (Nextcloud, n8n, Plausible, code-server, Hermes) respond safely!",
  },
]

const ingressRoutes = [
  {
    hostname: "server.luckylinux.dev",
    service: "https://localhost:443",
    badge: "Via Nginx :443",
    tip: "Main server landing & proxy gateway terminated with Cloudflare Origin Certs.",
  },
  {
    hostname: "railsplit-server.luckylinux.dev",
    service: "http://127.0.0.1:3108",
    badge: "Direct :3108",
    tip: "Railsplit FastAPI backend — routed directly to its local container port for low-latency SSE!",
  },
  {
    hostname: "n8n.luckylinux.dev",
    service: "https://localhost:443",
    badge: "Via Nginx :443",
    tip: "Self-hosted workflow automation engine behind Nginx TLS termination.",
  },
  {
    hostname: "chronocare-server.luckylinux.dev",
    service: "http://127.0.0.1:3102",
    badge: "Direct :3102",
    tip: "ChronoCare backend API mapped straight to port 3102 inside the tunnel.",
  },
  {
    hostname: "code.luckylinux.dev",
    service: "https://localhost:443",
    badge: "Via Nginx :443",
    tip: "Browser-based VS Code (code-server) for coding from any device!",
  },
  {
    hostname: "analytics.luckylinux.dev",
    service: "https://localhost:443",
    badge: "Via Nginx :443",
    tip: "Plausible Analytics — privacy-first telemetry with zero third-party cookies.",
  },
  {
    hostname: "ssh.luckylinux.dev",
    service: "ssh://localhost:22 #(secured)",
    badge: "SSH Tunnel :22",
    tip: "Zero-Trust gated SSH over Cloudflare Tunnel — no raw port 22 exposed to the internet!",
  },
  {
    hostname: "openwisp2.luckylinux.dev",
    service: "http://127.0.0.1:80",
    badge: "Direct :80",
    tip: "OpenWISP network controller for managing routers and mesh nodes.",
  },
  {
    hostname: "cloud.luckylinux.dev",
    service: "https://localhost:443",
    badge: "Via Nginx :443",
    tip: "Nextcloud private cloud storage backed by MySQL, Redis, and Shared SSD.",
  },
]

const cloudflaredSnippet = `ingress:
  - hostname: server.luckylinux.dev
    service: https://localhost:443
  - hostname: railsplit-server.luckylinux.dev
    service: http://127.0.0.1:3108
  - hostname: n8n.luckylinux.dev
    service: https://localhost:443
  - hostname: chronocare-server.luckylinux.dev
    service: http://127.0.0.1:3102
  - hostname: code.luckylinux.dev
    service: https://localhost:443
  - hostname: analytics.luckylinux.dev
    service: https://localhost:443
  - hostname: ssh.luckylinux.dev
    service: ssh://localhost:22 #(secured)
  - hostname: openwisp2.luckylinux.dev
    service: http://127.0.0.1:80
  - hostname: cloud.luckylinux.dev
    service: https://localhost:443
  - service: http_status:404`

const nginxSnippet = `# Reverse proxy hardening (excerpt)
server_tokens off;

# Preserve real client IP from Cloudflare Tunnel
real_ip_header CF-Connecting-IP;

# Basic rate limiting
limit_req_zone $binary_remote_addr zone=global:20m rate=10r/s;

# TLS termination at Nginx (origin)
ssl_protocols TLSv1.2 TLSv1.3;
ssl_prefer_server_ciphers off;`

const securityCards = [
  {
    id: "no-inbound",
    title: "No Inbound Exposure",
    stamp: "0 PORTS OPEN!",
    desc: "All public services route exclusively through Cloudflare Tunnel daemon connections. No inbound router/firewall ports are open to the internet.",
    tip: "Port scanners knock on the router and get pure silence — everything dials out via cloudflared!",
  },
  {
    id: "ufw",
    title: "Firewall Isolation",
    stamp: "UFW BLOCKED!",
    desc: "UFW firewall blocks direct access to all service ports on the host system, ensuring all traffic must route via local Nginx.",
    tip: "Even on the LAN, UFW keeps raw container ports locked down behind Nginx.",
  },
  {
    id: "docker",
    title: "Service Isolation",
    stamp: "SANDBOXED!",
    desc: "Applications run in isolated Docker containers with minimal privileges, restricting directory traversal and process escaping.",
    tip: "Each app lives in its own container sandbox so one workload can't poke another.",
  },
  {
    id: "tls",
    title: "TLS Hardening",
    stamp: "TLS 1.3!",
    desc: "End-to-end encryption from browser to internal services, hardened with modern TLS 1.3 protocol and strong cipher limits.",
    tip: "Full end-to-end crypto: Browser → Cloudflare → Tunnel → Nginx Origin Cert!",
  },
]

const tabDefaultPenguin: Record<TabId, { mood: PenguinMood; message: string; label: string }> = {
  overview: {
    mood: "idle",
    label: "Tux-chan · Systems Lab",
    message:
      "Welcome to the dark lab! Hit 'Fire Test Packet' below or click any hop in the request path.",
  },
  routing: {
    mood: "cool",
    label: "Tux-chan · Routing",
    message:
      "Click any hostname inside cloudflared.yml to see whether it routes via Nginx :443 or a direct local port!",
  },
  security: {
    mood: "shield",
    label: "Tux-chan · Defense",
    message:
      "Click any card in the Security Hardening Matrix (or 'Test All Defenses') to see how probes get blocked!",
  },
  "why-self-host": {
    mood: "happy",
    label: "Tux-chan · Philosophy",
    message:
      "Own your stack, own your data! Four pillars of why running real metal beats black-box PaaS.",
  },
}

/**
 * Interactive Neo-Tokyo dark comic Systems Lab section.
 */
export function SystemsLab() {
  const [activeTab, setActiveTab] = useState<TabId>("overview")
  const [cloudInfraImageLight, setCloudInfraImageLight] = useState(false)

  // Overview packet flow state
  const [activeHopIndex, setActiveHopIndex] = useState<number | null>(null)
  const [isTracingFlow, setIsTracingFlow] = useState(false)

  // Routing interactive state
  const [selectedHostname, setSelectedHostname] = useState<string | null>(null)
  const [copiedBlock, setCopiedBlock] = useState<"cf" | "nginx" | null>(null)

  // Security interactive state
  const [testedDefenses, setTestedDefenses] = useState<Record<string, boolean>>({})

  // Custom penguin override when user clicks something inside a tab
  const [penguinOverride, setPenguinOverride] = useState<{
    mood: PenguinMood
    message: string
    label: string
  } | null>(null)

  useEffect(() => {
    if (!isTracingFlow) return
    if (activeHopIndex === null) {
      setActiveHopIndex(0)
      return
    }
    if (activeHopIndex >= flowHops.length - 1) {
      const doneTimer = setTimeout(() => setIsTracingFlow(false), 1200)
      return () => clearTimeout(doneTimer)
    }
    const timer = setTimeout(() => {
      setActiveHopIndex((prev) => (prev === null ? 0 : prev + 1))
    }, 1100)
    return () => clearTimeout(timer)
  }, [isTracingFlow, activeHopIndex])

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab)
    setPenguinOverride(null)
    setIsTracingFlow(false)
    setActiveHopIndex(null)
  }

  const handleFirePacket = () => {
    setPenguinOverride(null)
    setActiveHopIndex(0)
    setIsTracingFlow(true)
  }

  const handleCopy = (which: "cf" | "nginx", text: string) => {
    navigator.clipboard?.writeText(text)
    setCopiedBlock(which)
    setTimeout(() => setCopiedBlock(null), 1600)
  }

  const currentHop = activeHopIndex !== null ? flowHops[activeHopIndex] : null
  const activePenguin =
    activeTab === "overview" && currentHop
      ? {
          mood: currentHop.mood,
          message: currentHop.tip,
          label: `Hop ${activeHopIndex! + 1}/5 · ${currentHop.label}`,
        }
      : penguinOverride || tabDefaultPenguin[activeTab]

  return (
    <div className="space-y-8">
      {/* Top Bar: Tabs + Tux-chan Dark Lab Buddy */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 border-b-2 border-[rgba(255,255,255,0.12)] pb-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <GraffitiTag text="NEO_TOKYO_LAB // ROOT" theme="dark" />
            <ComicSticker rotate={2} variant="amber">
              Interactive Docs
            </ComicSticker>
          </div>
          <div className="flex flex-wrap gap-2 md:gap-3 pt-1">
            {[
              { id: "overview" as TabId, name: "Overview" },
              { id: "routing" as TabId, name: "Routing & Configs" },
              { id: "security" as TabId, name: "Security & Services" },
              { id: "why-self-host" as TabId, name: "Why Self-Host?" },
            ].map((tab) => {
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  className={`px-4 py-2 text-[12px] md:text-[13px] uppercase tracking-wider transition-all duration-150 font-mono font-bold border-2 rounded-xs cursor-pointer ${
                    active
                      ? "bg-[#F59E0B] text-[#1C1C1C] border-[#F59E0B] shadow-[3px_3px_0px_#B36A2E] -translate-y-0.5"
                      : "bg-[#191919] text-[rgba(255,255,255,0.7)] border-[rgba(255,255,255,0.2)] hover:text-[#F7F5F1] hover:border-[#F59E0B]"
                  }`}
                >
                  {tab.name}
                </button>
              )
            })}
          </div>
        </div>

        <PenguinMascot
          mood={activePenguin.mood}
          message={activePenguin.message}
          sublabel={activePenguin.label}
          theme="dark"
          size="md"
          bubbleSide="left"
        />
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === "overview" && (
        <div className="space-y-10 animate-fade-in w-full">
          {/* Specs/Text in a horizontal 3-column grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-[rgba(255,255,255,0.72)]">
            <div className="p-5 bg-[#191919] border-2 border-[rgba(255,255,255,0.14)] shadow-[4px_4px_0px_rgba(179,106,46,0.45)] rounded-sm space-y-2">
              <span className="text-[11px] uppercase tracking-wider text-[#F59E0B] block font-bold">
                01 // Overview
              </span>
              <p className="leading-relaxed font-sans font-light text-[14px]">
                This is a local self-hosted server used for learning, experimentation, and running real production services. The infrastructure provides hands-on experience with system administration, networking, and DevOps practices while serving actual applications to users.
              </p>
            </div>
            <div className="p-5 bg-[#191919] border-2 border-[rgba(255,255,255,0.14)] shadow-[4px_4px_0px_rgba(179,106,46,0.45)] rounded-sm space-y-2">
              <span className="text-[11px] uppercase tracking-wider text-[#F59E0B] block font-bold">
                02 // Networking &amp; Ingress
              </span>
              <p className="leading-relaxed font-sans font-light text-[14px]">
                Services are exposed securely to the internet using Cloudflare Tunnel without opening any inbound ports on the router or firewall. This eliminates the need for port forwarding and provides an additional layer of security through Cloudflare&apos;s edge network.
              </p>
            </div>
            <div className="p-5 bg-[#191919] border-2 border-[rgba(255,255,255,0.14)] shadow-[4px_4px_0px_rgba(179,106,46,0.45)] rounded-sm space-y-2">
              <span className="text-[11px] uppercase tracking-wider text-[#F59E0B] block font-bold">
                03 // Architecture Overview
              </span>
              <p className="leading-relaxed font-sans font-light text-[14px]">
                Cloudflare acts as the public-facing endpoint, routing requests through an encrypted tunnel to the local server. Nginx then handles internal routing to appropriate services based on hostname and path.
              </p>
            </div>
          </div>

          {/* Architecture visualization image & interactive request flow */}
          <div className="bg-[#151515] border-2 border-[#B36A2E]/70 shadow-[6px_6px_0px_#B36A2E] rounded-md overflow-hidden flex flex-col w-full">
            <div className="flex flex-wrap items-center justify-between gap-3 w-full px-6 py-4 border-b border-[rgba(255,255,255,0.1)]">
              <div className="flex items-center gap-3">
                <span className="text-[11px] uppercase tracking-wider text-[#F7F5F1] font-mono font-bold">
                  VISUAL SCHEMATIC OVERVIEW
                </span>
                <ComicSticker rotate={-2} variant="emerald">
                  Live Flow Ready
                </ComicSticker>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleFirePacket}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono font-bold uppercase bg-[#F59E0B] text-[#1C1C1C] border-2 border-[#1C1C1C] rounded-xs hover:brightness-110 transition-all cursor-pointer"
                >
                  <Play className="w-3 h-3" />
                  Fire Test Packet
                </button>
                <button
                  type="button"
                  onClick={() => setCloudInfraImageLight(!cloudInfraImageLight)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.1em] border border-[rgba(255,255,255,0.2)] rounded-xs text-[rgba(255,255,255,0.75)] hover:text-[#F7F5F1] hover:border-[#F59E0B] transition-all duration-200 cursor-pointer"
                >
                  {cloudInfraImageLight ? (
                    <>
                      <Moon className="w-3.5 h-3.5" />
                      Dark
                    </>
                  ) : (
                    <>
                      <Sun className="w-3.5 h-3.5" />
                      Light
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center p-6 bg-transparent gap-6">
              <img
                src={
                  cloudInfraImageLight
                    ? "https://cdn.luckylinux.dev/portfolio-assets/cloud-infrastructure-light.png"
                    : "https://cdn.luckylinux.dev/portfolio-assets/cloud-infrastructure.png"
                }
                alt="Server Infrastructure Architecture Diagram"
                className="w-full max-w-4xl h-auto select-none rounded-xs"
              />

              {/* Interactive Request Flow Hops */}
              <div className="border-t border-[rgba(255,255,255,0.1)] pt-5 w-full flex flex-wrap items-center justify-center gap-2 md:gap-3">
                <span className="text-[11px] text-[rgba(255,255,255,0.5)] font-mono mr-1">
                  Request Path:
                </span>
                {flowHops.map((hop, idx) => {
                  const isHopActive = activeHopIndex === idx
                  return (
                    <React.Fragment key={hop.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setIsTracingFlow(false)
                          setActiveHopIndex(idx)
                        }}
                        className={`relative px-2.5 py-1 rounded-xs border text-[12px] font-mono font-bold transition-all cursor-pointer ${
                          isHopActive
                            ? "bg-[#F59E0B] text-[#1C1C1C] border-[#F59E0B] scale-105 shadow-[2px_2px_0px_#FFFDF8]"
                            : `bg-[#1D1D1D] border-[rgba(255,255,255,0.18)] ${hop.color} hover:border-[#F59E0B]`
                        }`}
                      >
                        <AnimatePresence>
                          {isHopActive && (
                            <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
                              <ComicSfx text={hop.sfx} tone="emerald" />
                            </span>
                          )}
                        </AnimatePresence>
                        {hop.label}
                      </button>
                      {idx < flowHops.length - 1 && (
                        <span className="text-white/35 font-bold">→</span>
                      )}
                    </React.Fragment>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ROUTING & CONFIGS */}
      {activeTab === "routing" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          <div className="lg:col-span-1 space-y-6 text-[rgba(255,255,255,0.72)]">
            <div className="p-5 bg-[#191919] border-2 border-[rgba(255,255,255,0.14)] shadow-[4px_4px_0px_rgba(179,106,46,0.45)] rounded-sm space-y-3">
              <span className="text-[11px] uppercase tracking-wider text-[#F59E0B] block font-bold">
                Networking &amp; Exposure
              </span>
              <p className="leading-relaxed font-sans font-light text-[14.5px]">
                Cloudflare Tunnel (cloudflared) is configured to map multiple subdomains to internal services. The tunnel daemon runs locally and maintains persistent connections to Cloudflare&apos;s edge network, eliminating the need for publicly exposed IP addresses or open inbound ports.
              </p>
              <p className="leading-relaxed font-sans font-light text-[14.5px]">
                Most hostnames terminate at{" "}
                <span className="text-[#F59E0B] font-mono font-bold">
                  localhost:443
                </span>
                , where Nginx handles reverse proxying based on the Host header. Some services connect directly to their specific ports for performance or compatibility reasons.
              </p>
            </div>

            <div className="p-5 bg-[#191919] border-2 border-[rgba(255,255,255,0.14)] shadow-[4px_4px_0px_rgba(179,106,46,0.45)] rounded-sm space-y-2">
              <span className="text-[11px] uppercase tracking-wider text-[#F59E0B] block font-bold">
                Nginx Reverse Proxy
              </span>
              <p className="leading-relaxed font-sans font-light text-[14.5px]">
                Nginx acts as the single entry point for HTTPS traffic from the Cloudflare Tunnel. It routes requests to internal services and applications based on the Host header, enabling multiple services to share the same external port (443).
              </p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            {/* Interactive cloudflared.yml */}
            <div className="bg-[#151515] border-2 border-[#B36A2E]/70 shadow-[5px_5px_0px_#B36A2E] rounded-md p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[rgba(255,255,255,0.1)] mb-4 text-[12px] text-[rgba(255,255,255,0.75)]">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#F7F5F1]">config/cloudflared.yml</span>
                  <ComicSticker rotate={-2} variant="amber">
                    Click a route!
                  </ComicSticker>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" /> SECURE TUNNEL
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy("cf", cloudflaredSnippet)}
                    className="inline-flex items-center gap-1 px-2 py-1 text-[11px] border border-[rgba(255,255,255,0.2)] rounded-xs hover:border-[#F59E0B] cursor-pointer"
                  >
                    {copiedBlock === "cf" ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" /> COPIED!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" /> Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5 text-[13px] font-mono">
                <div className="text-[rgba(255,255,255,0.5)]">ingress:</div>
                {ingressRoutes.map((route) => {
                  const isSelected = selectedHostname === route.hostname
                  return (
                    <button
                      type="button"
                      key={route.hostname}
                      onClick={() => {
                        setSelectedHostname(route.hostname)
                        setPenguinOverride({
                          mood: route.hostname.startsWith("ssh") ? "shield" : "cool",
                          label: route.badge,
                          message: route.tip,
                        })
                      }}
                      className={`w-full text-left px-3 py-1.5 rounded-xs flex flex-wrap items-center justify-between gap-2 transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#F59E0B]/20 border border-[#F59E0B] text-[#F7F5F1]"
                          : "hover:bg-[rgba(255,255,255,0.05)] border border-transparent text-[#F7F5F1]"
                      }`}
                    >
                      <span>
                        <span className="text-[rgba(255,255,255,0.45)]">- hostname: </span>
                        <span className="text-[#F59E0B] font-bold">{route.hostname}</span>
                        <span className="text-[rgba(255,255,255,0.45)]"> → </span>
                        <span className="text-emerald-400">{route.service}</span>
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-xs bg-[#1F1F1F] border border-[rgba(255,255,255,0.15)] text-[rgba(255,255,255,0.8)]">
                        {route.badge}
                      </span>
                    </button>
                  )
                })}
                <div className="px-3 py-1 text-[rgba(255,255,255,0.45)]">
                  - service: http_status:404
                </div>
              </div>
            </div>

            {/* Nginx config excerpt */}
            <div className="bg-[#151515] border-2 border-[rgba(255,255,255,0.18)] shadow-[5px_5px_0px_rgba(255,255,255,0.12)] rounded-md p-6 overflow-x-auto">
              <div className="flex items-center justify-between pb-3 border-b border-[rgba(255,255,255,0.1)] mb-4 text-[12px] text-[rgba(255,255,255,0.75)]">
                <span className="font-bold text-[#F7F5F1]">nginx/conf.d/hardening.conf</span>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5 text-[#F59E0B] font-bold">
                    <Terminal className="w-3.5 h-3.5" /> NGINX ORIGIN
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy("nginx", nginxSnippet)}
                    className="inline-flex items-center gap-1 px-2 py-1 text-[11px] border border-[rgba(255,255,255,0.2)] rounded-xs hover:border-[#F59E0B] cursor-pointer"
                  >
                    {copiedBlock === "nginx" ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" /> COPIED!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" /> Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
              <pre className="text-[13px] text-[#F7F5F1] leading-relaxed">
                {nginxSnippet}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SECURITY & SERVICES */}
      {activeTab === "security" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          <div className="lg:col-span-1 space-y-6 text-[rgba(255,255,255,0.72)]">
            <div className="p-5 bg-[#191919] border-2 border-[rgba(255,255,255,0.14)] shadow-[4px_4px_0px_rgba(16,185,129,0.35)] rounded-sm space-y-2">
              <span className="text-[11px] uppercase tracking-wider text-emerald-400 block font-bold">
                TLS &amp; Certificates
              </span>
              <p className="leading-relaxed font-sans font-light text-[14.5px]">
                Cloudflare CA Origin Certificates secure the connection between Cloudflare and the local server. Public TLS termination occurs at Cloudflare&apos;s edge, with origin certificates securing the tunnel-to-Nginx connection.
              </p>
              <p className="leading-relaxed font-sans font-light text-[14.5px]">
                End-to-end encryption:{" "}
                <span className="text-emerald-400 font-mono text-[12.5px] block mt-1">
                  Browser → Cloudflare (public cert) → Tunnel (encrypted) → Nginx (origin cert) → Services
                </span>
              </p>
            </div>

            <div className="p-5 bg-[#191919] border-2 border-[rgba(255,255,255,0.14)] shadow-[4px_4px_0px_rgba(179,106,46,0.45)] rounded-sm space-y-2">
              <span className="text-[11px] uppercase tracking-wider text-[#F59E0B] block font-bold">
                Services Hosted
              </span>
              <p className="leading-relaxed font-sans font-light text-[14.5px]">
                All services run on a private internal network and are only accessible via the reverse proxy. Direct access to service ports is blocked by the host firewall.
              </p>
              <ul className="space-y-1.5 font-sans font-light text-[14px] text-[rgba(255,255,255,0.85)] mt-2">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
                  <a href="https://nextcloud.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#F59E0B] flex items-center gap-1 transition-colors font-medium">
                    Nextcloud <ExternalLink className="w-3 h-3 text-[rgba(255,255,255,0.4)]" />
                  </a>{" "}
                  - Cloud storage &amp; sync
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
                  <a href="https://n8n.io" target="_blank" rel="noopener noreferrer" className="hover:text-[#F59E0B] flex items-center gap-1 transition-colors font-medium">
                    n8n <ExternalLink className="w-3 h-3 text-[rgba(255,255,255,0.4)]" />
                  </a>{" "}
                  - Workflow automation
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
                  <a href="https://plausible.io" target="_blank" rel="noopener noreferrer" className="hover:text-[#F59E0B] flex items-center gap-1 transition-colors font-medium">
                    Plausible <ExternalLink className="w-3 h-3 text-[rgba(255,255,255,0.4)]" />
                  </a>{" "}
                  - Web analytics
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
                  <a href="https://github.com/coder/code-server" target="_blank" rel="noopener noreferrer" className="hover:text-[#F59E0B] flex items-center gap-1 transition-colors font-medium">
                    Code Server <ExternalLink className="w-3 h-3 text-[rgba(255,255,255,0.4)]" />
                  </a>{" "}
                  - Web-based VS Code
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
                  <strong>Custom Apps</strong> - Backend and frontend services
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#151515] border-2 border-emerald-500/60 shadow-[6px_6px_0px_rgba(16,185,129,0.5)] rounded-md p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <span className="text-[11px] uppercase tracking-wider text-[#F7F5F1] font-bold font-mono">
                  [SECURITY HARDENING MATRIX]
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const all: Record<string, boolean> = {}
                    securityCards.forEach((c) => (all[c.id] = true))
                    setTestedDefenses(all)
                    setPenguinOverride({
                      mood: "shield",
                      label: "All Defenses Active!",
                      message:
                        "All 4 layers verified! Zero open ports, UFW active, Docker sandboxed, TLS 1.3 enforced.",
                    })
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono font-bold uppercase bg-emerald-400 text-[#1C1C1C] border-2 border-[#1C1C1C] rounded-xs hover:brightness-110 transition-all cursor-pointer"
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  Test All Defenses
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {securityCards.map((card) => {
                  const isTested = !!testedDefenses[card.id]
                  return (
                    <motion.button
                      type="button"
                      key={card.id}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setTestedDefenses((prev) => ({ ...prev, [card.id]: true }))
                        setPenguinOverride({
                          mood: "shield",
                          label: card.title,
                          message: card.tip,
                        })
                      }}
                      className={`relative text-left p-5 border-2 rounded-sm space-y-2 transition-all cursor-pointer ${
                        isTested
                          ? "bg-[#19241F] border-emerald-400 shadow-[4px_4px_0px_#10B981]"
                          : "bg-[#191919] border-[rgba(255,255,255,0.16)] hover:border-emerald-400"
                      }`}
                    >
                      <AnimatePresence>
                        {isTested && (
                          <div className="absolute -top-3 right-3">
                            <ComicSfx text={card.stamp} tone="emerald" />
                          </div>
                        )}
                      </AnimatePresence>
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        <h5 className="text-[14px] font-sans font-semibold text-[#F7F5F1]">
                          {card.title}
                        </h5>
                      </div>
                      <p className="text-[13px] font-sans font-light text-[rgba(255,255,255,0.68)] leading-relaxed">
                        {card.desc}
                      </p>
                    </motion.button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: WHY SELF-HOST? */}
      {activeTab === "why-self-host" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {[
            {
              title: "Complete Infrastructure Control",
              sticker: "FULL ROOT",
              desc: "Total ownership of the technology stack—from hardware configuration to the virtualized application layer—enabling custom networking parameters, custom resource limits, and unlimited scaling without platform constraints.",
            },
            {
              title: "Privacy by Design",
              sticker: "ZERO TRACKERS",
              desc: "Zero third-party data crawling, tracking cookies, or metadata collection. Complete data sovereignty over configuration lists, analytics histories, database dumps, and developer logs.",
            },
            {
              title: "Engineering at Scale",
              sticker: "REAL METAL",
              desc: "Hands-on experience managing production-grade infrastructure, learning containerized deployment pipelines, handling hardware telemetry, troubleshooting system limits, and managing Nginx web gateways.",
            },
            {
              title: "Production-Ready Systems",
              sticker: "24/7 UPTIME",
              desc: "Real-world infrastructure serving live workloads and processing actual payloads. Every application is optimized for continuous uptime, hardware limits, and secure web availability.",
            },
          ].map((item, idx) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -3, rotate: idx % 2 === 0 ? -0.5 : 0.5 }}
              className="p-6 md:p-8 bg-[#191919] border-2 border-[#B36A2E]/70 shadow-[5px_5px_0px_#B36A2E] rounded-md flex flex-col justify-between space-y-4 font-mono text-[14px]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[#F59E0B] text-[12px] tracking-wider uppercase font-bold">
                    Pillar [0{idx + 1}]
                  </span>
                  <ComicSticker rotate={idx % 2 === 0 ? 3 : -3} variant="amber">
                    {item.sticker}
                  </ComicSticker>
                </div>
                <h4 className="text-xl text-[#F7F5F1] font-serif font-normal">
                  {item.title}
                </h4>
                <p className="text-[14px] font-sans font-light text-[rgba(255,255,255,0.72)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
