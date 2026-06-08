import { useAuthStore } from '../store/useAuthStore';

const CoreSolution = () => {
  const openAuthModal = useAuthStore((state) => state.openAuthModal);

  return (
    <section id="services" className="relative z-10 max-w-7xl mx-auto px-6 py-24 select-none">
      
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 font-mono bg-indigo-950/40 border border-indigo-500/30 px-3 py-1 rounded-full">
          Core Solutions & Services
        </span>
        <h2 className="text-3xl my-8 md:text-5xl font-extrabold text-white tracking-tight">
          Supercharge your business with AI capabilities
        </h2>
        <p className="text-zinc-400 text-sm md:text-base">
          From self-serve customer support to deep analytical insights, discover how WonderChat automates your entire workflow.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="md:col-span-2 rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-br from-zinc-950 via-zinc-900/40 to-indigo-950/20 border border-white/10 shadow-xl relative overflow-hidden group">
          <div className="space-y-4 max-w-md text-left">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 font-mono">24/7 Support</span>
            <h3 className="text-xl md:text-2xl font-bold text-white">Self-Serve Customer Support</h3>
            <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
              Provide instant, accurate responses to your customers' questions by training our AI chatbot on your existing documentation, website content, and support tickets.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="w-8 h-8 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center text-xs text-white font-sans">
                U
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Alex Cononay</p>
                <p className="text-[10px] text-zinc-500">VP of Customer Success</p>
              </div>
            </div>
          </div>
          
          <div className="relative w-40 h-40 flex items-center justify-center bg-indigo-600/10 border border-indigo-500/20 rounded-2xl p-6 shadow-xl shrink-0 group-hover:border-indigo-500/40 transition-colors duration-300">
            <span className="text-5xl animate-bounce duration-1000 will-change-transform" role="img" aria-label="robot">🤖</span>
            <div className="absolute inset-0 bg-indigo-500/10 rounded-2xl blur-xl -z-10 animate-pulse" />
          </div>
        </div>

        <div className="md:col-span-1 rounded-3xl p-8 flex flex-col justify-between gap-6 bg-gradient-to-b from-zinc-950 to-zinc-900/40 border border-white/10 shadow-xl relative overflow-hidden group">
          <div className="space-y-3 text-left">
            <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400 font-mono">Knowledge Base</span>
            <h3 className="text-xl font-bold text-white">Multi-Source Training</h3>
            <p className="text-zinc-400 text-xs leading-relaxed">
              Sync data seamlessly from Notion, Google Drive, PDFs, or scrape entire websites with one single click.
            </p>
          </div>
          <div className="flex justify-center items-center gap-3 bg-white/5 border border-white/5 p-4 rounded-xl font-sans text-xl">
            <span className="p-2 bg-zinc-900 border border-white/10 rounded-lg shadow" title="PDF">📄</span>
            <span className="p-2 bg-zinc-900 border border-white/10 rounded-lg shadow animate-pulse" title="Notion">📝</span>
            <span className="p-2 bg-zinc-900 border border-white/10 rounded-lg shadow" title="Cloud">🌐</span>
          </div>
        </div>

        <div className="md:col-span-1 rounded-3xl p-8 flex flex-col justify-between gap-6 bg-gradient-to-b from-zinc-950 to-zinc-900/40 border border-white/10 shadow-xl relative overflow-hidden group">
          <div className="space-y-3 text-left">
            <span className="text-[10px] font-bold uppercase tracking-wider text-pink-400 font-mono">Global Scale</span>
            <h3 className="text-xl font-bold text-white">Multi-Lingual Fluency</h3>
            <p className="text-zinc-400 text-xs leading-relaxed">
              Your AI chatbot automatically detects and replies in over 80+ languages, including Arabic, English, and Spanish.
            </p>
          </div>
          <div className="relative h-14 overflow-hidden rounded-xl bg-purple-950/20 border border-purple-500/20 flex items-center justify-around text-xs text-purple-300 font-medium font-sans">
            <span className="animate-pulse">مرحباً 👋</span>
            <span className="text-zinc-600">|</span>
            <span>Hello 🌍</span>
            <span className="text-zinc-600">|</span>
            <span>Hola 🇪🇸</span>
          </div>
        </div>

        <div className="md:col-span-2 rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-br from-zinc-950 via-zinc-900/40 to-purple-950/10 border border-white/10 shadow-xl relative overflow-hidden group">
          <div className="space-y-4 max-w-md text-left">
            <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400 font-mono">Analytics</span>
            <h3 className="text-xl md:text-2xl font-bold text-white">Deep Conversation Insights</h3>
            <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
              Monitor chats in real-time, review customer satisfaction scores, and discover user intent gaps to constantly improve your bot performance.
            </p>
            <button 
              onClick={() => openAuthModal('signup')}
              className="text-xs text-purple-400 font-semibold flex items-center gap-1.5 hover:text-purple-300 transition cursor-pointer group/btn"
            >
              Explore Analytics Dashboard 
              <span className="transform group-hover/btn:translate-x-1 transition-transform">→</span>
            </button>
          </div>
          
          <div className="w-full md:w-56 bg-zinc-900/80 border border-white/5 rounded-2xl p-4 font-sans text-[10px] text-zinc-500 space-y-2.5 shadow-inner shrink-0">
            <div className="flex justify-between border-b border-white/5 pb-1 text-purple-400">
              <span>Metric</span>
              <span>Value</span>
            </div>
            <div className="flex justify-between">
              <span>Accuracy Rate</span>
              <span className="text-emerald-400 font-bold">98.4%</span>
            </div>
            <div className="flex justify-between">
              <span>Avg Response Time</span>
              <span className="text-white">0.8s</span>
            </div>
            <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden mt-1">
              <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full w-[85%]" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default CoreSolution;