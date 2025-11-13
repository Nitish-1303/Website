import { motion } from 'framer-motion'
import { skills } from '@/data/skills'
import { TechIcon } from '@/components/TechIcon'

export function Skills() {
  const categories = [
    { 
      key: 'frontend', 
      label: 'Frontend', 
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" opacity="0.3"/>
          <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    { 
      key: 'backend', 
      label: 'Backend', 
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="3" width="20" height="4" rx="1" fill="currentColor" opacity="0.3"/>
          <rect x="2" y="10" width="20" height="4" rx="1" fill="currentColor" opacity="0.5"/>
          <rect x="2" y="17" width="20" height="4" rx="1" fill="currentColor"/>
        </svg>
      )
    },
    { 
      key: 'cloud', 
      label: 'Cloud & DevOps', 
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
          <path d="M18 10C18 6.68629 15.3137 4 12 4C8.68629 4 6 6.68629 6 10C3.79086 10 2 11.7909 2 14C2 16.2091 3.79086 18 6 18H18C20.2091 18 22 16.2091 22 14C22 11.7909 20.2091 10 18 10Z" fill="currentColor" opacity="0.3"/>
        </svg>
      )
    },
    { 
      key: 'ai', 
      label: 'AI/ML', 
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="3" fill="currentColor"/>
          <path d="M12 2V6M12 18V22M22 12H18M6 12H2M19.07 4.93L16.24 7.76M7.76 16.24L4.93 19.07M19.07 19.07L16.24 16.24M7.76 7.76L4.93 4.93" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      )
    },
  ] as const

  return (
    <section id="skills" className="py-20 px-4 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">Tech Stack</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Technologies I work with to build scalable applications
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, idx) => (
            <motion.div
              key={category.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="relative p-8 bg-gradient-to-br from-gray-900 to-black border border-gray-800/50 rounded-3xl shadow-2xl hover:shadow-blue-500/20 transition-all overflow-hidden group min-h-[320px]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/50 group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    {category.label}
                  </h3>
                </div>
                <div className="space-y-3">
                  {skills
                    .filter((skill) => skill.category === category.key)
                    .map((skill) => (
                      <motion.div
                        key={skill.name}
                        whileHover={{ x: 5 }}
                        className="flex items-center gap-3 px-4 py-2.5 bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700/50 hover:border-blue-500/50 hover:bg-gray-800/70 transition-all group/item"
                      >
                        <TechIcon name={skill.name} className="w-6 h-6 flex-shrink-0" />
                        <span className="text-sm font-medium text-gray-300 group-hover/item:text-white transition-colors">{skill.name}</span>
                      </motion.div>
                    ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-2xl font-bold text-center mb-8">Certifications</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { 
                name: 'Oracle Cloud Infrastructure 2024 - Generative AI Professional', 
                icon: 'https://www.vectorlogo.zone/logos/oracle/oracle-icon.svg',
                color: 'from-red-500 to-orange-500'
              },
              { 
                name: 'AWS Pre-Invent Warmup 2025', 
                icon: 'https://www.vectorlogo.zone/logos/amazon_aws/amazon_aws-icon.svg',
                color: 'from-orange-500 to-yellow-500'
              },
              { 
                name: 'HackerRank - Frontend Developer (React)', 
                icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/hackerrank.svg',
                color: 'from-green-500 to-emerald-500'
              },
              { 
                name: 'IBM Cybersecurity Professional Certificate', 
                icon: 'https://www.vectorlogo.zone/logos/ibm/ibm-icon.svg',
                color: 'from-blue-500 to-cyan-500'
              },
              { 
                name: 'Google Project Management Certificate', 
                icon: 'https://www.vectorlogo.zone/logos/google/google-icon.svg',
                color: 'from-blue-600 to-green-500'
              },
            ].map((cert, idx) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="relative p-5 bg-gradient-to-br from-gray-900 to-black dark:from-gray-950 dark:to-black border border-gray-800/50 dark:border-gray-900/50 rounded-2xl overflow-hidden group shadow-xl"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5" />
                <div className="relative flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 bg-white/10 backdrop-blur-sm rounded-xl p-2.5 flex items-center justify-center border border-white/10 shadow-lg">
                    <img 
                      src={cert.icon} 
                      alt={cert.name}
                      className="w-full h-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <p className="text-sm text-gray-100 dark:text-gray-200 leading-relaxed font-medium">{cert.name}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
