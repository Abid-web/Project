import { useNavigate } from 'react-router-dom';
import { PartyPopper, ArrowRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const OnboardingPage = () => {
  const { user, completeOnboarding } = useAppContext();
  const navigate = useNavigate();

  const handleStart = () => {
    completeOnboarding();
    navigate('/dashboard');
  };

  return (
    <div className="max-w-2xl w-full mx-auto p-8 bg-white dark:bg-slate-800 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-700 text-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500"></div>
      
      <div className="mx-auto w-20 h-20 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center mb-8">
        <PartyPopper size={40} className="text-indigo-600 dark:text-indigo-400" />
      </div>
      
      <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">
        Welcome to ProductivIT, {user?.name || 'User'}!
      </h1>
      
      <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed max-w-lg mx-auto">
        We're thrilled to have you here. Let's get your workspace set up so you can start managing tasks like a pro.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mb-10 text-left">
        <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
          <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold mb-3">1</div>
          <h3 className="font-bold text-slate-900 dark:text-white mb-1">Create tasks</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Add tasks and organize them by priority.</p>
        </div>
        <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
          <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold mb-3">2</div>
          <h3 className="font-bold text-slate-900 dark:text-white mb-1">Track progress</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Watch your productivity score grow.</p>
        </div>
      </div>

      <button
        onClick={handleStart}
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all flex items-center justify-center gap-2 group mx-auto"
      >
        Create your first tasks
        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};

export default OnboardingPage;
