import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Sparkles, Users, MessageCircle, CheckCircle2, Bot, X, Send, Newspaper, TrendingUp } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import LanguageSwitcher from '../components/LanguageSwitcher'
import Chatbot from '../components/Chatbot'
import { useState, useRef, useEffect } from 'react'
import { chatbotAPI } from '../api/chatbot'
import toast from 'react-hot-toast'
import { getRandomNews, NewsItem } from '../services/newsService'

export default function LandingPage() {
  const { t } = useLanguage()
  const [chatbotOpen, setChatbotOpen] = useState(false)
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'bot'; content: string }>>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [conversationId, setConversationId] = useState<string | undefined>()
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [newsItems, setNewsItems] = useState<NewsItem[]>([])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    // Load random news on component mount and refresh
    setNewsItems(getRandomNews(3))
  }, [])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput('')
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }])
    setIsLoading(true)

    try {
      const response = await chatbotAPI.chat(userMessage, conversationId)
      setConversationId(response.conversation_id)
      setMessages((prev) => [...prev, { role: 'bot', content: response.response }])
    } catch (error: any) {
      toast.error('Failed to get response from chatbot')
      setMessages((prev) => [
        ...prev,
        {
          role: 'bot',
          content: 'Sorry, I encountered an error. Please try again.',
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }
  return (
    <div 
      className="min-h-screen relative bg-gradient-to-b from-primary-50 via-white to-primary-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900"
      style={{
        backgroundImage: 'url(/background.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Overlay for better text readability - reduced opacity */}
      <div className="absolute inset-0 bg-white/20 dark:bg-gray-900/30 backdrop-blur-[1px]"></div>
      <div className="relative z-10">
        {/* Top bar */}
        <header className="border-b border-gray-200/50 dark:border-gray-800/50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img 
              src="/logo.png" 
              alt="CampusHire AI Logo" 
              className="h-10 w-10 object-contain"
            />
            <div>
              <div className="text-lg font-bold text-gray-900 dark:text-white drop-shadow-md">{t('landing.title')}</div>
              <div className="text-xs text-gray-700 dark:text-gray-200 drop-shadow-sm">
                {t('landing.subtitle')}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Link
              to="/auth"
              className="hidden sm:inline-flex items-center text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-primary-600"
            >
              {t('landing.studentLoginLink')}
            </Link>
            <Link
              to="/admin/login"
              className="hidden sm:inline-flex items-center text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-primary-600"
            >
              {t('landing.adminLogin')}
            </Link>
            <Link
              to="/auth"
              className="inline-flex items-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-primary-700 transition-colors"
            >
              {t('landing.getStarted')}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          {/* Left: marketing copy */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/70 dark:bg-gray-900/70 backdrop-blur-md px-3 py-1 text-xs font-semibold text-primary-700 dark:text-primary-200 border border-primary-200/50 dark:border-primary-700/50 shadow-lg drop-shadow-md">
              <Sparkles className="w-3.5 h-3.5" />
              {t('landing.tagline')}
            </span>

            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 dark:text-white leading-tight drop-shadow-lg mb-2">
              <span className="block">{t('landing.heroTitle')}</span>
              <span className="block text-gray-900 dark:text-white mt-2">{t('landing.heroTitleHighlight')}</span>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-white max-w-xl drop-shadow-md font-medium">
              {t('landing.description')}
            </p>

            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                to="/auth"
                className="inline-flex items-center rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-primary-700 transition-colors"
              >
                {t('landing.studentLogin')}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link
                to="/admin/login"
                className="inline-flex items-center rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-primary-700 transition-colors"
              >
                {t('landing.adminLogin')}
                <Shield className="w-4 h-4 ml-2" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:max-w-md text-sm">
              <div className="flex items-start gap-2 bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm rounded-lg p-3 shadow-lg border border-white/20 dark:border-gray-700/30">
                <CheckCircle2 className="w-4 h-4 mt-0.5 text-primary-600 drop-shadow-sm" />
                <span className="text-gray-800 dark:text-gray-100 font-medium drop-shadow-sm">{t('landing.features.discover')}</span>
              </div>
              <div className="flex items-start gap-2 bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm rounded-lg p-3 shadow-lg border border-white/20 dark:border-gray-700/30">
                <CheckCircle2 className="w-4 h-4 mt-0.5 text-primary-600 drop-shadow-sm" />
                <span className="text-gray-800 dark:text-gray-100 font-medium drop-shadow-sm">{t('landing.features.eligibility')}</span>
              </div>
              <div className="flex items-start gap-2 bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm rounded-lg p-3 shadow-lg border border-white/20 dark:border-gray-700/30">
                <CheckCircle2 className="w-4 h-4 mt-0.5 text-primary-600 drop-shadow-sm" />
                <span className="text-gray-800 dark:text-gray-100 font-medium drop-shadow-sm">{t('landing.features.adminReview')}</span>
              </div>
              <div className="flex items-start gap-2 bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm rounded-lg p-3 shadow-lg border border-white/20 dark:border-gray-700/30">
                <CheckCircle2 className="w-4 h-4 mt-0.5 text-primary-600 drop-shadow-sm" />
                <span className="text-gray-800 dark:text-gray-100 font-medium drop-shadow-sm">{t('landing.features.chatbot')}</span>
              </div>
            </div>
          </div>

          {/* Right: info + login summary card */}
          <div className="space-y-5">
            <div className="card shadow-2xl border border-white/30 dark:border-gray-700/40 bg-white/85 dark:bg-gray-900/85 backdrop-blur-md">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs font-semibold uppercase text-primary-600 dark:text-primary-300">
                    {t('landing.unifiedPortal')}
                  </p>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    {t('landing.studentsAdmins')}
                  </h2>
                </div>
                <div className="h-10 w-10 rounded-full bg-primary-600/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary-600" />
                </div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                {t('landing.portalDescription')}
              </p>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-lg bg-gray-50 dark:bg-gray-800/80 p-3">
                  <p className="font-semibold text-gray-900 dark:text-white mb-1">{t('landing.forStudents')}</p>
                  <ul className="space-y-1 text-gray-600 dark:text-gray-300">
                    <li>• {t('landing.studentFeatures.explore')}</li>
                    <li>• {t('landing.studentFeatures.share')}</li>
                    <li>• {t('landing.studentFeatures.insights')}</li>
                  </ul>
                </div>
                <div className="rounded-lg bg-gray-50 dark:bg-gray-800/80 p-3">
                  <p className="font-semibold text-gray-900 dark:text-white mb-1">{t('landing.forAdmins')}</p>
                  <ul className="space-y-1 text-gray-600 dark:text-gray-300">
                    <li>• {t('landing.adminFeatures.review')}</li>
                    <li>• {t('landing.adminFeatures.monitor')}</li>
                    <li>• {t('landing.adminFeatures.maintain')}</li>
                  </ul>
                </div>
              </div>

              <div className="mt-4 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/auth"
                  className="flex-1 inline-flex items-center justify-center rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-700 transition-colors"
                >
                  {t('landing.enterStudentPortal')}
                </Link>
                <Link
                  to="/admin/login"
                  className="flex-1 inline-flex items-center justify-center rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-700 transition-colors"
                >
                  {t('landing.enterAdminPanel')}
                </Link>
              </div>
            </div>

            <div className="card bg-gradient-to-r from-gray-900/90 via-gray-800/90 to-gray-900/90 backdrop-blur-md text-white shadow-2xl border border-white/10">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-white/10 flex-shrink-0">
                  <Bot className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold mb-2">{t('landing.helpTitle')}</p>
                  <p className="text-xs text-gray-200 mb-3">
                    {t('landing.helpDescription')}
                  </p>
                  <button
                    onClick={() => setChatbotOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-colors border border-white/20"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Open AI Chat Assistant
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Latest Hiring News Section */}
        <section className="mt-16 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/30">
              <Newspaper className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white drop-shadow-md">
                Latest Hiring News
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Stay updated with recent hiring trends from top companies
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {newsItems.map((news) => (
              <div
                key={news.id}
                className="card bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300 border border-gray-200/50 dark:border-gray-700/50 group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-primary-100 dark:bg-primary-900/30">
                      <TrendingUp className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                    </div>
                    <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase">
                      {news.category}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(news.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
                  {news.title}
                </h3>
                
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-6 w-6 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white text-xs font-bold">
                    {news.company.charAt(0)}
                  </div>
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    {news.company}
                  </span>
                </div>
                
                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                  {news.excerpt}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 text-center">
            <button
              onClick={() => setNewsItems(getRandomNews(3))}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-300 dark:border-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              Refresh News
            </button>
          </div>
        </section>
      </main>
      </div>
      {/* Chatbot - controlled from landing page */}
      {chatbotOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl h-[600px] bg-white dark:bg-gray-800 rounded-lg shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-2">
                <Bot className="w-5 h-5 text-primary-600" />
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                  Campus Interview Assistant
                </h3>
              </div>
              <button
                onClick={() => setChatbotOpen(false)}
                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 && (
                <>
                  <div className="bg-primary-50 dark:bg-primary-900/20 rounded-lg p-4 mb-4">
                    <p className="text-sm font-semibold text-primary-900 dark:text-primary-100 mb-2">
                      👋 Welcome! I'm here to help you with:
                    </p>
                    <ul className="text-xs text-primary-800 dark:text-primary-200 space-y-1 list-disc list-inside">
                      <li>Steps to register on our website</li>
                      <li>How to share your interview experience</li>
                      <li>Understanding eligibility scores</li>
                      <li>Preparing for campus interviews</li>
                      <li>Any questions about campus hiring</li>
                    </ul>
                  </div>
                  <div className="text-center text-gray-500 dark:text-gray-400">
                    <Bot className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>Ask me anything about campus interviews or registration!</p>
                  </div>
                </>
              )}
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      msg.role === 'user'
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about registration steps, interviews, or anything else..."
                  className="flex-1 input-field"
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Regular chatbot button */}
      <Chatbot />
    </div>
  )
}

