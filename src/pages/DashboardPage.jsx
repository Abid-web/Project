import { useAppContext } from '../context/AppContext';
import { CheckSquare, ListTodo, TrendingUp, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const DashboardPage = () => {
  const { tasks, user } = useAppContext();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const pendingTasks = totalTasks - completedTasks;
  const productivityScore = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const recentTasks = [...tasks].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 3);

  const statCards = [
    { title: 'Total Tasks', value: totalTasks, icon: <ListTodo size={24} />, color: 'text-indigo-600 dark:text-indigo-400', bg: 'bg-indigo-100 dark:bg-indigo-900/50' },
    { title: 'Completed', value: completedTasks, icon: <CheckSquare size={24} />, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-100 dark:bg-emerald-900/50' },
    { title: 'Pending', value: pendingTasks, icon: <Clock size={24} />, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-100 dark:bg-amber-900/50' },
    { title: 'Productivity Score', value: `${productivityScore}%`, icon: <TrendingUp size={24} />, color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-100 dark:bg-purple-900/50' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Dashboard Overview</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">Here's what's happening today, {user?.name}.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className={`p-4 rounded-xl ${stat.bg} ${stat.color}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.title}</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Recent Activity</h2>
            <Link to="/dashboard/tasks" className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline">
              View all tasks
            </Link>
          </div>
          <div className="p-6">
            {recentTasks.length > 0 ? (
              <div className="space-y-4">
                {recentTasks.map(task => (
                  <div key={task.id} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 dark:border-slate-700/50 bg-slate-50 dark:bg-slate-900/50">
                    <div>
                      <h4 className={`font-medium ${task.status === 'completed' ? 'text-slate-500 line-through' : 'text-slate-900 dark:text-white'}`}>{task.title}</h4>
                      <span className="text-xs text-slate-500 dark:text-slate-400">{task.priority} priority</span>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${task.status === 'completed' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'}`}>
                      {task.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-slate-500 dark:text-slate-400 mb-4">No recent activity yet.</p>
                <Link to="/dashboard/tasks" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
                  Create a task
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Productivity Insights</h2>
          
          <div className="space-y-6">
             <div>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Weekly Goal</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">{productivityScore}%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2.5">
                  <div className="bg-indigo-600 h-2.5 rounded-full transition-all duration-1000" style={{ width: `${productivityScore}%` }}></div>
                </div>
             </div>
             
             <div className="bg-indigo-50 dark:bg-indigo-500/10 p-4 rounded-xl border border-indigo-100 dark:border-indigo-500/20">
                <h4 className="font-semibold text-indigo-900 dark:text-indigo-300 mb-1">Great job!</h4>
                <p className="text-sm text-indigo-700 dark:text-indigo-400 leading-relaxed">
                  {productivityScore >= 80 ? "You're on fire! Keep up the excellent work." : 
                   productivityScore >= 50 ? "You're making steady progress. Let's complete those remaining tasks!" :
                   "Let's get started on your tasks for today to boost your score."}
                </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
