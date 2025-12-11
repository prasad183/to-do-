'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Task } from '../components/TaskItem';

interface TasksContextType {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  addTask: (name: string, dueDate?: string, category?: string, priority?: 'low' | 'medium' | 'high') => Promise<void>;
  toggleComplete: (id: string) => Promise<void>;
  editTask: (id: string, name: string, dueDate?: string, priority?: 'low' | 'medium' | 'high') => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  loading: boolean;
  error: string | null;
}

const TasksContext = createContext<TasksContextType | undefined>(undefined);

const API_BASE_URL = '/api/tasks';

export const TasksProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all tasks from API
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(API_BASE_URL);
      const result = await response.json();

      if (result.success) {
        setTasks(result.data || []);
      } else {
        setError(result.error || 'Failed to fetch tasks');
      }
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  // Load tasks on mount
  useEffect(() => {
    fetchTasks();
  }, []);

  // Add a new task
  const addTask = async (name: string, dueDate?: string, category?: string, priority?: 'low' | 'medium' | 'high') => {
    try {
      setError(null);
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          dueDate,
          category,
          priority: priority || 'medium',
        }),
      });

      const result = await response.json();

      if (result.success) {
        setTasks((prevTasks) => [...prevTasks, result.data]);
      } else {
        setError(result.error || 'Failed to add task');
        throw new Error(result.error || 'Failed to add task');
      }
    } catch (err) {
      console.error('Error adding task:', err);
      setError('Failed to add task. Please try again.');
      throw err;
    }
  };

  // Toggle task completion
  const toggleComplete = async (id: string) => {
    try {
      setError(null);
      const task = tasks.find((t) => t.id === id);
      if (!task) return;

      const response = await fetch(API_BASE_URL, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: task.name,
          completed: !task.completed,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setTasks((prevTasks) =>
          prevTasks.map((t) => (t.id === id ? result.data : t))
        );
      } else {
        setError(result.error || 'Failed to update task');
        // Revert optimistic update
        await fetchTasks();
      }
    } catch (err) {
      console.error('Error toggling task:', err);
      setError('Failed to update task. Please try again.');
      // Revert optimistic update
      await fetchTasks();
    }
  };

  // Edit a task
  const editTask = async (id: string, name: string, dueDate?: string, priority?: 'low' | 'medium' | 'high') => {
    try {
      setError(null);
      const task = tasks.find((t) => t.id === id);
      if (!task) return;

      const updateBody: any = {
        name: task.name, // Use original name to find the task
      };

      // If name is being changed, use newName field
      if (name !== task.name) {
        updateBody.newName = name;
      }

      // Add other updates
      if (dueDate !== undefined) updateBody.dueDate = dueDate;
      if (priority !== undefined) updateBody.priority = priority || task.priority || 'medium';

      const response = await fetch(API_BASE_URL, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updateBody),
      });

      const result = await response.json();

      if (result.success) {
        setTasks((prevTasks) =>
          prevTasks.map((t) => (t.id === id ? result.data : t))
        );
      } else {
        setError(result.error || 'Failed to update task');
        // Revert optimistic update
        await fetchTasks();
      }
    } catch (err) {
      console.error('Error editing task:', err);
      setError('Failed to update task. Please try again.');
      // Revert optimistic update
      await fetchTasks();
    }
  };

  // Delete a task
  const deleteTask = async (id: string) => {
    try {
      setError(null);
      const task = tasks.find((t) => t.id === id);
      if (!task) {
        throw new Error('Task not found');
      }

      const response = await fetch(API_BASE_URL, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: task.name,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
      } else {
        setError(result.error || 'Failed to delete task');
        throw new Error(result.error || 'Failed to delete task');
      }
    } catch (err) {
      console.error('Error deleting task:', err);
      setError('Failed to delete task. Please try again.');
      throw err;
    }
  };

  return (
    <TasksContext.Provider
      value={{
        tasks,
        setTasks,
        addTask,
        toggleComplete,
        editTask,
        deleteTask,
        loading,
        error,
      }}
    >
      {children}
    </TasksContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TasksContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TasksProvider');
  }
  return context;
};
