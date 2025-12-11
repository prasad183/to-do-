'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useTasks } from '../../contexts/TasksContext';
import { useCategory } from '../../contexts/CategoryContext';

export default function AddTaskPage() {
  const router = useRouter();
  const { addTask } = useTasks();
  const { selectedCategory } = useCategory();
  const [taskName, setTaskName] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [category, setCategory] = useState(selectedCategory || 'All');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Sync category with selectedCategory from context
  useEffect(() => {
    setCategory(selectedCategory || 'All');
  }, [selectedCategory]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (taskName.trim()) {
      setIsSubmitting(true);
      try {
        await addTask(
          taskName.trim(),
          dueDate || undefined,
          category === 'All' ? undefined : category,
          priority
        );
        
        // Show success message
        setShowSuccess(true);
        
        // Reset form
        setTaskName('');
        setDueDate('');
        setPriority('medium');
        
        // Hide success message after 2 seconds
        setTimeout(() => {
          setShowSuccess(false);
          setIsSubmitting(false);
          // Optionally redirect to dashboard
          // router.push('/');
        }, 2000);
      } catch (error) {
        setIsSubmitting(false);
        // Error is handled by context
      }
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 pt-16 md:pt-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => router.back()}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all border border-transparent hover:border-slate-700"
            aria-label="Go back"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
          </button>
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Add New Task</h1>
            <p className="text-slate-400 text-lg">
              Create and organize your tasks
            </p>
          </div>
        </div>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="mb-6 bg-gradient-to-r from-green-900 to-emerald-900 border border-green-700 rounded-xl p-4 shadow-lg animate-in fade-in">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <div>
              <p className="text-white font-semibold">Task added successfully!</p>
              <p className="text-green-200 text-sm">Your task has been created and saved.</p>
            </div>
          </div>
        </div>
      )}

      {/* Task Input Form */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-slate-700 p-8 shadow-xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Task Name */}
          <div>
            <label
              htmlFor="task-name"
              className="block text-sm font-semibold text-slate-300 mb-3"
            >
              Task Name <span className="text-red-400">*</span>
            </label>
            <input
              id="task-name"
              type="text"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
              placeholder="Enter task name..."
              className="w-full px-4 py-4 text-lg border-2 border-slate-700 rounded-xl bg-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-600 focus:border-slate-600 transition-all shadow-sm"
              required
              autoFocus
            />
          </div>

          {/* Grid for Date, Category, Priority */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label
                htmlFor="due-date"
                className="block text-sm font-semibold text-slate-300 mb-3"
              >
                Due Date
              </label>
              <input
                id="due-date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-4 text-lg border-2 border-slate-700 rounded-xl bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-slate-600 focus:border-slate-600 transition-all shadow-sm"
              />
            </div>
            <div>
              <label
                htmlFor="category"
                className="block text-sm font-semibold text-slate-300 mb-3"
              >
                Category
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-4 text-lg border-2 border-slate-700 rounded-xl bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-slate-600 focus:border-slate-600 transition-all shadow-sm"
              >
                <option value="All">All</option>
                <option value="Work">Work</option>
                <option value="Personal">Personal</option>
                <option value="Shopping">Shopping</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="priority"
                className="block text-sm font-semibold text-slate-300 mb-3"
              >
                Priority
              </label>
              <select
                id="priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value as 'low' | 'medium' | 'high')}
                className="w-full px-4 py-4 text-lg border-2 border-slate-700 rounded-xl bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-slate-600 focus:border-slate-600 transition-all shadow-sm"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-6 py-4 bg-gradient-to-r from-slate-700 to-slate-800 text-white rounded-xl hover:from-slate-600 hover:to-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-600 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 border border-slate-600 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Adding Task...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="w-5 h-5"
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
                  Add Task
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => router.push('/')}
              className="px-6 py-4 bg-slate-700 text-slate-200 rounded-xl hover:bg-slate-600 transition-all font-medium border border-slate-600"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>

      {/* Quick Tips */}
      <div className="mt-8 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-slate-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
          <svg
            className="w-5 h-5 text-slate-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Quick Tips
        </h3>
        <ul className="space-y-2 text-slate-400 text-sm">
          <li>• Set a due date to help prioritize your tasks</li>
          <li>• Use categories to organize tasks by type</li>
          <li>• Mark high priority for urgent tasks</li>
          <li>• Tasks without dates will appear in Pending</li>
        </ul>
      </div>
    </div>
  );
}

