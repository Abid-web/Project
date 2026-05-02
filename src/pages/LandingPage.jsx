import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Zap, BarChart, Shield } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-50 dark:bg-slate-900 pt-24 pb-32">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 font-medium text-sm mb-8 border border-indigo-200 dark:border-indigo-800">
              <Zap size={16} />
              <span>Productivity unleashed v2.0</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-8">
              Work smarter, <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-emerald-400">
                not harder.
              </span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              ProductivIT is the smart task manager designed for modern teams. Organize your workflow, track your progress, and hit your goals faster than ever.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                to="/register" 
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all flex items-center justify-center gap-2 group"
              >
                Start for free
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/login" 
                className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 px-8 py-4 rounded-xl font-bold text-lg shadow-sm transition-colors flex items-center justify-center"
              >
                Sign In
              </Link>
            </div>
          </div>

          {/* Mock Dashboard Preview */}
          <div className="mt-20 relative mx-auto max-w-5xl">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-2xl blur opacity-30"></div>
            <div className="relative rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-2 sm:p-4">
              <div className="rounded-xl overflow-hidden border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 aspect-video flex items-center justify-center">
                 <div className="text-center p-8">
                    <p className="text-slate-500 dark:text-slate-400 font-medium mb-4">Dashboard Preview Interface</p>
                    <div className="grid grid-cols-3 gap-4 opacity-50">
                        <div className="h-24 bg-white dark:bg-slate-800 rounded-lg shadow-sm"></div>
                        <div className="h-24 bg-white dark:bg-slate-800 rounded-lg shadow-sm"></div>
                        <div className="h-24 bg-white dark:bg-slate-800 rounded-lg shadow-sm"></div>
                        <div className="col-span-2 h-64 bg-white dark:bg-slate-800 rounded-lg shadow-sm"></div>
                        <div className="h-64 bg-white dark:bg-slate-800 rounded-lg shadow-sm"></div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Everything you need to succeed</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Our tools are designed to remove friction from your workflow, so you can focus on what actually matters.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Smart Task Management',
                description: 'Organize tasks with intelligent categorization and priority tags. Never miss a deadline again.',
                icon: <CheckCircle2 size={32} className="text-emerald-500" />
              },
              {
                title: 'Real-time Analytics',
                description: 'Track your productivity score and completion rates with beautiful, interactive charts.',
                icon: <BarChart size={32} className="text-indigo-500" />
              },
              {
                title: 'Enterprise Security',
                description: 'Bank-grade encryption and secure local storage ensures your data remains completely private.',
                icon: <Shield size={32} className="text-rose-500" />
              }
            ].map((feature, i) => (
              <div key={i} className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 rounded-2xl hover:shadow-xl transition-shadow duration-300">
                <div className="w-14 h-14 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-sm mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Zap className="text-indigo-600 dark:text-indigo-400" size={24} />
            <span className="font-bold text-xl text-slate-900 dark:text-white">ProductivIT</span>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            © {new Date().getFullYear()} ProductivIT Inc. All rights reserved. Designed for Portfolio.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
