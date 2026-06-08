import { useForm } from 'react-hook-form';
import { useAuthStore } from '../store/useAuthStore';

interface AuthFormInputs {
  name?: string;
  email: string;
  password?: string;
}

const AuthModal = () => {
  const { isAuthModalOpen, modalType, closeAuthModal, login } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AuthFormInputs>();

  const onSubmit = (data: AuthFormInputs) => {
    const userName = modalType === 'signup' ? data.name || 'User' : data.email.split('@')[0];
    
    login({
      name: userName,
      email: data.email,
    });

    reset(); 
  };

  if (!isAuthModalOpen) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4 animate-fade-in">
      
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-pointer"
        onClick={() => { closeAuthModal(); reset(); }}
      />

      <div className="relative w-full max-w-md bg-zinc-950/80 border border-white/10 rounded-3xl p-8 shadow-2xl shadow-purple-500/10 backdrop-blur-xl z-10 overflow-hidden">
        
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-600/20 blur-2xl rounded-full pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-indigo-600/20 blur-2xl rounded-full pointer-events-none" />

        <button 
          onClick={() => { closeAuthModal(); reset(); }}
          className="absolute top-4 right-4 text-zinc-500 hover:text-white transition text-lg cursor-pointer"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold text-white mb-2 text-center">
          {modalType === 'signup' ? 'Create your Account' : 'Welcome Back'}
        </h2>
        <p className="text-xs text-zinc-400 text-center mb-6">
          {modalType === 'signup' ? 'Start your AI automation journey free today' : 'Enter your details to access your bot dashboard'}
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          
          {modalType === 'signup' && (
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className={`w-full bg-white/5 border ${errors.name ? 'border-red-500/50' : 'border-white/10'} rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition`}
                {...register('name', { required: modalType === 'signup' ? 'Name is required' : false })}
              />
              {errors.name && <p className="text-[11px] text-red-500 mt-1 pl-1">{errors.name.message}</p>}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">Email Address</label>
            <input
              type="email"
              placeholder="name@company.com"
              className={`w-full bg-white/5 border ${errors.email ? 'border-red-500/50' : 'border-white/10'} rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition`}
              {...register('email', { 
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address'
                }
              })}
            />
            {errors.email && <p className="text-[11px] text-red-500 mt-1 pl-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className={`w-full bg-white/5 border ${errors.password ? 'border-red-500/50' : 'border-white/10'} rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition`}
              {...register('password', { 
                required: 'Password is required',
                minLength: { value: 6, message: 'Password must be at least 6 characters' }
              })}
            />
            {errors.password && <p className="text-[11px] text-red-500 mt-1 pl-1">{errors.password.message}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium py-2.5 rounded-xl text-sm transition mt-6 shadow-lg shadow-indigo-600/20 cursor-pointer"
          >
            {modalType === 'signup' ? 'Create Free Account 🚀' : 'Sign In To Dashboard'}
          </button>
        </form>

      </div>
    </div>
  );
};

export default AuthModal;