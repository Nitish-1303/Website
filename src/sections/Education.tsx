import { motion } from 'framer-motion'

export function Education() {
  return (
    <section id="education" className="py-20 px-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">Education</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-purple-600" />
          
          <div className="relative pl-20">
            <div className="absolute left-6 top-2 w-5 h-5 bg-blue-600 rounded-full border-4 border-white dark:border-gray-900" />
            
            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl border border-gray-200 dark:border-gray-700 shadow-lg">
              <div className="flex flex-wrap justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    B.Tech in Computer Science Engineering
                  </h3>
                  <p className="text-lg text-blue-600 dark:text-blue-400 font-semibold">
                    Baba Institute of Technology & Sciences (BITS)
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-gray-600 dark:text-gray-400 font-medium">2021 – 2025</p>
                  <p className="text-gray-600 dark:text-gray-400">Visakhapatnam, India</p>
                </div>
              </div>
              
              <div className="space-y-3 mt-6">
                <div className="flex items-start gap-3">
                  <span className="text-blue-600 mt-1">▸</span>
                  <p className="text-gray-700 dark:text-gray-300">
                    Specialized in Full Stack Development, AI/ML, and Cloud Computing
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-blue-600 mt-1">▸</span>
                  <p className="text-gray-700 dark:text-gray-300">
                    Built multiple production-ready projects including CIMS and E-Commerce platforms
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-blue-600 mt-1">▸</span>
                  <p className="text-gray-700 dark:text-gray-300">
                    Active contributor to open source projects and technical communities
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-semibold">Key Coursework:</span> Data Structures & Algorithms, 
                  Database Management Systems, Web Technologies, Cloud Computing, Cybersecurity, 
                  Machine Learning
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
