import "./globals.css";
import type { Metadata } from "next";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "RWA Tokenization",
  description: "Tokenize real world assets on-chain",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full w-full">
      <body className="h-full w-full m-0 p-0 overflow-x-hidden bg-gradient-to-br from-black via-[#0a0f24] to-black text-white">
        <Providers>

          {/* NAVBAR */}
          <nav className="w-full p-5 border-b border-white/10 bg-black/40 backdrop-blur-md flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-purple-500 shadow-[0_0_10px_#a855f7]" />
              <span className="text-xl font-semibold tracking-wide">
                RWA Tokenization
              </span>
            </div>

            {/* Links */}
            <div className="flex items-center gap-8">
              <a href="/" className="hover:text-purple-400 transition">Home</a>
              <a href="/mint" className="hover:text-purple-400 transition">Mint</a>
              <a href="/buy" className="hover:text-purple-400 transition">Buy Tokens</a>
              <a href="/portfolio" className="hover:text-purple-400 transition">Portfolio</a>
            </div>
          </nav>

          <main className="p-6 min-h-screen w-full">
            {children}
          </main>

        </Providers>
      </body>
    </html>
  );
}
