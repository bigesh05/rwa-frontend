"use client";

import { useState } from "react";
import { useAccount, useWriteContract } from "wagmi";
import contract from "@/contract/token.json";

export default function TokenizePage() {
  const { address } = useAccount();

  const [propertyName, setPropertyName] = useState("");
  const [valuation, setValuation] = useState("");
  const [totalTokens, setTotalTokens] = useState("");
  const [description, setDescription] = useState("");
  const [document, setDocument] = useState<File | null>(null);
  const [tokenPrice, setTokenPrice] = useState("");
  const [message, setMessage] = useState("");

  // Wagmi contract call
  const { writeContract, isPending } = useWriteContract({
    mutation: {
      onSuccess: () => setMessage("✅ Property tokenized successfully!"),
      onError: (err) => setMessage("❌ Failed: " + err.message),
    },
  });

  // Calculate price per token
  const calculatePrice = (val: string, tokens: string) => {
    if (!val || !tokens) return;
    const price = Number(val) / Number(tokens);
    setTokenPrice(price.toFixed(2));
  };

  const handleTokenize = async () => {
    if (!address) {
      return setMessage("⚠ Connect your wallet first.");
    }
    if (!propertyName || !valuation || !totalTokens || !description) {
      return setMessage("⚠ Please complete all fields.");
    }

    // Call smart contract function
    writeContract({
      abi: contract.abi,
      address: process.env.NEXT_PUBLIC_CONTRACT_ADDRESS as `0x${string}`,
      functionName: "mintProperty",
      args: [propertyName, Number(valuation), Number(totalTokens)],
    });
  };

  return (
    <main className="min-h-screen bg-[#0a0f1f] text-white flex justify-center px-4 py-10">
      <div className="w-full max-w-2xl bg-[#0d1326] p-8 rounded-xl shadow-lg border border-gray-700">

        <h1 className="text-center text-3xl font-bold mb-6">
          🏠 Tokenize Real Estate Asset
        </h1>

        <div className="flex flex-col gap-5">

          <input
            className="p-3 bg-[#111828] border border-gray-700 rounded-lg"
            placeholder="Property Name"
            value={propertyName}
            onChange={(e) => setPropertyName(e.target.value)}
          />

          <input
            className="p-3 bg-[#111828] border border-gray-700 rounded-lg"
            placeholder="Property Valuation (USD)"
            value={valuation}
            onChange={(e) => {
              setValuation(e.target.value);
              calculatePrice(e.target.value, totalTokens);
            }}
          />

          <input
            className="p-3 bg-[#111828] border border-gray-700 rounded-lg"
            placeholder="Total Tokens"
            value={totalTokens}
            onChange={(e) => {
              setTotalTokens(e.target.value);
              calculatePrice(valuation, e.target.value);
            }}
          />

          {/* Auto-calculated token price */}
          {tokenPrice && (
            <p className="text-gray-300">
              💰 <b>Price Per Token:</b> ${tokenPrice}
            </p>
          )}

          <textarea
            className="p-3 bg-[#111828] border border-gray-700 rounded-lg"
            placeholder="Property Description"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          {/* Document upload */}
          <input
            type="file"
            accept="application/pdf,image/*"
            className="p-3 bg-[#111828] border border-gray-700 rounded-lg"
            onChange={(e) => setDocument(e.target.files?.[0] || null)}
          />

          <button
            onClick={handleTokenize}
            disabled={isPending}
            className="p-3 bg-green-600 hover:bg-green-500 rounded-lg font-medium disabled:opacity-50"
          >
            {isPending ? "⏳ Tokenizing..." : "Tokenize Property"}
          </button>
        </div>

        {message && (
          <p className="mt-5 text-center bg-gray-900/40 p-3 rounded-lg">
            {message}
          </p>
        )}
      </div>
    </main>
  );
}
