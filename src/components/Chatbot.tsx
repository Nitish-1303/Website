import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Bot, User, Sparkles, Code, Briefcase, Mail } from 'lucide-react'

interface Message {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
  suggestions?: string[]
}

const botKnowledge = {
  greetings: {
    patterns: ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening'],
    responses: [
      "Hi! 👋 I'm Nitish's AI assistant. I can help you learn about his experience, skills, and projects. What would you like to know?",
      "Hello! I'm here to help you discover Nitish's expertise. Feel free to ask about his experience, skills, or projects!",
      "Hey there! I'm Nitish's AI assistant. Ask me anything about his work, skills, or how to get in touch!"
    ]
  },
  experience: {
    patterns: ['experience', 'work', 'job', 'career', 'employment', 'worked', 'working'],
    response: "🚀 Nitish has 2+ years of experience as a Prompt Engineer and Full Stack Engineer (MERN).\n\n📍 Current:\n• Open Source Contributor at Open Source Connect (Jul 2025 - Present)\n• Freelancer building custom full-stack solutions\n\n💼 Previous:\n• Full Stack Developer Intern at SmartInternz (May-Jul 2024)\n• Cyber Security Analyst Intern at EduSkills Foundation (Jun-Jul 2023)\n\nHe's delivered 15+ projects with measurable impact!",
    suggestions: ['Tell me about specific projects', 'What technologies does he use?', 'Is he available for hire?']
  },
  skills: {
    patterns: ['skill', 'technology', 'tech stack', 'programming', 'languages', 'tools', 'proficient'],
    response: "💻 Nitish's Tech Stack:\n\n🎨 Frontend: React.js, Next.js, TypeScript, TailwindCSS\n⚙️ Backend: Node.js, Express.js, MongoDB, MySQL\n☁️ Cloud: AWS, GCP, Oracle Cloud Infrastructure\n🤖 AI/ML: OpenAI GPT, PyTorch, Prompt Engineering\n🔒 Security: OWASP Top 10, RBAC, Penetration Testing\n🛠️ DevOps: Docker, CI/CD, GitHub Actions\n\nHe's constantly learning and adapting to new technologies!",
    suggestions: ['Show me his projects', 'What certifications does he have?', 'How can I contact him?']
  },
  projects: {
    patterns: ['project', 'portfolio', 'built', 'created', 'developed', 'work samples'],
    response: "🎯 Featured Projects:\n\n1️⃣ College Infrastructure Management System (CIMS)\n   • Role-based dashboards, 40% efficiency improvement\n   • Tech: MERN Stack, JWT, REST APIs\n\n2️⃣ E-Commerce Platform\n   • Secure payments, 25% reduced latency\n   • Tech: MERN, Stripe, TailwindCSS\n\n3️⃣ NoteAI Dashboard\n   • AI-powered note-taking with smart search\n   • Tech: React, Node.js, OpenAI API\n\n4️⃣ Sewna E-commerce\n   • Modern shopping experience\n   • Tech: MERN, Stripe, MongoDB\n\nAll projects are on GitHub!",
    suggestions: ['How can I see the code?', 'What was the biggest challenge?', 'Is he available for projects?']
  },
  education: {
    patterns: ['education', 'degree', 'college', 'university', 'studying', 'student'],
    response: "🎓 Education:\n\nB.Tech in Computer Science Engineering\n📍 Baba Institute of Technology & Sciences (BITS)\n📍 Visakhapatnam, India\n🎯 Graduating: 2025\n\nNitish combines academic knowledge with practical experience to deliver real-world solutions!",
    suggestions: ['What certifications does he have?', 'Tell me about his experience', 'How can I contact him?']
  },
  certifications: {
    patterns: ['certification', 'certificate', 'certified', 'credentials', 'qualified'],
    response: "🏆 Certifications:\n\n✅ Oracle Cloud Infrastructure Generative AI\n✅ AWS Pre-Invent Warmup 2025\n✅ HackerRank Frontend Developer (React)\n✅ IBM Cybersecurity Professional\n✅ Google Project Management Certificate\n\nThese certifications validate his expertise in cloud, AI, security, and project management!",
    suggestions: ['What are his skills?', 'Show me his projects', 'Is he available for hire?']
  },
  contact: {
    patterns: ['contact', 'email', 'phone', 'reach', 'get in touch', 'connect', 'message'],
    response: "📧 Contact Information:\n\n✉️ Email: yelurunitish006@gmail.com\n📱 Phone: +91-9676446375\n💼 LinkedIn: linkedin.com/in/yeluru-nitish\n🐙 GitHub: github.com/Nitish-1303\n\nFeel free to reach out for opportunities, collaborations, or just to say hi!",
    suggestions: ['Is he available for hire?', 'What are his rates?', 'Tell me about his experience']
  },
  hire: {
    patterns: ['hire', 'available', 'opportunity', 'freelance', 'full-time', 'contract', 'rates', 'cost'],
    response: "✨ Availability:\n\n✅ Open to full-time opportunities\n✅ Available for freelance projects\n✅ Open to collaborations\n✅ Remote work globally\n\n💼 Ideal for:\n• Full Stack Development\n• AI/ML Integration\n• Prompt Engineering\n• Cloud Architecture\n• Cybersecurity Consulting\n\nScroll down to the contact section to get in touch!",
    suggestions: ['How can I contact him?', 'What are his skills?', 'Show me his projects']
  },
  location: {
    patterns: ['location', 'where', 'based', 'live', 'from', 'city'],
    response: "📍 Location:\n\nBased in Visakhapatnam, India 🇮🇳\n\n🌍 Available for:\n• Remote work globally\n• Flexible time zones\n• On-site (if required)\n\nNitish has experience working with international clients and teams!",
    suggestions: ['Is he available for hire?', 'How can I contact him?', 'What are his skills?']
  }
}

const quickQuestions = [
  { text: "What's your experience?", icon: Briefcase },
  { text: "What skills do you have?", icon: Code },
  { text: "Show me your projects", icon: Sparkles },
  { text: "How can I contact you?", icon: Mail },
]

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm Nitish's AI assistant. Ask me anything about his experience, skills, or projects!",
      sender: 'bot',
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const [isTyping, setIsTyping] = useState(false)

  const getBotResponse = (userMessage: string): { text: string; suggestions?: string[] } => {
    const lowerMessage = userMessage.toLowerCase()
    
    // Check greetings
    for (const pattern of botKnowledge.greetings.patterns) {
      if (lowerMessage.includes(pattern)) {
        const randomResponse = botKnowledge.greetings.responses[
          Math.floor(Math.random() * botKnowledge.greetings.responses.length)
        ]
        return { text: randomResponse, suggestions: ['Tell me about your experience', 'What skills do you have?', 'Show me your projects'] }
      }
    }
    
    // Check other categories
    for (const [key, value] of Object.entries(botKnowledge)) {
      if (key === 'greetings') continue
      
      const category = value as { patterns: string[]; response: string; suggestions?: string[] }
      for (const pattern of category.patterns) {
        if (lowerMessage.includes(pattern)) {
          return { text: category.response, suggestions: category.suggestions }
        }
      }
    }
    
    // Default response with helpful suggestions
    return {
      text: "🤔 I'm not sure about that specific question, but I can help you with:\n\n• Nitish's work experience and career\n• Technical skills and expertise\n• Project portfolio and achievements\n• Education and certifications\n• Contact information\n• Availability for opportunities\n\nWhat would you like to know?",
      suggestions: ['Tell me about his experience', 'What are his skills?', 'How can I contact him?']
    }
  }

  const handleSend = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue('')

    setIsTyping(true)
    
    setTimeout(() => {
      const response = getBotResponse(inputValue)
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response.text,
        sender: 'bot',
        timestamp: new Date(),
        suggestions: response.suggestions,
      }
      setMessages((prev) => [...prev, botMessage])
      setIsTyping(false)
    }, 800 + Math.random() * 400)
  }

  const handleQuickQuestion = (question: string) => {
    setInputValue(question)
    setTimeout(() => handleSend(), 100)
  }

  return (
    <>
      {/* Chat Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg flex items-center justify-center"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X size={24} />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <MessageCircle size={24} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 w-96 h-[600px] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Bot size={20} className="text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-semibold">Nitish's AI Assistant</h3>
                <p className="text-white/80 text-xs">Online • Instant replies</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message, index) => (
                <div key={message.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex gap-2 ${
                      message.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {message.sender === 'bot' && (
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <Bot size={16} className="text-white" />
                      </div>
                    )}
                    <div
                      className={`max-w-[70%] p-3 rounded-2xl ${
                        message.sender === 'user'
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-br-none shadow-lg'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-bl-none'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-line">{message.text}</p>
                    </div>
                    {message.sender === 'user' && (
                      <div className="w-8 h-8 bg-gradient-to-r from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-700 rounded-full flex items-center justify-center flex-shrink-0">
                        <User size={16} className="text-white" />
                      </div>
                    )}
                  </motion.div>
                  
                  {/* Suggestions */}
                  {message.sender === 'bot' && message.suggestions && index === messages.length - 1 && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="ml-10 mt-2 flex flex-wrap gap-2"
                    >
                      {message.suggestions.map((suggestion, i) => (
                        <button
                          key={i}
                          onClick={() => handleQuickQuestion(suggestion)}
                          className="text-xs px-3 py-1.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-full transition-colors border border-blue-200 dark:border-blue-800"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}
              
              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-2 justify-start"
                >
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot size={16} className="text-white" />
                  </div>
                  <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-2xl rounded-bl-none">
                    <div className="flex gap-1">
                      <motion.div
                        className="w-2 h-2 bg-gray-400 rounded-full"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-gray-400 rounded-full"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-gray-400 rounded-full"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions */}
            {messages.length <= 2 && !isTyping && (
              <div className="px-4 pb-2">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 flex items-center gap-1">
                  <Sparkles size={12} />
                  Quick questions:
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {quickQuestions.map((question) => {
                    const Icon = question.icon
                    return (
                      <motion.button
                        key={question.text}
                        onClick={() => handleQuickQuestion(question.text)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="text-xs px-3 py-2 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 hover:from-blue-100 hover:to-purple-100 dark:hover:from-blue-900/30 dark:hover:to-purple-900/30 rounded-xl transition-colors border border-blue-200 dark:border-blue-800 flex items-center gap-2"
                      >
                        <Icon size={14} className="text-blue-600 dark:text-blue-400" />
                        <span className="text-left">{question.text}</span>
                      </motion.button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask me anything..."
                  className="flex-1 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full outline-none focus:ring-2 focus:ring-blue-600 text-sm"
                />
                <motion.button
                  onClick={handleSend}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full flex items-center justify-center"
                >
                  <Send size={18} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
