'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Editor from '@monaco-editor/react'
import CodePreview from './CodePreview'
import { ChevronRight, ChevronLeft, Play, Check, Lightbulb } from 'lucide-react'

type Step = 'learn' | 'try' | 'code'

interface HTMLLessonRunnerProps {
  lesson: {
    learnContent: string
    tryContent: string
    tryAnswer?: string
    starterHTML: string
    starterCSS: string
    starterJS: string
    testCases: Array<{ selector: string; expected: string; description: string }>
  }
  onComplete: () => void
}

export default function HTMLLessonRunner({ lesson, onComplete }: HTMLLessonRunnerProps) {
  const [currentStep, setCurrentStep] = useState<Step>('learn')
  const [html, setHTML] = useState(lesson.starterHTML)
  const [css, setCSS] = useState(lesson.starterCSS)
  const [js, setJS] = useState(lesson.starterJS)
  const [tryAnswer, setTryAnswer] = useState('')
  const [output, setOutput] = useState<string>('')
  const [isRunning, setIsRunning] = useState(false)
  const [passed, setPassed] = useState<boolean | null>(null)
  const [showHint, setShowHint] = useState(false)
  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'js'>('html')

  const handleTrySubmit = () => {
    if (tryAnswer.toLowerCase() === lesson.tryAnswer?.toLowerCase()) {
      setCurrentStep('code')
    } else {
      setOutput('Incorrect. Try again!')
    }
  }

  const handleRunCode = async () => {
    setIsRunning(true)
    setOutput('Running code...')
    
    setTimeout(() => {
      let allPassed = true
      const results: string[] = []

      for (const testCase of lesson.testCases) {
        const hasElement = html.includes(testCase.selector) || 
                          html.includes(testCase.expected)
        
        if (hasElement) {
          results.push(`✓ ${testCase.description}`)
        } else {
          results.push(`✗ ${testCase.description}`)
          allPassed = false
        }
      }

      if (allPassed) {
        setPassed(true)
        setOutput('✓ All tests passed!')
        setTimeout(() => {
          onComplete()
        }, 1500)
      } else {
        setPassed(false)
        setOutput(results.join('\n'))
      }
      
      setIsRunning(false)
    }, 1000)
  }

  const getHint = () => {
    setShowHint(true)
    setOutput('💡 Hint: Look at the HTML structure. What tags do you need to create the expected content?')
  }

  const steps = [
    { id: 'learn', label: 'Learn' },
    { id: 'try', label: 'Try' },
    { id: 'code', label: 'Code' },
  ]

  return (
    <div className="w-full max-w-7xl mx-auto bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-lg">
      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-3 p-6 border-b border-gray-200 dark:border-slate-700">
        {steps.map((step, index) => (
          <React.Fragment key={step.id}>
            <div
              className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl transition-all duration-200 ${
                currentStep === step.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : steps.findIndex((s) => s.id === currentStep) > index
                  ? 'bg-green-600 text-white shadow-md'
                  : 'bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400'
              }`}
            >
              {steps.findIndex((s) => s.id === currentStep) > index && (
                <Check size={16} />
              )}
              {step.label}
            </div>
            {index < steps.length - 1 && (
              <ChevronRight className="text-gray-300 dark:text-gray-600" size={18} />
            )}
          </React.Fragment>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* Learn Step */}
        {currentStep === 'learn' && (
          <motion.div
            key="learn"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="p-10"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Learn</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{lesson.learnContent}</p>
            </div>
            <button
              onClick={() => setCurrentStep('try')}
              className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-2 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Continue
              <ChevronRight size={20} />
            </button>
          </motion.div>
        )}

        {/* Try Step */}
        {currentStep === 'try' && (
          <motion.div
            key="try"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="p-10"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Try</h2>
            <p className="text-gray-700 dark:text-gray-300 text-lg mb-8">{lesson.tryContent}</p>
            <input
              type="text"
              value={tryAnswer}
              onChange={(e) => setTryAnswer(e.target.value)}
              className="w-full bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-6 py-4 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-6 shadow-sm transition-all"
              placeholder="Type your answer..."
            />
            <div className="flex gap-4">
              <button
                onClick={() => setCurrentStep('learn')}
                className="bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-900 dark:text-white px-6 py-4 rounded-xl font-semibold flex items-center gap-2 transition-all duration-200 shadow-sm"
              >
                <ChevronLeft size={20} />
                Back
              </button>
              <button
                onClick={handleTrySubmit}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-2 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Submit
                <ChevronRight size={20} />
              </button>
            </div>
          </motion.div>
        )}

        {/* Code Step */}
        {currentStep === 'code' && (
          <motion.div
            key="code"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="p-10"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Code</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Write your HTML code and see the live preview.</p>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Code Editor */}
              <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl overflow-hidden shadow-sm">
                <div className="flex border-b border-gray-200 dark:border-gray-700">
                  <button
                    onClick={() => setActiveTab('html')}
                    className={`px-5 py-3 text-sm font-medium transition-all ${
                      activeTab === 'html' ? 'bg-blue-500 text-white' : 'bg-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    HTML
                  </button>
                  <button
                    onClick={() => setActiveTab('css')}
                    className={`px-5 py-3 text-sm font-medium transition-all ${
                      activeTab === 'css' ? 'bg-blue-500 text-white' : 'bg-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    CSS
                  </button>
                  <button
                    onClick={() => setActiveTab('js')}
                    className={`px-5 py-3 text-sm font-medium transition-all ${
                      activeTab === 'js' ? 'bg-blue-500 text-white' : 'bg-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    JavaScript
                  </button>
                </div>
                <div className="h-80">
                  {activeTab === 'html' && (
                    <Editor
                      height="100%"
                      defaultLanguage="html"
                      theme="vs-dark"
                      value={html}
                      onChange={(value) => setHTML(value || '')}
                      options={{
                        minimap: { enabled: false },
                        fontSize: 14,
                        lineNumbers: 'on',
                        scrollBeyondLastLine: false,
                        padding: { top: 16 },
                      }}
                    />
                  )}
                  {activeTab === 'css' && (
                    <Editor
                      height="100%"
                      defaultLanguage="css"
                      theme="vs-dark"
                      value={css}
                      onChange={(value) => setCSS(value || '')}
                      options={{
                        minimap: { enabled: false },
                        fontSize: 14,
                        lineNumbers: 'on',
                        scrollBeyondLastLine: false,
                        padding: { top: 16 },
                      }}
                    />
                  )}
                  {activeTab === 'js' && (
                    <Editor
                      height="100%"
                      defaultLanguage="javascript"
                      theme="vs-dark"
                      value={js}
                      onChange={(value) => setJS(value || '')}
                      options={{
                        minimap: { enabled: false },
                        fontSize: 14,
                        lineNumbers: 'on',
                        scrollBeyondLastLine: false,
                        padding: { top: 16 },
                      }}
                    />
                  )}
                </div>
              </div>

              {/* Live Preview */}
              <div className="h-80 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl overflow-hidden shadow-sm">
                <div className="bg-white dark:bg-gray-900 px-5 py-3 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-gray-900 dark:text-white text-sm font-medium">Live Preview</span>
                </div>
                <CodePreview html={html} css={css} js={js} />
              </div>
            </div>

            <div className="flex gap-4 mb-6">
              <button
                onClick={handleRunCode}
                disabled={isRunning}
                className="bg-green-500 hover:bg-green-600 disabled:bg-gray-300 dark:disabled:bg-slate-700 disabled:cursor-not-allowed text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-2 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                <Play size={20} className="fill-current" />
                {isRunning ? 'Running...' : 'Test Code'}
              </button>
              <button
                onClick={getHint}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-4 rounded-xl font-semibold flex items-center gap-2 transition-all duration-200 shadow-md"
              >
                <Lightbulb size={20} />
                Get Hint
              </button>
            </div>

            {output && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-6 rounded-xl shadow-sm ${
                  passed === true
                    ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-300'
                    : passed === false
                    ? 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-300'
                    : 'bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-800 dark:text-gray-300'
                }`}
              >
                <pre className="whitespace-pre-wrap font-mono text-sm">{output}</pre>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
