
import React, { useState, useEffect } from 'react';
import { Task, TaskType, TaskStatus } from '../types';

interface DashboardProps {
  tasks: Task[];
  onSelectTask: (id: string) => void;
}

type ViewMode = 'card' | 'table';

const Dashboard: React.FC<DashboardProps> = ({ tasks, onSelectTask }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [isFullscreen, setIsFullscreen] = useState(!!document.fullscreenElement);

  useEffect(() => {
    const handleFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(e => console.error(e));
    } else {
      document.exitFullscreen();
    }
  };

  const getIcon = (type: TaskType) => {
    switch (type) {
      case TaskType.VENDOR_SELECTION: return 'compare_arrows';
      case TaskType.VENDOR_RISK: return 'verified_user';
      case TaskType.VENDOR_APPROVAL: return 'fact_check';
      default: return 'task';
    }
  };

  const getStatusColor = (status: TaskStatus) => {
    switch (status) {
      case TaskStatus.PENDING: return 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800';
      case TaskStatus.IN_PROGRESS: return 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800';
      case TaskStatus.COMPLETED: return 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800';
      default: return 'bg-slate-100 text-slate-800 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700';
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-8">
      <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Task Hub</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your active CPQ inquiry tasks and workflows.</p>
        </div>
        <div className="flex items-center gap-4">
          {/* Fullscreen Button */}
          <button 
            onClick={toggleFullscreen}
            className="p-2 rounded-lg bg-white dark:bg-[#1a2632] border border-slate-200 dark:border-gray-700 text-slate-500 hover:text-primary transition-colors shadow-sm"
            title="Toggle Fullscreen"
          >
            <span className="material-symbols-outlined text-[22px]">
              {isFullscreen ? 'fullscreen_exit' : 'fullscreen'}
            </span>
          </button>

          {/* View Switcher */}
          <div className="flex items-center bg-white dark:bg-[#1a2632] p-1 rounded-lg border border-slate-200 dark:border-gray-700 shadow-sm">
            <button 
              onClick={() => setViewMode('card')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${viewMode === 'card' ? 'bg-primary/10 text-primary' : 'text-slate-500 dark:text-gray-400 hover:bg-slate-50 dark:hover:bg-gray-800'}`}
            >
              <span className="material-symbols-outlined text-[20px]">grid_view</span>
              Cards
            </button>
            <button 
              onClick={() => setViewMode('table')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${viewMode === 'table' ? 'bg-primary/10 text-primary' : 'text-slate-500 dark:text-gray-400 hover:bg-slate-50 dark:hover:bg-gray-800'}`}
            >
              <span className="material-symbols-outlined text-[20px]">table_rows</span>
              Table
            </button>
          </div>

          <div className="h-8 w-[1px] bg-slate-200 dark:bg-gray-700 mx-2 hidden md:block"></div>

          <div className="flex gap-2">
            <button className="bg-white dark:bg-[#1a2632] px-4 py-2 rounded-lg border border-slate-200 dark:border-gray-700 flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-gray-300">
              <span className="material-symbols-outlined text-slate-400">filter_list</span>
              Filter
            </button>
            <button className="bg-white dark:bg-[#1a2632] px-4 py-2 rounded-lg border border-slate-200 dark:border-gray-700 flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-gray-300">
              <span className="material-symbols-outlined text-slate-400">sort</span>
              Sort
            </button>
          </div>
        </div>
      </header>

      {viewMode === 'card' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map(task => (
            <div 
              key={task.id}
              onClick={() => onSelectTask(task.id)}
              className="bg-white dark:bg-[#1a2632] rounded-xl border border-slate-200 dark:border-gray-700 p-5 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-2.5 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-primary`}>
                    <span className="material-symbols-outlined text-2xl">{getIcon(task.type)}</span>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide border ${getStatusColor(task.status)}`}>
                    {task.status}
                  </span>
                </div>
                
                <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors leading-tight mb-2">
                  {task.title}
                </h3>
                
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-gray-400">
                    <span className="material-symbols-outlined text-[16px]">tag</span>
                    <span className="font-mono">{task.rfqNumber}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-gray-400">
                    <span className="material-symbols-outlined text-[16px]">person</span>
                    <span>{task.submittedBy}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-gray-800">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Due Date</span>
                  <span className={`text-sm font-bold ${task.priority === 'High' ? 'text-rose-600' : 'text-slate-700 dark:text-gray-300'}`}>
                    {task.dueDate}
                  </span>
                </div>
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full border-2 border-white dark:border-[#1a2632] bg-slate-100 dark:bg-gray-800 flex items-center justify-center text-[10px] font-bold text-slate-400 uppercase">
                    +3
                  </div>
                  <div className="w-8 h-8 rounded-full border-2 border-white dark:border-[#1a2632] bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-[10px] font-bold text-primary">
                    {task.submittedBy.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-[#1a2632] rounded-xl border border-slate-200 dark:border-gray-700 shadow-sm overflow-hidden">
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-800/50 border-b border-slate-200 dark:border-gray-700">
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-wider">Task ID</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-wider">Title & Type</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-wider">RFQ Number</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-wider">Submitted By</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-wider">Due Date</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-wider text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-gray-700">
                {tasks.map(task => (
                  <tr 
                    key={task.id}
                    onClick={() => onSelectTask(task.id)}
                    className="hover:bg-slate-50 dark:hover:bg-gray-800/40 transition-colors cursor-pointer group"
                  >
                    <td className="px-6 py-4 text-sm font-mono font-semibold text-primary">{task.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-slate-400 text-[20px]">{getIcon(task.type)}</span>
                        <div>
                          <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">{task.title}</p>
                          <p className="text-[10px] text-slate-500 dark:text-gray-500 font-medium uppercase tracking-tight">{task.type.replace('_', ' ')}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-gray-400 font-medium">{task.rfqNumber}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-[10px] font-bold text-primary">
                          {task.submittedBy.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-sm text-slate-700 dark:text-gray-300 font-medium">{task.submittedBy}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-700 dark:text-gray-300 font-bold whitespace-nowrap">{task.dueDate}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${getStatusColor(task.status)}`}>
                        {task.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
