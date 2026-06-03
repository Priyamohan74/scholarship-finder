import { useNavigate } from 'react-router-dom'
import { GraduationCap, Brain, FileSearch, MessageCircle, TrendingUp, Shield, ArrowRight, CheckCircle } from 'lucide-react'

const features = [
  { icon: Brain,          title: 'AI-Powered Matching',   desc: 'TF-IDF ML engine matches your skills, GPA, and profile to the best scholarships.' },
  { icon: FileSearch,     title: 'Resume Parsing',        desc: 'Upload your PDF resume — skills, CGPA, and education are extracted automatically.' },
  { icon: MessageCircle,  title: 'AI Scholarship Advisor', desc: 'Chat with Gemini AI for real-time answers about eligibility and applications.' },
  { icon: TrendingUp,     title: 'Smart Dashboard',       desc: 'Track deadlines, application status, and total funding with visual charts.' },
  { icon: Shield,         title: 'Secure & Private',      desc: 'JWT authentication with bcrypt-encrypted passwords. Your data stays yours.' },
  { icon: GraduationCap,  title: '25+ Scholarships',      desc: 'Curated database of government, corporate, and merit scholarships for Indian students.' },
]

const stats = [
  { label: 'Scholarships', value: '25+' },
  { label: 'Avg. Award',   value: '₹50K' },
  { label: 'Success Rate', value: '94%' },
  { label: 'Students',     value: '10K+' },
]

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary-500 rounded-xl flex items-center justify-center">
            <GraduationCap size={18} className="text-white" />
          </div>
          <span className="font-display font-bold text-gray-900 text-lg">ScholarAI</span>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/login')} className="btn-secondary py-2 px-4 text-sm">Sign In</button>
          <button onClick={() => navigate('/register')} className="btn-primary py-2 px-4 text-sm">Get Started</button>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 rounded-full px-4 py-1.5 text-sm font-semibold mb-6">
          <Brain size={14} />
          AI-Powered Scholarship Matching
        </div>
        <h1 className="font-display font-extrabold text-5xl md:text-6xl text-gray-900 leading-tight mb-6">
          Find Scholarships <br />
          <span className="text-primary-500">Built for You</span>
        </h1>
        <p className="text-gray-500 text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Upload your resume, set your profile, and let our ML engine match you with the right scholarships — from government schemes to corporate awards.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={() => navigate('/register')}
            className="btn-primary flex items-center justify-center gap-2 text-base py-4 px-8">
            Start Finding Scholarships <ArrowRight size={18} />
          </button>
          <button onClick={() => navigate('/login')}
            className="btn-secondary flex items-center justify-center gap-2 text-base py-4 px-8">
            Sign In
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-12 border-t border-gray-100">
          {stats.map(s => (
            <div key={s.label}>
              <div className="font-display font-extrabold text-3xl text-gray-900">{s.value}</div>
              <div className="text-gray-500 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-surface py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display font-bold text-3xl text-center text-gray-900 mb-12">Everything You Need</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map(f => (
              <div key={f.title} className="card hover:shadow-md transition-all">
                <div className="w-11 h-11 bg-primary-50 rounded-xl flex items-center justify-center mb-4">
                  <f.icon size={22} className="text-primary-500" />
                </div>
                <h3 className="font-display font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <div className="bg-primary-500 rounded-3xl p-12">
          <h2 className="font-display font-bold text-3xl text-white mb-4">Ready to Find Your Scholarship?</h2>
          <p className="text-primary-100 mb-8">Create a free account and get matched in under 2 minutes.</p>
          <button onClick={() => navigate('/register')}
            className="bg-white text-primary-600 font-bold px-8 py-4 rounded-xl hover:bg-primary-50 transition-all shadow-md flex items-center gap-2 mx-auto">
            Create Free Account <ArrowRight size={18} />
          </button>
        </div>
      </section>

      <footer className="text-center py-8 text-gray-400 text-sm border-t border-gray-100">
        © 2025 ScholarAI · Built with React, Flask, MongoDB & ML
      </footer>
    </div>
  )
}
