import { motion } from 'framer-motion'
import { Code2, Briefcase, Laptop, Shield, Sparkles } from 'lucide-react'
import ExperienceCard from '@/components/ui/experience-cards'

const experiences = [
  {
    role: 'Open Source Contributor',
    company: 'Open Source Connect',
    period: 'Jul 2025 – Present',
    location: 'Remote',
    achievements: [
      'Developed and optimized MERN stack features; improved code efficiency by 35%',
      'Reviewed PRs, enhanced documentation; streamlined onboarding by 40%',
      'Implemented CI/CD workflows via GitHub Actions',
    ],
    icon: <Code2 className="text-white" size={28} />,
    color: 'from-emerald-500 to-teal-600',
  },
  {
    role: 'Freelancer',
    company: 'Self-Employed',
    period: 'Nov 2023 – Present',
    location: 'Remote',
    achievements: [
      'Built custom full stack web applications for startups using MERN stack',
      'Created AI-integrated web apps with chatbots and prompt-based assistants',
      'Annotated data for ML models using Labelbox, CVAT, and SageMaker',
    ],
    icon: <Briefcase className="text-white" size={28} />,
    color: 'from-violet-500 to-purple-600',
  },
  {
    role: 'Full Stack Developer Intern',
    company: 'SmartInternz',
    period: 'May 2024 – Jul 2024',
    location: 'Remote',
    achievements: [
      'Built College Infrastructure Management System with role-based dashboards',
      'Implemented lab equipment workflows; increased efficiency by 40%',
      'Optimized backend APIs and MongoDB queries; reduced response times by 30%',
    ],
    icon: <Laptop className="text-white" size={28} />,
    color: 'from-blue-500 to-cyan-600',
  },
  {
    role: 'Cyber Security Analyst Intern',
    company: 'EduSkills Foundation',
    period: 'Jun 2023 – Jul 2023',
    location: 'Remote',
    achievements: [
      'Performed vulnerability assessments and penetration testing (OWASP Top 10)',
      'Implemented RBAC, audit logging, and secure API development',
      'Improved compliance by 50% through security best practices',
    ],
    icon: <Shield className="text-white" size={28} />,
    color: 'from-red-500 to-orange-600',
  },
]

export function Experience() {
  return (
    <section id="experience" className="relative py-24 px-4 overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(to right, rgb(59, 130, 246) 1px, transparent 1px),
                               linear-gradient(to bottom, rgb(59, 130, 246) 1px, transparent 1px)`,
              backgroundSize: '80px 80px',
            }}
          />
        </div>

        {/* Floating orbs */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full blur-3xl"
            style={{
              width: `${200 + i * 50}px`,
              height: `${200 + i * 50}px`,
              background: `radial-gradient(circle, ${
                i % 3 === 0 ? 'rgba(59, 130, 246, 0.15)' : 
                i % 3 === 1 ? 'rgba(139, 92, 246, 0.15)' : 
                'rgba(16, 185, 129, 0.15)'
              } 0%, transparent 70%)`,
              left: `${i * 20}%`,
              top: `${i * 15}%`,
            }}
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 20 + i * 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="inline-block mb-4"
          >
            <div className="relative">
              <Sparkles className="w-12 h-12 text-blue-500 mx-auto" />
              <motion.div
                className="absolute inset-0 bg-blue-500 blur-xl opacity-50"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-extrabold mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
              Professional Journey
            </span>
          </h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            2+ years of building scalable applications, contributing to open source,
            and delivering impactful solutions
          </motion.p>

          {/* Decorative line */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '100px' }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500 mx-auto mt-8 rounded-full"
          />
        </motion.div>

        {/* Experience cards grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {experiences.map((exp, index) => (
            <ExperienceCard key={index} {...exp} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-slate-400 text-sm">
            Want to know more about my work?{' '}
            <a
              href="#contact"
              className="text-blue-400 hover:text-blue-300 underline underline-offset-4 transition-colors"
            >
              Let's connect
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
