import { Compare } from '@/components/ui/compare'
import { motion } from 'framer-motion'

export function BeforeAfter() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-black via-slate-950 to-slate-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              From Problem to Solution
            </span>
          </h2>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto">
            See how I transform complex challenges into elegant, scalable solutions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-white">
              Before & After: Code Transformation
            </h3>
            <p className="text-slate-300 leading-relaxed">
              Hover over the image to see the transformation from messy, unoptimized code
              to clean, efficient, and maintainable solutions.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2" />
                <div>
                  <h4 className="text-white font-semibold mb-1">Before</h4>
                  <p className="text-slate-400 text-sm">
                    Complex, hard-to-maintain code with performance issues
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
                <div>
                  <h4 className="text-white font-semibold mb-1">After</h4>
                  <p className="text-slate-400 text-sm">
                    Clean, optimized code following best practices with 40% better performance
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-4">
              {['React', 'TypeScript', 'Performance', 'Clean Code'].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex justify-center"
          >
            <div className="p-4 border rounded-3xl bg-neutral-900 border-neutral-800">
              <Compare
                firstImage="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop"
                secondImage="https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800&auto=format&fit=crop"
                firstImageClassName="object-cover object-left-top"
                secondImageClassname="object-cover object-left-top"
                className="h-[300px] w-[300px] md:h-[500px] md:w-[500px]"
                slideMode="hover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
