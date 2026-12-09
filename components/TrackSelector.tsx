'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface Track {
  id: string
  name: string
  title: string
  description: string
  icon: string
  color: string
  order: number
}

interface TrackSelectorProps {
  tracks: Track[]
  selectedTrack: string
  onTrackSelect: (trackId: string) => void
}

export default function TrackSelector({ tracks, selectedTrack, onTrackSelect }: TrackSelectorProps) {
  return (
    <div className="w-full max-w-6xl mx-auto mb-10">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 tracking-tight">Choose Your Career Track</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tracks.map((track) => (
          <motion.div
            key={track.id}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onTrackSelect(track.id)}
            className={`bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-8 cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-md ${
              selectedTrack === track.id ? 'ring-2 ring-blue-500' : ''
            }`}
          >
            <div className="text-5xl mb-4">{track.icon}</div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{track.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{track.description}</p>
            {selectedTrack === track.id && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-4 text-sm font-semibold text-blue-500 dark:text-blue-400 flex items-center gap-2"
              >
                <div className="w-2 h-2 bg-blue-500 rounded-full" />
                Selected
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
