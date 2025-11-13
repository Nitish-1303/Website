import { motion } from 'framer-motion'
import { BackgroundGradientAnimation } from '@/components/ui/background-gradient-animation'

export function About() {
  const stats = [
    { label: 'Years Experience', value: '2+' },
    { label: 'Projects Completed', value: '15+' },
    { label: 'Technologies', value: '25+' },
    { label: 'Certifications', value: '4' },
  ]

  return (
    <section id="about" className="relative">
      <BackgroundGradientAnimation
        gradientBackgroundStart="rgb(15, 23, 42)"
        gradientBackgroundEnd="rgb(0, 0, 0)"
        firstColor="59, 130, 246"
        secondColor="139, 92, 246"
        thirdColor="16, 185, 129"
        fourthColor="236, 72, 153"
        fifthColor="59, 130, 246"
        pointerColor="139, 92, 246"
        size="70%"
        blendingValue="hard-light"
        interactive={true}
        containerClassName="min-h-screen"
      >
        <div className="absolute z-10 w-full min-h-screen flex items-center py-20 px-4">
          <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              Full Stack Engineer (MERN) with <span className="font-semibold text-blue-600">2 years of experience</span> building 
              scalable, production-ready applications with measurable impact. Passionate about creating 
              AI-integrated web tools and optimizing system performance.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              Currently contributing to <span className="font-semibold">Open Source Connect</span> and working as a freelancer, 
              building custom full-stack solutions for startups. Aspiring to transition into 
              <span className="font-semibold text-purple-600"> Product Management</span>, combining technical expertise 
              with strategic thinking.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              Experienced in <span className="font-semibold">MERN stack, AI/ML integration, cloud technologies (AWS, GCP, OCI)</span>, 
              and cybersecurity best practices. Skilled in building role-based systems, REST APIs, and CI/CD workflows.
            </p>

            <div className="flex gap-4 pt-4">
              <motion.a
                href="mailto:yelurunitish006@gmail.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Get In Touch
              </motion.a>
              <motion.a
                href="https://github.com/Nitish-1303"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                View GitHub
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 text-center"
              >
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
          </div>
        </div>
      </BackgroundGradientAnimation>
    </section>
  )
}
