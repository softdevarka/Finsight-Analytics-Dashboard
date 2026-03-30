import React from 'react';
import { ChevronDown, Target } from 'lucide-react';
import { motion } from 'motion/react';

interface RatioCardProps {
  title: string;
  value: string;
  benchmark: string;
  benchmarkType: string;
}

export function RatioCard({ title, value, benchmark, benchmarkType }: RatioCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-5 rounded-2xl bg-white dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-800/50 shadow-sm"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
            <Target className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          </div>
          <p className="text-sm font-bold text-zinc-900 dark:text-white">{title}</p>
        </div>
        <button className="text-[10px] font-bold text-zinc-500 hover:text-zinc-900 dark:hover:text-white flex items-center gap-1 transition-colors">
          DETAILS <ChevronDown className="w-3 h-3" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800">
          <p className="text-[10px] text-zinc-500 font-bold uppercase mb-1">Current</p>
          <p className="text-xl font-bold text-zinc-900 dark:text-white">{value}</p>
        </div>
        <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-500/5 border border-indigo-100 dark:border-indigo-500/20">
          <div className="flex items-center justify-between mb-1">
            <p className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold uppercase">{benchmarkType}</p>
            <ChevronDown className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
          </div>
          <p className="text-xl font-bold text-indigo-900 dark:text-indigo-100">{benchmark}</p>
        </div>
      </div>
    </motion.div>
  );
}
