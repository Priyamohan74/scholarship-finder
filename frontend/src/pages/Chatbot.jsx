import { useState, useRef, useEffect } from 'react'
import axios from 'axios'
import { Send, Bot, User, MessageCircle, Loader } from 'lucide-react'

const SUGGESTIONS = [
  'What scholarships am I eligible for?',
  'How do I apply for government scholarships?',
  'What documents are needed for SC/ST scholarships?',
  'Tell me about the NSP scholarship portal',
  'How to improve my chances of getting a scholarship?',
  'What is the AICTE Pragati scholarship?',
]

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hi! I\'m your AI scholarship advisor. I can help you find scholarships, understand eligibility, and guide you through the application process. What would you like to know?' }
  ])
  const [input, setInput]   = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function send(text) {
    const msg = (text || input).trim()
    if (!msg || loading) return

    setInput('')
    setMessages(m => [...m, { role: 'user', text: msg }])
    setLoading(true)

    try {
      const res = await axios.post('/api/chatbot/chat', { message: msg })
      setMessages(m => [...m, { role: 'ai', text: res.data.reply }])
    } catch {
      setMessages(m => [...m, { role: 'ai', text: 'Sorry, I\'m having trouble connecting. Please try again.' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] md:h-screen max-w-3xl mx-auto">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 bg-white flex items-center gap-3">
        <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
          <Bot size={20} className="text-primary-600" />
        </div>
        <div>
          <h1 className="font-display font-bold text-gray-900">AI Scholarship Advisor</h1>
          <p className="text-xs text-green-500 font-medium flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full inline-block" />
            Online
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex items-start gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center
              ${m.role === 'ai' ? 'bg-primary-100' : 'bg-gray-200'}`}>
              {m.role === 'ai' ? <Bot size={16} className="text-primary-600" /> : <User size={16} className="text-gray-600" />}
            </div>
            <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed
              ${m.role === 'user'
                ? 'bg-primary-500 text-white rounded-tr-sm'
                : 'bg-white border border-gray-100 text-gray-800 rounded-tl-sm shadow-sm'}`}>
              {m.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
              <Bot size={16} className="text-primary-600" />
            </div>
            <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
              <Loader size={16} className="text-primary-400 animate-spin" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {messages.length === 1 && (
        <div className="px-4 pb-2">
          <p className="text-xs text-gray-400 mb-2">Suggested questions:</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map(s => (
              <button key={s} onClick={() => send(s)}
                className="text-xs px-3 py-1.5 rounded-full bg-primary-50 text-primary-700 hover:bg-primary-100 transition-colors font-medium">
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-gray-100 bg-white flex gap-3">
        <input
          className="input flex-1"
          placeholder="Ask about scholarships, eligibility, deadlines…"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send()}
          disabled={loading}
        />
        <button
          onClick={() => send()}
          disabled={!input.trim() || loading}
          className="btn-primary px-4 py-3 flex-shrink-0"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  )
}
