'use client'

import React, { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Lock, CheckCircle, Star, Play } from 'lucide-react'

type NodeState = 'locked' | 'available' | 'completed' | 'boss'

interface Node {
  id: string
  title: string
  description: string | null
  type: 'LESSON' | 'QUIZ' | 'BOSS_PROJECT'
  order: number
  xpReward: number
  isBoss: boolean
  positionX: number
  positionY: number
}

interface SkillTreeProps {
  nodes: Node[]
  completedNodes: Set<string>
  currentNodeOrder: number
  onNodeClick: (node: Node) => void
}

export default function SkillTree({
  nodes,
  completedNodes,
  currentNodeOrder,
  onNodeClick,
}: SkillTreeProps) {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const getNodeState = (node: Node): NodeState => {
    if (completedNodes.has(node.id)) return 'completed'
    if (node.order === currentNodeOrder) return 'available'
    if (node.order < currentNodeOrder) return 'completed'
    return 'locked'
  }

  const getNodeStyle = (state: NodeState) => {
    switch (state) {
      case 'completed':
        return {
          bg: 'bg-green-500',
          border: 'border-green-400',
        }
      case 'available':
        return {
          bg: 'bg-blue-500',
          border: 'border-blue-400',
        }
      case 'locked':
        return {
          bg: 'bg-gray-300 dark:bg-gray-600',
          border: 'border-gray-200 dark:border-gray-500',
        }
      case 'boss':
        return {
          bg: 'bg-yellow-500',
          border: 'border-yellow-400',
        }
      default:
        return {
          bg: 'bg-gray-300 dark:bg-gray-600',
          border: 'border-gray-200 dark:border-gray-500',
        }
    }
  }

  const getNodeIcon = (node: Node, state: NodeState) => {
    if (state === 'completed') return <CheckCircle size={28} className="text-white" />
    if (state === 'locked') return <Lock size={28} className="text-gray-500" />
    if (node.isBoss) return <Star size={28} className="text-white fill-current" />
    return <Play size={28} className="text-white fill-current" />
  }

  // Calculate SVG connections between nodes
  const renderConnections = () => {
    const connections: JSX.Element[] = []
    const sortedNodes = [...nodes].sort((a, b) => a.order - b.order)

    for (let i = 0; i < sortedNodes.length - 1; i++) {
      const current = sortedNodes[i]
      const next = sortedNodes[i + 1]
      
      const isCompleted = completedNodes.has(current.id)
      const isNextAvailable = next.order === currentNodeOrder

      const strokeColor = isCompleted ? '#22c55e' : isNextAvailable ? '#3b82f6' : '#d1d5db'
      const strokeWidth = isCompleted ? 4 : 2

      connections.push(
        <svg
          key={`connection-${current.id}-${next.id}`}
          className="absolute top-0 left-0 w-full h-full pointer-events-none"
          style={{ zIndex: 0 }}
        >
          <defs>
            <linearGradient id={`gradient-${current.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={strokeColor} stopOpacity={isCompleted ? 1 : 0.5} />
              <stop offset="100%" stopColor={strokeColor} stopOpacity={isCompleted ? 1 : 0.3} />
            </linearGradient>
          </defs>
          <line
            x1={`${current.positionX + 60}px`}
            y1={`${current.positionY + 60}px`}
            x2={`${next.positionX}px`}
            y2={`${next.positionY + 60}px`}
            stroke={`url(#gradient-${current.id})`}
            strokeWidth={strokeWidth}
            strokeDasharray={isCompleted ? '0' : '8,8'}
            strokeLinecap="round"
          />
        </svg>
      )
    }

    return connections
  }

  return (
    <div className="relative w-full min-h-[600px] bg-gray-50 dark:bg-slate-900 rounded-2xl overflow-hidden border border-gray-200 dark:border-slate-800">
      {/* SVG Connections Layer */}
      <div className="absolute inset-0">{renderConnections()}</div>

      {/* Nodes Layer */}
      <div ref={containerRef} className="relative z-10 p-12">
        {nodes.map((node) => {
          const state = getNodeState(node)
          const isClickable = state === 'available' || state === 'completed'
          const style = getNodeStyle(state)

          return (
            <motion.div
              key={node.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: node.order * 0.08, type: "spring", stiffness: 200 }}
              className="absolute"
              style={{
                left: `${node.positionX}px`,
                top: `${node.positionY}px`,
              }}
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
            >
              {/* Node Circle */}
              <div
                className={`w-32 h-32 rounded-2xl border-2 flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110 ${style.bg} ${style.border} shadow-md ${!isClickable ? 'cursor-not-allowed opacity-60' : ''}`}
                onClick={() => isClickable && onNodeClick(node)}
              >
                {getNodeIcon(node, state)}
              </div>

              {/* Node Label */}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-3 text-center w-40">
                <p className="text-gray-900 dark:text-white font-semibold text-sm truncate">{node.title}</p>
                {node.isBoss && (
                  <p className="text-orange-500 dark:text-orange-400 text-xs font-medium mt-1">Boss Project</p>
                )}
                <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">+{node.xpReward} XP</p>
              </div>

              {/* Tooltip */}
              {hoveredNode === node.id && node.description && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-4 w-56 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-4 shadow-lg z-20"
                >
                  <p className="text-gray-900 dark:text-white text-sm font-medium">{node.description}</p>
                  <div className="mt-2 pt-2 border-t border-gray-200 dark:border-slate-700">
                    <p className="text-gray-500 dark:text-gray-400 text-xs">
                      {state === 'completed' && '✓ Completed'}
                      {state === 'available' && '▶ Available'}
                      {state === 'locked' && '🔒 Locked'}
                    </p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="absolute bottom-6 left-6 flex gap-4 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-4 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-lg bg-green-500" />
          <span className="text-gray-900 dark:text-white text-sm font-medium">Completed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-lg bg-blue-500" />
          <span className="text-gray-900 dark:text-white text-sm font-medium">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-lg bg-gray-300 dark:bg-gray-600" />
          <span className="text-gray-900 dark:text-white text-sm font-medium">Locked</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-lg bg-yellow-500" />
          <span className="text-gray-900 dark:text-white text-sm font-medium">Boss</span>
        </div>
      </div>
    </div>
  )
}
