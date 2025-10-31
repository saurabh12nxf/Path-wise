import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { generateRoadmap } from '../api/generateRoadmap'
import { saveRoadmap } from '../api/saveRoadmap'
import Navbar from '../components/Navbar'
import toast from 'react-hot-toast'

const GenerateRoadmap = () => {
  const [goal, setGoal] = useState('')
  const [loading, setLoading] = useState(false)
  const { user } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!goal.trim()) return

    setLoading(true)

    try {
      const roadmapData = await generateRoadmap(goal)
      const savedRoadmap = await saveRoadmap(user.id, goal, roadmapData)
      
      toast.success('Roadmap generated successfully!')
      navigate(`/roadmap/${savedRoadmap.id}`)
    } catch (error) {
      toast.error(error.message || 'Failed to generate roadmap')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 relative overflow-hidden">
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse-slow"></div>
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-accent-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse-slow"></div>
      
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-20 relative z-10">
        <div className="bg-white/80 backdrop-blur-sm p-10 rounded-2xl shadow-2xl border border-primary-100 animate-slide-up">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">🎯</div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent mb-3">
              Generate Your Learning Roadmap
            </h1>
            <p className="text-gray-600 text-lg">
              Tell us what you want to learn, and our AI will create a personalized path for you
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                What do you want to learn?
              </label>
              <textarea
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="e.g., Learn full-stack web development, Master machine learning, Become a data scientist, Learn digital marketing..."
                className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-300 text-lg"
                rows={5}
                required
              />
              <p className="text-sm text-gray-500 mt-2">💡 Be specific for better results!</p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-primary-600 to-accent-600 text-white py-4 rounded-xl hover:from-primary-700 hover:to-accent-700 disabled:opacity-50 transition-all duration-300 font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin h-6 w-6 mr-3" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating your roadmap...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <span>✨</span>
                  <span>Generate My Roadmap</span>
                  <span>→</span>
                </span>
              )}
            </button>
          </form>

          {loading && (
            <div className="mt-10 text-center animate-fade-in">
              <div className="flex justify-center mb-4">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary-200 border-t-primary-600"></div>
              </div>
              <p className="text-gray-700 font-semibold text-lg mb-2">Creating your personalized learning path...</p>
              <p className="text-gray-500">This may take a few seconds</p>
            </div>
          )}
        </div>

        {/* Tips Section */}
        {!loading && (
          <div className="mt-8 grid md:grid-cols-3 gap-4 animate-fade-in">
            <div className="bg-white/60 backdrop-blur-sm p-4 rounded-xl border border-primary-100">
              <div className="text-2xl mb-2">💡</div>
              <p className="text-sm text-gray-700"><strong>Tip:</strong> Be specific about your goals</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm p-4 rounded-xl border border-primary-100">
              <div className="text-2xl mb-2">🎯</div>
              <p className="text-sm text-gray-700"><strong>Tip:</strong> Include your current level</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm p-4 rounded-xl border border-primary-100">
              <div className="text-2xl mb-2">⏱️</div>
              <p className="text-sm text-gray-700"><strong>Tip:</strong> Mention time constraints</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default GenerateRoadmap
