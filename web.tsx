export default function AexonSite() {
  return (
    <main className="min-h-screen bg-black text-red-600 flex flex-col items-center justify-center font-sans">
      {/* Logo Section */}
      <div className="flex flex-col items-center space-y-6">
        <img src="/AEXON-logo.png" alt="AEXON logo" className="w-40" />
        <h1 className="text-5xl tracking-widest font-bold">AEXON</h1>
        <p className="text-lg tracking-[0.3em] uppercase">We Dissolve Reality</p>
      </div>

      {/* Divider */}
      <div className="mt-16 w-32 border-t border-red-800" />

      {/* Brand Concept Section */}
      <section className="mt-12 max-w-2xl text-center text-neutral-300 leading-relaxed">
        <p>
          <span className="text-red-600 font-medium">AEXON</span> is a design studio where imagination transcends boundaries.
          We merge technology, philosophy, and design to question what is real — and create what comes after.
        </p>
        <p className="mt-4 text-base text-neutral-400">
          AEXON 是一個設計工作室，我們以想像力突破界限，融合科技、哲學與設計，質疑現實、創造未來。
        </p>
        <p className="mt-6 italic text-red-500">
          "Where Design Rewrites Reality."
        </p>
      </section>

      {/* Visual Motif */}
      <div className="absolute bottom-16 flex flex-col items-center opacity-70">
        <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
        <div className="w-px h-16 bg-red-800" />
      </div>
    </main>
  );
}