"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAccount, useWriteContract } from "wagmi";

export default function BuyTokensPage() {
  const { address, isConnected } = useAccount();
  const { writeContractAsync } = useWriteContract();

  const [selectedProperty, setSelectedProperty] = useState<any>(null);
  const [amount, setAmount] = useState("");

  // ---- MOCK LISTINGS ----
  const properties = [
    {
      id: 1,
      name: "London Commercial Tower",
      price: 2.5,      // per token in USD
      supply: 50000,
      valuation: "5,000,000",
      token: "LCOMM",
      address: "0x1234PropertyContractA"
    },
    {
      id: 2,
      name: "Dubai Marina Apartment",
      price: 1.2,
      supply: 90000,
      valuation: "3,200,000",
      token: "DMAPT",
      address: "0x1234PropertyContractB"
    },
    {
      id: 3,
      name: "New York Times Square Office",
      price: 4.7,
      supply: 30000,
      valuation: "14,000,000",
      token: "NYTSQ",
      address: "0x1234PropertyContractC"
    }
  ];

  async function buyTokens() {
    if (!isConnected) {
      alert("Connect your wallet first.");
      return;
    }

    try {
      await writeContractAsync({
        abi: [
          {
            name: "buyTokens",
            type: "function",
            stateMutability: "payable",
            inputs: [{ name: "amount", type: "uint256" }],
            outputs: []
          }
        ],
        address: selectedProperty.address,
        functionName: "buyTokens",
        args: [BigInt(amount)],
        value: BigInt(amount) * BigInt(1e15), // mock ETH value
      });

      alert("Purchase successful!");
      setAmount("");
    } catch (e) {
      console.error(e);
      alert("Transaction failed");
    }
  }

  return (
    <div className="min-h-screen bg-[#020617] text-white px-6 py-10">

      <motion.h1
        className="text-4xl font-bold text-center mb-10 text-purple-400"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Buy Fractional RWA Tokens
      </motion.h1>

      {/* PROPERTY LIST GRID */}
      <div className="grid md:grid-cols-3 gap-8">
        {properties.map((p) => (
          <Card
            key={p.id}
            className={`bg-[#0f172a] border border-purple-500/30 rounded-xl cursor-pointer transition hover:border-purple-400 ${
              selectedProperty?.id === p.id ? "border-purple-400" : ""
            }`}
            onClick={() => setSelectedProperty(p)}
          >
            <CardContent className="p-6">
              <h2 className="text-xl font-bold mb-2 text-purple-300">{p.name}</h2>
              <p className="text-sm text-gray-300">Token: <span className="text-purple-400">{p.token}</span></p>
              <p className="text-sm text-gray-300">Price per token: <span className="text-green-400">${p.price}</span></p>
              <p className="text-sm text-gray-300">Available supply: {p.supply.toLocaleString()}</p>
              <p className="text-sm mb-4 text-gray-300">Property Value: ${p.valuation}</p>

            </CardContent>
          </Card>
        ))}
      </div>

      {/* PURCHASE BOX */}
      {selectedProperty && (
        <motion.div
          className="mt-12 max-w-xl mx-auto bg-[#0f172a] border border-purple-500/40 rounded-xl p-8 shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-2xl font-semibold mb-4 text-purple-300">
            Buy Tokens – {selectedProperty.name}
          </h2>

          <p className="mb-4 text-sm">
            Price per token: <span className="text-green-400">${selectedProperty.price}</span>
          </p>

          <input
            type="number"
            placeholder="Enter amount to buy"
            className="w-full p-3 rounded-lg bg-black/40 border border-purple-500/40 text-white mb-4"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <Button
            className="w-full bg-purple-600 hover:bg-purple-700"
            onClick={buyTokens}
          >
            Buy Now
          </Button>
        </motion.div>
      )}
    </div>
  );
}
