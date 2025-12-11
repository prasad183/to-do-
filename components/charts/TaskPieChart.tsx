'use client';

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Task } from '../TaskItem';

interface TaskPieChartProps {
  tasks: Task[];
}

const TaskPieChart: React.FC<TaskPieChartProps> = ({ tasks }) => {
  // Colors for pie chart segments
  const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6', '#ec4899'];

  // Calculate data for pie charts
  const chartData = React.useMemo(() => {
    // Completion Status
    const completionData = [
      { name: 'Completed', value: tasks.filter((t) => t.completed).length },
      { name: 'Pending', value: tasks.filter((t) => !t.completed).length },
    ];

    // By Category
    const categoryCount: Record<string, number> = {};
    tasks.forEach((task) => {
      const category = task.category || 'Uncategorized';
      categoryCount[category] = (categoryCount[category] || 0) + 1;
    });
    const categoryData = Object.entries(categoryCount).map(([name, value]) => ({
      name,
      value,
    }));

    // By Priority
    const priorityCount: Record<string, number> = {
      high: 0,
      medium: 0,
      low: 0,
    };
    tasks.forEach((task) => {
      const priority = task.priority || 'medium';
      priorityCount[priority] = (priorityCount[priority] || 0) + 1;
    });
    const priorityData = Object.entries(priorityCount)
      .filter(([_, value]) => value > 0)
      .map(([name, value]) => ({
        name: name.charAt(0).toUpperCase() + name.slice(1),
        value,
      }));

    return {
      completion: completionData,
      category: categoryData,
      priority: priorityData,
    };
  }, [tasks]);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-3 shadow-lg">
          <p className="text-white font-semibold">{payload[0].name}</p>
          <p className="text-slate-300">
            {payload[0].value} {payload[0].value === 1 ? 'task' : 'tasks'}
          </p>
          <p className="text-slate-400 text-sm">
            {((payload[0].value / tasks.length) * 100).toFixed(1)}%
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Completion Status Pie Chart */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-slate-700 p-6 shadow-xl">
        <h3 className="text-lg font-bold text-white mb-4 text-center">Completion Status</h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={chartData.completion}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.completion.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={index === 0 ? COLORS[0] : COLORS[1]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Category Pie Chart */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-slate-700 p-6 shadow-xl">
        <h3 className="text-lg font-bold text-white mb-4 text-center">By Category</h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={chartData.category}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.category.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ color: '#cbd5e1', fontSize: '12px' }}
              iconType="circle"
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Priority Pie Chart */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-slate-700 p-6 shadow-xl">
        <h3 className="text-lg font-bold text-white mb-4 text-center">By Priority</h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={chartData.priority}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.priority.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={
                    entry.name === 'High'
                      ? COLORS[2]
                      : entry.name === 'Medium'
                      ? COLORS[1]
                      : COLORS[0]
                  }
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ color: '#cbd5e1', fontSize: '12px' }}
              iconType="circle"
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TaskPieChart;

