"use client";

import { useAccount } from "wagmi";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function PortfolioPage() {
  const { address, isConnected } = useAccount();

  // ---- MOCK PORTFOLIO DATA ----
  const portfolio = [
    {
      token: "LCOMM",
      name: "London Commercial Tower",
      amount: 1500,
      price: 2.5,
      value: 1500 * 2.5,
    },
    {
      token: "DMAPT",
      name: "Dubai Marina Apartment",
      amount: 2400,
      price: 1.2,
      value: 2400 * 1.2,
    },
    {
      token: "NYTSQ",
      name: "New York Times Square Office",
      amount: 600,
      price: 4.7,
      value: 600 * 4.7,
    },
  ];

  const totalValue = portfolio.reduce((sum, p) => sum + p.value, 0);

  const chartData = portfolio.map((p) => ({
    name: p.token,
    value: p.value,
  }));

  const transactions = [
    {
      type: "Buy",
      token: "LCOMM",
      amount: 500,
      date: "2025-02-10",
    },
    {
      type: "Buy",
      token: "DMAPT",
      amount: 1200,
      date: "2025-02-08",
    },
    {
      type: "Buy",
      token: "NYTSQ",
      amount: 300,
      date: "2025-02-05",
    },
  ];

  const COLORS = ["#8b5cf6", "#f472b6", "#34d399"];

  return (
    <div className="min-h-screen bg-[#020617] text-white px-6 py-10">
      <motion.h1
        className="text-4xl font-bold text-center mb-10 text-purple-400"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Your Portfolio
      </motion.h1>

      {/* Wallet Address + Total Value */}
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        <Card className="bg-[#0f172a] border border-purple-500/30 rounded-xl">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-purple-300 mb-2">Wallet</h2>
            <p className="text-sm text-gray-300">
              {isConnected ? address : "Connect wallet to view portfolio"}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#0f172a] border border-purple-500/30 rounded-xl">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-purple-300 mb-2">
              Total Portfolio Value
            </h2>
            <p className="text-3xl font-bold text-green-400">
              ${totalValue.toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Portfolio Table */}
      <Card className="bg-[#0f172a] border border-purple-500/30 rounded-xl mb-12">
        <CardContent className="p-6">
          <h2 className="text-2xl font-semibold text-purple-300 mb-4">
            Owned Tokens
          </h2>
          <table className="w-full text-sm text-gray-300">
            <thead>
              <tr className="text-purple-400 border-b border-purple-500/20">
                <th className="py-2 text-left">Token</th>
                <th className="py-2 text-left">Property</th>
                <th className="py-2 text-right">Amount</th>
                <th className="py-2 text-right">Value (USD)</th>
              </tr>
            </thead>
            <tbody>
              {portfolio.map((p, i) => (
                <tr
                  key={i}
                  className="border-b border-purple-500/10 hover:bg-purple-900/10"
                >
                  <td className="py-2 text-gray-200">{p.token}</td>
                  <td className="py-2 text-gray-200">{p.name}</td>
                  <td className="py-2 text-right text-gray-200">{p.amount.toLocaleString()}</td>
                  <td className="py-2 text-right text-green-400">
                    ${p.value.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Portfolio Pie Chart with Legend */}
      <Card className="bg-[#0f172a] border border-purple-500/30 rounded-xl mb-12">
        <CardContent className="p-6">
          <h2 className="text-2xl font-semibold text-purple-300 mb-4">
            Portfolio Distribution
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  label
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e1b4b",
                    borderRadius: "8px",
                    border: "1px solid #c084fc",
                  }}
                  labelStyle={{ color: "#c084fc" }}
                  itemStyle={{ color: "white" }}
                />
                <Legend
                  verticalAlign="bottom"
                  align="center"
                  wrapperStyle={{ color: "white", marginTop: 10 }}
                  formatter={(value, entry) => (
                    <span style={{ color: "#c084fc" }}>{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Recent Transactions */}
      <Card className="bg-[#0f172a] border border-purple-500/30 rounded-xl mb-20">
        <CardContent className="p-6">
          <h2 className="text-2xl font-semibold text-purple-300 mb-4">
            Recent Transactions
          </h2>

          <table className="w-full text-sm text-gray-300">
            <thead>
              <tr className="text-purple-400 border-b border-purple-500/20">
                <th className="py-2 text-left">Type</th>
                <th className="py-2 text-left">Token</th>
                <th className="py-2 text-right">Amount</th>
                <th className="py-2 text-right">Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t, i) => (
                <tr
                  key={i}
                  className="border-b border-purple-500/10 hover:bg-purple-900/10"
                >
                  <td className="py-2 text-gray-200">{t.type}</td>
                  <td className="py-2 text-gray-200">{t.token}</td>
                  <td className="py-2 text-right text-gray-200">{t.amount.toLocaleString()}</td>
                  <td className="py-2 text-right text-gray-200">{t.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
