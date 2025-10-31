import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { updateProgress } from '../api/updateProgress'
import Navbar from '../components/Navbar'
import ProgressBar from '../components/ProgressBar'
import toast from 'react-hot-toast'

const RoadmapView = () => {
  const { id } = useParams()
  const [roadmap, setRoadmap] = useState(null)
  const [progress, setProgress] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRoadmap()
  }, [id])

  const fetchRoadmap = async () => {
    try {
      const { data: roadmapData, error: roadmapError } = await supabase
        .from('roadmaps')
        .select('*')
        .eq('id', id)
        .single()

      if (roadmapError) throw roadmapError

      const { data: progressData, error: progressError } = await supabase
        .from('progress')
        .select('*')
        .eq('roadmap_id', id)

      if (progressError) throw progressError

      setRoadmap(roadmapData)
      setProgress(progressData || [])
    } catch (error) {
      toast.error('Error loading roadmap')
    } finally {
      setLoading(false)
    }
  }

  const toggleStep = async (stepId) => {
    try {
      const existingProgress = progress.find(p => p.step_id === stepId)
      const newCompleted = !existingProgress?.completed

      await updateProgress(id, stepId, newCompleted)

      setProgress(prev => {
        const updated = prev.filter(p => p.step_id !== stepId)
        return [...updated, { roadmap_id: id, step_id: stepId, completed: newCompleted }]
      })

      toast.success(newCompleted ? 'Step completed!' : 'Step marked incomplete')
    } catch (error) {
      toast.error('Error updating progress')
    }
  }

  const calculateProgress = () => {
    if (!roadmap?.roadmap_json?.steps) return 0
    const completed = progress.filter(p => p.completed).length
    return Math.round((completed / roadmap.roadmap_json.steps.length) * 100)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50">
        <Navbar />
        <div className="flex flex-col justify-center items-center py-20">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary-200 border-t-primary-600 mb-4"></div>
          <p className="text-gray-600">Loading your roadmap...</p>
        </div>
      </div>
    )
  }

  const progressPercent = calculateProgress()
  const totalSteps = roadmap.roadmap_json?.steps?.length || 0
  const completedSteps = progress.filter(p => p.completed).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Header Card */}
        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl mb-8 border border-primary-100 animate-slide-up">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent mb-3">
                {roadmap.goal}
              </h1>
              <p className="text-gray-600 flex items-center gap-2">
                <span>📅</span>
                Started {new Date(roadmap.created_at).toLocaleDateString('en-US', { 
                  month: 'long', 
                  day: 'numeric', 
                  year: 'numeric' 
                })}
              </p>
            </div>
            <div className="text-5xl">
              {progressPercent === 100 ? '🏆' : progressPercent > 50 ? '🚀' : '🎯'}
            </div>
          </div>
          
          <div className="mt-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-gray-700">Overall Progress</span>
              <span className="text-sm font-bold text-primary-600">{completedSteps} / {totalSteps} steps</span>
            </div>
            <ProgressBar progress={progressPercent} />
            <p className="text-lg font-bold text-gray-800 mt-3">
              {progressPercent === 100 ? '🎉 Congratulations! You completed this roadmap!' : 
               progressPercent > 75 ? 'Almost there! Keep going!' :
               progressPercent > 50 ? 'Great progress! You\'re halfway there!' :
               progressPercent > 25 ? 'Good start! Keep it up!' :
               'Let\'s begin your learning journey!'}
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-5">
          {roadmap.roadmap_json?.steps?.map((step, index) => {
            const isCompleted = progress.find(p => p.step_id === index)?.completed || false
            return (
              <div 
                key={index} 
                className={`group bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-2 ${
                  isCompleted ? 'border-green-300 bg-green-50/50' : 'border-primary-100 hover:border-primary-300'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <input
                      type="checkbox"
                      checked={isCompleted}
                      onChange={() => toggleStep(index)}
                      className="h-6 w-6 text-primary-600 rounded-lg focus:ring-2 focus:ring-primary-500 cursor-pointer transition-all"
                    />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className={`text-2xl font-bold transition-all ${
                        isCompleted ? 'line-through text-gray-500' : 'text-gray-800 group-hover:text-primary-600'
                      }`}>
                        <span className="text-primary-600 mr-2">#{index + 1}</span>
                        {step.title}
                      </h3>
                      {isCompleted && <span className="text-2xl">✅</span>}
                    </div>
                    
                    <p className={`text-gray-700 mb-4 leading-relaxed ${isCompleted ? 'opacity-60' : ''}`}>
                      {step.description}
                    </p>
                    
                    <div className="flex flex-wrap items-center gap-4">
                      <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-lg">
                        <span className="text-xl">⏱️</span>
                        <span className="text-sm font-semibold text-primary-700">{step.duration}</span>
                      </div>
                      
                      {step.resource && (
                        <a
                          href={step.resource}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 bg-accent-50 px-4 py-2 rounded-lg hover:bg-accent-100 transition-colors group/link"
                        >
                          <span className="text-xl">📚</span>
                          <span className="text-sm font-semibold text-accent-700">View Resource</span>
                          <span className="group-hover/link:translate-x-1 transition-transform">→</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Completion Message */}
        {progressPercent === 100 && (
          <div className="mt-8 bg-gradient-to-r from-green-400 to-primary-500 p-8 rounded-2xl shadow-xl text-center text-white animate-slide-up">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-3xl font-bold mb-2">Congratulations!</h2>
            <p className="text-lg mb-4">You've completed this learning roadmap!</p>
            <p className="text-sm opacity-90">Ready for your next challenge?</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default RoadmapView
