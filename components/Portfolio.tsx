"use client";

import { useBGOLDBalance, usePendingReflections, useDistributorStats, useVNXAUBalance } from "@/lib/hooks";
import { ClaimButton } from "./ClaimButton";
import Image from "next/image";

export function Portfolio() {
  const { formatted: bgoldBalance, isHolder, isLoading: balanceLoading } = useBGOLDBalance();
  const { formatted: pendingVNXAU, isLoading: pendingLoading } = usePendingReflections();
  const { formattedRealised } = useDistributorStats();
  const { formatted: vnxauBalance } = useVNXAUBalance();

  const formatNumber = (value: string, decimals = 2) => {
    const num = parseFloat(value);
    if (num === 0) return "0";
    if (num < 0.0001) return "<0.0001";
    return num.toLocaleString(undefined, { maximumFractionDigits: decimals });
  };

  return (
    <div className="card p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg overflow-hidden">
            <Image
              src="/img/image.png"
              alt="BaseGold"
              width={40}
              height={40}
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">Portfolio</h2>
            <p className="text-[var(--text-muted)] text-xs">Your holdings & rewards</p>
          </div>
        </div>
        {isHolder && (
          <div className="badge badge-gold">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Holder Tier
          </div>
        )}
      </div>

      {/* BGOLD Balance - Hero Section */}
      <div className="card-gold rounded-2xl p-5 relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#FFD700]/10 to-transparent rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />

        <div className="relative">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[var(--text-secondary)] text-sm font-medium">$BGOLD Balance</span>
            <div className="w-8 h-8 rounded-lg overflow-hidden">
              <Image
                src="/img/image.png"
                alt="BGOLD"
                width={32}
                height={32}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div className="flex items-end gap-2">
            {balanceLoading ? (
              <div className="skeleton h-10 w-40 rounded-lg" />
            ) : (
              <>
                <span className="text-4xl font-bold text-[var(--text-primary)] stat-value">
                  {formatNumber(bgoldBalance, 0)}
                </span>
                <span className="text-[var(--gold-600)] text-sm font-medium mb-1.5">BGOLD</span>
              </>
            )}
          </div>

          {!isHolder && (
            <div className="mt-4 pt-4 border-t border-[var(--gold-border)]">
              <div className="flex items-center gap-2 text-[var(--text-secondary)] text-xs">
                <svg className="w-3.5 h-3.5 text-[var(--gold-600)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                <span>Hold <span className="text-[var(--gold-text)] font-medium">100,000</span> $BGOLD for Holder Tier</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* VNXAU Reflections Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 icon-container-gold rounded-md">
            <svg className="w-3.5 h-3.5 text-[var(--gold-text)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <span className="text-sm font-semibold text-[var(--text-primary)]">VNXAU Reflections</span>
          <span className="text-[var(--text-muted)] text-xs">(Gold-backed)</span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          {/* Pending */}
          <div className="bg-[var(--bg-tertiary)] rounded-xl p-4 border border-[var(--border-primary)] relative overflow-hidden group hover:border-[var(--gold-border)] transition-colors">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--gold-bg)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative">
              <div className="flex items-center gap-1.5 mb-2">
                <div className="w-2 h-2 bg-[var(--gold-text)] rounded-full pulse-gold" />
                <span className="text-[var(--text-tertiary)] text-xs font-medium uppercase tracking-wide">Pending</span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-[var(--text-primary)] font-bold text-xl stat-value">
                  {pendingLoading ? "..." : formatNumber(pendingVNXAU, 6)}
                </span>
              </div>
              <span className="text-[var(--gold-600)] text-xs font-medium">VNXAU</span>
            </div>
          </div>

          {/* Total Earned */}
          <div className="bg-[var(--bg-tertiary)] rounded-xl p-4 border border-[var(--border-primary)] relative overflow-hidden group hover:border-[var(--gold-border)] transition-colors">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--gold-bg)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative">
              <div className="flex items-center gap-1.5 mb-2">
                <svg className="w-3 h-3 text-[var(--accent-green)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-[var(--text-tertiary)] text-xs font-medium uppercase tracking-wide">Total Earned</span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-[var(--text-primary)] font-bold text-xl stat-value">
                  {formatNumber(formattedRealised, 6)}
                </span>
              </div>
              <span className="text-[var(--gold-600)] text-xs font-medium">VNXAU</span>
            </div>
          </div>
        </div>

        {/* Wallet Balance */}
        <div className="bg-[var(--bg-tertiary)] rounded-xl p-4 border border-[var(--border-primary)]">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[var(--text-tertiary)] text-xs font-medium uppercase tracking-wide block mb-1">Wallet Balance</span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-[var(--text-primary)] font-bold text-lg stat-value">
                  {formatNumber(vnxauBalance, 6)}
                </span>
                <span className="text-[var(--gold-600)] text-xs font-medium">VNXAU</span>
              </div>
            </div>
            <div className="w-10 h-10 icon-container rounded-xl">
              <svg className="w-5 h-5 text-[var(--text-tertiary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="divider-gold" />

        {/* Claim Button */}
        <ClaimButton />
      </div>
    </div>
  );
}
