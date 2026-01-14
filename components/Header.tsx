"use client";

import { useAccount, useDisconnect } from "wagmi";
import { useState } from "react";
import { WalletModal } from "./WalletModal";
import { useTheme } from "@/lib/theme";
import Image from "next/image";

export function Header() {
  const { address, connector } = useAccount();
  const { disconnect } = useDisconnect();
  const { theme, toggleTheme } = useTheme();
  const [showModal, setShowModal] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const formatAddress = (addr: string) =>
    `${addr.slice(0, 6)}...${addr.slice(-4)}`;

  return (
    <>
      <header className="flex items-center justify-between p-4">
        {/* Logo */}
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
            <span className="font-bold text-[var(--text-primary)] text-base tracking-tight block leading-tight">BaseGold</span>
            <span className="text-[var(--text-muted)] text-[10px] uppercase tracking-wider font-medium">Portfolio</span>
          </div>
        </div>

        {/* Right section: Theme toggle + Wallet */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-[var(--bg-tertiary)] hover:bg-[var(--bg-elevated)] border border-[var(--border-primary)] hover:border-[var(--border-hover)] transition-all"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? (
              <svg className="w-5 h-5 text-[var(--gold-text)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-[var(--gold-text)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          {/* Wallet Button */}
          {address ? (
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="bg-[var(--bg-secondary)] hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] font-medium py-2.5 px-4 rounded-xl transition-all text-sm flex items-center gap-2.5 border border-[var(--border-primary)] hover:border-[var(--border-hover)]"
            >
              <span className="status-dot status-dot-success" />
              <span className="font-mono text-[13px]">{formatAddress(address)}</span>
              <svg className={`w-4 h-4 text-[var(--text-muted)] transition-transform duration-200 ${showMenu ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {showMenu && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowMenu(false)}
                />
                <div className="absolute top-full right-0 mt-2 card rounded-xl shadow-2xl overflow-hidden z-50 min-w-[260px] animate-scale-in">
                  {/* Profile Section */}
                  <div className="p-5 border-b border-[var(--border-primary)]">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#F5D54A] via-[#FFD700] to-[#B8860B] rounded-xl flex items-center justify-center gold-glow-soft">
                        <span className="text-[var(--text-inverse)] font-bold text-sm leading-none">
                          {address.slice(2, 4).toUpperCase()}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[var(--text-primary)] font-semibold text-sm">{formatAddress(address)}</p>
                        <p className="text-[var(--text-muted)] text-xs mt-0.5 truncate">{connector?.name}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(address);
                      }}
                      className="w-full flex items-center justify-center gap-2 text-[var(--text-tertiary)] hover:text-[var(--gold-text)] text-xs py-2.5 px-3 bg-[var(--bg-tertiary)] hover:bg-[var(--bg-elevated)] rounded-lg transition-colors border border-[var(--border-primary)]"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Address
                    </button>
                  </div>

                  {/* Actions */}
                  <div className="p-2">
                    <button
                      onClick={() => {
                        disconnect();
                        setShowMenu(false);
                      }}
                      className="w-full p-3 text-left text-red-400 hover:bg-red-400/5 rounded-lg text-sm transition-colors flex items-center gap-3"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      Disconnect Wallet
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        ) : (
          <button
            onClick={() => setShowModal(true)}
            className="btn-gold py-2.5 px-6 rounded-xl text-sm"
          >
            Connect
          </button>
        )}
        </div>
      </header>

      <WalletModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </>
  );
}
