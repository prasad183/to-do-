'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCategory } from '../../contexts/CategoryContext';

const Sidebar: React.FC = () => {
  const { selectedCategory, setSelectedCategory } = useCategory();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  const categories = [
    { name: 'All', icon: '📋', color: 'from-blue-600 to-cyan-600', accent: 'blue' },
    { name: 'Work', icon: '💼', color: 'from-purple-600 to-indigo-600', accent: 'purple' },
    { name: 'Personal', icon: '👤', color: 'from-pink-600 to-rose-600', accent: 'pink' },
    { name: 'Shopping', icon: '🛒', color: 'from-emerald-600 to-teal-600', accent: 'emerald' },
  ];

  const navItems = [
    { href: '/', label: 'Dashboard', icon: '🏠', color: 'blue' },
    { href: '/add-task', label: 'Add Task', icon: '➕', color: 'emerald' },
    { href: '/all-tasks', label: 'All Tasks', icon: '📊', color: 'purple' },
  ];

  const getColorClasses = (color: string, isActive: boolean) => {
    const colors: Record<string, { bg: string; hover: string; border: string; text: string }> = {
      blue: {
        bg: isActive ? 'bg-blue-600/20' : 'bg-blue-600/5',
        hover: 'hover:bg-blue-600/15',
        border: isActive ? 'border-blue-500/50' : 'border-transparent hover:border-blue-500/30',
        text: isActive ? 'text-blue-300' : 'text-slate-400 hover:text-blue-300',
      },
      purple: {
        bg: isActive ? 'bg-purple-600/20' : 'bg-purple-600/5',
        hover: 'hover:bg-purple-600/15',
        border: isActive ? 'border-purple-500/50' : 'border-transparent hover:border-purple-500/30',
        text: isActive ? 'text-purple-300' : 'text-slate-400 hover:text-purple-300',
      },
      emerald: {
        bg: isActive ? 'bg-emerald-600/20' : 'bg-emerald-600/5',
        hover: 'hover:bg-emerald-600/15',
        border: isActive ? 'border-emerald-500/50' : 'border-transparent hover:border-emerald-500/30',
        text: isActive ? 'text-emerald-300' : 'text-slate-400 hover:text-emerald-300',
      },
      pink: {
        bg: isActive ? 'bg-pink-600/20' : 'bg-pink-600/5',
        hover: 'hover:bg-pink-600/15',
        border: isActive ? 'border-pink-500/50' : 'border-transparent hover:border-pink-500/30',
        text: isActive ? 'text-pink-300' : 'text-slate-400 hover:text-pink-300',
      },
    };
    return colors[color] || colors.blue;
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-500 hover:to-cyan-500 transition-all duration-300 shadow-lg hover:shadow-blue-500/50 border border-blue-500/30"
        aria-label="Toggle menu"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {isMobileOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>

      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-72 bg-gradient-to-b from-zinc-900 via-slate-900 to-zinc-900
          backdrop-blur-2xl border-r border-slate-800/50
          transform transition-transform duration-300 ease-in-out z-40 shadow-2xl
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
        `}
      >
        <div className="flex flex-col h-full p-6 relative overflow-hidden">
          {/* Animated gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-purple-600/5 to-cyan-600/5"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl -ml-48 -mb-48"></div>
          
          <div className="relative z-10 flex flex-col h-full">
            {/* Logo/Title */}
            <div className="mb-8 mt-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-600 via-cyan-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 border border-blue-500/30">
                  <span className="text-3xl">✨</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-300 via-cyan-300 to-purple-300 bg-clip-text text-transparent">
                    TaskFlow
                  </h1>
                  <p className="text-sm text-slate-400 mt-0.5">
                    Stay organized
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1">
              <div className="mb-8">
                <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-2">
                  Navigation
                </h2>
                <ul className="space-y-2">
                  {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    const colors = getColorClasses(item.color, isActive);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setIsMobileOpen(false)}
                          className={`
                            flex items-center px-4 py-3 rounded-xl transition-all duration-200 group border
                            ${colors.bg} ${colors.hover} ${colors.border} ${colors.text}
                            ${isActive ? 'shadow-lg shadow-blue-500/20' : ''}
                          `}
                        >
                          <div className={`
                            w-10 h-10 rounded-xl flex items-center justify-center mr-3 transition-all
                            ${isActive 
                              ? `bg-gradient-to-br ${item.color === 'blue' ? 'from-blue-600 to-cyan-600' : item.color === 'purple' ? 'from-purple-600 to-indigo-600' : 'from-emerald-600 to-teal-600'} shadow-lg` 
                              : 'bg-slate-800/50 group-hover:bg-slate-800'
                            }
                          `}>
                            <span className="text-xl">{item.icon}</span>
                          </div>
                          <span className="font-medium">{item.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Categories/Filters */}
              <div>
                <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-2">
                  Categories
                </h2>
                <ul className="space-y-2">
                  {categories.map((category) => {
                    const isActive = selectedCategory === category.name;
                    return (
                      <li key={category.name}>
                        <button
                          onClick={() => {
                            setSelectedCategory(category.name);
                            setIsMobileOpen(false);
                          }}
                          className={`
                            w-full flex items-center px-4 py-3 rounded-xl transition-all duration-200 text-left group border
                            ${
                              isActive
                                ? 'bg-slate-800/50 border-slate-700 shadow-lg transform scale-105'
                                : 'hover:bg-slate-800/30 border-transparent hover:border-slate-700'
                            }
                          `}
                        >
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mr-3 shadow-lg group-hover:scale-110 transition-transform border border-white/10`}>
                            <span className="text-xl">{category.icon}</span>
                          </div>
                          <span className={`font-semibold ${isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                            {category.name}
                          </span>
                          {isActive && (
                            <div className="ml-auto">
                              <div className="w-2 h-2 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50"></div>
                            </div>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </nav>

            {/* Footer */}
            <div className="pt-4 border-t border-slate-800">
              <p className="text-xs text-slate-500 text-center">
                Made with ❤️ for productivity
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
