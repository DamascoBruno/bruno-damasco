import React from "react";
import Link from "next/link";
import { ArrowRight, Award, Briefcase, GraduationCap, Languages } from "lucide-react";
import { AWARDS, EDUCATION, EXPERIENCES } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "Trajetória | Bruno Damasco",
  description:
    "Experiência profissional na Toyota, Schaeffler e Programa BEEM, formação na FATEC e SENAI e premiações olímpicas.",
};

export default function ExperiencePage() {
  return (
    <div className="bg-halftone-light min-h-screen">
      {/* Header */}
      <section className="bg-[#0a0a0a] text-white border-b-[4px] border-black py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-crimson-500 font-bold mb-3">
            Experiência_Profissional // Formação // Premiações
          </p>
          <h1 className="font-bebas italic text-6xl sm:text-8xl tracking-wide leading-none">
            TRAJETÓRIA <span className="text-stroke-white">&amp; LOGS</span>
          </h1>
          <p className="font-sans text-base sm:text-lg text-neutral-300 max-w-2xl mt-4 leading-relaxed">
            Vivência prática em automação industrial de alta precisão, ensino de lógica matemática e
            formação técnica aplicada ao desenvolvimento de software.
          </p>
        </div>
      </section>

      {/* Experience Cards */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex items-center gap-3">
            <Briefcase className="w-6 h-6 text-crimson-600" />
            <h2 className="font-bebas italic text-4xl sm:text-5xl tracking-wide">
              EXPERIÊNCIA PROFISSIONAL
            </h2>
          </div>

          <div className="space-y-6">
            {EXPERIENCES.map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 0.08}>
                <article className="bg-white border-[3px] border-black brutal-shadow p-6 sm:p-8">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b-2 border-black">
                    <div className="space-y-1">
                      <span className="inline-block bg-black text-white font-mono text-[10px] uppercase tracking-[0.24em] px-2.5 py-1 -skew-x-12">
                        <span className="inline-block skew-x-12">{exp.domain}</span>
                      </span>
                      <h3 className="font-bebas italic text-3xl sm:text-4xl tracking-wide pt-1">
                        {exp.company} — {exp.role}
                      </h3>
                    </div>

                    <div className="md:text-right font-mono text-xs uppercase tracking-[0.2em]">
                      <span className="block font-bold text-crimson-600">{exp.period}</span>
                      <span className="block text-neutral-600">{exp.location}</span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5 list-disc pl-5 font-sans text-sm sm:text-base text-neutral-800">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet} className="leading-relaxed">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Education + Awards + Languages Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
            {/* Academic */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3">
                <GraduationCap className="w-6 h-6 text-crimson-600" />
                <h2 className="font-bebas italic text-4xl tracking-wide">
                  FORMAÇÃO ACADÊMICA
                </h2>
              </div>

              <div className="space-y-4">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="bg-white border-[3px] border-black brutal-shadow-sm p-6 space-y-2"
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.22em] font-bold text-crimson-600">
                      {edu.period}
                    </span>
                    <h3 className="font-sans font-bold text-lg text-black">{edu.degree}</h3>
                    <p className="font-mono text-xs uppercase tracking-wider text-neutral-600">
                      {edu.institution}
                    </p>
                    <p className="font-sans text-sm text-neutral-700 leading-relaxed">
                      {edu.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Olympiad Awards & Languages */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3">
                <Award className="w-6 h-6 text-crimson-600" />
                <h2 className="font-bebas italic text-4xl tracking-wide">
                  PREMIAÇÕES_OLÍMPICAS
                </h2>
              </div>

              <div className="bg-[#0a0a0a] text-white border-[3px] border-black brutal-shadow p-6 space-y-4">
                {AWARDS.map((award) => (
                  <div
                    key={award.event}
                    className="border border-white/20 p-4 bg-[#141414] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <span className="font-bebas italic text-2xl tracking-wider text-crimson-500">
                      {award.title}
                    </span>
                    <span className="font-sans text-sm text-neutral-200">{award.event}</span>
                  </div>
                ))}

                <div className="pt-3 border-t border-white/20 flex items-start gap-3">
                  <Languages className="w-5 h-5 text-crimson-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-mono text-xs uppercase tracking-[0.22em] text-neutral-400">
                      IDIOMAS
                    </span>
                    <p className="font-sans text-sm text-white mt-0.5">
                      <strong>Inglês Intermediário</strong> — boa leitura técnica de documentações
                      de APIs e código-fonte; escrita básica.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#0a0a0a] text-white py-14 border-t-[4px] border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <h2 className="font-bebas italic text-4xl sm:text-5xl tracking-wide">
            CONHEÇA MEUS PROJETOS EM PYTHON &amp; IA
          </h2>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] brutal-shadow-crimson hover:bg-crimson-600 hover:text-white transition-colors shrink-0"
          >
            <span>VER_PROJETOS</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
