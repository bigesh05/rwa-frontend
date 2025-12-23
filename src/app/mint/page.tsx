"use client";

import { useState } from "react";
import { useAccount, useWriteContract } from "wagmi";
// Temporary placeholder until ABI is generated
const contract: any = {};

export default function MintPage() {
  const { address } = useAccount();

  const [name, setName] = useState("");
  const [value, setValue] = useState("");
  const [tokens, setTokens] = useState("");
  const [message, setMessage] = useState("");

  const { writeContract, isPending } = useWriteContract({
    mutation: {
      onSuccess: () => setMessage("✅ Property minted successfully!"),
      onError: (err) => setMessage("❌ Transaction failed: " + err.message),
    },
  });

  const handleMint = async () => {
    if (!name || !value || !tokens) {
      setMessage("⚠ Please fill all fields");
      return;
    }

    if (!address) {
      setMessage("⚠ Connect your wallet first");
      return;
    }

    writeContract({
      abi: contract.abi,
      address: process.env.NEXT_PUBLIC_CONTRACT_ADDRESS as `0x${string}`,
      functionName: "mintProperty",
      args: [name, Number(value), Number(tokens)],
    });
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-10 bg-[#0a0f1f] text-white">
      <div className="w-full max-w-xl bg-[#0d1326] p-8 rounded-2xl shadow-xl border border-gray-700/40">
        <h1 className="text-3xl font-bold mb-6 text-center">
          🏗 Mint Real Estate NFT
        </h1>

        <div className="flex flex-col gap-4">
          <input
            placeholder="Property Name"
            className="p-3 bg-[#111828] border border-gray-700 rounded-lg text-white"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            placeholder="Property Value (USD)"
            className="p-3 bg-[#111828] border border-gray-700 rounded-lg text-white"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />

          <input
            placeholder="Total Tokens"
            className="p-3 bg-[#111828] border border-gray-700 rounded-lg text-white"
            value={tokens}
            onChange={(e) => setTokens(e.target.value)}
          />

          <button
            onClick={handleMint}
            disabled={isPending}
            className="p-3 bg-blue-600 hover:bg-blue-500 transition rounded-lg font-medium disabled:opacity-50"
          >
            {isPending ? "⏳ Minting..." : "Mint Property NFT"}
          </button>
        </div>

        {message && (
          <p className="mt-4 text-center text-gray-300 bg-gray-900/40 p-3 rounded-lg">
            {message}
          </p>
        )}
      </div>
    </main>
  );
}
