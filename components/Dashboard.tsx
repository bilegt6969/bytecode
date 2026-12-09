'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Flame, Trophy, Target, Play, ChevronRight } from 'lucide-react'

interface DashboardProps {
  currentXP: number
  currentStreak: number
  longestStreak: number
  currentNodeTitle: string
  trackProgress: number
  onContinueLearning: () => void
}

export default function Dashboard({
  currentXP,
  currentStreak,
  longestStreak,
  currentNodeTitle,
  trackProgress,
  onContinueLearning,
}: DashboardProps) {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      {/* Main CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-blue-600 rounded-2xl p-10 shadow-lg"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
              Continue Learning
            </h1>
            <p className="text-xl text-blue-100">{currentNodeTitle}</p>
          </div>
          <button
            onClick={onContinueLearning}
            className="group bg-white hover:bg-gray-100 text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg flex items-center gap-2 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            <Play size={20} className="fill-current" />
            Start
            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-orange-500 rounded-xl flex items-center justify-center shadow-sm">
              <Flame className="text-white" size={28} />
            </div>
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Current Streak</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{currentStreak} days</p>
            </div>
          </div>
          {longestStreak > 0 && (
            <p className="text-gray-400 dark:text-gray-500 text-sm mt-3">Best: {longestStreak} days</p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-yellow-500 rounded-xl flex items-center justify-center shadow-sm">
              <Trophy className="text-white" size={28} />
            </div>
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Total XP</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{currentXP}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-blue-500 rounded-xl flex items-center justify-center shadow-sm">
              <Target className="text-white" size={28} />
            </div>
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Track Progress</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{trackProgress}%</p>
            </div>
          </div>
          <div className="mt-4 w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${trackProgress}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="bg-blue-500 h-full rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </div>
  )
}
