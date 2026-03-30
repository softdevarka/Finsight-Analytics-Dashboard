'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/Dashboard/Sidebar';
import { Header } from '@/components/Dashboard/Header';
import { ForecastChart } from '@/components/Dashboard/ForecastChart';
import { InfluencerHeatMap } from '@/components/Dashboard/HeatMap';
import { motion } from 'motion/react';
import { 
  BarChart3, 
  ChevronDown, 
  Filter, 
  Globe, 
  MapPin, 
  PieChart, 
  Layers, 
  Box, 
  Activity,
  Table as TableIcon,
  Users
} from 'lucide-react';
import { cn } from '@/lib/utils';

const influencers = [
  { id: 1, name: 'Influencer 1', value: '' },
  { id: 2, name: 'Influencer 2', value: '' },
  { id: 3, name: 'Influencer 3', value: '' },
  { id: 4, name: 'Influencer 4', value: '' },
  { id: 5, name: 'Influencer 5', value: '' },
  { id: 6, name: 'Influencer 6', value: '' },
  { id: 7, name: 'Influencer 7', value: '' },
  { id: 8, name: 'Influencer 8', value: '' },
  { id: 9, name: 'Influencer 9', value: '' },
  { id: 10, name: 'Influencer 10', value: '' },
];

const forecastTypes = ['Sales Forecast', 'COGS Forecast', 'SG & A Forecast'];

export default function ForecastingPage() {
  const [forecastType, setForecastType] = useState(forecastTypes[0]);

  return (
    <div className="flex min-h-screen bg-white dark:bg-[#09090b] transition-colors">
      <Sidebar />
      
      <main className="flex-1 flex flex-col">
        <Header />
        
        <div className="p-8 space-y-8 overflow-y-auto">
          {/* Page Header & Forecast Type Selector */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Forecasting Engine</h1>
              <p className="text-sm text-zinc-500 font-medium">AI-powered financial projections and scenario exploration.</p>
            </div>
            
            <div className="relative group">
              <select 
                value={forecastType}
                onChange={(e) => setForecastType(e.target.value)}
                className="appearance-none bg-indigo-600 text-white px-6 py-2.5 pr-12 rounded-xl text-sm font-bold shadow-lg shadow-indigo-500/20 cursor-pointer hover:bg-indigo-700 transition-all outline-none"
              >
                {forecastTypes.map(type => (
                  <option key={type} value={type}>{type.toUpperCase()}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white pointer-events-none" />
            </div>
          </div>

          {/* Filters Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Activity, label: 'LOB', value: 'ALL' },
              { icon: Globe, label: 'Region', value: 'ALL' },
              { icon: MapPin, label: 'State', value: 'ALL' },
              { icon: Layers, label: 'P&L', value: 'Y' },
              { icon: PieChart, label: 'Cust Seg', value: 'ALL' },
              { icon: Users, label: 'Cust', value: 'ALL' },
              { icon: Box, label: 'Prod Cat', value: 'ALL' },
              { icon: BarChart3, label: 'Prod', value: 'ALL' },
            ].map((filter, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center">
                    <filter.icon className="w-4 h-4 text-indigo-500" />
                  </div>
                  <span className="text-[10px] font-bold text-zinc-500 uppercase">{filter.label}</span>
                </div>
                <div className="flex items-center gap-2 cursor-pointer group">
                  <span className="text-xs font-bold text-zinc-900 dark:text-white group-hover:text-indigo-500 transition-colors">{filter.value}</span>
                  <ChevronDown className="w-3 h-3 text-zinc-400 group-hover:text-indigo-500 transition-colors" />
                </div>
              </div>
            ))}
          </div>

          {/* Forecast Dashboard Timeline */}
          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
            <h3 className="text-sm font-bold mb-4 text-zinc-900 dark:text-white uppercase tracking-wider">Forecast Timeline (36 Months)</h3>
            <div className="flex overflow-x-auto pb-4 gap-1 scrollbar-hide">
              {Array.from({ length: 37 }).map((_, i) => (
                <div key={i} className="flex-shrink-0 flex flex-col items-center gap-1">
                  <div className="w-12 h-8 rounded-md bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-[9px] font-bold text-zinc-500">
                    Mo. {i}
                  </div>
                  <div className={cn(
                    "w-full h-1 rounded-full",
                    i < 12 ? "bg-indigo-500" : "bg-emerald-500"
                  )} />
                </div>
              ))}
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* Forecast Chart */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="xl:col-span-8 p-6 rounded-3xl bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 shadow-sm"
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">{forecastType} Analysis</h3>
                  <p className="text-xs text-zinc-500 font-medium">Historical performance vs AI prediction model</p>
                </div>
                <div className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-bold text-indigo-600 dark:text-indigo-400">
                  CONFIDENCE: 94.2%
                </div>
              </div>
              <ForecastChart />
            </motion.div>

            {/* Influencer Heat Map */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="xl:col-span-4 p-6 rounded-3xl bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 shadow-sm"
            >
              <h3 className="text-lg font-bold mb-2 text-zinc-900 dark:text-white">Influencer Heat Map</h3>
              <p className="text-xs text-zinc-500 font-medium mb-6">Correlation matrix of key market drivers</p>
              <InfluencerHeatMap />
            </motion.div>
          </div>

          {/* Scenario Explorer */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 rounded-3xl bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                <TableIcon className="w-5 h-5 text-emerald-500" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Scenario Explorer</h3>
                <p className="text-xs text-zinc-500 font-medium">Adjust influencer values to simulate different market conditions.</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800">
                    <th className="py-4 px-4 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Influencers</th>
                    <th className="py-4 px-4 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Current Value</th>
                    <th className="py-4 px-4 text-[10px] font-bold text-zinc-500 uppercase tracking-wider w-1/3">Adjustment</th>
                  </tr>
                </thead>
                <tbody>
                  {influencers.map((inf) => (
                    <tr key={inf.id} className="border-b border-zinc-100 dark:border-zinc-800/50 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors group">
                      <td className="py-4 px-4 text-sm font-bold text-zinc-900 dark:text-white">{inf.name}</td>
                      <td className="py-4 px-4 text-sm font-medium text-zinc-500">
                        {100 + inf.id * 50} Units
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-4">
                          <input 
                            type="range" 
                            className="flex-1 h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full appearance-none cursor-pointer accent-indigo-500"
                          />
                          <span className="text-xs font-bold text-indigo-500 w-8 text-right">0%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
