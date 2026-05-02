import { Check, Star } from 'lucide-react';

const SubscriptionPage = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white">Pricing Plans</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 mt-4 max-w-2xl mx-auto">
          Choose the right plan to boost your productivity. Upgrade anytime as your needs grow.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Free Plan */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 p-8 shadow-sm hover:shadow-lg transition-shadow">
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Free</h3>
            <p className="text-slate-500 dark:text-slate-400 mt-2">Perfect for getting started</p>
            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-5xl font-extrabold text-slate-900 dark:text-white">$0</span>
              <span className="text-slate-500 dark:text-slate-400 font-medium">/month</span>
            </div>
          </div>
          
          <ul className="space-y-4 mb-8">
            {[
              'Up to 50 active tasks',
              'Basic analytics',
              'Local storage synchronization',
              'Standard support'
            ].map((feature, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                <Check size={20} className="text-emerald-500 flex-shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          
          <button className="w-full py-4 rounded-xl font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
            Current Plan
          </button>
        </div>

        {/* Premium Plan */}
        <div className="bg-slate-900 dark:bg-slate-950 rounded-3xl border border-indigo-500 p-8 shadow-xl relative overflow-hidden text-white transform md:-translate-y-4">
          <div className="absolute top-0 right-0 p-4">
            <div className="inline-flex items-center gap-1 bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full text-sm font-medium border border-indigo-500/30">
              <Star size={14} className="fill-indigo-300" />
              Most Popular
            </div>
          </div>
          
          <div className="absolute -inset-24 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 blur-3xl rounded-full z-0 pointer-events-none"></div>
          
          <div className="relative z-10">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-white">Premium</h3>
              <p className="text-slate-400 mt-2">For power users and professionals</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-5xl font-extrabold text-white">$9</span>
                <span className="text-slate-400 font-medium">/month</span>
              </div>
            </div>
            
            <ul className="space-y-4 mb-8">
              {[
                'Unlimited active tasks',
                'Advanced real-time analytics',
                'Cloud sync across devices',
                'Priority 24/7 support',
                'Custom themes & dark mode'
              ].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <Check size={20} className="text-indigo-400 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            
            <button className="w-full py-4 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-600/30 transition-all active:scale-[0.98]">
              Upgrade to Premium
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPage;
