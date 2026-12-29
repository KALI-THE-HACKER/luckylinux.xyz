"use client"

import React from "react"
import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Award
} from "lucide-react"

import { Navbar } from "@/components/editorial/Navbar"
import { Hero } from "@/components/editorial/Hero"
import { Section } from "@/components/editorial/Section"
import { SectionHeading } from "@/components/editorial/SectionHeading"
import { ProjectCard } from "@/components/editorial/ProjectCard"
import { ClientWorkCard } from "@/components/editorial/ClientWorkCard"
import { SelfHostedInfrastructure } from "@/components/editorial/SelfHostedInfrastructure"
import { SystemsLab } from "@/components/editorial/SystemsLab"
import { Timeline } from "@/components/editorial/Timeline"
import { Footer } from "@/components/editorial/Footer"
import { Container } from "@/components/editorial/Container"
import { AnimatedText } from "@/components/editorial/AnimatedText"
import { BlogToast } from "@/components/editorial/BlogToast"
import { IdeasArchiveClient } from "@/components/editorial/IdeasArchiveClient"

export default function HomeClient() {
  const projects = [
    {
      name: "OpportuneAI",
      description: "An AI-powered job discovery and application copilot that aggregates opportunities from multiple job platforms and transforms unstructured listings into structured, searchable data. It combines large language models with an intelligent background worker pipeline to recommend the most relevant opportunities based on a candidate's resume, skills, and preferences.",
      tags: ["FastAPI", "LangChain", "LangGraph", "PostgreSQL", "Playwright", "Redis", "RQ", "Gemini", "OpenRouter"],
      liveUrl: "https://opportuneai.luckylinux.dev",
      githubUrl: "https://github.com/KALI-THE-HACKER/OpportuneAI",
      outcome: "Architected a modular AI-powered job aggregation platform featuring provider-based ingestion, content-hash deduplication, asynchronous processing with Redis Queue, and resume-aware job ranking.",
      imageUrl: "https://cdn.luckylinux.dev/opportuneai-assets/saas-video.mp4",
      mediaItems: [
        {
          url: "https://cdn.luckylinux.dev/opportuneai-assets/saas-video.mp4",
          caption: "Product Demo"
        }
      ],
      status: "Under Development"
    },
    {
      name: "Railsplit",
      description: "An intelligent transit engine designed to solve the Indian Railways waitlist dilemma. By parsing journey maps, identifying efficient intermediate junctions, and analyzing availability datasets, it helps travelers find confirmed tickets via split-booking legs.",
      tags: ["ReactJS", "FastAPI", "Docker", "Redis", "SSE", "Playwright"],
      liveUrl: "https://railsplit.luckylinux.dev",
      githubUrl: "https://github.com/KALI-THE-HACKER/Railsplit",
      outcome: "Designed a custom search-space pruning algorithm using ellipse-constrained station selection for fast split-route optimization.",
      imageUrl: "https://cdn.luckylinux.dev/portfolio-assets/railsplit-mockup.png",
      images: [
        "https://cdn.luckylinux.dev/portfolio-assets/railsplit-mockup.png",
        "https://cdn.luckylinux.dev/portfolio-assets/railsplit-backend-logic-chart.png"
      ]
    },
    {
      name: "ChronoCare",
      description: "A health management platform featuring a clickable 3D human body mapper mapping medical history and timeline. It integrates an Agentic RAG chat assistant to resolve patient queries securely based on localized medical records.",
      tags: ["ReactJS", "TailwindCSS", "FastAPI", "ChromaDB", "MySQL", "Agentic AI"],
      githubUrl: "https://github.com/KALI-THE-HACKER/chronocare",
      outcome: "Built an interactive 3D human body mapper synced with relational schemas, integrated with a vector database RAG search pipeline.",
      imageUrl: "https://cdn.luckylinux.dev/portfolio-assets/chronocare-mockup.webm"
    },
    {
      name: "SysSight",
      description: "A robust, real-time system monitoring platform designed to track and visualize system metrics across multiple hosts. It aggregates performance diagnostics (CPU, Memory, Disk, Network) via lightweight Python agents, streams telemetry via WebSockets, and manages Redis-cached process details with threshold-based email alerts.",
      tags: ["React", "FastAPI", "WebSockets", "Redis", "MySQL", "psutil"],
      githubUrl: "https://github.com/KALI-THE-HACKER/SysSight",
      outcome: "Built a real-time multi-host system monitoring platform with live metrics, process tracking, and WebSocket-based dashboards.",
      imageUrl: "https://drive.google.com/file/d/1ov2ELtmHcK2qYQLUp7gR4b1L-HhqLdUv/preview"
    },
    {
      name: "Server Dashboard",
      description: "A custom hosting controller built for single-host environment orchestration. Provides real-time CPU/RAM telemetry, active service controls, and authenticated terminal shells exposed securely through custom WebSocket tunnels.",
      tags: ["WebSockets", "FastAPI", "Psutil", "React", "JWT", "Systems"],
      githubUrl: "https://github.com/KALI-THE-HACKER/server-dashboard",
      outcome: "Eliminated public SSH exposures by establishing a token-authenticated web based terminal connection directly integrated with Host Process isolation. So that I can control my server from anywhere any device.",
      imageUrl: "https://cdn.luckylinux.dev/portfolio-assets/dashboard-mockup.png",
      videoUrlDesktop: "https://cdn.luckylinux.dev/portfolio-assets/server-dash-desktop-demo.mp4",
      videoUrlMobile: "https://cdn.luckylinux.dev/portfolio-assets/server-dash-mobile-demo.mp4"
    }
  ]

  const otherProjects = [
    {
      name: "Network.K",
      type: "Mobile Application",
      description: "A campus social networking app designed for NITK students. It helps users connect with peers, share resources, collaborate on projects, and stay updated with college events.",
      tags: ["Flutter", "SQLite", "REST API", "Provider"],
      link: "https://github.com/KALI-THE-HACKER/NetworkK"
    },
    {
      name: "CTFd Docker Challenges",
      type: "Open Source Contribution",
      description: "Contributed to an open-source CTFd Docker challenges plugin, improving container-based challenge deployment.",
      tags: ["Docker", "CTFd", "Security", "Python"],
      link: "https://github.com/KALI-THE-HACKER/CTFd-docker-plugin"
    },
    {
      name: "Alarmmate",
      type: "Mobile Application",
      description: "A lightweight, robust Android alarm scheduler built with Flutter. Provides multiple alarm presets, highly accurate scheduling algorithms, and reliable wake-up alerts.",
      tags: ["Flutter", "Hive DB", "Provider", "Dart SDK"],
      link: "https://github.com/KALI-THE-HACKER/Alarmmate"
    },
    {
      name: "Ultimate Alarm Clock",
      type: "Open Source Contribution",
      description: "Contributed a randomized ringtone selection feature to the Ultimate Alarm Clock project under the CCExtractor open-source organization.",
      tags: ["Flutter", "Git", "Open Source", "CCExtractor"],
      link: "https://github.com/CCExtractor/ultimate_alarm_clock/pull/642"
    },
    {
      name: "XpenseX",
      type: "Web Application",
      description: "A personal finance dashboard mapping transaction histories, budgets, and savings goals. Built with Docker orchestration, Nginx gateways, and Azure Cloud hosting.",
      tags: ["CI/CD", "Nginx", "Azure", "Docker", "FastAPI", "React"],
      link: "https://github.com/KALI-THE-HACKER/xpensex"
    }
  ]

  const timelineItems = [
    {
      organization: "National Institute of Technology Karnataka, Surathkal",
      role: "B.Tech in Computational & Data Science",
      duration: "August 2024 — April 2028",
      description: "Focusing on Computational Mathematics, Data Structures, Algorithms, Machine Learning, and Systems Engineering.",
      achievements: [
        "Studying core theoretical and practical computer science, advanced algebra, database management, and network models.",
        "Applying academic systems theory to hands-on lab environments and container orchestration platforms."
      ]
    },
    {
      organization: "Katha AI",
      role: "Project Associate",
      duration: "Jan 2026 — Present",
      description: <>Industry Project under <Link href="https://cse.nitk.ac.in/faculty/mohit-p-tahiliani" target="_blank" className="inline-flex items-center gap-1 hover:text-[#B36A2E] underline transition-colors">Prof. Mohit P. Tahiliani<ExternalLink className="w-3.5 h-3.5 text-[#B36A2E] shrink-0" /></Link>, CSE Department, NITK</>,
      achievements: [
        <>Architected <span className="font-medium text-[#2E2C2A]">Django REST</span> + <span className="font-medium text-[#2E2C2A]">React</span> services with a model spanning <span className="font-medium text-[#2E2C2A]">20+ entities</span>, backed by <span className="font-medium text-[#2E2C2A]">PostgreSQL</span>.</>,
        <>Engineered production-grade media infrastructure using <span className="font-medium text-[#2E2C2A]">Cloudflare R2</span>, implementing dual-bucket isolation, environment-driven <span className="font-medium text-[#2E2C2A]">django-storages</span> routing, CDN delivery, and pre-signed URL access for protected assets.</>
      ]
    },
    {
      organization: "SadServers",
      role: "Technical Contributor / Scenario Contributor (Paid)",
      duration: "July 2026 — August 2026",
      description: <>Contributed two hands-on Linux troubleshooting scenarios to <Link href="https://sadservers.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#B36A2E] underline transition-colors">SadServers<ExternalLink className="w-3.5 h-3.5 text-[#B36A2E] shrink-0" /></Link>, working directly with the platform&apos;s founder, Fernando.</>,
      achievements: [
        <>Designed and developed two practical, hands-on Linux troubleshooting challenges focused on real-world debugging and system administration — both accepted and published on the platform.</>,
        <>Scenario 1: <Link href="https://sadservers.com/scenario/nairn" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-[#2E2C2A] hover:text-[#B36A2E] underline transition-colors">Nairn — Phantom Gitea Deploy<ExternalLink className="w-3.5 h-3.5 text-[#B36A2E] shrink-0" /></Link></>,
        <>Scenario 2: <Link href="https://sadservers.com/scenario/vienna" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-[#2E2C2A] hover:text-[#B36A2E] underline transition-colors">Vienna — The Vanishing Process<ExternalLink className="w-3.5 h-3.5 text-[#B36A2E] shrink-0" /></Link></>
      ]
    },
    {
      organization: "Web Enthusiasts’ Club, NITK",
      role: "Systems SIG Secretary",
      duration: "Sep 2025 — Present",
      description: "Managing campus systems infrastructure, orchestrating CTF competitions, and leading SIG workflows.",
      achievements: [
        <>Promoted from <span className="font-medium text-[#2E2C2A]">Systems SIG Executive</span> (Sep 2025–Mar 2026) to <span className="font-medium text-[#2E2C2A]">Systems SIG Secretary</span> (Apr 2026–Present).</>,
        <>Designed and managed the infrastructure for <span className="font-medium text-[#2E2C2A]">WECCTF</span>, serving <span className="font-medium text-[#2E2C2A]">400+ participants</span> using <span className="font-medium text-[#2E2C2A]">CTFd</span> with support for static and <span className="font-medium text-[#2E2C2A]">10+ Docker-based</span> challenges.</>,
        <>Architected a <span className="font-medium text-[#2E2C2A]">hybrid deployment</span> by combining institutional servers with a <span className="font-medium text-[#2E2C2A]">remote Azure Docker Engine</span>, enabling scalable containerized challenge hosting.</>,
        <>Built the <span className="font-medium text-[#2E2C2A]">WECCTF Archive</span> with challenge write-ups and solutions.</>,
        <>Contributed to the open-source <span className="font-medium text-[#2E2C2A]">CTFd Docker Challenges Plugin</span>.</>
      ]
    },
    {
      organization: "180 Degrees Consulting, NITK",
      role: "Developer",
      duration: "Sep 2025 — Present",
      description: "Building and deploying full-stack web applications for real-world clients.",
      achievements: [
        <>Built an <span className="font-medium text-[#2E2C2A]">AI-powered analytics dashboard</span> for an EdTech client, translating business requirements into performance analytics, advanced filtering, LLM-powered insights, and interactive visualizations.</>,
        <>Integrated <span className="font-medium text-[#2E2C2A]">Cloudflare Workers</span> and <span className="font-medium text-[#2E2C2A]">LiveKit Agent</span> to support scalable AI workflows and prod deployment</>
      ]
    }
  ]

  const navFinCapsClientWork = {
    client: "NavFinCaps",
    role: "Freelance Full-stack Web Developer",
    duration: "2026 — Present",
    engagement: "Paid Client Project",
    status: "Live & Maintained",
    websiteUrl: "https://navfincaps.com",
    websiteDomain: "navfincaps.com",
    screenshotUrl: "https://cdn.luckylinux.dev/portfolio-assets/navfincaps-screenshot.png",
    description:
      "Designed and developed the NavFinCaps website as a paid client engagement, delivering a production-ready web application. Currently responsible for ongoing website maintenance, updates, and technical support.",
    highlights: [
      "Delivered a production website for a real-world client.",
      "Worked with a modern React and TypeScript stack.",
      "Implemented backend functionality using Cloudflare Workers and Hono.",
      "Used Neon PostgreSQL with Drizzle ORM for data persistence.",
      "Set up deployment and CI/CD workflows.",
      "Integrated third-party services including 2Factor for SMS, Zoho for business email and application mail delivery, and an AI chatbot for customer support.",
      "Continuing to maintain and support the live website."
    ],
    techStack: [
      {
        label: "Frontend",
        items: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "React Router", "TanStack Query", "Zod"]
      },
      {
        label: "Backend",
        items: ["Cloudflare Workers", "Hono", "Neon PostgreSQL", "Drizzle ORM", "AI Chatbot"]
      },
      {
        label: "Infrastructure & Tooling",
        items: ["Cloudflare CDN", "Cloudflare Turnstile", "GitHub Actions (CI/CD)", "2Factor", "Zoho Mail"]
      }
    ]
  }

  const expertise = [
    {
      category: "Programming Languages",
      items: [
        "Python",
        "C++",
        "Rust",
        "TypeScript",
        "JavaScript",
        "SQL"
      ]
    },
    {
      category: "Systems & DevOps",
      items: [
        "Docker",
        "GitHub Actions",
        "CI/CD",
        "Jenkins, Gitea",
        "Azure, AWS",
        "Cloudflare",
        "Nginx",
        "System Design",
      ]
    },
    {
      category: "Backend",
      items: [
        "FastAPI",
        "Django",
        "SQLAlchemy",
        "REST APIs",
        "Redis",
        "webSockets",
        "WebRTC",
        "Server-Sent Events"
      ]
    },
    {
      category: "AI",
      items: [
        "LangGraph",
        "LangChain",
        "RAG",
        "AI Agents",
        "Gemini API"
      ]
    },
    {
      category: "Databases",
      items: [
        "PostgreSQL",
        "MySQL",
        "Supabase",
        "SQLite"
      ]
    },
    {
      category: "Frontend",
      items: [
        "React",
        "Vite",
        "Tailwind CSS",
        "Flutter",
        "Firebase"
      ]
    },
    {
      category: "Developer Tools",
      items: [
        "Git",
        "GitLab",
        "Playwright",
        "Postman",
      ]
    },
    {
      category: "Hacking Tools",
      tagline: "tried learning when I was 16yo 😅",
      items: [
        "Burp Suite",
        "Metasploit",
        "Aircrack-ng",
        "John the Ripper",
        "Ghidra",
        "Hydra",
        "Wireshark",
        "Ettercap",
        "SQLmap",
        "Nmap",
        "and a lot more..."
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#F9F7F3] text-[#1C1C1C] flex flex-col font-sans selection:bg-[#B36A2E]/10 selection:text-[#B36A2E] theme-transition">
      <Navbar />

      <main className="flex-1">
        {/* Cinematic Hero */}
        <Hero />

        {/* About Section */}
        <Section id="about">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left: Tagline, Overview, Buttons */}
              <div className="lg:col-span-7 space-y-8 animate-fade-in">
                <div className="space-y-3">
                  <span className="text-[12px] uppercase font-mono tracking-widest text-[#B36A2E] font-semibold">
                    Overview
                  </span>
                  <h2 className="text-4xl md:text-5xl text-[#1C1C1C] font-normal font-serif leading-tight">
                    Building software, infrastructure, and everything in between.
                  </h2>
                </div>

                <div className="text-[16px] md:text-[17px] text-[#66635F] font-light leading-relaxed space-y-6">
                  <p>
                    I'm a Data Science student at NITK Surathkal with a strong interest in backend engineering, distributed systems, and cloud infrastructure. I build AI-powered applications, developer tools, and scalable backend services while exploring the technologies that power them.
                  </p>
                  <p>
                    Alongside my projects, I maintain a self-hosted infrastructure where I experiment with Linux, Docker, networking, reverse proxies, databases, and automation. I pay <strong className="font-semibold text-[#1C1C1C]">$0 to cloud providers</strong> by self-hosting my web development applications and usefull open source softwares on my own server, with <strong className="font-semibold text-[#1C1C1C]">15+ applications</strong> currently running inside <strong className="font-semibold text-[#1C1C1C]">Docker containers</strong> across my infrastructure — backed by <strong className="font-semibold text-[#1C1C1C]">35+ CNAME entries in my DNS</strong> pointing to services and tools I use regularly. This website documents my work, technical explorations, open-source contributions, and the systems I continue to build and improve.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-4">
                  <Link
                    href="#projects"
                    className="inline-flex items-center justify-center px-6 py-3 bg-[#1C1C1C] text-[#F9F7F3] rounded-md hover:bg-[#2c2c2c] transition-all hover:scale-[1.02] active:scale-[0.98] duration-200 shadow-xs text-[15px] font-medium"
                  >
                    View selected work
                  </Link>
                  <Link
                    href="#infrastructure"
                    className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#1C1C1C] hover:text-[#B36A2E] transition-colors group"
                  >
                    Explore systems
                    <span className="group-hover:translate-x-1 transition-transform duration-200 font-mono">→</span>
                  </Link>
                  <a
                    href="https://blog.luckylinux.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#1C1C1C] hover:text-[#B36A2E] transition-colors group"
                  >
                    Read my blog
                    <ArrowUpRight className="w-4 h-4 text-[#B36A2E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                  </a>
                </div>
              </div>

              {/* Right: Profile Image */}
              <div className="lg:col-span-5 flex justify-center animate-fade-in">
                <div className="relative w-full max-w-[340px] aspect-square rounded-md overflow-hidden border border-[rgba(0,0,0,0.08)] bg-[#F6F3ED] shadow-xs">
                  <img
                    src="https://cdn.luckylinux.dev/portfolio-assets/profile_img.png"
                    alt="Luckylinux's Profile"
                    className="w-full h-full object-cover select-none"
                  />
                </div>
              </div>
            </div>
          </Container>
        </Section>

        {/* Experience Timeline Section */}
        <Section id="experience">
          <Container>
            <SectionHeading
              title="Experience & Education"
              subtitle="The experiences that shaped my skills and perspective."
            />
            <Timeline items={timelineItems} />

            {/* Client Work Subsection */}
            <div className="mt-20 pt-16 border-t border-[rgba(0,0,0,0.08)] space-y-10">
              <div className="space-y-2 max-w-2xl">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#B36A2E] font-semibold block">
                  Freelance &amp; Client Experience
                </span>
                <h3 className="text-3xl md:text-4xl text-[#1C1C1C] font-serif font-normal tracking-tight">
                  Selected Client Work
                </h3>
                <p className="text-[16px] md:text-[17px] text-[#66635F] font-light leading-relaxed">
                  Independent production web engineering delivered for external clients.
                </p>
              </div>
              <ClientWorkCard {...navFinCapsClientWork} />
            </div>
          </Container>
        </Section>

        {/* Selected Work */}
        <Section id="projects" background="dark" className="py-32 md:py-48 border-t border-b">
          <Container>
            <SectionHeading
              title="Selected Work"
              subtitle="A collection of projects built to solve real problems through thoughtful engineering."
            />
            <div className="space-y-12">
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.name}
                  name={project.name}
                  description={project.description}
                  tags={project.tags}
                  liveUrl={project.liveUrl}
                  githubUrl={project.githubUrl}
                  outcome={project.outcome}
                  imageUrl={project.imageUrl}
                  index={index}
                  status={project.status}
                  images={project.images}
                  videoUrlDesktop={(project as any).videoUrlDesktop}
                  videoUrlMobile={(project as any).videoUrlMobile}
                  mediaItems={(project as any).mediaItems}
                />
              ))}
            </div>

            {/* Grid for additional projects */}
            <div className="mt-24 pt-16 border-t border-[rgba(255,255,255,0.08)]">
              <SectionHeading
                title="Additional Projects & Contributions"
                subtitle="Other software applications, mobile utility projects, and contributions to open source repositories."
                className="mb-12 animate-fade-in"
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {otherProjects.map((proj, idx) => (
                  <AnimatedText
                    key={proj.name}
                    delay={0.1 * idx}
                    y={10}
                    className="flex flex-col justify-between p-6 bg-[#151515] border border-[rgba(255,255,255,0.06)] rounded-xs space-y-4 hover:border-[rgba(255,255,255,0.12)] transition-all duration-200"
                  >
                    <div className="space-y-3">
                      <span className="text-[10px] uppercase font-mono tracking-widest text-[#B36A2E] block font-medium">
                        {proj.type}
                      </span>
                      <h4 className="text-xl text-[#F7F5F1] font-serif font-normal">
                        {proj.name}
                      </h4>
                      <p className="text-[14px] text-[rgba(255,255,255,0.68)] leading-relaxed font-light">
                        {proj.description}
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-[rgba(255,255,255,0.06)] flex flex-col justify-end">
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {proj.tags.map(t => (
                          <span key={t} className="px-1.5 py-0.5 text-[10px] font-mono text-[rgba(255,255,255,0.68)] bg-[#151515] rounded-xs border border-[rgba(255,255,255,0.04)]">
                            {t}
                          </span>
                        ))}
                      </div>

                      {proj.link && (
                        <Link
                          href={proj.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[12px] font-mono text-[#F7F5F1] hover:text-[#B36A2E] transition-colors border-b border-[#F7F5F1] hover:border-[#B36A2E] pb-0.5 w-fit"
                        >
                          View Repository
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      )}
                    </div>
                  </AnimatedText>
                ))}
              </div>
            </div>

          </Container>
        </Section>

        {/* Project Ideas Archive Section */}
        <Section id="ideas" background="secondary" className="border-b border-[rgba(0,0,0,0.08)]">
          <Container>
            <SectionHeading
              title="Project Ideas Archive"
              subtitle="Ideas I want to build or am exploring. Use them freely, collaborate with me, or contribute your own with your name credited."
              className="mb-12"
            />
            <IdeasArchiveClient />
          </Container>
        </Section>

        {/* Self-Hosted Infrastructure Showcase */}
        <Section id="infrastructure">
          <Container>
            <SectionHeading
              title="Self-Hosted Infrastructure"
              subtitle="Building and maintaining my own infrastructure to host applications, services, and development environments."
            />
            <SelfHostedInfrastructure />
          </Container>
        </Section>

        {/* Systems Lab (Self-Hosted Documentation) */}
        <Section id="systems-lab" background="dark" className="font-mono text-[14px] py-32 md:py-48">
          <Container>
            <SectionHeading
              title="Systems Lab"
              subtitle="Detailed architectural documentation and configuration mappings of my self-hosted server environment."
            />
            <SystemsLab />
          </Container>
        </Section>

        {/* Certifications & Achievements Section */}
        <Section id="achievements" background="secondary">
          <Container>
            <SectionHeading
              title="Certifications & Achievements"
              subtitle="Verified technical proficiency, competitive milestones, and engineering recognitions."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 text-[15px] md:text-[16px] text-[#66635F] leading-relaxed font-light">
              <AnimatedText delay={0.1} className="space-y-4 p-6 bg-[#F9F7F3] border border-[rgba(0,0,0,0.06)] rounded-sm relative">
                <Link
                  href="https://www.linkedin.com/in/luckylinux/details/honors/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-4 right-4 text-[#B36A2E]/60 hover:text-[#B36A2E] transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </Link>
                <span className="font-mono text-[#B36A2E] text-[12px] tracking-wider uppercase block">
                  Hackathons
                </span>
                <h4 className="text-xl text-[#1C1C1C] font-serif font-normal">
                  Engineer&apos;s Day Hackathon
                </h4>
                <div className="flex items-start gap-2 text-[14px] md:text-[15px]">
                  <span className="shrink-0 text-base">🥈</span>
                  <span>
                    Secured <span className="font-medium text-[#2E2C2A]">2nd Place</span> among <span className="font-medium text-[#2E2C2A]">40+ teams</span> at the Engineer&apos;s Day <span className="font-medium text-[#2E2C2A]">Hackathon</span> with an <span className="font-medium text-[#2E2C2A]">AI-powered healthcare platform</span>.
                  </span>
                </div>
              </AnimatedText>

              <AnimatedText delay={0.2} className="space-y-4 p-6 bg-[#F9F7F3] border border-[rgba(0,0,0,0.06)] rounded-sm relative">
                <Link
                  href="https://www.linkedin.com/in/luckylinux/details/honors/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-4 right-4 text-[#B36A2E]/60 hover:text-[#B36A2E] transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </Link>
                <span className="font-mono text-[#B36A2E] text-[12px] tracking-wider uppercase block">
                  Cybersecurity Events
                </span>
                <h4 className="text-xl text-[#1C1C1C] font-serif font-normal">
                  Capture The Flag (CTF) Competitions
                </h4>
                <div className="space-y-2 text-[14px] md:text-[15px]">
                  <div className="flex items-start gap-2">
                    <span className="shrink-0 text-base">🏆</span>
                    <span>
                      <strong className="font-medium text-[#2E2C2A]">1st Place</strong> – Sherlocked CTF (IET NITK), 250+ participants
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="shrink-0 text-base">🥉</span>
                    <span>
                      <strong className="font-medium text-[#2E2C2A]">3rd Place</strong> – Incub8 CTF (E-Cell NITK), 450+ participants
                    </span>
                  </div>
                </div>
              </AnimatedText>
            </div>

            {/* SadServers Advanced Certificate — Distinct Certificate Card */}
            <AnimatedText delay={0.25} className="mt-8 md:mt-12">
              <a
                href="https://sadservers.com/u/Luckylinux/"
                target="_blank"
                rel="noopener noreferrer"
                className="group block p-6 md:p-8 bg-[#F9F7F3] border border-[rgba(0,0,0,0.08)] hover:border-[#B36A2E]/60 rounded-sm transition-all duration-200 relative overflow-hidden"
                aria-label="View SadServers Advanced Level Certificate on Luckylinux's SadServers profile"
              >
                <div className="border border-dashed border-[rgba(0,0,0,0.09)] rounded-xs p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-3 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xs bg-[#F6F3ED] border border-[rgba(179,106,46,0.25)] font-mono text-[11px] uppercase tracking-widest text-[#B36A2E] font-semibold">
                        <Award className="w-3.5 h-3.5" />
                        Certificate · 2026
                      </span>
                      <span className="font-mono text-[12px] uppercase tracking-wider text-[#66635F]">
                        SadServers
                      </span>
                    </div>

                    <h3 className="text-2xl md:text-3xl text-[#1C1C1C] font-serif font-normal group-hover:text-[#B36A2E] transition-colors">
                      SadServers — Advanced Level Certificate
                    </h3>

                    <p className="text-[14px] md:text-[15px] text-[#66635F] font-light leading-relaxed">
                      Earned the Advanced-level SadServers certificate, demonstrating practical Linux troubleshooting, system administration, and debugging skills through hands-on challenges.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[13px] text-[#1C1C1C] group-hover:text-[#B36A2E] transition-colors shrink-0 border-b border-[#1C1C1C] group-hover:border-[#B36A2E] pb-0.5 w-fit">
                    <span>View SadServers Profile</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                </div>
              </a>
            </AnimatedText>
          </Container>
        </Section>

        {/* Technical Expertise Section */}
        <Section id="expertise">
          <Container>
            <SectionHeading
              title="Technical Expertise"
              subtitle="Tools and technologies behind the products I engineer."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
              {expertise.map((group, index) => (
                <AnimatedText
                  key={group.category}
                  delay={0.1 * index}
                  y={10}
                  className="space-y-4"
                >
                  <h3 className="font-serif text-2xl text-[#1C1C1C] border-b border-[rgba(0,0,0,0.08)] pb-2 font-normal">
                    {group.category}
                    {group.tagline && (
                      <span className="block text-[12px] font-sans font-light text-[#66635F] italic mt-1 leading-normal font-normal">
                        {group.tagline}
                      </span>
                    )}
                  </h3>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li key={item} className="text-[14px] font-mono text-[#66635F] flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B36A2E]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </AnimatedText>
              ))}
            </div>
          </Container>
        </Section>

        {/* Contact Section */}
        <Section id="contact">
          <Container className="text-center space-y-12 py-12">
            <div className="space-y-6">
              <AnimatedText delay={0.1} className="text-4xl md:text-6xl text-[#1C1C1C]">
                Let&apos;s build something meaningful.
              </AnimatedText>
              <AnimatedText delay={0.2} className="text-[18px] md:text-[20px] text-[#66635F] font-light max-w-xl mx-auto">
                Seeking opportunities in Systems Architecture, Cloud Infrastructure, and Backend Engineering.
              </AnimatedText>
            </div>

            <AnimatedText delay={0.3} className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a
                href="mailto:admin@luckylinux.dev"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1C1C1C] text-[#F9F7F3] rounded-md hover:bg-[#2c2c2c] transition-all hover:scale-[1.02] active:scale-[0.98] duration-200"
              >
                <Mail className="w-4 h-4" />
                admin@luckylinux.dev
              </a>
              <a
                href="https://linkedin.com/in/luckylinux"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-[#1C1C1C] border border-[rgba(0,0,0,0.12)] rounded-md hover:bg-[#F6F3ED] transition-all hover:scale-[1.02] active:scale-[0.98] duration-200"
              >
                <Linkedin className="w-4 h-4 text-[#66635F]" />
                Connect on LinkedIn
              </a>
            </AnimatedText>
          </Container>
        </Section>
      </main>

      <Footer />
      <BlogToast />
    </div>
  )
}
