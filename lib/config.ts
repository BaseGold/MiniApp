// Feature flags for the mini app
export const config = {
  features: {
    predictions: {
      enabled: false, // Set to true when GoldXBT API is ready
      comingSoon: true,
    },
    claimReflections: {
      enabled: true,
      comingSoon: false,
    },
    buyBGOLD: {
      enabled: true,
      comingSoon: false,
    },
  },

  // API endpoints
  api: {
    goldxbt: process.env.NEXT_PUBLIC_GOLDXBT_API_URL || "https://goldonbase.xyz/api",
  },

  // Social links
  links: {
    website: "https://goldonbase.xyz",
    twitter: "https://x.com/goldonbasexyz",
    telegram: "https://t.me/basegold",
    buy: "https://aerodrome.finance/swap?from=eth&to=0xe1dd2fa82b09d47474f8667dd70db2d37133ff15&chain0=8453&chain1=8453",
    chart: "https://dexscreener.com/base/0xe1dd2fa82b09d47474f8667dd70db2d37133ff15",
  },
};
