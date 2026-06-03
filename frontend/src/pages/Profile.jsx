import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import { User, Save, Plus, X } from 'lucide-react'

const STATES = ['Tamil Nadu','Karnataka','Kerala','Andhra Pradesh','Telangana','Maharashtra','Gujarat','Rajasthan','Uttar Pradesh','West Bengal','Bihar','Odisha','Punjab','Haryana','Delhi']
const CATEGORIES = ['General','OBC','SC','ST','Minority']
const DEGREES = ['B.Tech','B.E.','B.Sc','B.Com','BCA','M.Tech','M.Sc','MBA','MCA','PhD','Diploma','Other']

export default function Profile() {
  const { user, updateProfile } = useAuth()
  const [form, setForm] = useState({
    gpa: '', income: '', state: '', category: '',
    degree: '', field: '', skills: []
  })
  const [skillInput, setSkillInput] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (user?.profile) {
      setForm({ ...{ gpa: '', income: '', state: '', category: '', degree: '', field: '', skills: [] }, ...user.profile })
    }
  }, [user])

  async function handleSave(e) {
    e.preventDefault()
    setSaving(true)
    try {
      await updateProfile({ ...form, gpa: parseFloat(form.gpa) || 0, income: parseInt(form.income) || 0 })
      toast.success('Profile saved!')
    } catch {
      toast.error('Failed to save')
    } finally {
      setSaving(false)
    }
  }

  function addSkill() {
    const s = skillInput.trim()
    if (s && !form.skills.includes(s)) {
      setForm(p => ({ ...p, skills: [...p.skills, s] }))
    }
    setSkillInput('')
  }

  function removeSkill(skill) {
    setForm(p => ({ ...p, skills: p.skills.filter(s => s !== skill) }))
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display font-bold text-2xl text-gray-900">Your Profile</h1>
        <p className="text-gray-500 mt-1">This information is used for scholarship matching</p>
      </div>

      {/* User info */}
      <div className="card mb-5 flex items-center gap-4">
        <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="font-display font-bold text-2xl text-primary-600">{user?.name?.[0]?.toUpperCase()}</span>
        </div>
        <div>
          <p className="font-semibold text-gray-900">{user?.name}</p>
          <p className="text-gray-400 text-sm">{user?.email}</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="card space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">CGPA / GPA</label>
            <input type="number" step="0.1" min="0" max="10" className="input"
              placeholder="e.g. 8.5" value={form.gpa}
              onChange={e => setForm(p => ({ ...p, gpa: e.target.value }))} />
            <p className="text-xs text-gray-400 mt-1">Out of 10</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Annual Family Income (₹)</label>
            <input type="number" min="0" className="input"
              placeholder="e.g. 350000" value={form.income}
              onChange={e => setForm(p => ({ ...p, income: e.target.value }))} />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">State</label>
            <select className="input" value={form.state} onChange={e => setForm(p => ({ ...p, state: e.target.value }))}>
              <option value="">Select state</option>
              {STATES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
            <select className="input" value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
              <option value="">Select category</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Degree</label>
            <select className="input" value={form.degree} onChange={e => setForm(p => ({ ...p, degree: e.target.value }))}>
              <option value="">Select degree</option>
              {DEGREES.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Field of Study</label>
            <input className="input" placeholder="e.g. Computer Science"
              value={form.field} onChange={e => setForm(p => ({ ...p, field: e.target.value }))} />
          </div>
        </div>

        {/* Skills */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Skills</label>
          <div className="flex gap-2 mb-2">
            <input className="input flex-1" placeholder="Add a skill (e.g. Python, Machine Learning)"
              value={skillInput}
              onChange={e => setSkillInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addSkill() } }} />
            <button type="button" onClick={addSkill} className="btn-secondary py-2 px-4 flex items-center gap-1 text-sm">
              <Plus size={16} /> Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {form.skills?.map(skill => (
              <span key={skill} className="badge bg-primary-100 text-primary-700 flex items-center gap-1 pr-1">
                {skill}
                <button type="button" onClick={() => removeSkill(skill)} className="ml-1 hover:text-primary-900">
                  <X size={13} />
                </button>
              </span>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-1">Or upload your resume to auto-detect skills</p>
        </div>

        <button type="submit" disabled={saving} className="btn-primary w-full flex items-center justify-center gap-2">
          <Save size={16} />
          {saving ? 'Saving…' : 'Save Profile'}
        </button>
      </form>
    </div>
  )
}
