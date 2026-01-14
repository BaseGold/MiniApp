"use client";

import { useAccount, useReadContract, useReadContracts, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { CONTRACTS, BGOLD_ABI, DISTRIBUTOR_ABI, ERC20_ABI, HOLDER_THRESHOLD } from "./contracts";
import { formatUnits } from "viem";

export function useBGOLDBalance() {
  const { address } = useAccount();

  const { data, isLoading, refetch } = useReadContract({
    address: CONTRACTS.BGOLD,
    abi: BGOLD_ABI,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    query: {
      enabled: !!address,
    },
  });

  const balance = data ?? 0n;
  const formatted = formatUnits(balance, 18);
  const isHolder = balance >= HOLDER_THRESHOLD;

  return {
    balance,
    formatted,
    isHolder,
    isLoading,
    refetch,
  };
}

export function usePendingReflections() {
  const { address } = useAccount();

  const { data, isLoading, refetch } = useReadContract({
    address: CONTRACTS.BGOLD,
    abi: BGOLD_ABI,
    functionName: "checkPendingReflections",
    args: address ? [address] : undefined,
    query: {
      enabled: !!address,
    },
  });

  const pending = data ?? 0n;
  const formatted = formatUnits(pending, 18);

  return {
    pending,
    formatted,
    isLoading,
    refetch,
  };
}

export function useVNXAUBalance() {
  const { address } = useAccount();

  const { data, isLoading } = useReadContract({
    address: CONTRACTS.VNXAU,
    abi: ERC20_ABI,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    query: {
      enabled: !!address,
    },
  });

  const balance = data ?? 0n;
  const formatted = formatUnits(balance, 18);

  return {
    balance,
    formatted,
    isLoading,
  };
}

export function useClaimReflections() {
  const { writeContract, data: hash, isPending, error } = useWriteContract();

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const claim = () => {
    writeContract({
      address: CONTRACTS.BGOLD,
      abi: BGOLD_ABI,
      functionName: "pan",
    });
  };

  return {
    claim,
    hash,
    isPending,
    isConfirming,
    isSuccess,
    error,
  };
}

export function useDistributorStats() {
  const { address } = useAccount();

  const { data: distributorAddress } = useReadContract({
    address: CONTRACTS.BGOLD,
    abi: BGOLD_ABI,
    functionName: "distributor",
  });

  const { data: shareData } = useReadContract({
    address: distributorAddress,
    abi: DISTRIBUTOR_ABI,
    functionName: "shares",
    args: address ? [address] : undefined,
    query: {
      enabled: !!address && !!distributorAddress,
    },
  });

  const totalRealised = shareData?.[2] ?? 0n;

  return {
    totalRealised,
    formattedRealised: formatUnits(totalRealised, 18),
  };
}
