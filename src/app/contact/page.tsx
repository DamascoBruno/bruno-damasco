import React from "react";
import { ArrowUpRight, FileText, Github, Linkedin, Mail, Phone } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { CopyEmailButton } from "@/components/CopyEmailButton";

export const metadata = {
  title: "Contato | Bruno Damasco",
  description:
    "Entre em contato com Bruno Damasco para oportunidades de estágio, desenvolvimento Python, IA e Back-end.",
};

export default function ContactPage() {
  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    "Oportunidade Python / IA / Back-end — Portfólio"
  )}&body=${encodeURIComponent(
    "Olá Bruno,\n\nVi seu portfólio e currículo e gostaria de conversar sobre uma oportunidade."
  )}`;

  return (
    <div className="bg-halftone-light min-h-screen py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Main Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Availability & Identity Signal Card in Rotated/Offset Black Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-72 sm:w-80">
              <div className="absolute inset-0 bg-black translate-x-3 translate-y-3 -rotate-2" />
              <div className="relative bg-white border-[4px] border-black p-3 rotate-1">
                <div className="aspect-square border-2 border-black bg-halftone-dark text-white p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em]">
                    <span className="text-neutral-400">SIGNAL // 01</span>
                    <span className="inline-flex items-center gap-1.5 text-emerald-400 font-bold">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      DISPONÍVEL
                    </span>
                  </div>

                  <div className="flex items-baseline justify-center select-none">
                    <span className="font-bebas italic text-[7rem] leading-none text-white">
                      B
                    </span>
                    <span className="font-bebas italic text-[7rem] leading-none text-stroke-white -ml-2">
                      D
                    </span>
                  </div>

                  <div className="border-t border-white/20 pt-3 space-y-1 font-mono text-[10px] uppercase tracking-[0.18em]">
                    <p className="text-white font-bold">STATUS: DISPONÍVEL</p>
                    <p className="text-crimson-500 font-bold">FOCO: PYTHON · IA · BACK-END</p>
                    <p className="text-neutral-300">BASE: SOROCABA, SP</p>
                  </div>
                </div>
                <div className="pt-3 pb-1 px-1 flex items-center justify-between">
                  <span className="font-bebas italic text-2xl tracking-wider text-black">
                    {PROFILE.firstName} {PROFILE.lastName}
                  </span>
                  <span className="bg-black text-white font-mono text-[10px] uppercase tracking-[0.2em] px-2 py-0.5">
                    BR // SP
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Contact Panel */}
          <div className="lg:col-span-7 bg-white border-[3px] border-black brutal-shadow p-7 sm:p-10 space-y-6">
            <span className="inline-block bg-black text-white font-mono text-[11px] uppercase tracking-[0.28em] px-3 py-1 -skew-x-12">
              <span className="inline-block skew-x-12">CONTATO // OPORTUNIDADES</span>
            </span>

            <h1 className="font-bebas italic text-6xl sm:text-8xl tracking-wide leading-none">
              CONTATO
            </h1>

            <p className="font-sans text-base sm:text-lg text-neutral-800 leading-relaxed max-w-xl">
              Disponível para oportunidades de <strong>Estágio ou Desenvolvedor Júnior</strong> em
              Back-end, Python e Inteligência Artificial, além de colaborações técnicas em projetos
              de automação e dados.
            </p>

            {/* Email Block */}
            <div className="border-y-2 border-black py-5 space-y-3">
              <span className="block font-mono text-xs uppercase tracking-[0.25em] text-neutral-500">
                EMAIL DIRETO
              </span>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 font-sans text-lg sm:text-2xl font-bold underline decoration-2 underline-offset-4 hover:text-crimson-600 transition-colors break-all"
                >
                  <Mail className="w-5 h-5 shrink-0" />
                  <span>{PROFILE.email} →</span>
                </a>
                <CopyEmailButton email={PROFILE.email} />
              </div>

              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-neutral-700 pt-1">
                <Phone className="w-4 h-4 text-crimson-600" />
                <span>{PROFILE.phone}</span>
              </div>
            </div>

            {/* Availability CTA */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-emerald-700 font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
                Disponível para Entrevistas &amp; Colaboração
              </span>

              <a
                href={mailtoHref}
                className="inline-flex items-center justify-center gap-2 bg-black text-white px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.22em] brutal-shadow-crimson hover:bg-crimson-600 transition-colors"
              >
                <span>ENVIAR_EMAIL →</span>
              </a>
            </div>
          </div>
        </div>

        {/* Lower 3-Card Channel Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-[#0a0a0a] text-white border-[3px] border-black brutal-shadow p-6 flex flex-col justify-between gap-6 hover:-translate-y-1 transition-transform"
          >
            <div className="flex items-center justify-between">
              <FileText className="w-6 h-6 text-crimson-500" />
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-[0.24em] text-neutral-400">
                CURRÍCULO_ATUALIZADO
              </span>
              <h2 className="font-bebas italic text-3xl tracking-wide mt-1">ABRIR_PDF</h2>
            </div>
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white text-black border-[3px] border-black brutal-shadow p-6 flex flex-col justify-between gap-6 hover:-translate-y-1 transition-transform"
          >
            <div className="flex items-center justify-between">
              <Linkedin className="w-6 h-6 text-black" />
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-[0.24em] text-neutral-500">
                REDE PROFISSIONAL
              </span>
              <h2 className="font-bebas italic text-3xl tracking-wide mt-1">LINKEDIN</h2>
            </div>
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white text-black border-[3px] border-black brutal-shadow p-6 flex flex-col justify-between gap-6 hover:-translate-y-1 transition-transform"
          >
            <div className="flex items-center justify-between">
              <Github className="w-6 h-6 text-black" />
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-[0.24em] text-neutral-500">
                CÓDIGO &amp; REPOSITÓRIOS
              </span>
              <h2 className="font-bebas italic text-3xl tracking-wide mt-1">GITHUB</h2>
            </div>
          </a>
        </div>

        {/* Coordinates Footer Strip */}
        <div className="pt-4 border-t-2 border-black flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono text-xs uppercase tracking-[0.28em] text-neutral-600">
          <span>{PROFILE.coordinates}</span>
          <span className="text-black font-bold">END_OF_TRANS</span>
        </div>
      </div>
    </div>
  );
}
