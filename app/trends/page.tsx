'use client';

import React from 'react';
import { Sidebar } from '@/components/Dashboard/Sidebar';
import { Header } from '@/components/Dashboard/Header';
import { IncomeExpenseChart, TrendLineChart } from '@/components/Dashboard/TrendsCharts';
import { motion } from 'motion/react';
import { 
  ChevronDown, 
  Filter, 
  Calendar, 
  Activity, 
  TrendingUp, 
  DollarSign, 
  Percent, 
  BarChart3,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

const filters = [
  { label: 'LOB', value: 'ALL', options: ['ALL', 'LOB 1', 'LOB 2'] },
  { label: 'Year', value: '2023', options: ['2023', '2022', '2021'] },
  { label: 'Starting month', value: 'Jan', options: ['Jan', 'Feb', 'Mar'] },
  { label: 'Ending month', value: 'Jan', options: ['Jan', 'Feb', 'Mar'] },
];

const chartConfigs = [
  { title: 'EVA', name: 'EVA', dataKey: 'eva', color: '#6366f1', suffix: '' },
  { title: 'ROA', name: 'ROA', dataKey: 'roa', color: '#0ea5e9', suffix: '%' },
  { title: 'ROE', name: 'ROE', dataKey: 'roe', color: '#8b5cf6', suffix: '%' },
  { title: 'Debt to Equity', name: 'Debt to Equity', dataKey: 'debtToEquity', color: '#f43f5e', suffix: '' },
  { title: 'WC Ratio', name: 'WC Ratio', dataKey: 'wcRatio', color: '#10b981', suffix: '' },
  { title: 'P/E ratio', name: 'P/E ratio', dataKey: 'peRatio', color: '#f59e0b', suffix: '' },
  { title: 'Berry Ratio', name: 'Berry Ratio', dataKey: 'berryRatio', color: '#ec4899', suffix: '' },
];

export default function TrendsPage() {
  return (
    <div className="flex min-h-screen bg-white dark:bg-[#09090b] transition-colors">
      <Sidebar />
      
      <main className="flex-1 flex flex-col">
        <Header />
        
        <div className="p-8 space-y-8 overflow-y-auto">
          {/* Page Header & Filters */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Financial Trends</h1>
              <p className="text-sm text-zinc-500 font-medium">Historical performance analysis and key financial ratios.</p>
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
              {filters.map((filter) => (
                <div key={filter.label} className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider px-1">{filter.label}</span>
                  <div className="flex items-center gap-2 px-3 py-2 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl cursor-pointer hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors min-w-[120px]">
                    <span className="text-xs font-bold text-zinc-900 dark:text-white flex-1">{filter.value}</span>
                    <ChevronDown className="w-3 h-3 text-zinc-500" />
                  </div>
                </div>
              ))}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-bold text-transparent uppercase tracking-wider px-1">Action</span>
                <button className="p-2 bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-500/20 hover:bg-indigo-700 transition-all">
                  <Filter className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* Income and Expense (Large Card) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="xl:col-span-12 p-6 rounded-3xl bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 shadow-sm"
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Income and Expense</h3>
                  <p className="text-xs text-zinc-500 font-medium tracking-tight">Revenue, Gross Profit, EBIT, and Net Income trends</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                    <ArrowUpRight className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">+12.4% YoY</span>
                  </div>
                </div>
              </div>
              <IncomeExpenseChart />
            </motion.div>

            {/* Ratio Charts Grid */}
            {chartConfigs.map((config, i) => (
              <motion.div 
                key={config.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="xl:col-span-4 p-6 rounded-3xl bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 shadow-sm"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">{config.title}</h3>
                  <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4 text-indigo-500" />
                  </div>
                </div>
                <TrendLineChart {...config} />
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
