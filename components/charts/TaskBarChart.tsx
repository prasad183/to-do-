'use client';

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Task } from '../TaskItem';

interface TaskBarChartProps {
  tasks: Task[];
}

const TaskBarChart: React.FC<TaskBarChartProps> = ({ tasks }) => {
  // Calculate data for bar chart
  const chartData = React.useMemo(() => {
    const categoryData: Record<string, { completed: number; pending: number }> = {};
    const priorityData: Record<string, { completed: number; pending: number }> = {
      high: { completed: 0, pending: 0 },
      medium: { completed: 0, pending: 0 },
      low: { completed: 0, pending: 0 },
    };

    tasks.forEach((task) => {
      // By Category
      const category = task.category || 'Uncategorized';
      if (!categoryData[category]) {
        categoryData[category] = { completed: 0, pending: 0 };
      }
      if (task.completed) {
        categoryData[category].completed++;
      } else {
        categoryData[category].pending++;
      }

      // By Priority
      const priority = task.priority || 'medium';
      if (task.completed) {
        priorityData[priority].completed++;
      } else {
        priorityData[priority].pending++;
      }
    });

    return {
      category: Object.entries(categoryData).map(([name, data]) => ({
        name,
        Completed: data.completed,
        Pending: data.pending,
      })),
      priority: Object.entries(priorityData).map(([name, data]) => ({
        name: name.charAt(0).toUpperCase() + name.slice(1),
        Completed: data.completed,
        Pending: data.pending,
      })),
    };
  }, [tasks]);

  return (
    <div className="space-y-8">
      {/* Category Bar Chart */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-slate-700 p-6 shadow-xl">
        <h3 className="text-xl font-bold text-white mb-6">Tasks by Category</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData.category}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis 
              dataKey="name" 
              stroke="#94a3b8"
              tick={{ fill: '#cbd5e1' }}
            />
            <YAxis 
              stroke="#94a3b8"
              tick={{ fill: '#cbd5e1' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #475569',
                borderRadius: '8px',
                color: '#e2e8f0',
              }}
            />
            <Legend 
              wrapperStyle={{ color: '#cbd5e1' }}
            />
            <Bar dataKey="Completed" fill="#10b981" radius={[8, 8, 0, 0]} />
            <Bar dataKey="Pending" fill="#f59e0b" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Priority Bar Chart */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-slate-700 p-6 shadow-xl">
        <h3 className="text-xl font-bold text-white mb-6">Tasks by Priority</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData.priority}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis 
              dataKey="name" 
              stroke="#94a3b8"
              tick={{ fill: '#cbd5e1' }}
            />
            <YAxis 
              stroke="#94a3b8"
              tick={{ fill: '#cbd5e1' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #475569',
                borderRadius: '8px',
                color: '#e2e8f0',
              }}
            />
            <Legend 
              wrapperStyle={{ color: '#cbd5e1' }}
            />
            <Bar dataKey="Completed" fill="#10b981" radius={[8, 8, 0, 0]} />
            <Bar dataKey="Pending" fill="#f59e0b" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TaskBarChart;

