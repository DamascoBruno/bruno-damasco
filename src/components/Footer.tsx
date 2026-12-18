import React from "react";
import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Zap } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="relative bg-halftone-light border-t-[4px] border-black text-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Identity */}
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block bg-black text-white font-mono text-[11px] uppercase tracking-[0.28em] px-3 py-1 -skew-x-12">
              <span className="inline-block skew-x-12">CONTATO // COLABORAÇÃO</span>
            </span>

            <div>
              <h2 className="font-bebas italic text-5xl sm:text-7xl tracking-wide leading-none">
                {PROFILE.firstName}{" "}
                <span className="text-stroke-black">{PROFILE.lastName}</span>
              </h2>
              <div className="h-2 w-48 bg-black -skew-x-12 mt-2" />
            </div>
          </div>

          {/* Right Summary & Socials */}
          <div className="lg:col-span-5 space-y-4 lg:text-right flex flex-col lg:items-end">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] font-bold bg-white border-2 border-black px-3 py-1.5 brutal-shadow-sm">
              <Zap className="w-3.5 h-3.5 text-crimson-600" />
              <span>Python · IA Aplicada · APIs Assíncronas</span>
            </div>
            <p className="font-sans text-sm sm:text-base text-neutral-700 max-w-md leading-relaxed">
              Construindo back-ends resilientes em Python, pipelines de IA com validação
              determinística e soluções auditáveis para problemas reais.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-3 border-2 border-black bg-white hover:bg-black hover:text-white brutal-shadow-sm hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-3 border-2 border-black bg-white hover:bg-black hover:text-white brutal-shadow-sm hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom CTA Row */}
        <div className="mt-12 pt-8 border-t-2 border-black flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-neutral-500">
              Contato Direto &amp; Oportunidades
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-sans text-lg sm:text-xl font-bold underline decoration-2 underline-offset-4 hover:text-crimson-600 transition-colors"
            >
              {PROFILE.email}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-black border-2 border-black px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] brutal-shadow-sm hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
            >
              <span>CONECTAR</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-black text-white border-2 border-black px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] brutal-shadow-sm hover:bg-crimson-600 hover:border-crimson-600 transition-colors"
            >
              <span>VER CURRÍCULO</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Legal strip */}
        <div className="mt-8 pt-4 border-t border-neutral-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-neutral-600">
          <span>SOROCABA // SP · BRASIL</span>
          <span>© 2026 {PROFILE.shortName}</span>
        </div>
      </div>
    </footer>
  );
}
