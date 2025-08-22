'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { SparklesIcon, ArrowPathIcon } from '@heroicons/react/24/outline'
import { useRouter } from 'next/navigation'

const questPrompts = [
  "Surprise me with something adventurous",
  "Find me a creative workshop",
  "I want to try something new today",
  "Show me local hidden gems", 
  "Pick something social and fun",
  "Find me a relaxing experience",
  "Something active and energizing",
  "Discover culture near me"
]

export function SideQuest() {
  const [currentPrompt, setCurrentPrompt] = useState(
    questPrompts[Math.floor(Math.random() * questPrompts.length)]
  )
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const getNewPrompt = () => {
    const newPrompt = questPrompts[Math.floor(Math.random() * questPrompts.length)]
    setCurrentPrompt(newPrompt)
  }

  const startSideQuest = async () => {
    setIsLoading(true)
    
    // Simulate algorithm processing
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Navigate to explore with side quest parameters
    const questParams = new URLSearchParams({
      sidequest: 'true',
      prompt: currentPrompt,
      randomize: 'true'
    })
    
    router.push(`/explore?${questParams.toString()}`)
    setIsLoading(false)
  }

  return (
    <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-16 translate-x-16" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full blur-xl translate-y-12 -translate-x-12" />
      
      <div className="relative">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center mb-3">
              <SparklesIcon className="w-6 h-6 mr-2" />
              <h2 className="text-xl font-bold">Side Quest</h2>
            </div>
            
            <p className="text-lg mb-4 leading-relaxed">
              "{currentPrompt}"
            </p>
            
            <p className="text-sm text-purple-100 mb-6">
              Let our algorithm pick the perfect experience for you based on trending events, 
              your location, and a bit of magic ✨
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={startSideQuest}
                disabled={isLoading}
                className="bg-white text-purple-600 hover:bg-purple-50 font-semibold"
              >
                {isLoading ? (
                  <>
                    <ArrowPathIcon className="w-4 h-4 mr-2 animate-spin" />
                    Finding your quest...
                  </>
                ) : (
                  <>
                    <SparklesIcon className="w-4 h-4 mr-2" />
                    Start Side Quest
                  </>
                )}
              </Button>
              
              <Button
                variant="outline"
                onClick={getNewPrompt}
                className="border-white/30 text-white hover:bg-white/10"
              >
                <ArrowPathIcon className="w-4 h-4 mr-2" />
                New Prompt
              </Button>
            </div>
          </div>
          
          {/* Quest indicator */}
          <div className="hidden sm:block text-6xl opacity-20 ml-4">
            🎲
          </div>
        </div>
      </div>
    </div>
  )
}