import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "Projetos | Bruno Damasco",
  description:
    "Arquivo completo de projetos em Python, Inteligência Artificial, FastAPI, telemetria industrial e automação.",
};

export default function ProjectsPage() {
  return (
    <div className="bg-halftone-light min-h-screen">
      {/* Header */}
      <section className="bg-[#0a0a0a] text-white border-b-[4px] border-black py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-crimson-500 font-bold mb-3">
            Python // IA Aplicada // Back-end &amp; Automação
          </p>
          <h1 className="font-bebas italic text-6xl sm:text-8xl tracking-wide leading-none">
            ARQUIVO DE <span className="text-stroke-white">PROJETOS</span>
          </h1>
          <p className="font-sans text-base sm:text-lg text-neutral-300 max-w-2xl mt-4 leading-relaxed">
            Sistemas construídos com foco em arquitetura limpa, validação determinística de dados,
            APIs assíncronas e resolução de problemas reais.
          </p>
        </div>
      </section>

      {/* Projects List */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.05}>
              <article
                id={project.slug}
                className="scroll-mt-28 bg-white border-[3px] border-black brutal-shadow p-6 sm:p-10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Screenshot */}
                  <div className="lg:col-span-5">
                    <div className="relative aspect-video bg-black border-[3px] border-black overflow-hidden">
                      <img
                        src={project.image}
                        alt={`Interface do projeto ${project.title}`}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 bg-black text-white font-mono text-[11px] font-bold uppercase tracking-[0.22em] px-3 py-1 border border-white/25">
                        {project.index}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-block bg-black text-white font-mono text-[11px] uppercase tracking-[0.22em] px-3 py-1 -skew-x-12">
                        <span className="inline-block skew-x-12">{project.category}</span>
                      </span>
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">
                        {project.index}
                      </span>
                    </div>

                    <h2 className="font-bebas italic text-4xl sm:text-6xl tracking-wide leading-none">
                      {project.title}
                    </h2>

                    <p className="font-sans text-sm sm:text-base text-neutral-800 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Core Focus Highlight */}
                    <div className="border-l-4 border-crimson-600 bg-neutral-100 px-4 py-3">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.28em] text-crimson-600 font-bold mb-1">
                        Core_Focus
                      </span>
                      <p className="font-sans text-sm font-semibold text-black">
                        {project.coreFocus}
                      </p>
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border-2 border-black bg-white px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-black text-white border-2 border-black px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] brutal-shadow-sm hover:bg-crimson-600 hover:border-crimson-600 transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        <span>ABRIR_GITHUB →</span>
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-white text-black border-2 border-black px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-neutral-100 transition-colors"
                        >
                          <span>DEMO_AO_VIVO</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#0a0a0a] text-white py-16 border-t-[4px] border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-crimson-500 mb-2">
              NEXT_STEP // COLABORAÇÃO
            </p>
            <h2 className="font-bebas italic text-4xl sm:text-6xl tracking-wide">
              VAMOS CONSTRUIR ALGO SÓLIDO.
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-black px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.22em] brutal-shadow-crimson hover:bg-crimson-600 hover:text-white transition-colors shrink-0"
          >
            <span>ENTRAR_EM_CONTATO</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
