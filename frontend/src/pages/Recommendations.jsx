import { useEffect, useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { Brain, AlertCircle, RefreshCw } from 'lucide-react'
import ScholarshipCard from '../components/ScholarshipCard'
import { useAuth } from '../context/AuthContext'

export default function Recommendations() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [recommendations, setRecs] = useState([])
  const [applied, setApplied] = useState(new Set())
  const [loading, setLoading] = useState(true)

  const profile = user?.profile || {}
  const hasProfile = profile.gpa || profile.state || profile.category

  useEffect(() => {
    fetchRecs()
  }, [])

  async function fetchRecs() {
    setLoading(true)
    try {
      const [recRes, appRes] = await Promise.all([
        axios.get('/api/recommend/'),
        axios.get('/api/applications/')
      ])
      setRecs(recRes.data)
      setApplied(new Set(appRes.data.map(a => a.scholarship_id)))
    } catch {
      toast.error('Failed to load recommendations')
    } finally {
      setLoading(false)
    }
  }

  async function applyToScholarship(id) {
    try {
      await axios.post(`/api/scholarships/apply/${id}`)
      setApplied(prev => new Set([...prev, id]))
      toast.success('Applied!')
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to apply')
    }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display font-bold text-2xl text-gray-900 flex items-center gap-2">
            <Brain size={24} className="text-primary-500" />
            AI Matches
          </h1>
          <p className="text-gray-500 mt-1">Scholarships matched to your profile using ML</p>
        </div>
        <button onClick={fetchRecs} className="btn-secondary flex items-center gap-2 text-sm py-2 px-4">
          <RefreshCw size={15} /> Refresh
        </button>
      </div>

      {!hasProfile && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 mb-6">
          <AlertCircle size={20} className="text-amber-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-amber-800 font-semibold text-sm">Your profile is incomplete</p>
            <p className="text-amber-700 text-sm mt-0.5">Add your GPA, state, and category to get better matches.</p>
            <button onClick={() => navigate('/profile')} className="text-amber-700 text-sm font-bold hover:underline mt-1">
              Complete Profile →
            </button>
          </div>
        </div>
      )}

      {/* Profile summary */}
      {hasProfile && (
        <div className="card bg-primary-50 border-primary-100 mb-6">
          <p className="text-sm font-semibold text-primary-700 mb-2">Matching based on your profile:</p>
          <div className="flex flex-wrap gap-3 text-sm text-primary-600">
            {profile.gpa > 0 && <span className="badge bg-primary-100 text-primary-700">GPA {profile.gpa}</span>}
            {profile.state && <span className="badge bg-primary-100 text-primary-700">{profile.state}</span>}
            {profile.category && <span className="badge bg-primary-100 text-primary-700">{profile.category}</span>}
            {profile.skills?.slice(0,3).map(s => <span key={s} className="badge bg-primary-100 text-primary-700">{s}</span>)}
          </div>
        </div>
      )}

      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(6)].map((_, i) => <div key={i} className="card h-52 animate-pulse bg-gray-50" />)}
        </div>
      ) : recommendations.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Brain size={48} className="mx-auto mb-4 opacity-30" />
          <p className="text-lg font-semibold">No matches found</p>
          <p className="text-sm mt-1">Update your GPA, state, or category to see recommendations.</p>
          <button onClick={() => navigate('/profile')} className="btn-primary mt-4">Update Profile</button>
        </div>
      ) : (
        <>
          <p className="text-sm text-gray-500 mb-4">Found <strong>{recommendations.length}</strong> matching scholarships</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {recommendations.map(s => (
              <ScholarshipCard
                key={s._id}
                scholarship={s}
                matchScore={s.match_score}
                applied={applied.has(s._id)}
                onApply={() => applyToScholarship(s._id)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
