'use client';

import React from 'react';
import TaskItem, { Task } from './TaskItem';
import { useCategory } from '../contexts/CategoryContext';

type TabType = 'pending' | 'upcoming' | 'completed';

interface TaskViewTabsProps {
  tasks: Task[];
  onToggleComplete: (id: string) => void;
  onEdit: (id: string, name: string, dueDate?: string, priority?: 'low' | 'medium' | 'high') => void;
  onDelete: (id: string) => void;
}

const TaskViewTabs: React.FC<TaskViewTabsProps> = ({
  tasks,
  onToggleComplete,
  onEdit,
  onDelete,
}) => {
  const { selectedCategory } = useCategory();
  const [activeTab, setActiveTab] = React.useState<TabType>('pending');

  // Filter tasks by category
  const categoryFilteredTasks = React.useMemo(() => {
    if (!selectedCategory || selectedCategory === 'All') {
      return tasks;
    }
    return tasks.filter((task) => task.category === selectedCategory);
  }, [tasks, selectedCategory]);

  // Helper function to check if a date is today
  const isToday = (date: Date): boolean => {
    const today = new Date();
    return (
      date.getFullYear() === today.getFullYear() &&
      date.getMonth() === today.getMonth() &&
      date.getDate() === today.getDate()
    );
  };

  // Helper function to check if a date is tomorrow or later
  const isTomorrowOrLater = (date: Date): boolean => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const taskDate = new Date(date);
    taskDate.setHours(0, 0, 0, 0);
    return taskDate > today;
  };

  // Filter tasks by tab type
  const filteredTasks = React.useMemo(() => {
    switch (activeTab) {
      case 'pending':
        return categoryFilteredTasks.filter((task) => {
          if (task.completed) return false;
          // If no due date, show in pending
          if (!task.dueDate) return true;
          const dueDate = new Date(task.dueDate);
          // Show in pending if due date is today or overdue
          return isToday(dueDate) || dueDate < new Date();
        });
      case 'upcoming':
        return categoryFilteredTasks.filter((task) => {
          if (task.completed) return false;
          // Must have a due date
          if (!task.dueDate) return false;
          const dueDate = new Date(task.dueDate);
          // Show in upcoming if due date is tomorrow or later
          return isTomorrowOrLater(dueDate);
        });
      case 'completed':
        return categoryFilteredTasks.filter((task) => task.completed);
      default:
        return [];
    }
  }, [categoryFilteredTasks, activeTab]);

  const tabs: { id: TabType; label: string; count: number; icon: string; gradient: string }[] = [
    {
      id: 'pending',
      label: 'Pending',
      count: categoryFilteredTasks.filter((task) => {
        if (task.completed) return false;
        if (!task.dueDate) return true;
        const dueDate = new Date(task.dueDate);
        return isToday(dueDate) || dueDate < new Date();
      }).length,
      icon: '⏳',
      gradient: 'from-amber-600 to-orange-600',
    },
    {
      id: 'upcoming',
      label: 'Upcoming',
      count: categoryFilteredTasks.filter((task) => {
        if (task.completed) return false;
        if (!task.dueDate) return false;
        const dueDate = new Date(task.dueDate);
        return isTomorrowOrLater(dueDate);
      }).length,
      icon: '📅',
      gradient: 'from-blue-600 to-cyan-600',
    },
    {
      id: 'completed',
      label: 'Completed',
      count: categoryFilteredTasks.filter((task) => task.completed).length,
      icon: '✅',
      gradient: 'from-emerald-600 to-teal-600',
    },
  ];

  return (
    <div className="bg-gradient-to-br from-slate-900/90 to-zinc-900/90 backdrop-blur-xl rounded-2xl border border-slate-800/50 shadow-2xl overflow-hidden">
      {/* Tabs */}
      <div className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <nav className="flex -mb-px" aria-label="Tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex-1 px-3 sm:px-4 py-4 text-sm font-semibold text-center border-b-3 transition-all duration-300 relative group
                ${
                  activeTab === tab.id
                    ? `bg-gradient-to-r ${tab.gradient} text-white shadow-lg`
                    : 'border-transparent text-slate-400 hover:text-slate-300 hover:bg-slate-800/50'
                }
              `}
            >
              <div className="flex items-center justify-center gap-2">
                <span className="text-lg sm:text-xl">{tab.icon}</span>
                <span className="hidden sm:inline">{tab.label}</span>
                <span
                  className={`
                    py-1 px-2.5 rounded-full text-xs font-bold
                    ${
                      activeTab === tab.id
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-800 text-slate-400'
                    }
                  `}
                >
                  {tab.count}
                </span>
              </div>
            </button>
          ))}
        </nav>
      </div>

      {/* Task List */}
      <div className="p-4 sm:p-6">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-12 sm:py-16">
            <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 bg-gradient-to-br from-slate-800 to-zinc-900 rounded-full flex items-center justify-center border border-slate-800 shadow-xl">
              <span className="text-3xl sm:text-4xl">
                {activeTab === 'pending' ? '📝' : activeTab === 'upcoming' ? '📅' : '✅'}
              </span>
            </div>
            <h3 className="mt-4 text-lg sm:text-xl font-semibold text-white mb-2">
              No {activeTab} tasks
            </h3>
            <p className="text-sm sm:text-base text-slate-400 max-w-sm mx-auto">
              {activeTab === 'pending'
                ? 'Get started by adding a new task. You\'re all caught up!'
                : activeTab === 'upcoming'
                ? 'No tasks due tomorrow or later. Great planning!'
                : 'No completed tasks yet. Start checking off your tasks!'}
            </p>
          </div>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            {filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggleComplete={onToggleComplete}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskViewTabs;
