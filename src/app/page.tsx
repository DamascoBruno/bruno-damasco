import React from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  FileText,
  MapPin,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { TechStackTabs } from "@/components/TechStackTabs";
import { Reveal } from "@/components/Reveal";

const COMMITMENT_ICONS: Record<string, React.ReactNode> = {
  shield: <ShieldCheck className="w-6 h-6" />,
  cpu: <Cpu className="w-6 h-6" />,
  terminal: <Terminal className="w-6 h-6" />,
};

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const arch = PROFILE.featuredArchitecture;

  return (
    <div>
      {/* BAND 1: HERO SECTION (White Halftone Framed) */}
      <section className="relative bg-halftone-light border-b-[4px] border-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="relative bg-white/95 border-[3px] border-black brutal-shadow p-6 sm:p-10 lg:p-14">
            {/* Left Vertical Scroll Cue */}
            <a
              href="#projetos-ativos"
              className="hidden xl:flex flex-col items-center gap-3 absolute left-3.5 top-1/2 -translate-y-1/2 text-black hover:text-crimson-600 transition-colors"
            >
              <span
                className="font-mono text-[10px] uppercase tracking-[0.28em] font-bold whitespace-nowrap"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                Explorar Projetos
              </span>
              <span className="w-[2px] h-12 bg-black" />
              <ArrowDown className="w-3.5 h-3.5" />
            </a>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center xl:pl-10">
              {/* Left Text Block */}
              <div className="lg:col-span-7 space-y-6">
                {/* Skewed Role Badge */}
                <div className="inline-block bg-black text-white px-4 py-1.5 -skew-x-12 brutal-shadow-sm">
                  <span className="inline-block skew-x-12 font-mono text-xs font-bold uppercase tracking-[0.22em]">
                    {PROFILE.roleBadge}
                  </span>
                </div>

                {/* Split Solid + Outlined Display Name */}
                <h1 className="font-bebas italic leading-[0.86] tracking-wide">
                  <span className="block text-6xl sm:text-8xl lg:text-[7.2rem] text-black">
                    {PROFILE.firstName}
                  </span>
                  <span className="block text-6xl sm:text-8xl lg:text-[7.2rem] text-stroke-black">
                    {PROFILE.lastName}
                  </span>
                </h1>

                {/* Bio */}
                <p className="font-sans text-base sm:text-lg text-neutral-800 max-w-2xl leading-relaxed font-medium">
                  {PROFILE.tagline}
                </p>

                {/* 4 Stat / Focus Pills */}
                <div className="flex flex-wrap gap-2.5 pt-1">
                  {PROFILE.heroStats.map((stat, idx) => (
                    <span
                      key={stat}
                      className={`font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.15em] px-3 py-1.5 border-2 border-black ${
                        idx === 0
                          ? "bg-black text-white"
                          : "bg-neutral-100 text-black"
                      }`}
                    >
                      {stat}
                    </span>
                  ))}
                </div>

                {/* Location + CTAs */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                  <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-neutral-700 font-semibold">
                    <MapPin className="w-4 h-4 text-crimson-600 shrink-0" />
                    <span>{PROFILE.location}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href="/projects"
                      className="inline-flex items-center gap-2 bg-black text-white border-2 border-black px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.2em] brutal-shadow-sm hover:bg-crimson-600 hover:border-crimson-600 transition-colors"
                    >
                      <span>VER PROJETOS</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <a
                      href={PROFILE.resumePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-white text-black border-2 border-black px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.18em] hover:bg-neutral-100 transition-colors"
                    >
                      <FileText className="w-4 h-4 text-crimson-600" />
                      <span>CV (PT)</span>
                    </a>
                    <a
                      href={PROFILE.resumeEnPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-white text-black border-2 border-black px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.18em] hover:bg-neutral-100 transition-colors"
                    >
                      <FileText className="w-4 h-4 text-black" />
                      <span>RESUME (EN)</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Python / AI System Spec Card + Sumi-e Ink Splash */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[380px] aspect-square flex items-center justify-center">
                  {/* Ink Splash Backdrop */}
                  <img
                    src="/images/splash.png"
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-contain scale-110 pointer-events-none select-none opacity-90"
                  />

                  {/* Neo-Brutalist Python / AI System Spec Card */}
                  <div className="relative z-10 w-[88%] border-[4px] border-black bg-[#0a0a0a] text-white brutal-shadow overflow-hidden flex flex-col justify-between">
                    {/* Top Window Bar */}
                    <div className="px-4 py-2.5 border-b-2 border-white/20 bg-black flex items-center justify-between">
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-white">
                        BRUNO.PY // ENGINE
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        ONLINE
                      </span>
                    </div>

                    {/* Code / Spec Body */}
                    <div className="p-5 font-mono text-xs sm:text-[13px] leading-relaxed space-y-2.5 bg-halftone-dark">
                      <p className="text-neutral-400">
                        <span className="text-crimson-500 font-bold">class</span>{" "}
                        <span className="text-white font-bold">Engineer</span>:
                      </p>
                      <div className="pl-3 space-y-1.5 border-l-2 border-crimson-600/80">
                        <p>
                          <span className="text-neutral-400">core =</span>{" "}
                          <span className="text-white">[&quot;Python&quot;, &quot;FastAPI&quot;]</span>
                        </p>
                        <p>
                          <span className="text-neutral-400">ai =</span>{" "}
                          <span className="text-white">[&quot;Gemini&quot;, &quot;Pydantic&quot;]</span>
                        </p>
                        <p>
                          <span className="text-neutral-400">queue =</span>{" "}
                          <span className="text-white">&quot;ARQ + Redis&quot;</span>
                        </p>
                      </div>

                      <div className="pt-2 border-t border-white/15 space-y-1 text-[11px]">
                        <p className="flex items-center justify-between">
                          <span className="text-neutral-400">DocAudit AI</span>
                          <span className="text-emerald-400 font-bold">100% Evals</span>
                        </p>
                        <p className="flex items-center justify-between">
                          <span className="text-neutral-400">Olimpíadas</span>
                          <span className="text-crimson-500 font-bold">4x Medalhista</span>
                        </p>
                      </div>
                    </div>

                    {/* Bottom Status Strip */}
                    <div className="bg-black border-t-2 border-white/20 px-4 py-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-white">
                      <span>SYS_ID // BR-01</span>
                      <span className="text-crimson-500 font-bold">PYTHON · AI</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2: ABOUT ME SECTION (Black Background) */}
      <section className="bg-[#0a0a0a] text-white py-20 sm:py-24 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.35em] text-neutral-400 mb-2">
                  PYTHON // IA APLICADA // INFRAESTRUTURA
                </p>
                <h2 className="font-bebas italic text-5xl sm:text-7xl tracking-wide leading-none">
                  SOBRE <span className="text-stroke-white">MIM</span>
                </h2>
              </div>

              <div className="lg:text-right">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-400">
                  Construindo sistemas que
                </p>
                <p className="font-bebas italic text-3xl sm:text-5xl tracking-wider text-white mt-1">
                  EXTRAEM, <span className="text-crimson-500">VALIDAM</span>, ESCALAM.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROFILE.aboutPillars.map((pillar, idx) => (
              <Reveal key={pillar.code} delay={idx * 0.1}>
                <div className="h-full border-2 border-white bg-[#111111] p-7 sm:p-8 brutal-shadow-white-sm flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <span className="inline-block font-mono text-xs uppercase tracking-[0.25em] text-crimson-500 font-bold">
                      {pillar.code}
                    </span>
                    <h3 className="font-bebas italic text-3xl sm:text-4xl tracking-wide text-white">
                      {pillar.title}
                    </h3>
                    <p className="font-sans text-sm sm:text-base text-neutral-300 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs uppercase tracking-[0.28em] text-neutral-400">
            <span>EM CONSTRUÇÃO CONTÍNUA // SOROCABA, SP</span>
            <Link
              href="/about"
              className="text-white hover:text-crimson-500 inline-flex items-center gap-2 transition-colors font-bold"
            >
              <span>VER PERFIL COMPLETO</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* BAND 3: ACTIVE PROJECTS PREVIEW (Black Halftone) */}
      <section id="projetos-ativos" className="bg-halftone-dark text-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.35em] text-neutral-400 mb-2">
                  ENGENHARIA // PRODUÇÃO
                </p>
                <h2 className="font-bebas italic text-5xl sm:text-7xl tracking-wide leading-none">
                  PROJETOS <span className="text-stroke-white">ATIVOS</span>
                </h2>
                <div className="h-[3px] w-32 bg-crimson-600 mt-3" />
              </div>

              <span className="font-mono text-xs uppercase tracking-[0.28em] text-neutral-400">
                Access_System_Logs // V.02
              </span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.08}>
                <Link
                  href={`/projects#${project.slug}`}
                  className="group block h-full bg-white text-black border-[3px] border-black brutal-shadow-white hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-video bg-black border-b-[3px] border-black overflow-hidden">
                      <img
                        src={project.image}
                        alt={`Prévia do projeto ${project.title}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-3 left-3 bg-black text-white font-mono text-[10px] uppercase tracking-[0.22em] px-2.5 py-1 border border-white/30">
                        {project.index}
                      </span>
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-crimson-600 font-bold">
                            {project.category}
                          </span>
                          <h3 className="font-bebas italic text-3xl tracking-wide leading-tight mt-0.5">
                            {project.title}
                          </h3>
                        </div>
                        <ArrowUpRight className="w-5 h-5 shrink-0 text-black group-hover:text-crimson-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>

                      <p className="font-sans text-sm text-neutral-700 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 flex flex-wrap gap-2">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="bg-black text-white font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 -skew-x-12"
                      >
                        <span className="inline-block skew-x-12">{tag}</span>
                      </span>
                    ))}
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex justify-end">
            <Link
              href="/projects"
              className="inline-flex items-center gap-3 bg-white text-black border-[3px] border-white px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.22em] brutal-shadow-crimson hover:bg-crimson-600 hover:text-white hover:border-crimson-600 transition-colors"
            >
              <span>VER TODOS OS PROJETOS ({PROJECTS.length})</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* BAND 4: TECH STACK INTERACTIVE TABS (White Halftone) */}
      <TechStackTabs />

      {/* BAND 5: FEATURED ARCHITECTURE SPOTLIGHT (Black Background) */}
      <section className="bg-[#0a0a0a] text-white py-20 sm:py-24 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-neutral-400 mb-6">
              Featured_Architecture // Engineering_Notes
            </p>

            <div className="border-[3px] border-white bg-[#121212] brutal-shadow-white p-6 sm:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Metrics Column */}
                <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-4 lg:border-r lg:border-white/20 lg:pr-6">
                  <div className="border border-white/20 p-4 bg-black">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-400">
                      {arch.metricLeftLabel}
                    </span>
                    <span className="font-bebas italic text-5xl text-white">
                      {arch.metricLeftValue}
                    </span>
                  </div>
                  <div className="border border-white/20 p-4 bg-black">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-400">
                      {arch.metricRightLabel}
                    </span>
                    <span className="font-bebas italic text-5xl text-crimson-500">
                      {arch.metricRightValue}
                    </span>
                  </div>
                </div>

                {/* Right Architectural Breakdown */}
                <div className="lg:col-span-9 space-y-4">
                  <span className="inline-block bg-crimson-600 text-white font-mono text-[11px] font-bold uppercase tracking-[0.25em] px-3 py-1">
                    {arch.badge}
                  </span>

                  <h3 className="font-bebas italic text-3xl sm:text-5xl tracking-wide leading-tight">
                    {arch.title}
                  </h3>

                  <p className="font-sans text-sm sm:text-base text-neutral-300 leading-relaxed max-w-3xl">
                    {arch.excerpt}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <a
                      href={arch.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-white text-black px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-crimson-600 hover:text-white transition-colors"
                    >
                      <span>EXPLORAR_ARQUITETURA</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <a
                      href={arch.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border-2 border-white text-white px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors"
                    >
                      <span>VER_DEMO_AO_VIVO</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* BAND 6: CORE COMMITMENTS & CONNECT CTA (Black Background) */}
      <section className="bg-halftone-dark text-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-12">
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-neutral-400 mb-2">
                Bruno_Damasco // Technical_Standards // 2026
              </p>
              <h2 className="font-bebas italic text-5xl sm:text-7xl tracking-wide leading-none">
                PILARES <span className="text-stroke-white">TÉCNICOS</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROFILE.commitments.map((item, idx) => (
              <Reveal key={item.refCode} delay={idx * 0.08}>
                <div className="h-full bg-[#111111] border-2 border-white p-7 flex flex-col justify-between gap-6">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <div className="p-2.5 bg-white text-black">
                        {COMMITMENT_ICONS[item.iconKey]}
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-400">
                        {item.refCode}
                      </span>
                    </div>

                    <h3 className="font-bebas italic text-3xl sm:text-4xl tracking-wide">
                      {item.title}
                    </h3>

                    <div className="space-y-3 border-t border-white/15 pt-4">
                      <div>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.25em] text-crimson-500 font-bold mb-1">
                          OPERATING_STANDARD
                        </span>
                        <p className="font-sans text-sm text-neutral-300 leading-relaxed">
                          {item.standard}
                        </p>
                      </div>
                      <div>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.25em] text-emerald-400 font-bold mb-1">
                          DELIVERED_OUTCOME
                        </span>
                        <p className="font-sans text-sm text-neutral-200 leading-relaxed">
                          {item.outcome}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Bottom Connect Strip */}
          <div className="mt-14 pt-8 border-t border-white/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <p className="font-sans text-base sm:text-lg text-neutral-300 max-w-2xl">
              Pronto para contribuir em times de{" "}
              <strong className="text-white">Python, IA e Back-end</strong> — combinando base
              matemática olímpica, engenharia limpa e entrega em produção.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 shrink-0">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-400">
                Establish_Link
              </span>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-black px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.22em] brutal-shadow-crimson hover:bg-crimson-600 hover:text-white transition-colors"
              >
                <span>CONECTAR</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
