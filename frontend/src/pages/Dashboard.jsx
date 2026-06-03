import { useEffect, useState } from 'react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { Doughnut, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS, ArcElement, Tooltip, Legend,
  CategoryScale, LinearScale, BarElement, Title
} from 'chart.js'
import { GraduationCap, Star, BookOpen, IndianRupee, ArrowRight, AlertTriangle } from 'lucide-react'

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title)

export default function Dashboard() {
  const { user } = useAuth()
  const navigate  = useNavigate()
  const [stats, setStats]     = useState({ total: 0, applied: 0, total_amount: 0 })
  const [scholarships, setScholarships] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      axios.get('/api/applications/stats'),
      axios.get('/api/scholarships/'),
    ]).then(([statsRes, schRes]) => {
      setStats(statsRes.data)
      setScholarships(schRes.data)
    }).finally(() => setLoading(false))
  }, [])

  const profile = user?.profile || {}
  const profileComplete = profile.gpa && profile.state && profile.category

  // Upcoming deadlines
  const upcoming = scholarships
    .filter(s => {
      const d = new Date(s.deadline)
      const days = Math.ceil((d - new Date()) / (1000*60*60*24))
      return days > 0 && days <= 60
    })
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
    .slice(0, 5)

  // Category distribution
  const categories = {}
  scholarships.forEach(s => {
    s.tags?.forEach(t => { categories[t] = (categories[t] || 0) + 1 })
  })
  const topCats = Object.entries(categories).sort((a,b) => b[1]-a[1]).slice(0,5)

  const doughnutData = {
    labels: topCats.map(c => c[0]),
    datasets: [{
      data: topCats.map(c => c[1]),
      backgroundColor: ['#4F6EF7','#22C55E','#F5A623','#EF4444','#8B5CF6'],
      borderWidth: 0,
    }]
  }

  // Amount distribution
  const ranges = ['< 25K', '25K-50K', '50K-1L', '> 1L']
  const rangeCounts = [
    scholarships.filter(s => s.amount < 25000).length,
    scholarships.filter(s => s.amount >= 25000 && s.amount < 50000).length,
    scholarships.filter(s => s.amount >= 50000 && s.amount < 100000).length,
    scholarships.filter(s => s.amount >= 100000).length,
  ]
  const barData = {
    labels: ranges,
    datasets: [{
      label: 'Scholarships',
      data: rangeCounts,
      backgroundColor: '#4F6EF7',
      borderRadius: 8,
    }]
  }

  const statCards = [
    { label: 'Total Scholarships', value: scholarships.length, icon: GraduationCap, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Applications Sent',  value: stats.applied,       icon: BookOpen,      color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Total Applied For',  value: `₹${(stats.total_amount/1000).toFixed(0)}K`, icon: IndianRupee, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Your GPA',           value: profile.gpa || '—',  icon: Star,          color: 'text-purple-600', bg: 'bg-purple-50' },
  ]

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-display font-bold text-2xl text-gray-900">
          Good {new Date().getHours() < 12 ? 'morning' : 'afternoon'}, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="text-gray-500 mt-1">Here's your scholarship overview</p>
      </div>

      {/* Profile incomplete banner */}
      {!profileComplete && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center gap-3 mb-6">
          <AlertTriangle size={20} className="text-amber-500 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-amber-800 text-sm font-medium">Complete your profile to get AI-matched scholarships</p>
          </div>
          <button onClick={() => navigate('/profile')} className="text-amber-700 text-sm font-semibold hover:underline flex-shrink-0">
            Update Profile →
          </button>
        </div>
      )}

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {statCards.map(s => (
          <div key={s.label} className="card">
            <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center mb-3`}>
              <s.icon size={20} className={s.color} />
            </div>
            <div className={`font-display font-bold text-2xl ${s.color}`}>{s.value}</div>
            <div className="text-gray-500 text-xs mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <div className="card">
          <h3 className="font-display font-semibold text-gray-900 mb-4">By Category</h3>
          <div className="h-52 flex items-center justify-center">
            <Doughnut data={doughnutData} options={{ plugins: { legend: { position: 'right' } }, maintainAspectRatio: false }} />
          </div>
        </div>
        <div className="card">
          <h3 className="font-display font-semibold text-gray-900 mb-4">By Award Amount</h3>
          <div className="h-52">
            <Bar data={barData} options={{
              responsive: true, maintainAspectRatio: false,
              plugins: { legend: { display: false } },
              scales: { y: { beginAtZero: true, grid: { color: '#F3F4F6' } }, x: { grid: { display: false } } }
            }} />
          </div>
        </div>
      </div>

      {/* Upcoming deadlines */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-semibold text-gray-900">Upcoming Deadlines</h3>
          <button onClick={() => navigate('/scholarships')} className="text-primary-600 text-sm font-semibold hover:underline flex items-center gap-1">
            View all <ArrowRight size={14} />
          </button>
        </div>
        {upcoming.length === 0 ? (
          <p className="text-gray-400 text-sm">No upcoming deadlines in the next 60 days.</p>
        ) : (
          <div className="space-y-3">
            {upcoming.map(s => {
              const days = Math.ceil((new Date(s.deadline) - new Date()) / (1000*60*60*24))
              return (
                <div key={s._id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0 cursor-pointer hover:bg-surface rounded-lg px-2 -mx-2 transition"
                     onClick={() => navigate(`/scholarships/${s._id}`)}>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{s.title}</p>
                    <p className="text-xs text-gray-400">{s.provider}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className={`text-xs font-bold ${days <= 14 ? 'text-red-500' : days <= 30 ? 'text-orange-500' : 'text-gray-400'}`}>
                      {days} days left
                    </p>
                    <p className="text-xs text-green-600 font-semibold">₹{s.amount.toLocaleString('en-IN')}</p>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
