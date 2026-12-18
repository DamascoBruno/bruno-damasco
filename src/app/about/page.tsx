import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award, GraduationCap } from "lucide-react";
import { AWARDS, CAPABILITY_MATRIX, EDUCATION, PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "Sobre | Bruno Damasco",
  description:
    "Perfil técnico, filosofia de engenharia, formação acadêmica e matriz de competências em Python, IA e Back-end.",
};

const CURRENT_FOCUS = [
  {
    code: "[01]",
    title: "IA Auditável & Engenharia Back-end",
    detail:
      "Evolução contínua do DocAudit AI — combinando Google Gemini, Pydantic v2, filas assíncronas ARQ + Redis e suítes de Evals para pipelines fiscais confiáveis.",
  },
  {
    code: "[02]",
    title: "Automação Industrial na Toyota",
    detail:
      "Atuação prática como Aprendiz de Manutenção em Sorocaba, conectando lógica de programação, sensores e robótica em ambiente produtivo de alta exigência.",
  },
  {
    code: "[03]",
    title: "Estágio / Dev Júnior em Python, IA & Back-end",
    detail:
      "Aberto a oportunidades onde eu possa arquitetar APIs em FastAPI, integrar modelos de IA com segurança e resolver problemas de dados em equipe.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Banner */}
      <section className="bg-[#0a0a0a] text-white border-b-[4px] border-black py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4 flex justify-center lg:justify-start">
              <div className="w-64 sm:w-72 aspect-square border-[4px] border-white brutal-shadow-crimson bg-halftone-dark p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-400">
                  <span>ID // BR-2026</span>
                  <span className="text-crimson-500 font-bold">DEV</span>
                </div>

                <div className="flex items-baseline justify-center select-none">
                  <span className="font-bebas italic text-[7.5rem] leading-none text-white">
                    B
                  </span>
                  <span className="font-bebas italic text-[7.5rem] leading-none text-stroke-white -ml-2">
                    D
                  </span>
                </div>

                <div className="border-t border-white/20 pt-3 space-y-1">
                  <p className="font-bebas italic text-2xl tracking-wider text-white leading-none">
                    BRUNO DAMASCO
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300">
                    FATEC ADS · SENAI
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-crimson-500 font-bold">
                    PYTHON // IA // BACK-END
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-crimson-500 font-bold">
                PYTHON // IA APLICADA // BACK-END
              </p>
              <h1 className="font-bebas italic text-5xl sm:text-8xl tracking-wide leading-none">
                PYTHON &amp; AI <span className="text-stroke-white">ENGINEER</span>
              </h1>
              <p className="font-sans text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl">
                Estudante de Análise e Desenvolvimento de Sistemas na FATEC Sorocaba e Técnico em
                Mecatrônica pelo SENAI. Uno raciocínio lógico-matemático olímpico à construção de
                APIs assíncronas e sistemas de IA confiáveis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How I Think */}
      <section className="bg-halftone-light py-16 sm:py-20 border-b-[3px] border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-white border-[3px] border-black brutal-shadow p-8 sm:p-12">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-crimson-600 font-bold">
                FILOSOFIA // ENGENHARIA
              </span>
              <h2 className="font-bebas italic text-4xl sm:text-6xl tracking-wide mt-2 mb-4">
                COMO EU PENSO
              </h2>
              <blockquote className="font-sans text-lg sm:text-2xl font-bold text-black leading-snug border-l-4 border-black pl-6">
                “Correção antes de complexidade. Em sistemas com IA, o modelo deve extrair com
                flexibilidade — mas é o código determinístico em Python quem garante a verdade
                matemática e a auditabilidade.”
              </blockquote>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Current Focus + Background */}
      <section className="bg-white py-16 sm:py-20 border-b-[3px] border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Current Focus */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-neutral-500">
                DIREÇÃO // 2026
              </span>
              <h2 className="font-bebas italic text-4xl sm:text-5xl tracking-wide mt-1">
                FOCO_ATUAL
              </h2>
            </div>

            <div className="space-y-4">
              {CURRENT_FOCUS.map((item) => (
                <div
                  key={item.code}
                  className="border-2 border-black p-5 bg-neutral-50 brutal-shadow-sm flex gap-4"
                >
                  <span className="font-mono text-sm font-bold text-crimson-600 shrink-0">
                    {item.code}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-sans font-bold text-lg">{item.title}</h3>
                    <p className="font-sans text-sm text-neutral-700 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Academic Background & Awards */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-crimson-600" />
                <h2 className="font-bebas italic text-4xl tracking-wide">
                  FORMAÇÃO_ACADÊMICA
                </h2>
              </div>

              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="border-2 border-black p-5 bg-white brutal-shadow-sm space-y-2"
                >
                  <span className="inline-block bg-black text-white font-mono text-[10px] uppercase tracking-[0.22em] px-2.5 py-1">
                    {edu.period}
                  </span>
                  <h3 className="font-sans font-bold text-base leading-snug">{edu.degree}</h3>
                  <p className="font-mono text-xs uppercase tracking-wider text-crimson-600 font-bold">
                    {edu.institution}
                  </p>
                  <p className="font-sans text-xs sm:text-sm text-neutral-700">{edu.focus}</p>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-crimson-600" />
                <h3 className="font-bebas italic text-3xl tracking-wide">
                  MEDALHAS OLÍMPICAS
                </h3>
              </div>
              <div className="border-2 border-black bg-[#0a0a0a] text-white p-5 space-y-2.5">
                {AWARDS.map((award) => (
                  <div
                    key={award.event}
                    className="flex items-baseline justify-between gap-3 border-b border-white/15 pb-2 last:border-0 last:pb-0"
                  >
                    <span className="font-mono text-xs font-bold text-crimson-500 shrink-0">
                      {award.title}
                    </span>
                    <span className="font-sans text-xs text-neutral-300 text-right">
                      {award.event}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Capability Matrix Cards */}
      <section className="bg-halftone-dark text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-neutral-400 mb-2">
              COMPETÊNCIAS // MATRIZ
            </p>
            <h2 className="font-bebas italic text-5xl sm:text-6xl tracking-wide">
              CAPACIDADES <span className="text-stroke-white">TÉCNICAS</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CAPABILITY_MATRIX.map((card) => (
              <div
                key={card.title}
                className="bg-white text-black border-[3px] border-black brutal-shadow-white p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2">
                  <h3 className="font-bebas italic text-3xl tracking-wide">{card.title}</h3>
                  <p className="font-sans text-sm text-neutral-700 leading-relaxed">
                    {card.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-black text-white font-mono text-[10px] uppercase tracking-wider px-2.5 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Availability Banner */}
          <div className="mt-14 border-[3px] border-white bg-[#111111] p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-[0.28em] text-crimson-500 font-bold">
                Disponibilidade // Estágio &amp; Dev Júnior
              </span>
              <h3 className="font-bebas italic text-4xl sm:text-5xl tracking-wide">
                PRONTO PARA SOMAR NO SEU TIME DE BACK-END &amp; IA
              </h3>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-2 border-white text-white px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors"
              >
                <span>BAIXAR_CURRÍCULO</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] brutal-shadow-crimson hover:bg-crimson-600 hover:text-white transition-colors"
              >
                <span>ENTRAR_EM_CONTATO</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
