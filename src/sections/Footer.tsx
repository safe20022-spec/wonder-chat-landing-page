const Footer = () => {
  return (
    <footer className="relative z-10 max-w-5xl mx-auto px-6 pb-12 mt-16">
      <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-zinc-500">
        
        <div className="flex items-center gap-2 font-bold text-sm tracking-wider text-white">
          <span className="w-5 h-5 rounded bg-indigo-600 flex items-center justify-center text-[10px]">W</span>
          WonderChat<span className="text-indigo-500">.ai</span>
        </div>
        
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          <a href="#privacy" className="hover:text-zinc-300 transition">Privacy Policy</a>
          <a href="#terms" className="hover:text-zinc-300 transition">Terms of Service</a>
          <a href="#contact" className="hover:text-zinc-300 transition">Contact Us</a>
        </div>
        
        <p className="font-mono">© 2026 WonderChat. All rights reserved.</p>
      </div>
    </footer>
  );
}
export default Footer;