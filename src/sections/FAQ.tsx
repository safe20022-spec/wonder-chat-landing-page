import { useState } from 'react';

const FAQ_DATA = [
  {
    id: "01",
    question: "What platforms does WonderChat support?",
    answer: "WonderChat embeds seamlessly into any website built with WordPress, Webflow, Shopify, Wix, or custom React/Vite applications via a simple one-line script snippet."
  },
  {
    id: "02",
    question: "Does it support multiple languages?",
    answer: "Yes! WonderChat understands and responds in over 80 languages, including Arabic, Spanish, French, and German, automatically detecting your user's language."
  },
  {
    id: "03",
    question: "How secure is my company database data?",
    answer: "Security is our top priority. Your files and documentation are encrypted at rest and in transit, and we never use your proprietary data to train public models."
  },
  {
    id: "04",
    question: "Can I customize the chatbot's visual personality?",
    answer: "Absolutely. You can change the avatar, color palette, logo, and the tone of voice (e.g., professional, friendly, witty) directly from your setting dashboard."
  },
  {
    id: "05",
    question: "Do you offer a free trial period?",
    answer: "Yes, we offer a 14-day free trial with full access to core features so you can test syncing your data and embedding the assistant on your live staging site."
  }
];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="relative z-10 max-w-4xl mx-auto px-6 py-20 select-none">
      
      <div className="text-center space-y-2 mb-16">
        <h3 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-sans">
          FAQ's
        </h3>
        <p className="text-zinc-500 text-sm">
          Got questions? We've got answers to help you get started smoothly.
        </p>
      </div>

      <div className="divide-y divide-white/5 border-t border-b border-white/5">
        {FAQ_DATA.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div 
              key={item.id} 
              className="py-5 transition-all duration-300 group text-left"
            >
              <button
                onClick={() => toggleFAQ(item.id)}
                className="w-full flex items-center justify-between gap-6 text-left cursor-pointer focus:outline-none"
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${item.id}`}
                id={`faq-button-${item.id}`}
              >
                <div className="flex items-start gap-4 md:gap-8">
                  <span className="text-xs font-sans font-bold text-indigo-500/70 pt-1 tracking-wider">
                    {item.id}
                  </span>
                  <span className="text-sm md:text-base font-semibold text-zinc-200 group-hover:text-white transition-colors duration-200">
                    {item.question}
                  </span>
                </div>
                
                <span className={`text-xl font-sans text-zinc-500 group-hover:text-zinc-300 shrink-0 transition-transform duration-300 will-change-transform ${isOpen ? 'rotate-45 text-indigo-400' : ''}`}>
                  ＋
                </span>
              </button>

              <div 
                id={`faq-answer-${item.id}`}
                role="region"
                aria-labelledby={`faq-button-${item.id}`}
                className={`grid transition-all duration-300 ease-in-out text-zinc-400 text-xs md:text-sm leading-relaxed will-change-[grid-template-rows,opacity] ${
                  isOpen ? 'grid-rows-[1fr] opacity-100 mt-4 pl-12 md:pl-16' : 'grid-rows-[0fr] opacity-0 overflow-hidden'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pb-2 font-sans text-zinc-400">
                    {item.answer}
                  </p>
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </section>
  );
}