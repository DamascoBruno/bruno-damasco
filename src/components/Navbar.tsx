"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github, Linkedin, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "/projects", label: "Projetos", num: "01" },
  { href: "/about", label: "Sobre", num: "02" },
  { href: "/experience", label: "Trajetória", num: "03" },
  { href: "/contact", label: "Contato", num: "04" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b-[3px] border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link href="/" className="group flex flex-col leading-none select-none">
            <span className="font-bebas italic text-2xl sm:text-3xl tracking-wider text-black">
              {PROFILE.firstName}
            </span>
            <span className="font-bebas italic text-2xl sm:text-3xl tracking-wider text-stroke-black-sm -mt-2 transition-colors group-hover:text-black">
              {PROFILE.lastName}
            </span>
            <span className="block h-[3px] w-0 bg-black transition-all duration-300 group-hover:w-full mt-0.5" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-mono text-xs uppercase tracking-[0.2em] font-bold px-3 py-1.5 transition-all ${
                    isActive
                      ? "bg-black text-white -skew-x-12"
                      : "text-black hover:italic hover:translate-x-0.5"
                  }`}
                >
                  <span className={isActive ? "inline-block skew-x-12" : ""}>
                    {link.label}
                  </span>
                </Link>
              );
            })}

            {/* Slash Divider */}
            <span className="font-mono text-neutral-300 text-lg select-none">/</span>

            {/* Social Icons */}
            <div className="flex items-center gap-2">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn de Bruno Damasco"
                className="p-2 border-2 border-black bg-white text-black hover:bg-black hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub de Bruno Damasco"
                className="p-2 border-2 border-black bg-white text-black hover:bg-black hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>

            {/* Resume CTA */}
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white border-[2.5px] border-black px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-black brutal-shadow-sm hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-all"
            >
              <span>CURRÍCULO</span>
              <span className="text-crimson-600 text-[10px] leading-none">▼</span>
            </a>
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menu"
            className="md:hidden p-2.5 border-2 border-black bg-white text-black brutal-shadow-sm active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Fullscreen Mobile Halftone Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-halftone-dark text-white flex flex-col justify-between p-6 overflow-y-auto">
          <div className="flex items-center justify-between border-b border-white/20 pb-4">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-neutral-400">
              SYS // MENU
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Fechar menu"
              className="inline-flex items-center gap-2 border-2 border-white px-3 py-1.5 font-mono text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors"
            >
              <span>FECHAR</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav className="flex flex-col gap-5 my-8">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-baseline gap-4 group"
            >
              <span className="font-mono text-xs text-crimson-500">00</span>
              <span className="font-bebas italic text-5xl tracking-wide group-hover:translate-x-2 transition-transform">
                INÍCIO
              </span>
            </Link>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline gap-4 group"
              >
                <span className="font-mono text-xs text-crimson-500">{link.num}</span>
                <span className="font-bebas italic text-5xl tracking-wide group-hover:translate-x-2 transition-transform">
                  {link.label.toUpperCase()}
                </span>
              </Link>
            ))}
          </nav>

          <div className="border-t border-white/20 pt-6 flex flex-col gap-4">
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center bg-white text-black font-mono text-xs font-bold uppercase tracking-[0.2em] py-3.5 border-2 border-white hover:bg-crimson-600 hover:text-white hover:border-crimson-600 transition-colors"
            >
              VER_CURRÍCULO [PDF]
            </a>
            <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-neutral-300">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline underline-offset-4"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline underline-offset-4"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
