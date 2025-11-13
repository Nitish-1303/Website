import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import { Github, ExternalLink, Sparkles, Zap, Code, Database, Cpu, Layers } from 'lucide-react'
import { Project } from '@/data/projects'

interface MorphingProjectCardProps extends Project {
  index: number
}

const MorphingProjectCard = ({
  title,
  description,
  tech,
  github,
  demo,
  impact,
  index,
}: MorphingProjectCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [activeLayer, setActiveLayer] = useState(0)
  const cardRef = useRef<HTMLDivElement>(null)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 300,
    damping: 30,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 300,
    damping: 30,
  })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    mouseX.set(x - 0.5)
    mouseY.set(y - 0.5)
    setCursorPos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveLayer((prev) => (prev + 1) % 3)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const colorPalettes = [
    {
      primary: '#6366f1',
      secondary: '#8b5cf6',
      accent: '#ec4899',
      glow: 'rgba(99, 102, 241, 0.5)',
    },
    {
      primary: '#06b6d4',
      secondary: '#3b82f6',
      accent: '#8b5cf6',
      glow: 'rgba(6, 182, 212, 0.5)',
    },
    {
      primary: '#f59e0b',
      secondary: '#ef4444',
      accent: '#ec4899',
      glow: 'rgba(245, 158, 11, 0.5)',
    },
    {
      primary: '#10b981',
      secondary: '#06b6d4',
      accent: '#3b82f6',
      glow: 'rgba(16, 185, 129, 0.5)',
    },
  ]

  const palette = colorPalettes[index % colorPalettes.length]

  const techIcons = [
    <Code className="w-10 h-10 text-white" />,
    <Database className="w-10 h-10 text-white" />,
    <Cpu className="w-10 h-10 text-white" />,
    <Layers className="w-10 h-10 text-white" />,
  ]

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
      whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        type: 'spring',
        stiffness: 80,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(0)
        mouseY.set(0)
      }}
      className="relative group"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative"
      >
        {/* Liquid morphing background */}
        <div className="absolute -inset-4 overflow-hidden rounded-[40px]">
          <motion.div
            className="absolute inset-0"
            animate={{
              background: [
                `radial-gradient(circle at 20% 50%, ${palette.primary}40 0%, transparent 50%)`,
                `radial-gradient(circle at 80% 50%, ${palette.secondary}40 0%, transparent 50%)`,
                `radial-gradient(circle at 50% 80%, ${palette.accent}40 0%, transparent 50%)`,
                `radial-gradient(circle at 20% 50%, ${palette.primary}40 0%, transparent 50%)`,
              ],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        {/* Main card with layered design */}
        <div className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 rounded-[36px] overflow-hidden border border-white/5">
          {/* Animated SVG blob background */}
          <div className="absolute inset-0 opacity-30">
            <svg className="w-full h-full" viewBox="0 0 400 400">
              <defs>
                <linearGradient id={`grad-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: palette.primary, stopOpacity: 0.6 }} />
                  <stop offset="50%" style={{ stopColor: palette.secondary, stopOpacity: 0.4 }} />
                  <stop offset="100%" style={{ stopColor: palette.accent, stopOpacity: 0.6 }} />
                </linearGradient>
                <filter id={`goo-${index}`}>
                  <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
                  <feColorMatrix
                    in="blur"
                    mode="matrix"
                    values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
                    result="goo"
                  />
                </filter>
              </defs>
              <motion.circle
                cx="200"
                cy="200"
                r="80"
                fill={`url(#grad-${index})`}
                filter={`url(#goo-${index})`}
                animate={{
                  cx: [200, 250, 150, 200],
                  cy: [200, 150, 250, 200],
                  r: [80, 100, 90, 80],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.circle
                cx="200"
                cy="200"
                r="60"
                fill={`url(#grad-${index})`}
                filter={`url(#goo-${index})`}
                animate={{
                  cx: [200, 150, 250, 200],
                  cy: [200, 250, 150, 200],
                  r: [60, 80, 70, 60],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </svg>
          </div>

          {/* Cursor spotlight */}
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `radial-gradient(400px circle at ${cursorPos.x}px ${cursorPos.y}px, ${palette.glow}, transparent 60%)`,
            }}
          />

          {/* Layered content */}
          <div className="relative p-8" style={{ transform: 'translateZ(50px)' }}>
            {/* Floating particles */}
            <AnimatePresence>
              {isExpanded &&
                [...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 rounded-full"
                    style={{
                      backgroundColor: i % 3 === 0 ? palette.primary : i % 3 === 1 ? palette.secondary : palette.accent,
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      y: 0,
                    }}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0, 1.5, 0],
                      y: -100,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  />
                ))}
            </AnimatePresence>

            {/* Header with morphing icon */}
            <div className="flex items-start justify-between mb-6">
              <motion.div
                className="relative w-20 h-20 rounded-3xl flex items-center justify-center overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
                  boxShadow: `0 20px 60px ${palette.glow}`,
                  transform: 'translateZ(40px)',
                }}
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.8 }}
              >
                {/* Morphing icon animation */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLayer}
                    initial={{ opacity: 0, scale: 0, rotate: -180 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0, rotate: 180 }}
                    transition={{ duration: 0.5 }}
                  >
                    {techIcons[activeLayer % techIcons.length]}
                  </motion.div>
                </AnimatePresence>

                {/* Orbiting rings */}
                {[...Array(2)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-0 border-2 rounded-3xl"
                    style={{ borderColor: palette.accent }}
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.5, 0, 0.5],
                      rotate: [0, 180, 360],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: i * 1.5,
                    }}
                  />
                ))}
              </motion.div>

              {/* Impact badge with pulse */}
              {impact && (
                <motion.div
                  className="relative px-4 py-2 rounded-2xl overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${palette.primary}20, ${palette.secondary}20)`,
                    border: `1px solid ${palette.primary}40`,
                    transform: 'translateZ(30px)',
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.div
                    className="absolute inset-0"
                    animate={{
                      background: [
                        `linear-gradient(90deg, transparent, ${palette.primary}40, transparent)`,
                        `linear-gradient(90deg, transparent, ${palette.secondary}40, transparent)`,
                      ],
                      x: ['-100%', '200%'],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <span className="relative text-sm font-bold text-white flex items-center gap-2">
                    <Zap className="w-4 h-4" style={{ color: palette.accent }} />
                    {impact}
                  </span>
                </motion.div>
              )}
            </div>

            {/* Title with glitch effect */}
            <motion.div
              className="mb-4"
              style={{ transform: 'translateZ(35px)' }}
              onHoverStart={() => setIsExpanded(true)}
              onHoverEnd={() => setIsExpanded(false)}
            >
              <motion.h3
                className="text-3xl font-black text-white leading-tight relative"
                animate={
                  isExpanded
                    ? {
                        textShadow: [
                          `2px 2px 0 ${palette.primary}, -2px -2px 0 ${palette.accent}`,
                          `-2px -2px 0 ${palette.primary}, 2px 2px 0 ${palette.accent}`,
                          `2px 2px 0 ${palette.primary}, -2px -2px 0 ${palette.accent}`,
                        ],
                      }
                    : {}
                }
                transition={{ duration: 0.3, repeat: isExpanded ? Infinity : 0 }}
              >
                {title}
              </motion.h3>
            </motion.div>

            {/* Description with reveal animation */}
            <motion.p
              className="text-slate-400 text-sm leading-relaxed mb-6"
              style={{ transform: 'translateZ(30px)' }}
              initial={{ height: '3em', overflow: 'hidden' }}
              animate={{
                height: isExpanded ? 'auto' : '3em',
              }}
            >
              {description}
            </motion.p>

            {/* Tech stack with 3D pills */}
            <motion.div
              className="flex flex-wrap gap-2 mb-6"
              style={{ transform: 'translateZ(25px)' }}
            >
              {tech.slice(0, 5).map((t, i) => (
                <motion.div
                  key={t}
                  className="relative group/pill"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.1, z: 20 }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <motion.div
                    className="absolute inset-0 rounded-full blur-md opacity-0 group-hover/pill:opacity-100 transition-opacity"
                    style={{ background: palette.primary }}
                  />
                  <div
                    className="relative px-4 py-2 rounded-full text-xs font-bold text-white border"
                    style={{
                      background: `linear-gradient(135deg, ${palette.primary}30, ${palette.secondary}30)`,
                      borderColor: `${palette.primary}50`,
                    }}
                  >
                    {t}
                  </div>
                </motion.div>
              ))}
              {tech.length > 5 && (
                <div className="px-4 py-2 bg-white/5 rounded-full text-xs font-bold text-slate-400">
                  +{tech.length - 5}
                </div>
              )}
            </motion.div>

            {/* Action buttons with magnetic effect */}
            <motion.div
              className="flex gap-3"
              style={{ transform: 'translateZ(45px)' }}
            >
              {github && (
                <motion.a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn relative flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-bold text-white overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
                    boxShadow: `0 10px 40px ${palette.glow}`,
                  }}
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="absolute inset-0"
                    style={{ background: palette.accent }}
                    initial={{ x: '-100%', skewX: -20 }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.6 }}
                  />
                  <Github className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">Code</span>
                  <motion.div
                    className="relative z-10"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  >
                    <Sparkles className="w-4 h-4" />
                  </motion.div>
                </motion.a>
              )}
              {demo && (
                <motion.a
                  href={demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white/5 backdrop-blur-xl border rounded-2xl font-bold text-white hover:bg-white/10 transition-colors"
                  style={{ borderColor: `${palette.primary}40` }}
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Demo</span>
                </motion.a>
              )}
            </motion.div>

            {/* Progress bar */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-1 rounded-b-[36px] overflow-hidden"
              style={{ transform: 'translateZ(20px)' }}
            >
              <motion.div
                className="h-full"
                style={{
                  background: `linear-gradient(90deg, ${palette.primary}, ${palette.secondary}, ${palette.accent})`,
                }}
                initial={{ x: '-100%' }}
                animate={{ x: isExpanded ? '0%' : '-100%' }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>
          </div>

          {/* Holographic edge effect */}
          <div className="absolute inset-0 rounded-[36px] pointer-events-none">
            <motion.div
              className="absolute inset-0 rounded-[36px]"
              style={{
                background: `linear-gradient(135deg, ${palette.primary}00, ${palette.primary}40, ${palette.secondary}40, ${palette.accent}00)`,
                WebkitMask:
                  'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
                padding: '1px',
              }}
              animate={{
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default MorphingProjectCard
