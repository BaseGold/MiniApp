"use client";

import { useBGOLDBalance } from "@/lib/hooks";
import { useAccount } from "wagmi";
import { config } from "@/lib/config";

export function Predictions() {
  const { address } = useAccount();
  const { isHolder } = useBGOLDBalance();

  // Coming Soon State
  if (config.features.predictions.comingSoon) {
    return (
      <div className="card p-6 relative overflow-hidden">
        {/* Premium background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-[var(--gold-600)]/15 to-transparent rounded-full blur-3xl -translate-y-1/3 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-[var(--gold-700)]/10 to-transparent rounded-full blur-2xl translate-y-1/3 -translate-x-1/3" />
        </div>

        <div className="relative">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 icon-container-gold rounded-xl">
                <svg className="w-5 h-5 text-[var(--gold-text)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[var(--text-primary)]">GoldXBT</h2>
                <p className="text-[var(--text-muted)] text-xs">AI Predictions</p>
              </div>
            </div>
            <div className="badge badge-gold">
              <div className="w-1.5 h-1.5 bg-[var(--gold-text)] rounded-full animate-pulse" />
              Coming Soon
            </div>
          </div>

          {/* Hero Content */}
          <div className="text-center py-6 space-y-6">
            {/* Animated Icon */}
            <div className="relative inline-block">
              <div className="w-20 h-20 bg-gradient-to-br from-[var(--gold-bg)] to-[var(--gold-700)]/10 rounded-2xl flex items-center justify-center border border-[var(--gold-border)] breathe">
                <svg className="w-10 h-10 text-[var(--gold-text)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              {/* Decorative ring */}
              <div className="absolute inset-0 -m-2 border border-[var(--gold-border)] rounded-2xl animate-pulse" />
            </div>

            {/* Title & Description */}
            <div className="space-y-3 max-w-xs mx-auto">
              <h3 className="text-xl font-bold text-[var(--text-primary)]">
                AI-Powered <span className="text-gold-gradient">Gold</span> Predictions
              </h3>
              <p className="text-[var(--text-tertiary)] text-sm leading-relaxed">
                GoldXBT is training on real-time market data to deliver exclusive price predictions for $BGOLD holders.
              </p>
            </div>

            {/* Feature Preview Cards */}
            <div className="grid grid-cols-3 gap-2 pt-2">
              <div className="bg-[var(--bg-tertiary)] rounded-xl p-4 border border-[var(--border-primary)] group hover:border-[var(--gold-border)] transition-colors">
                <div className="text-2xl font-bold text-gold-gradient mb-1">30d</div>
                <div className="text-[var(--text-muted)] text-xs font-medium">Price Forecasts</div>
              </div>
              <div className="bg-[var(--bg-tertiary)] rounded-xl p-4 border border-[var(--border-primary)] group hover:border-[var(--gold-border)] transition-colors">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <svg className="w-5 h-5 text-[var(--gold-text)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div className="text-[var(--text-muted)] text-xs font-medium">AI Analysis</div>
              </div>
              <div className="bg-[var(--bg-tertiary)] rounded-xl p-4 border border-[var(--border-primary)] group hover:border-[var(--gold-border)] transition-colors">
                <div className="text-2xl font-bold text-gold-gradient mb-1">24/7</div>
                <div className="text-[var(--text-muted)] text-xs font-medium">Monitoring</div>
              </div>
            </div>

            {/* CTA */}
            <a
              href={config.links.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[var(--text-tertiary)] hover:text-[var(--gold-text)] text-sm transition-colors pt-2 group"
            >
              <span className="group-hover:underline underline-offset-4">Follow for launch updates</span>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Not connected
  if (!address) {
    return (
      <div className="card p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 icon-container rounded-xl">
            <svg className="w-5 h-5 text-[var(--text-tertiary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">GoldXBT Predictions</h2>
            <p className="text-[var(--text-muted)] text-xs">AI-powered insights</p>
          </div>
        </div>
        <div className="text-center py-8">
          <p className="text-[var(--text-tertiary)] text-sm">Connect wallet to view predictions</p>
        </div>
      </div>
    );
  }

  // Not a holder
  if (!isHolder) {
    return (
      <div className="card p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 icon-container rounded-xl">
            <svg className="w-5 h-5 text-[var(--text-tertiary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">GoldXBT Predictions</h2>
            <p className="text-[var(--text-muted)] text-xs">AI-powered insights</p>
          </div>
        </div>

        <div className="text-center py-8 space-y-5">
          <div className="w-16 h-16 mx-auto bg-[var(--bg-tertiary)] rounded-2xl flex items-center justify-center border border-[var(--border-primary)]">
            <svg className="w-8 h-8 text-[var(--text-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <div className="space-y-2">
            <p className="text-[var(--text-primary)] font-semibold">Holder Tier Required</p>
            <p className="text-[var(--text-tertiary)] text-sm">
              Hold <span className="text-[var(--gold-text)] font-medium">100,000+</span> $BGOLD to unlock predictions
            </p>
          </div>
          <a
            href={config.links.buy}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block btn-gold py-3 px-8 rounded-xl text-sm"
          >
            Buy $BGOLD
          </a>
        </div>
      </div>
    );
  }

  // Holder with predictions enabled
  return (
    <div className="card p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 icon-container-gold rounded-xl">
          <svg className="w-5 h-5 text-[var(--gold-text)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">GoldXBT Predictions</h2>
          <p className="text-[var(--text-muted)] text-xs">AI-powered insights</p>
        </div>
      </div>
      <div className="text-center py-10">
        <div className="w-10 h-10 border-3 border-[var(--gold-600)] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[var(--text-tertiary)] text-sm">Loading predictions...</p>
      </div>
    </div>
  );
}
