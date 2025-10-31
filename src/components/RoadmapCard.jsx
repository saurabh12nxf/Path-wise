import { Link } from 'react-router-dom'
import ProgressBar from './ProgressBar'

const RoadmapCard = ({ roadmap }) => {
  const calculateProgress = () => {
    if (!roadmap.progress || roadmap.progress.length === 0) return 0
    const completed = roadmap.progress.filter(p => p.completed).length
    return Math.round((completed / roadmap.progress.length) * 100)
  }

  const progress = calculateProgress()

  return (
    <Link to={`/roadmap/${roadmap.id}`}>
      <div className="group bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border border-primary-100 hover:-translate-y-2">
        <div className="flex items-start justify-between mb-3">
          <div className="text-3xl group-hover:scale-110 transition-transform">
            {progress === 100 ? '🏆' : progress > 50 ? '🚀' : '🎯'}
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            progress === 100 ? 'bg-green-100 text-green-700' :
            progress > 50 ? 'bg-primary-100 text-primary-700' :
            'bg-gray-100 text-gray-700'
          }`}>
            {progress}%
          </span>
        </div>
        
        <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2 group-hover:text-primary-600 transition-colors">
          {roadmap.goal}
        </h3>
        
        <p className="text-sm text-gray-500 mb-4 flex items-center gap-1">
          <span>📅</span>
          {new Date(roadmap.created_at).toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
          })}
        </p>
        
        <ProgressBar progress={progress} />
        
        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm font-semibold text-gray-700">
            {progress === 100 ? 'Completed! 🎉' : `${progress}% Complete`}
          </p>
          <span className="text-primary-600 group-hover:translate-x-1 transition-transform">→</span>
        </div>
      </div>
    </Link>
  )
}

export default RoadmapCard
