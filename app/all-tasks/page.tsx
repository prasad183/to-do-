'use client';

import React, { useState, useMemo } from 'react';
import { useTasks } from '../../contexts/TasksContext';
import TaskItem from '../../components/TaskItem';
import TaskBarChart from '../../components/charts/TaskBarChart';
import TaskPieChart from '../../components/charts/TaskPieChart';

export default function AllTasksPage() {
  const { tasks, toggleComplete, editTask, deleteTask, loading, error } = useTasks();
  const [viewMode, setViewMode] = useState<'list' | 'charts'>('charts');
  const [filter, setFilter] = useState<'all' | 'completed' | 'pending'>('all');
  const [sortBy, setSortBy] = useState<'date' | 'priority' | 'name'>('date');

  // Filter and sort tasks
  const filteredAndSortedTasks = useMemo(() => {
    let filtered = tasks;

    // Apply filter
    if (filter === 'completed') {
      filtered = tasks.filter((task) => task.completed);
    } else if (filter === 'pending') {
      filtered = tasks.filter((task) => !task.completed);
    }

    // Apply sorting
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          const aPriority = priorityOrder[a.priority || 'medium'];
          const bPriority = priorityOrder[b.priority || 'medium'];
          return bPriority - aPriority;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'date':
        default:
          if (!a.dueDate && !b.dueDate) return 0;
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      }
    });

    return sorted;
  }, [tasks, filter, sortBy]);

  const stats = useMemo(() => {
    return {
      total: tasks.length,
      completed: tasks.filter((t) => t.completed).length,
      pending: tasks.filter((t) => !t.completed).length,
      highPriority: tasks.filter((t) => !t.completed && t.priority === 'high').length,
      overdue: tasks.filter(
        (t) => !t.completed && t.dueDate && new Date(t.dueDate) < new Date()
      ).length,
    };
  }, [tasks]);

  if (loading) {
    return (
      <div className="w-full max-w-7xl mx-auto p-4 pt-16 md:pt-6 lg:p-8">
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
    <div className="w-full max-w-7xl mx-auto p-4 pt-16 md:pt-6 lg:p-8">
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
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">All Tasks</h1>
            <p className="text-slate-400 text-lg">
              View and analyze all your tasks with visual insights
            </p>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-4">
            <div className="flex bg-slate-800 rounded-lg p-1 border border-slate-700">
              <button
                onClick={() => setViewMode('charts')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  viewMode === 'charts'
                    ? 'bg-slate-700 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                📊 Charts
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  viewMode === 'list'
                    ? 'bg-slate-700 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                📋 List
              </button>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-4 shadow-lg border border-slate-700">
            <div className="text-2xl font-bold text-white">{stats.total}</div>
            <div className="text-sm text-slate-400">Total Tasks</div>
          </div>
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-4 shadow-lg border border-slate-700">
            <div className="text-2xl font-bold text-white">{stats.pending}</div>
            <div className="text-sm text-slate-400">Pending</div>
          </div>
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-4 shadow-lg border border-slate-700">
            <div className="text-2xl font-bold text-white">{stats.completed}</div>
            <div className="text-sm text-slate-400">Completed</div>
          </div>
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-4 shadow-lg border border-slate-700">
            <div className="text-2xl font-bold text-red-400">{stats.highPriority}</div>
            <div className="text-sm text-slate-400">High Priority</div>
          </div>
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-4 shadow-lg border border-slate-700">
            <div className="text-2xl font-bold text-orange-400">{stats.overdue}</div>
            <div className="text-sm text-slate-400">Overdue</div>
          </div>
        </div>
      </div>

      {/* Content */}
      {viewMode === 'charts' ? (
        <div className="space-y-6">
          {/* Pie Charts */}
          <TaskPieChart tasks={tasks} />

          {/* Bar Charts */}
          <TaskBarChart tasks={tasks} />
        </div>
      ) : (
        <div className="space-y-6">
          {/* Filters and Sort */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-slate-700 p-4 shadow-lg">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  Filter
                </label>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value as 'all' | 'completed' | 'pending')}
                  className="w-full px-4 py-2 border border-slate-700 rounded-lg bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-slate-600 focus:border-slate-600"
                >
                  <option value="all">All Tasks</option>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  Sort By
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'date' | 'priority' | 'name')}
                  className="w-full px-4 py-2 border border-slate-700 rounded-lg bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-slate-600 focus:border-slate-600"
                >
                  <option value="date">Due Date</option>
                  <option value="priority">Priority</option>
                  <option value="name">Name</option>
                </select>
              </div>
            </div>
          </div>

          {/* Task List */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-slate-700 p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">
                Tasks ({filteredAndSortedTasks.length})
              </h2>
            </div>
            {filteredAndSortedTasks.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-24 h-24 mx-auto mb-4 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700">
                  <span className="text-4xl">📝</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">No tasks found</h3>
                <p className="mt-2 text-sm text-slate-400">
                  {filter === 'all'
                    ? 'Get started by adding a new task!'
                    : `No ${filter} tasks available.`}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredAndSortedTasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggleComplete={toggleComplete}
                    onEdit={editTask}
                    onDelete={deleteTask}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

