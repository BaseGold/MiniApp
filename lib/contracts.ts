import { base } from "wagmi/chains";

// Contract addresses on Base
export const CONTRACTS = {
  BGOLD: "0xe1dD2fA82b09D47474F8667DD70dB2D37133Ff15" as const,
  VNXAU: "0xAc3FE22294beaED9d1FD752323a6d06D12Ff3098" as const,
  WETH: "0x4200000000000000000000000000000000000006" as const,
  USDC: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913" as const,
};

// Holder tier threshold (100,000 BGOLD)
export const HOLDER_THRESHOLD = 100_000n * 10n ** 18n;

// BaseGold ABI (minimal for mini app)
export const BGOLD_ABI = [
  {
    inputs: [{ name: "account", type: "address" }],
    name: "balanceOf",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ name: "shareholder", type: "address" }],
    name: "checkPendingReflections",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "pan",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [],
    name: "totalSupply",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "getCirculatingSupply",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "distributor",
    outputs: [{ name: "", type: "address" }],
    stateMutability: "view",
    type: "function",
  },
] as const;

// Distributor ABI (for detailed share info)
export const DISTRIBUTOR_ABI = [
  {
    inputs: [{ name: "", type: "address" }],
    name: "shares",
    outputs: [
      { name: "amount", type: "uint256" },
      { name: "totalExcluded", type: "uint256" },
      { name: "totalRealised", type: "uint256" },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ name: "shareholder", type: "address" }],
    name: "getUnpaidEarnings",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "totalDistributed",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "totalShares",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
] as const;

// ERC20 ABI for VNXAU balance
export const ERC20_ABI = [
  {
    inputs: [{ name: "account", type: "address" }],
    name: "balanceOf",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "decimals",
    outputs: [{ name: "", type: "uint8" }],
    stateMutability: "view",
    type: "function",
  },
] as const;

export const CHAIN = base;
