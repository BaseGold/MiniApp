"use client";

import { useConnect } from "wagmi";
import { useEffect } from "react";

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WalletModal({ isOpen, onClose }: WalletModalProps) {
  const { connect, connectors: allConnectors, isPending } = useConnect();

  // Filter out "Injected" connector when:
  // 1. No actual browser wallet is installed (window.ethereum doesn't exist or is only Coinbase)
  // 2. A named wallet like MetaMask is already detected
  const connectors = allConnectors.filter((connector) => {
    if (connector.name === "Injected") {
      // Check if a real injected wallet exists (not just Coinbase's injection)
      const hasRealInjectedWallet =
        typeof window !== "undefined" &&
        window.ethereum &&
        !window.ethereum.isCoinbaseWallet &&
        !window.ethereum.isCoinbaseBrowser;

      // Check if there's a named wallet connector (like MetaMask, Rabby)
      const hasNamedWallet = allConnectors.some(
        (c) => c.name !== "Injected" && c.name !== "Coinbase Wallet"
      );

      // Only show Injected if there's a real wallet AND no named wallet detected
      return hasRealInjectedWallet && !hasNamedWallet;
    }
    return true;
  });

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const getWalletInfo = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes("coinbase")) {
      return {
        icon: (
          <div className="w-12 h-12 bg-[#0052FF] rounded-xl flex items-center justify-center">
            <svg className="w-6 h-6" viewBox="0 0 32 32" fill="none">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M16 6C10.477 6 6 10.477 6 16s4.477 10 10 10 10-4.477 10-10S21.523 6 16 6zm-3.5 7.5a1 1 0 011-1h5a1 1 0 011 1v5a1 1 0 01-1 1h-5a1 1 0 01-1-1v-5z"
                fill="white"
              />
            </svg>
          </div>
        ),
        description: "Easy onboarding with smart wallet",
        recommended: true,
        gradient: "from-[#0052FF]/10 to-transparent",
      };
    }
    if (n.includes("metamask")) {
      return {
        icon: (
          <div className="w-12 h-12 bg-gradient-to-br from-[#F6851B] to-[#E2761B] rounded-xl flex items-center justify-center">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
              <path d="M20.5 5L13.5 10.5L14.5 7L20.5 5Z" fill="white"/>
              <path d="M3.5 5L10.5 10.5L9.5 7L3.5 5Z" fill="white"/>
              <path d="M18 16.5L16 20L20 21L21 17L18 16.5Z" fill="white"/>
              <path d="M3 17L4 21L8 20L6 16.5L3 17Z" fill="white"/>
              <path d="M8 14L7 15.5L11 15.5L10 14L8 14Z" fill="white"/>
              <path d="M16 14L15 15.5L19 15.5L18 14L16 14Z" fill="white"/>
            </svg>
          </div>
        ),
        description: "Popular browser extension",
        recommended: false,
        gradient: "from-[#F6851B]/10 to-transparent",
      };
    }
    if (n.includes("rabby")) {
      return {
        icon: (
          <div className="w-12 h-12 bg-gradient-to-br from-[#8697FF] to-[#5F6FFF] rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-lg leading-none">R</span>
          </div>
        ),
        description: "Advanced multi-chain wallet",
        recommended: false,
        gradient: "from-[#8697FF]/10 to-transparent",
      };
    }
    return {
      icon: (
        <div className="w-12 h-12 bg-gradient-to-br from-[#333] to-[#222] rounded-xl flex items-center justify-center border border-[#444]">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
      ),
      description: "Browser wallet detected",
      recommended: false,
      gradient: "from-white/5 to-transparent",
    };
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[var(--overlay-bg)] backdrop-blur-md"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-sm mx-4 mb-4 sm:mb-0 animate-slide-up sm:animate-scale-in">
        <div className="card overflow-hidden">
          {/* Header */}
          <div className="p-6 border-b border-[var(--border-primary)]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 icon-container-gold rounded-xl">
                  <svg className="w-5 h-5 text-[var(--gold-text)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-[var(--text-primary)]">Connect Wallet</h2>
                  <p className="text-[var(--text-muted)] text-xs">Choose a wallet to continue</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--border-primary)] rounded-xl transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Wallet Options */}
          <div className="p-4 space-y-2">
            {isPending ? (
              <div className="flex flex-col items-center justify-center py-12 space-y-4">
                <div className="w-12 h-12 border-3 border-[var(--gold-600)] border-t-transparent rounded-full animate-spin" />
                <p className="text-[var(--text-tertiary)] text-sm">Connecting...</p>
              </div>
            ) : (
              connectors.map((connector, index) => {
                const info = getWalletInfo(connector.name);
                return (
                  <button
                    key={connector.uid}
                    onClick={() => {
                      connect({ connector });
                      onClose();
                    }}
                    className={`w-full flex items-center gap-4 p-4 bg-gradient-to-r ${info.gradient} hover:bg-[var(--border-primary)] rounded-xl transition-all group border border-transparent hover:border-[var(--border-hover)] relative overflow-hidden`}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {info.icon}
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-2">
                        <span className="text-[var(--text-primary)] font-semibold text-sm">{connector.name}</span>
                        {info.recommended && (
                          <span className="badge badge-gold text-[10px] py-0.5 px-2">
                            Recommended
                          </span>
                        )}
                      </div>
                      <span className="text-[var(--text-tertiary)] text-xs mt-0.5 block">{info.description}</span>
                    </div>
                    <svg className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--gold-600)] group-hover:translate-x-0.5 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                );
              })
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-[var(--border-primary)]">
            <button
              onClick={() => window.open("https://learn.rainbow.me/what-is-a-crypto-wallet", "_blank")}
              className="w-full flex items-center justify-center gap-2 text-[var(--text-muted)] hover:text-[var(--gold-text)] text-xs py-2 transition-colors group"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="group-hover:underline underline-offset-2">New to wallets? Learn more</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
