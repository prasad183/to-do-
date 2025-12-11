'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import TaskViewTabs from './TaskViewTabs';
import { useTasks } from '../contexts/TasksContext';

const TaskDashboard: React.FC = () => {
  const { tasks, toggleComplete, editTask, deleteTask, loading, error } = useTasks();
  const [searchQuery, setSearchQuery] = useState('');

  // Statistics
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const pending = tasks.filter((t) => !t.completed).length;
    const highPriority = tasks.filter((t) => !t.completed && t.priority === 'high').length;
    const overdue = tasks.filter(
      (t) => !t.completed && t.dueDate && new Date(t.dueDate) < new Date()
    ).length;

    return { total, completed, pending, highPriority, overdue };
  }, [tasks]);

  // Filter tasks by search query
  const filteredTasks = useMemo(() => {
    if (!searchQuery.trim()) return tasks;
    const query = searchQuery.toLowerCase();
    return tasks.filter(
      (task) =>
        task.name.toLowerCase().includes(query) ||
        task.category?.toLowerCase().includes(query)
    );
  }, [tasks, searchQuery]);

  const statCards = [
    { 
      label: 'Total Tasks', 
      value: stats.total, 
      gradient: 'from-blue-600 to-cyan-600',
      icon: '📋',
      iconBg: 'bg-blue-600/20'
    },
    { 
      label: 'Pending', 
      value: stats.pending, 
      gradient: 'from-amber-600 to-orange-600',
      icon: '⏳',
      iconBg: 'bg-amber-600/20'
    },
    { 
      label: 'Completed', 
      value: stats.completed, 
      gradient: 'from-emerald-600 to-teal-600',
      icon: '✅',
      iconBg: 'bg-emerald-600/20'
    },
    { 
      label: 'High Priority', 
      value: stats.highPriority, 
      gradient: 'from-red-600 to-rose-600',
      icon: '🔥',
      iconBg: 'bg-red-600/20'
    },
    { 
      label: 'Overdue', 
      value: stats.overdue, 
      gradient: 'from-orange-600 to-red-600',
      icon: '⚠️',
      iconBg: 'bg-orange-600/20'
    },
  ];

  if (loading) {
    return (
      <div className="w-full max-w-[1400px] mx-auto p-4 sm:p-6 lg:p-8 pt-16 md:pt-6">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-400">Loading tasks...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1400px] mx-auto p-4 sm:p-6 lg:p-8 pt-16 md:pt-6">
      {/* Error Message */}
      {error && (
        <div className="mb-6 bg-red-600/20 border border-red-500/30 rounded-xl p-4 shadow-lg">
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-red-300">{error}</p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="mb-6 lg:mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-300 via-cyan-300 to-purple-300 bg-clip-text text-transparent mb-2">
              Task Dashboard
            </h1>
            <p className="text-slate-400 text-base sm:text-lg">
              Manage your tasks efficiently and stay organized
            </p>
          </div>
          {/* Search */}
          <div className="relative w-full md:w-auto md:min-w-[320px]">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg
                className="h-5 w-5 text-slate-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tasks..."
              className="w-full pl-12 pr-4 py-3 border border-slate-700 rounded-xl bg-slate-900/50 backdrop-blur-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all shadow-lg"
            />
          </div>
        </div>

        {/* Statistics Cards - Responsive Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-6">
          {statCards.map((stat, index) => (
            <div
              key={stat.label}
              className="group relative bg-gradient-to-br from-slate-900/80 to-zinc-900/80 backdrop-blur-xl rounded-xl p-4 sm:p-5 shadow-xl border border-slate-800/50 hover:border-slate-700 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl ${stat.iconBg} flex items-center justify-center text-xl sm:text-2xl`}>
                  {stat.icon}
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-xs sm:text-sm text-slate-400 font-medium">{stat.label}</div>
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300`}></div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Task Button */}
      <div className="mb-6">
        <Link
          href="/add-task"
          className="group inline-flex items-center gap-2 sm:gap-3 px-5 sm:px-7 py-3 sm:py-3.5 bg-gradient-to-r from-blue-600 via-cyan-600 to-purple-600 text-white rounded-xl hover:from-blue-500 hover:via-cyan-500 hover:to-purple-500 transition-all font-semibold shadow-xl hover:shadow-2xl hover:shadow-blue-500/30 transform hover:scale-105 border border-blue-500/30"
        >
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6 group-hover:rotate-90 transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          <span className="text-sm sm:text-base">Add New Task</span>
        </Link>
      </div>

      <div className="space-y-6">
        <TaskViewTabs
          tasks={filteredTasks}
          onToggleComplete={toggleComplete}
          onEdit={editTask}
          onDelete={deleteTask}
        />
      </div>
    </div>
  );
};

export default TaskDashboard;
