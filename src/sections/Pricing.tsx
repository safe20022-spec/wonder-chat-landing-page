import { useAuthStore } from '../store/useAuthStore';

const PLANS = [
  {
    name: 'Starter',
    price: '$0',
    description: 'Perfect for testing our AI capabilities on your personal website.',
    features: [
      '1 AI Chatbot Assistant',
      'Up to 30 converted leads/mo',
      '20 message credits/mo',
      'Sync 1 Knowledge Source (PDF/Link)',
      'Standard response speed',
    ],
    buttonText: 'Get Started Free',
    popular: false,
    gradient: 'from-zinc-950 to-zinc-900/50',
  },
  {
    name: 'Pro Pack',
    price: '$49',
    period: '/month',
    description: 'Advanced features and training scaling for growing businesses.',
    features: [
      '3 Active AI Chatbots',
      'Unlimited converted leads',
      '2,000 message credits/mo',
      'Multi-Source Sync (Notion, Drive)',
      'Priority AI engine (Fast response)',
      'Custom Bot branding & Themes',
      '80+ Languages supported',
    ],
    buttonText: 'Upgrade to Pro 🚀',
    popular: true,
    gradient: 'from-indigo-950/40 via-purple-950/20 to-zinc-950',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Full white-label control and dedicated neural processing power.',
    features: [
      'Unlimited Active Chatbots',
      'Unlimited message credits',
      'Dedicated LLM fine-tuning',
      'Custom API & Webhook access',
      'Dedicated Success Manager',
      'SLA 99.9% Uptime Guarantee',
    ],
    buttonText: 'Contact Sales',
    popular: false,
    gradient: 'from-zinc-950 to-zinc-900/50',
  },
];

const Pricing = () => {
  const openAuthModal = useAuthStore((state) => state.openAuthModal);
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);

  const handleAction = () => {
    if (!isLoggedIn) {
      openAuthModal('signup');
    } else {
      alert('Redirecting to secure checkout portal...');
    }
  };

  return (
    <section id="pricing" className="relative z-10 max-w-7xl mx-auto px-6 py-24 select-none">
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-purple-600/5 blur-[150px] rounded-full pointer-events-none -z-10 will-change-transform" />

      <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-purple-400 font-sans bg-purple-950/40 border border-purple-500/30 px-3 py-1 rounded-full tracking-wider">
          Transparent Pricing
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Flexible plans tailored to your scale
        </h2>
        <p className="text-zinc-400 text-sm md:text-base">
          No hidden fees. Upgrade, downgrade, or cancel your automated AI assistance pipeline anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
        {PLANS.map((plan, index) => (
          <div
            key={index}
            className={`rounded-3xl p-8 bg-gradient-to-br ${plan.gradient} border ${
              plan.popular 
                ? 'border-purple-500/40 shadow-2xl shadow-purple-500/10 scale-105 md:translate-y-[-12px]' 
                : 'border-white/5 shadow-xl'
            } flex flex-col justify-between relative overflow-hidden group transition-all duration-300 hover:border-white/20 will-change-transform`}
          >
            
            <div className="space-y-4 text-left">
              <h3 className="text-lg font-bold text-white tracking-wide">{plan.name}</h3>
              <div className="flex items-baseline text-white">
                <span className="text-4xl md:text-5xl font-extrabold tracking-tight">{plan.price}</span>
                {plan.period && <span className="text-zinc-500 text-sm ml-1 font-medium font-sans">{plan.period}</span>}
              </div>
              <p className="text-zinc-400 text-xs leading-relaxed min-h-[32px]">{plan.description}</p>
              
              <hr className="border-white/5 my-4" />

              <ul className="space-y-3 pt-2">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-2.5 text-xs text-zinc-300">
                    <svg 
                      className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${plan.popular ? 'text-purple-400' : 'text-indigo-400'}`} 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor" 
                      strokeWidth="3"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8">
              <button
                onClick={handleAction}
                className={`w-full py-3 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                  plan.popular
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-600/25'
                    : 'bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white border border-white/10'
                }`}
              >
                {plan.buttonText}
              </button>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
};

export default Pricing;