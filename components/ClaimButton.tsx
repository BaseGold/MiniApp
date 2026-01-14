"use client";

import { useClaimReflections, usePendingReflections, useBGOLDBalance } from "@/lib/hooks";
import { useAccount } from "wagmi";
import { useEffect } from "react";

export function ClaimButton() {
  const { address } = useAccount();
  const { pending, refetch: refetchPending } = usePendingReflections();
  const { refetch: refetchBalance } = useBGOLDBalance();
  const { claim, isPending, isConfirming, isSuccess, error } = useClaimReflections();

  const hasPending = pending > 0n;
  const isLoading = isPending || isConfirming;

  useEffect(() => {
    if (isSuccess) {
      refetchPending();
      refetchBalance();
    }
  }, [isSuccess, refetchPending, refetchBalance]);

  if (!address) {
    return null;
  }

  return (
    <div className="space-y-3">
      <button
        onClick={claim}
        disabled={!hasPending || isLoading}
        className={`w-full py-4 px-5 rounded-xl font-semibold text-sm transition-all relative overflow-hidden
          ${
            hasPending && !isLoading
              ? "btn-gold"
              : "bg-[var(--bg-secondary)] text-[var(--text-muted)] cursor-not-allowed border border-[var(--border-primary)]"
          }`}
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-3">
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>{isPending ? "Confirm in Wallet..." : "Claiming..."}</span>
          </span>
        ) : hasPending ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Claim VNXAU Reflections
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
            No Reflections Available
          </span>
        )}
      </button>

      {/* Success Message */}
      {isSuccess && (
        <div className="flex items-center justify-center gap-2 text-[#00D395] text-xs py-2 px-3 bg-[#00D395]/5 rounded-lg border border-[#00D395]/10">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span className="font-medium">Successfully claimed!</span>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="flex items-center justify-center gap-2 text-red-400 text-xs py-2 px-3 bg-red-400/5 rounded-lg border border-red-400/10">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-medium">
            {error.message.includes("User rejected")
              ? "Transaction cancelled"
              : "Failed to claim. Please try again."}
          </span>
        </div>
      )}
    </div>
  );
}
