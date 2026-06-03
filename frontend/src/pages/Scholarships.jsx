import { useEffect, useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { Search, Filter, X } from 'lucide-react'
import ScholarshipCard from '../components/ScholarshipCard'

const STATES = ['Tamil Nadu','Karnataka','Kerala','Andhra Pradesh','Telangana','Maharashtra','Gujarat','Rajasthan','Uttar Pradesh','West Bengal','Bihar','Odisha','Punjab','Haryana','Delhi']
const CATEGORIES = ['General','OBC','SC','ST','Minority']

export default function Scholarships() {
  const [scholarships, setScholarships] = useState([])
  const [applied, setApplied] = useState(new Set())
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState({ state: '', category: '', min_amount: '' })
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    fetchAll()
  }, [filters])

  async function fetchAll() {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (search) params.set('search', search)
      if (filters.state) params.set('state', filters.state)
      if (filters.category) params.set('category', filters.category)
      if (filters.min_amount) params.set('min_amount', filters.min_amount)

      const [schRes, appRes] = await Promise.all([
        axios.get(`/api/scholarships/?${params}`),
        axios.get('/api/applications/')
      ])
      setScholarships(schRes.data)
      setApplied(new Set(appRes.data.map(a => a.scholarship_id)))
    } finally {
      setLoading(false)
    }
  }

  async function handleSearch(e) {
    e.preventDefault()
    fetchAll()
  }

  async function applyToScholarship(id) {
    try {
      await axios.post(`/api/scholarships/apply/${id}`)
      setApplied(prev => new Set([...prev, id]))
      toast.success('Application submitted!')
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to apply')
    }
  }

  function clearFilters() {
    setFilters({ state: '', category: '', min_amount: '' })
    setSearch('')
  }

  const hasFilters = filters.state || filters.category || filters.min_amount || search

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display font-bold text-2xl text-gray-900">Browse Scholarships</h1>
        <p className="text-gray-500 mt-1">{scholarships.length} scholarships available</p>
      </div>

      {/* Search + filter bar */}
      <div className="flex gap-3 mb-4">
        <form onSubmit={handleSearch} className="flex-1 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            className="input pl-10 pr-4"
            placeholder="Search by name, provider, or skill…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </form>
        <button
          onClick={() => setShowFilters(s => !s)}
          className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all
            ${showFilters ? 'bg-primary-50 border-primary-300 text-primary-700' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}
        >
          <Filter size={16} />
          Filters
        </button>
        {hasFilters && (
          <button onClick={clearFilters} className="flex items-center gap-1 px-3 py-3 rounded-xl text-red-500 hover:bg-red-50 text-sm font-medium">
            <X size={16} /> Clear
          </button>
        )}
      </div>

      {/* Filters panel */}
      {showFilters && (
        <div className="card mb-4 grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">State</label>
            <select className="input text-sm" value={filters.state} onChange={e => setFilters(p => ({ ...p, state: e.target.value }))}>
              <option value="">All States</option>
              {STATES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Category</label>
            <select className="input text-sm" value={filters.category} onChange={e => setFilters(p => ({ ...p, category: e.target.value }))}>
              <option value="">All Categories</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Min Amount (₹)</label>
            <input type="number" className="input text-sm" placeholder="e.g. 25000" value={filters.min_amount}
              onChange={e => setFilters(p => ({ ...p, min_amount: e.target.value }))} />
          </div>
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="card animate-pulse h-52 bg-gray-50" />
          ))}
        </div>
      ) : scholarships.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg">No scholarships found</p>
          <p className="text-sm mt-1">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {scholarships.map(s => (
            <ScholarshipCard
              key={s._id}
              scholarship={s}
              applied={applied.has(s._id)}
              onApply={() => applyToScholarship(s._id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
