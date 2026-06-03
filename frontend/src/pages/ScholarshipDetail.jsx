import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'
import { ArrowLeft, Calendar, IndianRupee, MapPin, Users, GraduationCap, CheckCircle } from 'lucide-react'

export default function ScholarshipDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [s, setS] = useState(null)
  const [applied, setApplied] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      axios.get(`/api/scholarships/${id}`),
      axios.get('/api/applications/')
    ]).then(([sRes, aRes]) => {
      setS(sRes.data)
      setApplied(aRes.data.some(a => a.scholarship_id === id))
    }).finally(() => setLoading(false))
  }, [id])

  async function apply() {
    try {
      await axios.post(`/api/scholarships/apply/${id}`)
      setApplied(true)
      toast.success('Application submitted!')
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to apply')
    }
  }

  if (loading) return <div className="p-6 flex justify-center"><div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full" /></div>
  if (!s) return <div className="p-6 text-gray-500">Scholarship not found.</div>

  const deadline = new Date(s.deadline)
  const daysLeft = Math.ceil((deadline - new Date()) / (1000*60*60*24))

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-gray-900 text-sm font-medium mb-6 transition-colors">
        <ArrowLeft size={16} /> Back
      </button>

      <div className="card mb-5">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="font-display font-bold text-2xl text-gray-900">{s.title}</h1>
            <p className="text-gray-500 mt-1">{s.provider}</p>
          </div>
          {daysLeft > 0 && (
            <span className={`badge flex-shrink-0 ml-4 ${daysLeft <= 30 ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>
              {daysLeft} days left
            </span>
          )}
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-green-50 rounded-xl p-4">
            <IndianRupee size={18} className="text-green-600 mb-1" />
            <div className="font-bold text-green-700 text-xl">₹{s.amount.toLocaleString('en-IN')}</div>
            <div className="text-xs text-green-600">Annual Award</div>
          </div>
          <div className="bg-blue-50 rounded-xl p-4">
            <Calendar size={18} className="text-blue-600 mb-1" />
            <div className="font-bold text-blue-700">{deadline.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
            <div className="text-xs text-blue-600">Deadline</div>
          </div>
          <div className="bg-purple-50 rounded-xl p-4">
            <GraduationCap size={18} className="text-purple-600 mb-1" />
            <div className="font-bold text-purple-700 text-sm">{s.eligibility?.categories?.join(', ') || 'All'}</div>
            <div className="text-xs text-purple-600">Categories</div>
          </div>
        </div>

        <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
        <p className="text-gray-600 leading-relaxed mb-6">{s.description}</p>

        <h3 className="font-semibold text-gray-900 mb-3">Eligibility Criteria</h3>
        <div className="space-y-2 mb-6">
          {s.eligibility?.min_gpa > 0 && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <CheckCircle size={16} className="text-green-500" />
              Minimum GPA / CGPA: <strong>{s.eligibility.min_gpa}</strong>
            </div>
          )}
          {s.eligibility?.max_income > 0 && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <CheckCircle size={16} className="text-green-500" />
              Maximum Family Income: <strong>₹{s.eligibility.max_income.toLocaleString('en-IN')}</strong>
            </div>
          )}
          {s.eligibility?.states?.length > 0 && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <CheckCircle size={16} className="text-green-500" />
              States: <strong>{s.eligibility.states.join(', ')}</strong>
            </div>
          )}
          {s.eligibility?.skills?.length > 0 && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <CheckCircle size={16} className="text-green-500" />
              Preferred Skills: <strong>{s.eligibility.skills.join(', ')}</strong>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {s.tags?.map(t => (
            <span key={t} className="badge bg-gray-100 text-gray-600">{t}</span>
          ))}
        </div>

        <button
          onClick={apply}
          disabled={applied || daysLeft <= 0}
          className={`w-full py-4 rounded-xl font-bold text-base transition-all
            ${applied ? 'bg-green-100 text-green-700 cursor-default'
              : daysLeft <= 0 ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'btn-primary'}`}
        >
          {applied ? '✓ Application Submitted' : daysLeft <= 0 ? 'Deadline Passed' : 'Apply Now'}
        </button>
      </div>
    </div>
  )
}
