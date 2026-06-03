import { useState, useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useDropzone } from 'react-dropzone'
import { Upload, FileText, CheckCircle, Loader, BookOpen, Code, Award } from 'lucide-react'

export default function Resume() {
  const [resume, setResume]   = useState(null)
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)

  useEffect(() => {
    axios.get('/api/resume/').then(r => setResume(r.data)).finally(() => setFetching(false))
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    onDrop: async ([file]) => {
      if (!file) return
      setLoading(true)
      try {
        const form = new FormData()
        form.append('resume', file)
        const res = await axios.post('/api/resume/upload', form, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })
        setResume(res.data)
        toast.success('Resume parsed successfully! Profile skills updated.')
      } catch (err) {
        toast.error(err.response?.data?.error || 'Upload failed')
      } finally {
        setLoading(false)
      }
    }
  })

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display font-bold text-2xl text-gray-900">Resume Upload</h1>
        <p className="text-gray-500 mt-1">Upload your PDF resume — we'll extract your skills, CGPA, and education automatically</p>
      </div>

      {/* Dropzone */}
      <div {...getRootProps()} className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all mb-6
        ${isDragActive ? 'border-primary-400 bg-primary-50' : 'border-gray-200 hover:border-primary-300 hover:bg-primary-50/50'}`}>
        <input {...getInputProps()} />
        {loading ? (
          <div className="flex flex-col items-center gap-3">
            <Loader size={40} className="text-primary-500 animate-spin" />
            <p className="text-primary-600 font-semibold">Parsing your resume…</p>
            <p className="text-gray-400 text-sm">Extracting skills, CGPA, and education</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <Upload size={40} className={isDragActive ? 'text-primary-500' : 'text-gray-300'} />
            <p className="font-semibold text-gray-700">
              {isDragActive ? 'Drop your resume here' : 'Drag & drop your resume PDF'}
            </p>
            <p className="text-gray-400 text-sm">or click to browse — PDF only, max 16MB</p>
            <span className="btn-primary text-sm py-2 px-5 pointer-events-none">Choose File</span>
          </div>
        )}
      </div>

      {/* Parsed results */}
      {fetching ? (
        <div className="card animate-pulse h-40" />
      ) : resume ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-green-600 font-semibold mb-2">
            <CheckCircle size={18} /> Resume parsed successfully
          </div>

          {resume.cgpa && (
            <div className="card">
              <div className="flex items-center gap-2 mb-2">
                <Award size={18} className="text-purple-600" />
                <span className="font-semibold text-gray-900">CGPA / GPA</span>
              </div>
              <span className="text-3xl font-display font-bold text-purple-600">{resume.cgpa}</span>
              <span className="text-gray-400 text-sm ml-2">/ 10</span>
            </div>
          )}

          {resume.education?.length > 0 && (
            <div className="card">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen size={18} className="text-blue-600" />
                <span className="font-semibold text-gray-900">Education</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {resume.education.map(e => (
                  <span key={e} className="badge bg-blue-100 text-blue-700">{e}</span>
                ))}
              </div>
            </div>
          )}

          {resume.skills?.length > 0 && (
            <div className="card">
              <div className="flex items-center gap-2 mb-3">
                <Code size={18} className="text-green-600" />
                <span className="font-semibold text-gray-900">Skills Detected ({resume.skills.length})</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {resume.skills.map(skill => (
                  <span key={skill} className="badge bg-green-100 text-green-700">{skill}</span>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-3">✓ These skills have been synced to your profile for better scholarship matching</p>
            </div>
          )}

          {resume.word_count && (
            <p className="text-xs text-gray-400 text-center">
              Extracted from {resume.word_count.toLocaleString()} words · Re-upload to update
            </p>
          )}
        </div>
      ) : (
        <div className="card text-center py-8 text-gray-400">
          <FileText size={40} className="mx-auto mb-3 opacity-30" />
          <p>No resume uploaded yet. Upload your PDF above to get started.</p>
        </div>
      )}
    </div>
  )
}
