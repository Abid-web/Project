import { CheckCircle2, Circle, Trash2, Clock, AlertCircle } from 'lucide-react';

const TaskCard = ({ task, onToggle, onDelete }) => {
  const priorityColors = {
    low: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border-slate-200 dark:border-slate-700',
    medium: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800',
    high: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400 border-rose-200 dark:border-rose-800',
  };

  const isCompleted = task.status === 'completed';

  return (
    <div className={`group flex items-start gap-4 p-5 rounded-2xl border transition-all duration-300 ${isCompleted ? 'bg-slate-50 dark:bg-slate-900/50 border-transparent opacity-75' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md'}`}>
      <button 
        onClick={() => onToggle(task.id, isCompleted ? 'pending' : 'completed')}
        className={`mt-1 flex-shrink-0 transition-colors ${isCompleted ? 'text-emerald-500' : 'text-slate-400 hover:text-indigo-500'}`}
      >
        {isCompleted ? <CheckCircle2 size={24} /> : <Circle size={24} />}
      </button>
      
      <div className="flex-1 min-w-0">
        <h3 className={`text-lg font-semibold truncate transition-colors ${isCompleted ? 'text-slate-500 dark:text-slate-400 line-through' : 'text-slate-900 dark:text-white'}`}>
          {task.title}
        </h3>
        
        <div className="flex items-center gap-3 mt-2 flex-wrap">
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${priorityColors[task.priority] || priorityColors.medium}`}>
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority
          </span>
          <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
             <Clock size={12} />
             {new Date(task.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>

      <button
        onClick={() => onDelete(task.id)}
        className="opacity-0 group-hover:opacity-100 transition-opacity p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-lg"
        aria-label="Delete task"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
};

export default TaskCard;
