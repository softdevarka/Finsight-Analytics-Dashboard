'use client';

import React from 'react';
import { Sidebar } from '@/components/Dashboard/Sidebar';
import { Header } from '@/components/Dashboard/Header';
import { MetricCard } from '@/components/Dashboard/MetricCard';
import { RatioCard } from '@/components/Dashboard/RatioCard';
import { RevenueTrendChart, CostBreakupChart } from '@/components/Dashboard/Charts';
import { motion } from 'motion/react';
import { Wallet, Zap, Package, UserCircle, TrendingUp } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-white dark:bg-[#09090b] transition-colors">
      <Sidebar />
      
      <main className="flex-1 flex flex-col">
        <Header />
        
        <div className="p-8 space-y-8 overflow-y-auto">
          {/* Top Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            <MetricCard title="Revenue" actual="12.4M" forecasted="11.8M" change={2} />
            <MetricCard title="Gross Profit" actual="8.2M" forecasted="7.9M" change={2} />
            <MetricCard title="EBIT" actual="4.1M" forecasted="3.8M" change={3} />
            <MetricCard title="EBIT %" actual="33.1" forecasted="32.2" change={1} prefix="" suffix="%" />
            <MetricCard title="Op Ex" actual="3.2M" forecasted="3.1M" change={3} />
            <MetricCard title="Net Income" actual="2.8M" forecasted="2.6M" change={5} />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* Left Column: Ratios & Trends */}
            <div className="xl:col-span-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <RatioCard title="EVA" value="1.24" benchmark="1.15" benchmarkType="Industry" />
                <RatioCard title="ROA" value="14.2%" benchmark="12.8%" benchmarkType="Industry" />
                <RatioCard title="ROE" value="22.5%" benchmark="20.1%" benchmarkType="Industry" />
              </div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 rounded-3xl bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 shadow-sm"
              >
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Revenue Trend</h3>
                    <p className="text-xs text-zinc-500 font-medium">Projected vs Actual performance over 7 years</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20">
                      <div className="w-2 h-2 rounded-full bg-indigo-500" />
                      <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400">ACTUAL</span>
                    </div>
                  </div>
                </div>
                <RevenueTrendChart />
              </motion.div>
            </div>

            {/* Right Column: Cost Break-up & Quick Actions */}
            <div className="xl:col-span-4 space-y-6">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-6 rounded-3xl bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 shadow-sm"
              >
                <h3 className="text-lg font-bold mb-2 text-zinc-900 dark:text-white">Cost Break-up</h3>
                <p className="text-xs text-zinc-500 font-medium mb-6">Distribution across operational sectors</p>
                <CostBreakupChart />
                
                <div className="grid grid-cols-2 gap-3 mt-6">
                  <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 group cursor-pointer hover:border-zinc-300 dark:hover:border-zinc-700 transition-all">
                    <p className="text-[10px] font-bold text-zinc-500 mb-2 uppercase">Fixed Cost</p>
                    <div className="flex flex-col gap-2">
                      <button className="flex items-center justify-between w-full px-2 py-1.5 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-[10px] font-bold hover:bg-zinc-50 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white">
                        RENT <Wallet className="w-3 h-3 text-zinc-400" />
                      </button>
                      <button className="flex items-center justify-between w-full px-2 py-1.5 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-[10px] font-bold hover:bg-zinc-50 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white">
                        UTILITIES <Zap className="w-3 h-3 text-zinc-400" />
                      </button>
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 group cursor-pointer hover:border-zinc-300 dark:hover:border-zinc-700 transition-all">
                    <p className="text-[10px] font-bold text-zinc-500 mb-2 uppercase">Variable Cost</p>
                    <div className="flex flex-col gap-2">
                      <button className="flex items-center justify-between w-full px-2 py-1.5 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-[10px] font-bold hover:bg-zinc-50 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white">
                        MATERIAL <Package className="w-3 h-3 text-zinc-400" />
                      </button>
                      <button className="flex items-center justify-between w-full px-2 py-1.5 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-[10px] font-bold hover:bg-zinc-50 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white">
                        WAGES <UserCircle className="w-3 h-3 text-zinc-400" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>

              <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-700 text-white relative overflow-hidden group shadow-lg shadow-indigo-500/20">
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-500">
                  <TrendingUp className="w-32 h-32" />
                </div>
                <h4 className="text-xl font-bold mb-2 relative z-10">Smart Forecasting</h4>
                <p className="text-sm text-indigo-100 mb-6 relative z-10 opacity-80">AI-driven financial projections based on historical data and market trends.</p>
                <button className="px-6 py-2.5 bg-white text-indigo-600 rounded-xl text-sm font-bold hover:bg-indigo-50 transition-colors relative z-10">
                  Generate Report
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
