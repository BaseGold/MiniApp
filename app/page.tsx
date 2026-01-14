"use client";

import { Header, Portfolio, Predictions } from "@/components";
import { useAccount } from "wagmi";
import { config } from "@/lib/config";
import Image from "next/image";

export default function Home() {
  const { address } = useAccount();

  return (
    <main className="min-h-screen flex flex-col safe-bottom">
      <Header />

      <div className="flex-1 px-4 pb-6 space-y-5 overflow-y-auto">
        {!address ? (
          <div className="flex flex-col items-center justify-center min-h-[75vh] text-center px-4">
            {/* Hero Section */}
            <div className="flex flex-col items-center space-y-8 animate-slide-up w-full max-w-sm">
              {/* Animated Logo */}
              <div className="relative w-40 h-40 flex items-center justify-center">
                {/* Glow effect - behind everything */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#FFD700]/15 via-[#D4AF37]/10 to-[#FFD700]/15 rounded-full blur-2xl" />
                {/* Orbital rings */}
                <div className="absolute inset-2 border border-[#D4AF37]/15 rounded-full animate-[rotate_20s_linear_infinite]" />
                <div className="absolute inset-0 border border-[#D4AF37]/10 rounded-full animate-[rotate_30s_linear_infinite_reverse]" />
                {/* Logo */}
                <div className="relative w-24 h-24 rounded-2xl overflow-hidden gold-glow-intense breathe">
                  <Image
                    src="/img/image.png"
                    alt="BaseGold"
                    width={96}
                    height={96}
                    className="w-full h-full object-contain"
                    priority
                  />
                </div>
              </div>

              {/* Title & Tagline */}
              <div className="space-y-3">
                <h1 className="text-4xl font-black tracking-tight">
                  <span className="text-gold-shine">BaseGold</span>
                </h1>
                <p className="text-[var(--text-secondary)] text-base leading-relaxed font-light">
                  Hold <span className="text-[var(--gold-text)] font-semibold">$BGOLD</span>.
                  Earn real gold-backed rewards.
                  <span className="text-[var(--text-primary)] opacity-80"> Track your stack.</span>
                </p>
              </div>

              {/* Value Props */}
              <div className="grid grid-cols-3 gap-3 w-full opacity-0 animate-slide-up delay-200" style={{ animationFillMode: 'forwards' }}>
                <div className="card card-interactive p-4 text-center">
                  <div className="w-12 h-12 mx-auto mb-3 icon-container-gold rounded-xl">
                    <svg className="w-6 h-6 text-[var(--gold-text)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <div className="text-[var(--text-primary)] font-semibold text-sm">VNXAU</div>
                  <div className="text-[var(--text-tertiary)] text-xs mt-0.5">Reflections</div>
                </div>

                <div className="card card-interactive p-4 text-center">
                  <div className="w-12 h-12 mx-auto mb-3 icon-container-gold rounded-xl">
                    <svg className="w-6 h-6 text-[var(--gold-text)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="text-[var(--text-primary)] font-semibold text-sm">GoldXBT</div>
                  <div className="text-[var(--text-tertiary)] text-xs mt-0.5">AI Predictions</div>
                </div>

                <div className="card card-interactive p-4 text-center">
                  <div className="w-12 h-12 mx-auto mb-3 icon-container-gold rounded-xl">
                    <svg className="w-6 h-6 text-[var(--gold-text)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div className="text-[var(--text-primary)] font-semibold text-sm">Base</div>
                  <div className="text-[var(--text-tertiary)] text-xs mt-0.5">Network</div>
                </div>
              </div>

              {/* CTA hint */}
              <div className="opacity-0 animate-slide-up delay-300" style={{ animationFillMode: 'forwards' }}>
                <div className="inline-flex items-center gap-2 text-[var(--text-muted)] text-sm">
                  <div className="w-1.5 h-1.5 bg-[var(--gold-600)] rounded-full pulse-gold" />
                  <span>Connect wallet to get started</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            <Portfolio />
            <Predictions />

            {/* Quick Actions Grid */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={config.links.buy}
                target="_blank"
                rel="noopener noreferrer"
                className="card card-gold card-interactive p-5 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-11 h-11 icon-container-gold rounded-xl group-hover:gold-glow-soft transition-all">
                    <svg className="w-5 h-5 text-[var(--gold-text)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                    </svg>
                  </div>
                  <svg className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--gold-600)] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </div>
                <div>
                  <p className="text-[var(--text-primary)] font-semibold text-sm">Buy $BGOLD</p>
                  <p className="text-[var(--text-muted)] text-xs mt-1">Aerodrome Finance</p>
                </div>
              </a>

              <a
                href={config.links.chart}
                target="_blank"
                rel="noopener noreferrer"
                className="card card-interactive p-5 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-11 h-11 icon-container rounded-xl group-hover:icon-container-gold transition-all">
                    <svg className="w-5 h-5 text-[var(--text-secondary)] group-hover:text-[var(--gold-text)] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                    </svg>
                  </div>
                  <svg className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--gold-600)] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </div>
                <div>
                  <p className="text-[var(--text-primary)] font-semibold text-sm">View Chart</p>
                  <p className="text-[var(--text-muted)] text-xs mt-1">DexScreener</p>
                </div>
              </a>
            </div>

            {/* Social Links */}
            <div className="card p-4">
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-tertiary)] text-xs uppercase tracking-wider font-medium">Community</span>
                <div className="flex items-center gap-1">
                  <a
                    href={config.links.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-[var(--border-primary)] transition-colors group"
                  >
                    <svg className="w-4 h-4 text-[var(--text-tertiary)] group-hover:text-[var(--text-primary)] transition-colors" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                  <a
                    href={config.links.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-[var(--border-primary)] transition-colors group"
                  >
                    <svg className="w-4 h-4 text-[var(--text-tertiary)] group-hover:text-[var(--text-primary)] transition-colors" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .37z" />
                    </svg>
                  </a>
                  <a
                    href={config.links.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-[var(--border-primary)] transition-colors group"
                  >
                    <svg className="w-4 h-4 text-[var(--text-tertiary)] group-hover:text-[var(--text-primary)] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="text-center pt-2 pb-4">
              <a
                href={config.links.website}
                target="_blank"
                rel="noopener noreferrer"
                className="link-gold text-xs"
              >
                goldonbase.xyz
              </a>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
