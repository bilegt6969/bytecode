'use client'

import React, { useState } from 'react'
import Dashboard from '@/components/Dashboard'
import SkillTree from '@/components/SkillTree'
import LessonRunner from '@/components/LessonRunner'
import HTMLLessonRunner from '@/components/HTMLLessonRunner'
import TrackSelector from '@/components/TrackSelector'

// Mock data for demo
const mockNodes = [
  {
    id: '1',
    title: 'Variables & Data Types',
    description: 'Learn about Python variables and basic data types' as string | null,
    type: 'LESSON' as 'LESSON' | 'QUIZ' | 'BOSS_PROJECT',
    order: 1,
    xpReward: 15,
    isBoss: false,
    positionX: 100,
    positionY: 100,
  },
  {
    id: '2',
    title: 'Strings & Print',
    description: 'Working with strings and output' as string | null,
    type: 'LESSON' as 'LESSON' | 'QUIZ' | 'BOSS_PROJECT',
    order: 2,
    xpReward: 15,
    isBoss: false,
    positionX: 250,
    positionY: 100,
  },
  {
    id: '3',
    title: 'Numbers & Math',
    description: 'Arithmetic operations and number types' as string | null,
    type: 'LESSON' as 'LESSON' | 'QUIZ' | 'BOSS_PROJECT',
    order: 3,
    xpReward: 15,
    isBoss: false,
    positionX: 400,
    positionY: 100,
  },
  {
    id: '4',
    title: 'Lists',
    description: 'Introduction to Python lists' as string | null,
    type: 'LESSON' as 'LESSON' | 'QUIZ' | 'BOSS_PROJECT',
    order: 4,
    xpReward: 15,
    isBoss: false,
    positionX: 550,
    positionY: 100,
  },
  {
    id: '5',
    title: 'Boss Project: Calculator',
    description: 'Build a fully functional calculator' as string | null,
    type: 'BOSS_PROJECT' as 'LESSON' | 'QUIZ' | 'BOSS_PROJECT',
    order: 5,
    xpReward: 100,
    isBoss: true,
    positionX: 700,
    positionY: 100,
  },
]

const mockLesson = {
  learnContent: 'Variables are containers for storing data values. In Python, you create a variable by assigning a value to it using the equals sign (=). For example: x = 5 creates a variable named x with the value 5.',
  tryContent: 'What symbol do we use to assign a value to a variable in Python?',
  tryAnswer: '=',
  starterCode: '# Create a variable named my_var with the value 10\n\n# Print the variable\n',
  testCases: [
    { input: '', expected: '', description: 'Basic test' },
  ],
}

const mockHTMLLesson = {
  learnContent: 'HTML (HyperText Markup Language) is the standard markup language for creating web pages. It describes the structure of a web page using elements and tags.',
  tryContent: 'What does HTML stand for?',
  tryAnswer: 'hypertext markup language',
  starterHTML: '<!DOCTYPE html>\n<html>\n<head>\n  <title>My First Page</title>\n</head>\n<body>\n  <!-- Add your content here -->\n</body>\n</html>',
  starterCSS: '',
  starterJS: '',
  testCases: [
    { selector: '<html', expected: '<html', description: 'HTML tag present' },
    { selector: '<body', expected: '<body', description: 'Body tag present' },
  ],
}

const mockTracks = [
  {
    id: 'python-for-ai',
    name: 'python-for-ai',
    title: 'Python for AI',
    description: 'Learn Python fundamentals and build AI applications',
    icon: '🤖',
    color: '#3B82F6',
    order: 1,
  },
  {
    id: 'web-development',
    name: 'web-development',
    title: 'Web Development',
    description: 'Build modern web applications with HTML, CSS, and JavaScript',
    icon: '🌐',
    color: '#10B981',
    order: 2,
  },
  {
    id: 'mobile-development',
    name: 'mobile-development',
    title: 'Mobile Development',
    description: 'Create mobile apps with React Native',
    icon: '📱',
    color: '#8B5CF6',
    order: 3,
  },
]

export default function LearnPage() {
  const [view, setView] = useState<'dashboard' | 'skilltree' | 'lesson'>('dashboard')
  const [completedNodes] = useState(new Set(['1', '2']))
  const [currentNodeOrder] = useState(3)
  const [selectedNode, setSelectedNode] = useState<typeof mockNodes[0] | null>(null)
  const [selectedTrack, setSelectedTrack] = useState('python-for-ai')

  const handleContinueLearning = () => {
    setView('skilltree')
  }

  const handleNodeClick = (node: typeof mockNodes[0]) => {
    setSelectedNode(node)
    setView('lesson')
  }

  const handleLessonComplete = () => {
    setView('skilltree')
    setSelectedNode(null)
  }

  const handleExportToGitHub = async (code: string) => {
    const repoName = `bytecode-${selectedNode?.title.toLowerCase().replace(/\s+/g, '-')}`
    
    try {
      const response = await fetch('/api/github/create-repo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          repoName,
          code,
          description: `Boss Project: ${selectedNode?.title}`,
        }),
      })

      const result = await response.json()
      
      if (result.success) {
        alert(`Repository created successfully! View it at: ${result.repoUrl}`)
        window.open(result.repoUrl, '_blank')
      } else {
        if (response.status === 401) {
          window.location.href = '/api/auth/signin?callbackUrl=%2Flearn'
          return
        }
        alert(`Failed to create repository: ${result.error}`)
      }
    } catch (error) {
      alert('Error exporting to GitHub. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-gray-900 dark:text-white p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold mb-8 tracking-tight">Bytecode Learning Platform</h1>

        {view === 'dashboard' && (
          <Dashboard
            currentXP={150}
            currentStreak={5}
            longestStreak={12}
            currentNodeTitle="Numbers & Math"
            trackProgress={40}
            onContinueLearning={handleContinueLearning}
          />
        )}

        {view === 'skilltree' && (
          <div>
            <button
              onClick={() => setView('dashboard')}
              className="mb-4 text-gray-400 hover:text-white transition-colors"
            >
              ← Back to Dashboard
            </button>
            <TrackSelector
              tracks={mockTracks}
              selectedTrack={selectedTrack}
              onTrackSelect={setSelectedTrack}
            />
            <SkillTree
              nodes={mockNodes}
              completedNodes={completedNodes}
              currentNodeOrder={currentNodeOrder}
              onNodeClick={handleNodeClick}
            />
          </div>
        )}

        {view === 'lesson' && selectedNode && (
          <div>
            <button
              onClick={() => setView('skilltree')}
              className="mb-4 text-gray-400 hover:text-white transition-colors"
            >
              ← Back to Skill Tree
            </button>
            <h2 className="text-2xl font-bold mb-4">{selectedNode.title}</h2>
            {selectedTrack === 'web-development' ? (
              <HTMLLessonRunner
                lesson={mockHTMLLesson}
                onComplete={handleLessonComplete}
              />
            ) : (
              <LessonRunner
                lesson={mockLesson}
                onComplete={handleLessonComplete}
                isBoss={selectedNode.isBoss}
                onExportToGitHub={selectedNode.isBoss ? handleExportToGitHub : undefined}
              />
            )}
          </div>
        )}
      </div>
    </div>
  )
}
