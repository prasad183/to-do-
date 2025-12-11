'use client';

import React, { useState } from 'react';
import Badge from './shared/Badge';

export interface Task {
  id: string;
  name: string;
  dueDate?: string;
  completed: boolean;
  category?: string;
  priority?: 'low' | 'medium' | 'high';
}

interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onEdit: (id: string, name: string, dueDate?: string, priority?: 'low' | 'medium' | 'high') => void;
  onDelete: (id: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onToggleComplete,
  onEdit,
  onDelete,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(task.name);
  const [editDueDate, setEditDueDate] = useState(task.dueDate || '');
  const [editPriority, setEditPriority] = useState<'low' | 'medium' | 'high'>(task.priority || 'medium');

  const handleSave = () => {
    if (editName.trim()) {
      onEdit(task.id, editName.trim(), editDueDate || undefined, editPriority);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditName(task.name);
    setEditDueDate(task.dueDate || '');
    setEditPriority(task.priority || 'medium');
    setIsEditing(false);
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const isOverdue = task.dueDate && !task.completed && new Date(task.dueDate) < new Date();

  const priorityColors = {
    high: 'bg-red-500 shadow-red-500/50',
    medium: 'bg-yellow-500 shadow-yellow-500/50',
    low: 'bg-emerald-500 shadow-emerald-500/50',
  };

  const categoryColors: Record<string, 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'purple' | 'pink' | 'indigo'> = {
    Work: 'primary',
    Personal: 'pink',
    Shopping: 'success',
  };

  if (isEditing) {
    return (
      <div className="bg-gradient-to-br from-slate-900/90 to-zinc-900/90 backdrop-blur-xl rounded-xl border-2 border-blue-500/30 p-5 sm:p-6 shadow-2xl">
        <div className="space-y-4">
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            className="w-full px-4 py-3 border-2 border-slate-700 rounded-xl bg-slate-900/50 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all backdrop-blur-sm"
            placeholder="Task name"
            autoFocus
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="date"
              value={editDueDate}
              onChange={(e) => setEditDueDate(e.target.value)}
              className="px-4 py-3 border-2 border-slate-700 rounded-xl bg-slate-900/50 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all backdrop-blur-sm"
            />
            <select
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value as 'low' | 'medium' | 'high')}
              className="px-4 py-3 border-2 border-slate-700 rounded-xl bg-slate-900/50 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all backdrop-blur-sm"
            >
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
            </select>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleSave}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:from-blue-500 hover:to-cyan-500 transition-all font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 border border-blue-500/30"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="flex-1 px-4 py-3 bg-slate-800 text-slate-200 rounded-xl hover:bg-slate-700 transition-all font-medium border border-slate-700"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`
        bg-gradient-to-br from-slate-900/80 to-zinc-900/80 backdrop-blur-xl rounded-xl border p-4 sm:p-5 shadow-lg
        transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:scale-[1.01] group
        ${task.completed ? 'opacity-60 border-slate-800' : 'border-slate-800/50'}
        ${isOverdue && !task.completed ? 'border-red-500/50 bg-gradient-to-br from-red-950/30 to-slate-900/80' : ''}
      `}
    >
      <div className="flex items-start gap-3 sm:gap-4">
        <div className="relative mt-1">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggleComplete(task.id)}
            className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 border-2 border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500/50 cursor-pointer transition-all checked:bg-blue-600 checked:border-blue-600 bg-slate-900/50"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 sm:gap-3 mb-2">
                <h3
                  className={`
                    text-white font-semibold text-base sm:text-lg
                    ${task.completed ? 'line-through text-slate-500' : ''}
                  `}
                >
                  {task.name}
                </h3>
                {task.priority && (
                  <div className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full ${priorityColors[task.priority]} shadow-lg`} title={`${task.priority} priority`}></div>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-3">
                {task.dueDate && (
                  <div className={`flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg backdrop-blur-sm ${
                    isOverdue && !task.completed 
                      ? 'bg-red-600/20 text-red-300 border border-red-500/30' 
                      : 'bg-blue-600/20 text-blue-300 border border-blue-500/30'
                  }`}>
                    <svg
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <span className="text-xs sm:text-sm font-medium">
                      {formatDate(task.dueDate)}
                      {isOverdue && !task.completed && ' ⚠️'}
                    </span>
                  </div>
                )}
                {task.category && task.category !== 'All' && (
                  <Badge 
                    label={task.category} 
                    variant={categoryColors[task.category] || 'primary'} 
                  />
                )}
                {task.priority && (
                  <Badge 
                    label={`${task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority`}
                    variant={task.priority === 'high' ? 'danger' : task.priority === 'medium' ? 'warning' : 'success'}
                  />
                )}
              </div>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 sm:p-2.5 text-slate-400 hover:text-blue-400 hover:bg-blue-600/20 rounded-lg transition-all group-hover:scale-110 border border-transparent hover:border-blue-500/30"
                aria-label="Edit task"
              >
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
              </button>
              <button
                onClick={() => onDelete(task.id)}
                className="p-2 sm:p-2.5 text-slate-400 hover:text-red-400 hover:bg-red-600/20 rounded-lg transition-all group-hover:scale-110 border border-transparent hover:border-red-500/30"
                aria-label="Delete task"
              >
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
