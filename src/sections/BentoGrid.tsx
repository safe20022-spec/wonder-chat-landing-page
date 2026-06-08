const BentoGrid = () => {
  return (
    <section id="features" className="relative z-10 max-w-7xl mx-auto px-6 pb-20 mt-4 space-y-12 select-none">
      
      <div className="text-center space-y-3">
        <h3 className="text-3xl md:text-4xl font-extrabold text-white my-4 tracking-tight">
          5 minute set-up process
        </h3>
        <p className="text-zinc-400 text-sm max-w-lg mx-auto my-4">
          An intuitive 3-step workflow designed to get your tailored AI up and running on your platform instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* الخطوة 01 */}
        <div className="md:col-span-12 glass-card rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 bg-zinc-950/40 border border-white/5 text-left">
          <div className="space-y-2 max-w-md">
            <span className="text-[10px] uppercase font-sans text-indigo-400 font-bold tracking-wider">Step 01 — Data Sync</span>
            <h4 className="text-lg font-bold text-white">Share a link or PDF file</h4>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Provide a link to your PDF or input your website link and WonderChat will create a chatbot custom tailored to your business knowledge base within 5 minutes.
            </p>
          </div>
          <div className="bg-black/40 border border-white/5 rounded-xl p-4 w-full md:w-64 space-y-2 text-[11px] font-sans">
            <div className="flex justify-between p-2 bg-indigo-600/10 rounded border border-indigo-500/20 text-indigo-300">
              <span className="flex items-center gap-1.5"><span role="img" aria-label="pdf">📄</span> document_v4.pdf</span>
              <span className="text-emerald-400 font-semibold">Synced</span>
            </div>
            <div className="flex justify-between p-2 bg-zinc-900 rounded border border-white/5 text-zinc-500">
              <span className="flex items-center gap-1.5"><span role="img" aria-label="link">🔗</span> help.wonderchat.ai/faq</span>
              <span className="animate-pulse">Loading...</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-6 glass-card rounded-2xl p-6 flex flex-col justify-between gap-6 bg-zinc-950/40 border border-white/5 text-left">
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-sans text-purple-400 font-bold tracking-wider">Step 02 — Design</span>
            <h4 className="text-lg font-bold text-white">Customize Your Chatbot</h4>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Perfect and customize user profile, custom profile picture, response language, base personality, visual color layout and more.
            </p>
          </div>
          <div className="bg-black/30 border border-white/5 rounded-xl p-4 space-y-3">
            <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
              <div className="bg-indigo-500 h-full w-[75%] will-change-transform" />
            </div>
            <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
              <div className="bg-purple-500 h-full w-[40%] will-change-transform" />
            </div>
          </div>
        </div>

        <div className="md:col-span-6 glass-card rounded-2xl p-6 flex flex-col justify-between gap-6 bg-zinc-950/40 border border-white/5 text-left">
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-sans text-pink-400 font-bold tracking-wider">Step 03 — Go Live</span>
            <h4 className="text-lg font-bold text-white">Ready in 5 Minutes</h4>
            <p className="text-zinc-400 text-sm leading-relaxed">
              With absolute minimal latency, the chatbot is completely ready to test instantly, respond to users, capture leads, and convert visitors 24/7.
            </p>
          </div>
          <div className="bg-zinc-950 border border-white/5 rounded-xl p-3 text-[10px] font-mono text-zinc-400 text-left relative group/code overflow-x-auto select-all">
            <div className="absolute right-2 top-2 opacity-0 group-hover/code:opacity-100 transition text-[9px] bg-zinc-900 border border-white/10 px-1.5 py-0.5 rounded text-zinc-500">
              Code Widget
            </div>
            <pre className="whitespace-pre-wrap break-all">
              <code>{`<script src="https://cdn.wonderchat.ai/widget.js" defer></script>`}</code>
            </pre>
          </div>
        </div>

      </div>
    </section>
  );
}

export default BentoGrid;