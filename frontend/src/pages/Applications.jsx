import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { BookOpen, IndianRupee, Calendar, CheckCircle } from 'lucide-react'

export default function Applications() {
  const [apps, setApps] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    axios.get('/api/applications/').then(r => setApps(r.data)).finally(() => setLoading(false))
  }, [])

  const totalAmount = apps.reduce((sum, a) => sum + (a.amount || 0), 0)

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display font-bold text-2xl text-gray-900">My Applications</h1>
        <p className="text-gray-500 mt-1">Track all your scholarship applications</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        <div className="card">
          <div className="text-3xl font-display font-bold text-primary-600">{apps.length}</div>
          <div className="text-gray-500 text-sm mt-1">Applications Sent</div>
        </div>
        <div className="card">
          <div className="text-3xl font-display font-bold text-green-600">
            ₹{(totalAmount / 1000).toFixed(0)}K
          </div>
          <div className="text-gray-500 text-sm mt-1">Total Applied For</div>
        </div>
        <div className="card col-span-2 md:col-span-1">
          <div className="text-3xl font-display font-bold text-orange-600">{apps.length}</div>
          <div className="text-gray-500 text-sm mt-1">Pending Review</div>
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => <div key={i} className="card h-20 animate-pulse bg-gray-50" />)}
        </div>
      ) : apps.length === 0 ? (
        <div className="card text-center py-16 text-gray-400">
          <BookOpen size={48} className="mx-auto mb-3 opacity-30" />
          <p className="text-lg font-semibold">No applications yet</p>
          <p className="text-sm mt-1">Browse scholarships and apply to get started</p>
          <button onClick={() => navigate('/scholarships')} className="btn-primary mt-4">
            Browse Scholarships
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {apps.map(a => {
            const deadline = new Date(a.deadline)
            const daysLeft = Math.ceil((deadline - new Date()) / (1000*60*60*24))
            return (
              <div key={a._id} className="card flex items-center gap-4 hover:shadow-md transition-all">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <CheckCircle size={20} className="text-green-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 truncate">{a.title}</p>
                  <p className="text-sm text-gray-400">{a.provider}</p>
                </div>
                <div className="hidden sm:flex items-center gap-1 text-green-600 font-semibold flex-shrink-0">
                  <IndianRupee size={14} />
                  {a.amount?.toLocaleString('en-IN')}
                </div>
                <div className={`text-xs font-medium flex-shrink-0 text-right
                  ${daysLeft <= 0 ? 'text-red-400' : daysLeft <= 30 ? 'text-orange-500' : 'text-gray-400'}`}>
                  <Calendar size={13} className="inline mr-1" />
                  {daysLeft <= 0 ? 'Expired' : `${daysLeft}d left`}
                </div>
                <span className="badge bg-green-100 text-green-700 flex-shrink-0">Applied</span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
