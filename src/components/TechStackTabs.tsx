"use client";

import React, { useState } from "react";
import { TECH_TABS } from "@/data/portfolio";
import { TechIcon } from "@/components/TechIcon";

export function TechStackTabs() {
  const [activeId, setActiveId] = useState(TECH_TABS[0].id);
  const currentTab = TECH_TABS.find((t) => t.id === activeId) ?? TECH_TABS[0];

  return (
    <section className="bg-halftone-light text-black py-20 sm:py-24 border-y-[3px] border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-neutral-600 mb-2">
              ARSENAL_TÉCNICO // STACK
            </p>
            <h2 className="font-bebas italic text-5xl sm:text-7xl tracking-wide leading-none">
              TECH <span className="text-stroke-black">STACK</span>
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-600">
            Selecione um módulo para inspecionar o registro
          </p>
        </div>

        {/* 3 Interactive Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {TECH_TABS.map((tab) => {
            const isActive = tab.id === currentTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`text-left p-5 border-[3px] border-black transition-all ${
                  isActive
                    ? "bg-black text-white translate-x-1 translate-y-1 shadow-none"
                    : "bg-white text-black brutal-shadow-sm hover:-translate-y-0.5"
                }`}
              >
                <span
                  className={`block font-mono text-[11px] uppercase tracking-[0.25em] mb-1 ${
                    isActive ? "text-crimson-500" : "text-neutral-500"
                  }`}
                >
                  {tab.eyebrow}
                </span>
                <span className="font-bebas italic text-3xl sm:text-4xl tracking-wider">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Operational Registry Panel */}
        <div className="bg-white border-[3px] border-black brutal-shadow p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b-2 border-black">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-block bg-black text-white font-mono text-[11px] uppercase tracking-[0.25em] px-2.5 py-1">
                {currentTab.registryCode}
              </span>
              <h3 className="font-sans text-xl sm:text-2xl font-bold leading-snug">
                {currentTab.title}
              </h3>
              <p className="font-mono text-xs text-neutral-600 uppercase tracking-wider">
                {currentTab.subtitle}
              </p>
            </div>
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-500 shrink-0">
              {currentTab.items.length} MÓDULOS ATIVOS
            </div>
          </div>

          {/* 2x3 Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {currentTab.items.map((item) => (
              <div
                key={item.name}
                className="group flex items-center gap-4 p-4 border-2 border-black bg-neutral-50 hover:bg-black hover:text-white transition-colors"
              >
                <div className="p-2.5 border-2 border-black bg-white text-black group-hover:border-white shrink-0">
                  <TechIcon iconKey={item.iconKey} className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-sans font-bold text-base truncate">{item.name}</p>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 group-hover:text-neutral-300 truncate">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Stamp */}
          <div className="mt-8 pt-4 border-t border-neutral-200 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.3em] text-neutral-500">
            <span>Systems // 2026 // Bruno Damasco</span>
            <span className="text-crimson-600 font-bold">PYTHON · IA · BACK-END</span>
          </div>
        </div>
      </div>
    </section>
  );
}
