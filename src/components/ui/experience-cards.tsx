import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useState, useRef } from 'react'
import { ArrowUpRight, Sparkles } from 'lucide-react'

interface ExperienceCardProps {
  role: string
  company: string
  period: string
  location: string
  achievements: string[]
  icon: React.ReactNode
  color: string
  index: number
}

const ExperienceCard = ({ role, company, period, location, achievements, icon, color, index }: ExperienceCardProps) => {
  const [isHovered, setIsHovered] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), { stiffness: 300, damping: 30 })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), { stiffness: 300, damping: 30 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    mouseX.set((e.clientX - centerX) / rect.width)
    mouseY.set((e.clientY - centerY) / rect.height)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    setIsHovered(false)
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="relative group"
    >
      {/* Glow effect */}
      <motion.div
        className={`absolute -inset-0.5 bg-gradient-to-r ${color} rounded-2xl blur opacity-0 group-hover:opacity-75 transition duration-500`}
        animate={isHovered ? { scale: 1.02 } : { scale: 1 }}
      />
      
      {/* Main card */}
      <div className="relative bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 overflow-hidden">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
            backgroundSize: '32px 32px'
          }} />
        </div>

        {/* Floating particles */}
        {isHovered && (
          <>
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className={`absolute w-1 h-1 ${color.replace('from-', 'bg-').split(' ')[0]} rounded-full`}
                initial={{ 
                  x: Math.random() * 100 + '%', 
                  y: Math.random() * 100 + '%',
                  opacity: 0 
                }}
                animate={{
                  y: [null, '-100%'],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2 + Math.random(),
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </>
        )}

        {/* Icon with animated ring */}
        <div className="relative mb-6 inline-block">
          <motion.div
            className={`absolute inset-0 bg-gradient-to-r ${color} rounded-2xl blur-xl`}
            animate={isHovered ? { scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            className={`relative w-16 h-16 bg-gradient-to-br ${color} rounded-2xl flex items-center justify-center`}
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            {icon}
          </motion.div>
          
          {/* Sparkle effect */}
          <motion.div
            className="absolute -top-1 -right-1"
            animate={isHovered ? { 
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360]
            } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles className="w-4 h-4 text-yellow-400" />
          </motion.div>
        </div>

        {/* Header */}
        <div className="relative z-10 mb-4">
          <motion.h3 
            className="text-2xl font-bold text-white mb-2 flex items-center gap-2"
            animate={isHovered ? { x: 5 } : { x: 0 }}
          >
            {role}
            <motion.div
              animate={isHovered ? { x: 5, y: -5 } : { x: 0, y: 0 }}
            >
              <ArrowUpRight className="w-5 h-5 text-slate-400" />
            </motion.div>
          </motion.h3>
          
          <div className={`inline-block bg-gradient-to-r ${color} bg-clip-text text-transparent font-semibold text-lg mb-2`}>
            {company}
          </div>
          
          <div className="flex flex-wrap gap-3 text-sm text-slate-400">
            <span className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              {period}
            </span>
            <span>•</span>
            <span>{location}</span>
          </div>
        </div>

        {/* Achievements */}
        <motion.div 
          className="relative z-10 space-y-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {achievements.map((achievement, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-3 group/item"
            >
              <motion.div
                className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${color}`}
                whileHover={{ scale: 2 }}
              />
              <p className="text-slate-300 leading-relaxed group-hover/item:text-white transition-colors">
                {achievement}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom accent line */}
        <motion.div
          className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${color}`}
          initial={{ width: '0%' }}
          whileInView={{ width: '100%' }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
        />
      </div>
    </motion.div>
  )
}

export default ExperienceCard
