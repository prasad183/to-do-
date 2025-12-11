'use client';

import React, { useState, useEffect } from 'react';
import { useCategory } from '../contexts/CategoryContext';

interface TaskInputProps {
  onAddTask: (name: string, dueDate?: string, category?: string, priority?: 'low' | 'medium' | 'high') => void;
}

const TaskInput: React.FC<TaskInputProps> = ({ onAddTask }) => {
  const { selectedCategory } = useCategory();
  const [taskName, setTaskName] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [category, setCategory] = useState(selectedCategory || 'All');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');

  // Sync category with selectedCategory from context
  useEffect(() => {
    setCategory(selectedCategory || 'All');
  }, [selectedCategory]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (taskName.trim()) {
      onAddTask(
        taskName.trim(),
        dueDate || undefined,
        category === 'All' ? undefined : category,
        priority
      );
      setTaskName('');
      setDueDate('');
      setPriority('medium');
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-slate-700 p-6 shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl flex items-center justify-center shadow-lg border border-slate-600">
          <span className="text-2xl">➕</span>
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">
            Add New Task
          </h2>
          <p className="text-sm text-slate-400">
            Create and organize your tasks
          </p>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="task-name"
            className="block text-sm font-semibold text-slate-300 mb-2"
          >
            Task Name
          </label>
          <input
            id="task-name"
            type="text"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            placeholder="Enter task name..."
            className="w-full px-4 py-3 border border-slate-700 rounded-xl bg-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-600 focus:border-slate-600 transition-all shadow-sm"
            required
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="due-date"
              className="block text-sm font-semibold text-slate-300 mb-2"
            >
              Due Date
            </label>
            <input
              id="due-date"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 border border-slate-700 rounded-xl bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-slate-600 focus:border-slate-600 transition-all shadow-sm"
            />
          </div>
          <div>
            <label
              htmlFor="category"
              className="block text-sm font-semibold text-slate-300 mb-2"
            >
              Category
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 border border-slate-700 rounded-xl bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-slate-600 focus:border-slate-600 transition-all shadow-sm"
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
              className="block text-sm font-semibold text-slate-300 mb-2"
            >
              Priority
            </label>
            <select
              id="priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as 'low' | 'medium' | 'high')}
              className="w-full px-4 py-3 border border-slate-700 rounded-xl bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-slate-600 focus:border-slate-600 transition-all shadow-sm"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>
        <button
          type="submit"
          className="w-full px-6 py-3 bg-gradient-to-r from-slate-700 to-slate-800 text-white rounded-xl hover:from-slate-600 hover:to-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-600 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 border border-slate-600"
        >
          Add Task
        </button>
      </form>
    </div>
  );
};

export default TaskInput;
