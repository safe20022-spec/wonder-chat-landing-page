import { useForm } from 'react-hook-form';

interface ContactFormInputs {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMAIL_REGEX = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

const Contact = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormInputs>({
    mode: 'onBlur'
  });

  const onSubmit = async (data: ContactFormInputs) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    alert(`Thank you ${data.name}! Your message has been sent successfully. 🚀`);
    reset();
  };

  return (
    <section id="contact" className="relative z-10 max-w-7xl mx-auto px-6 py-24 select-none">
      
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none -z-10 will-change-transform" />

      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 font-sans bg-indigo-950/40 border border-indigo-500/30 px-3 py-1 rounded-full tracking-wider">
          Get In Touch
        </span>
        <h2 className="text-3xl my-8 md:text-5xl font-extrabold text-white tracking-tight">
          We're here to help your scale
        </h2>
        <p className="text-zinc-400 text-sm md:text-base">
          Have questions about enterprise custom LLMs or implementation? Drop us a line.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-stretch max-w-6xl mx-auto">
        
        <div className="lg:col-span-2 flex flex-col justify-between gap-6">
          
          <div className="rounded-3xl p-6 bg-gradient-to-br from-zinc-950 to-zinc-900/40 border border-white/5 space-y-3 text-left transition-colors duration-300 hover:border-white/10 group">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
            </div>
            <h4 className="text-sm font-bold text-white tracking-wide">Email Support</h4>
            <p className="text-zinc-400 text-xs leading-relaxed">Our support team is online 24/7 to clear your technical blocks.</p>
            <p className="text-xs text-indigo-400 font-sans pt-1">support@wonderchat.ai</p>
          </div>

          <div className="rounded-3xl p-6 bg-gradient-to-br from-zinc-950 to-zinc-900/40 border border-white/5 space-y-3 text-left transition-colors duration-300 hover:border-white/10 group">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z"/>
              </svg>
            </div>
            <h4 className="text-sm font-bold text-white tracking-wide">Live Developer Chat</h4>
            <p className="text-zinc-400 text-xs leading-relaxed">Test our specialized chat modules and talk to our lead system engineers.</p>
            <p className="text-xs text-purple-400 font-sans pt-1">Available inside current dashboard</p>
          </div>

          <div className="rounded-3xl p-6 bg-gradient-to-br from-zinc-950 to-zinc-900/40 border border-white/5 space-y-3 text-left transition-colors duration-300 hover:border-white/10 group">
            <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 group-hover:bg-pink-600 group-hover:text-white transition-all duration-300">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
            </div>
            <h4 className="text-sm font-bold text-white tracking-wide">HQ Office</h4>
            <p className="text-zinc-400 text-xs leading-relaxed">Come say hi at our collaborative physical workspace environment.</p>
            <p className="text-xs text-pink-400 font-sans pt-1">100 Pine St, San Francisco, CA</p>
          </div>

        </div>

        <div className="lg:col-span-3 rounded-3xl p-8 md:p-10 bg-gradient-to-br from-zinc-950 via-zinc-900/40 to-indigo-950/20 border border-white/10 shadow-2xl relative overflow-hidden">
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 text-left">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Your Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className={`w-full bg-white/5 border ${errors.name ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-indigo-500'} rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none transition`}
                  {...register('name', { required: 'Name is required' })}
                />
                {errors.name && <p className="text-[11px] text-red-500 mt-1 pl-1 font-sans">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Email Address</label>
                <input
                  type="email"
                  placeholder="john@company.com"
                  className={`w-full bg-white/5 border ${errors.email ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-indigo-500'} rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none transition`}
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: { value: EMAIL_REGEX, message: 'Invalid email address' }
                  })}
                />
                {errors.email && <p className="text-[11px] text-red-500 mt-1 pl-1 font-sans">{errors.email.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">Subject</label>
              <input
                type="text"
                placeholder="How can we assist your business?"
                className={`w-full bg-white/5 border ${errors.subject ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-indigo-500'} rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none transition`}
                {...register('subject', { required: 'Subject is required' })}
              />
              {errors.subject && <p className="text-[11px] text-red-500 mt-1 pl-1 font-sans">{errors.subject.message}</p>}
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">Message</label>
              <textarea
                rows={5}
                placeholder="Describe your enterprise requirements or question in detail..."
                className={`w-full bg-white/5 border ${errors.message ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-indigo-500'} rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none transition resize-none`}
                {...register('message', { required: 'Message body cannot be empty' })}
              />
              {errors.message && <p className="text-[11px] text-red-500 mt-1 pl-1 font-sans">{errors.message.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:from-zinc-800 disabled:to-zinc-800 text-white font-medium py-3 rounded-xl text-sm transition-all duration-300 shadow-lg shadow-indigo-600/25 cursor-pointer flex items-center justify-center gap-2 transform active:scale-[0.99]"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending Message...
                </>
              ) : (
                'Send Message To Team ✉'
              )}
            </button>

          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;