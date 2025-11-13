import * as React from 'react'
import { motion, useAnimate } from 'framer-motion'
import { Button } from '@/components/ui/button'
import {
  HighlighterItem,
  HighlightGroup,
  Particles,
} from '@/components/ui/highlighter'
import {
  Mail,
  Github,
  Linkedin,
  Code2,
  Rocket,
} from 'lucide-react'

export function ContactHighlighter() {
  const [scope, animate] = useAnimate()

  React.useEffect(() => {
    animate(
      [
        ['#pointer', { left: 200, top: 60 }, { duration: 0 }],
        ['#mern', { opacity: 1 }, { duration: 0.3 }],
        [
          '#pointer',
          { left: 50, top: 102 },
          { at: '+0.5', duration: 0.5, ease: 'easeInOut' },
        ],
        ['#mern', { opacity: 0.4 }, { at: '-0.3', duration: 0.1 }],
        ['#fullstack', { opacity: 1 }, { duration: 0.3 }],
        [
          '#pointer',
          { left: 224, top: 170 },
          { at: '+0.5', duration: 0.5, ease: 'easeInOut' },
        ],
        ['#fullstack', { opacity: 0.4 }, { at: '-0.3', duration: 0.1 }],
        ['#opensource', { opacity: 1 }, { duration: 0.3 }],
        [
          '#pointer',
          { left: 88, top: 198 },
          { at: '+0.5', duration: 0.5, ease: 'easeInOut' },
        ],
        ['#opensource', { opacity: 0.4 }, { at: '-0.3', duration: 0.1 }],
        ['#ai', { opacity: 1 }, { duration: 0.3 }],
        [
          '#pointer',
          { left: 200, top: 60 },
          { at: '+0.5', duration: 0.5, ease: 'easeInOut' },
        ],
        ['#ai', { opacity: 0.5 }, { at: '-0.3', duration: 0.1 }],
      ],
      {
        repeat: Number.POSITIVE_INFINITY,
      }
    )
  }, [animate])

  return (
    <section className="relative mx-auto mb-20 mt-6 max-w-6xl px-4">
      <HighlightGroup className="group h-full">
        <div className="group/item h-full">
          <HighlighterItem className="rounded-3xl p-6">
            <div className="relative z-20 h-full overflow-hidden rounded-3xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
              <Particles
                className="absolute inset-0 -z-10 opacity-10 transition-opacity duration-1000 ease-in-out group-hover/item:opacity-100"
                quantity={200}
                color={'#8b5cf6'}
                vy={-0.2}
              />
              <div className="flex justify-center">
                <div className="flex h-full flex-col justify-center gap-10 p-8 md:h-[400px] md:flex-row">
                  {/* Animated Skills Section */}
                  <div
                    className="relative mx-auto h-[270px] w-[300px] md:h-[270px] md:w-[300px]"
                    ref={scope}
                  >
                    <Code2 className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 text-violet-500" />
                    <div
                      id="ai"
                      className="absolute bottom-12 left-14 rounded-3xl border border-violet-400 bg-violet-100 px-3 py-2 text-xs font-semibold opacity-50 dark:border-violet-600 dark:bg-violet-950 dark:text-violet-300"
                    >
                      AI Integration
                    </div>
                    <div
                      id="fullstack"
                      className="absolute left-2 top-20 rounded-3xl border border-blue-400 bg-blue-100 px-3 py-2 text-xs font-semibold opacity-50 dark:border-blue-600 dark:bg-blue-950 dark:text-blue-300"
                    >
                      Prompt Engineer
                    </div>
                    <div
                      id="opensource"
                      className="absolute bottom-20 right-1 rounded-3xl border border-emerald-400 bg-emerald-100 px-3 py-2 text-xs font-semibold opacity-50 dark:border-emerald-600 dark:bg-emerald-950 dark:text-emerald-300"
                    >
                      Open Source
                    </div>
                    <div
                      id="mern"
                      className="absolute right-12 top-10 rounded-3xl border border-pink-400 bg-pink-100 px-3 py-2 text-xs font-semibold opacity-50 dark:border-pink-600 dark:bg-pink-950 dark:text-pink-300"
                    >
                      MERN Stack
                    </div>
                    <div id="pointer" className="absolute">
                      <svg
                        width="16.8"
                        height="18.2"
                        viewBox="0 0 12 13"
                        className="fill-violet-500"
                        stroke="white"
                        strokeWidth="1"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M12 5.50676L0 0L2.83818 13L6.30623 7.86537L12 5.50676V5.50676Z"
                        />
                      </svg>
                      <span className="relative -top-1 left-3 rounded-3xl bg-violet-500 px-2 py-1 text-xs text-white">
                        You
                      </span>
                    </div>
                  </div>

                  {/* Contact Info Section */}
                  <div className="flex h-full flex-col justify-center p-2 md:ml-10 md:w-[400px]">
                    <motion.div
                      className="flex flex-col items-start"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                    >
                      <motion.div
                        className="mb-4 inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-2 dark:bg-violet-950"
                        whileHover={{ scale: 1.05 }}
                      >
                        <Rocket className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                        <span className="text-sm font-semibold text-violet-600 dark:text-violet-400">
                          Available for Projects
                        </span>
                      </motion.div>

                      <h3 className="mb-2 text-3xl font-black md:text-4xl">
                        <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                          Let's Build Something Amazing
                        </span>
                      </h3>
                      <p className="mb-6 text-slate-600 dark:text-slate-400">
                        Prompt Engineer specializing in MERN stack, AI
                        integration, and scalable web applications. Open to
                        freelance projects and collaborations.
                      </p>

                      {/* Contact Buttons */}
                      <div className="flex flex-wrap gap-3">
                        <motion.a
                          href="mailto:nitishyeluru@gmail.com"
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Button className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700">
                            <Mail className="mr-2 h-4 w-4" />
                            Email Me
                          </Button>
                        </motion.a>

                        <motion.a
                          href="https://github.com/Nitish-1303"
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Button variant="outline">
                            <Github className="mr-2 h-4 w-4" />
                            GitHub
                          </Button>
                        </motion.a>

                        <motion.a
                          href="https://linkedin.com/in/nitish-yeluru"
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Button variant="outline">
                            <Linkedin className="mr-2 h-4 w-4" />
                            LinkedIn
                          </Button>
                        </motion.a>
                      </div>

                      {/* Quick Stats */}
                      <div className="mt-8 grid grid-cols-3 gap-4">
                        <motion.div
                          className="text-center"
                          whileHover={{ scale: 1.05 }}
                        >
                          <div className="text-2xl font-bold text-violet-600 dark:text-violet-400">
                            2+
                          </div>
                          <div className="text-xs text-slate-600 dark:text-slate-400">
                            Years Exp
                          </div>
                        </motion.div>
                        <motion.div
                          className="text-center"
                          whileHover={{ scale: 1.05 }}
                        >
                          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                            15+
                          </div>
                          <div className="text-xs text-slate-600 dark:text-slate-400">
                            Projects
                          </div>
                        </motion.div>
                        <motion.div
                          className="text-center"
                          whileHover={{ scale: 1.05 }}
                        >
                          <div className="text-2xl font-bold text-pink-600 dark:text-pink-400">
                            25+
                          </div>
                          <div className="text-xs text-slate-600 dark:text-slate-400">
                            Tech Stack
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </HighlighterItem>
        </div>
      </HighlightGroup>
    </section>
  )
}
