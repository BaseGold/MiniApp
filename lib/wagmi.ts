import { http, createConfig } from "wagmi";
import { base } from "wagmi/chains";
import { coinbaseWallet, injected } from "wagmi/connectors";

export const wagmiConfig = createConfig({
  chains: [base],
  connectors: [
    coinbaseWallet({
      appName: "BaseGold",
      preference: "all", // Allows both smart wallet and browser extension
    }),
    injected(), // MetaMask, Rabby, etc. for local testing
  ],
  transports: {
    [base.id]: http(),
  },
  ssr: true,
});
