import { Calendar, MapPin, IndianRupee, Tag } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const categoryColors = {
  merit:       'bg-blue-100 text-blue-700',
  'need-based':'bg-green-100 text-green-700',
  government:  'bg-purple-100 text-purple-700',
  corporate:   'bg-orange-100 text-orange-700',
  research:    'bg-rose-100 text-rose-700',
  default:     'bg-gray-100 text-gray-600',
}

export default function ScholarshipCard({ scholarship, matchScore, onApply, applied }) {
  const navigate = useNavigate()
  const tag = scholarship.tags?.[0] || 'default'
  const colorClass = categoryColors[tag] || categoryColors.default

  const deadline = new Date(scholarship.deadline)
  const daysLeft  = Math.ceil((deadline - new Date()) / (1000 * 60 * 60 * 24))
  const urgent    = daysLeft <= 30 && daysLeft > 0
  const expired   = daysLeft <= 0

  return (
    <div className="card hover:shadow-md transition-all duration-200 flex flex-col group cursor-pointer"
         onClick={() => navigate(`/scholarships/${scholarship._id}`)}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-semibold text-gray-900 text-base leading-snug group-hover:text-primary-600 transition-colors line-clamp-2">
            {scholarship.title}
          </h3>
          <p className="text-sm text-gray-500 mt-0.5">{scholarship.provider}</p>
        </div>
        {matchScore != null && (
          <span className="ml-3 flex-shrink-0 badge bg-primary-100 text-primary-700">
            {matchScore}% match
          </span>
        )}
      </div>

      {/* Amount */}
      <div className="flex items-center gap-1.5 mb-3">
        <IndianRupee size={16} className="text-green-600" />
        <span className="font-bold text-green-700 text-lg">
          {scholarship.amount.toLocaleString('en-IN')}
        </span>
        <span className="text-gray-400 text-sm">/year</span>
      </div>

      {/* Tags row */}
      <div className="flex flex-wrap gap-2 mb-4">
        {scholarship.tags?.slice(0, 3).map(t => (
          <span key={t} className={`badge ${colorClass}`}>{t}</span>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-auto flex items-center justify-between">
        <div className={`flex items-center gap-1 text-xs font-medium
          ${expired ? 'text-red-500' : urgent ? 'text-orange-500' : 'text-gray-400'}`}>
          <Calendar size={13} />
          {expired ? 'Expired' : urgent ? `${daysLeft} days left!` : deadline.toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' })}
        </div>

        <button
          onClick={e => { e.stopPropagation(); onApply?.() }}
          disabled={applied || expired}
          className={`text-sm font-semibold px-4 py-2 rounded-lg transition-all
            ${applied
              ? 'bg-green-100 text-green-700 cursor-default'
              : expired
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-primary-500 text-white hover:bg-primary-600 shadow-sm'}`}
        >
          {applied ? '✓ Applied' : 'Apply'}
        </button>
      </div>
    </div>
  )
}
