export default function Home() {
  return (
    <main className="min-h-screen w-full bg-[#0b0f19] text-white px-6 py-10">
      
      {/* Hero Section */}
      <section className="max-w-4xl mx-auto text-center mt-20">
        {/* Web3 Logo Placeholder */}
        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#4f46e5] to-[#9333ea] shadow-xl" />

        <h1 className="text-6xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-[#8b5cf6] to-[#6366f1] text-transparent bg-clip-text">
          RWA Tokenization
        </h1>

        <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto">
          A next-generation platform to tokenize real-world real estate assets,  
          fractionalize ownership, and unlock global liquidity — powered by Ethereum.
        </p>

        {/* CTA Buttons */}
        <div className="flex justify-center gap-6 mt-10">
          <a
            href="/mint"
            className="px-8 py-3 font-medium rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] transition shadow-lg shadow-indigo-500/30"
          >
            Mint Property NFT
          </a>

          <a
            href="/buy"
            className="px-8 py-3 font-medium rounded-xl border border-gray-700 hover:bg-gray-800 transition"
          >
            Buy Tokens
          </a>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-28 max-w-6xl mx-auto">

        {/* Card 1 */}
        <div className="p-6 rounded-2xl bg-[#111827] border border-gray-800 hover:border-indigo-500/50 transition shadow-lg shadow-black/40">
          <h3 className="text-xl font-semibold mb-2">Fractional Ownership</h3>
          <p className="text-gray-400 text-sm">
            Tokenize assets into ERC-20 tokens and allow investors to
            purchase fractions of high-value real estate properties.
          </p>
        </div>

        {/* Card 2 */}
        <div className="p-6 rounded-2xl bg-[#111827] border border-gray-800 hover:border-indigo-500/50 transition shadow-lg shadow-black/40">
          <h3 className="text-xl font-semibold mb-2">Secure Escrow</h3>
          <p className="text-gray-400 text-sm">
            All funds are locked in smart-contract escrow until verification,
            ensuring transparent and trustless settlement.
          </p>
        </div>

        {/* Card 3 */}
        <div className="p-6 rounded-2xl bg-[#111827] border border-gray-800 hover:border-indigo-500/50 transition shadow-lg shadow-black/40">
          <h3 className="text-xl font-semibold mb-2">On-Chain Registry</h3>
          <p className="text-gray-400 text-sm">
            Each property has a unique immutable on-chain registry entry
            verifying ownership, valuation, and legal metadata.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-500 mt-20 text-sm">
        © {new Date().getFullYear()} RWA Tokenization — Built for the Future of Finance.
      </footer>
    </main>
  );
}
