import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Hero Section */}
        <div className="text-center">
          <div className="inline-block mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-md">
              ✨ AI-Powered Learning Platform
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-gray-900 leading-tight">
            Master Any Skill With Your
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Personal AI Guide</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 mb-10 max-w-3xl mx-auto leading-relaxed">
            Transform your learning goals into structured roadmaps. Track progress, stay motivated, 
            and achieve mastery with <span className="font-bold text-blue-600">PathWise</span>.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <Link
              to="/signup"
              className="bg-blue-600 text-white px-10 py-4 rounded-xl text-lg font-bold hover:bg-blue-700 transition-colors shadow-lg"
            >
              Start Learning Free →
            </Link>
            <Link
              to="/login"
              className="bg-white text-blue-700 px-10 py-4 rounded-xl text-lg font-bold border-2 border-blue-300 hover:border-blue-500 hover:bg-blue-50 transition-colors shadow-md"
            >
              Sign In
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 text-center mb-20">
            <div>
              <div className="text-4xl font-bold text-blue-600">100%</div>
              <div className="text-gray-600">Free Forever</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600">AI</div>
              <div className="text-gray-600">Powered</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600">∞</div>
              <div className="text-gray-600">Unlimited Paths</div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
            <div className="text-5xl mb-6">🎯</div>
            <h3 className="text-2xl font-bold mb-3 text-gray-800">Set Your Goal</h3>
            <p className="text-gray-600 leading-relaxed">
              Simply describe what you want to learn. Our AI analyzes your goal and creates a personalized, 
              step-by-step learning path tailored just for you.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
            <div className="text-5xl mb-6">🚀</div>
            <h3 className="text-2xl font-bold mb-3 text-gray-800">Follow the Path</h3>
            <p className="text-gray-600 leading-relaxed">
              Get curated resources, estimated timelines, and clear milestones. 
              Each step is designed to build on the previous one for optimal learning.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
            <div className="text-5xl mb-6">📈</div>
            <h3 className="text-2xl font-bold mb-3 text-gray-800">Track Progress</h3>
            <p className="text-gray-600 leading-relaxed">
              Visualize your journey with progress bars and completion tracking. 
              Stay motivated as you watch yourself grow and achieve your goals.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-24 text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 shadow-lg">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Transform Your Learning?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of learners achieving their goals with AI-powered roadmaps
          </p>
          <Link
            to="/signup"
            className="inline-block bg-white text-blue-700 px-10 py-4 rounded-xl text-lg font-bold hover:bg-blue-50 transition-colors shadow-lg"
          >
            Get Started Now - It's Free!
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Landing
