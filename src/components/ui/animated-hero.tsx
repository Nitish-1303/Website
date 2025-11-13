import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoveRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";

function AnimatedHero() {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["Full Stack Engineer", "MERN Developer", "AI Enthusiast", "Problem Solver", "Product Manager"],
    []
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2500);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <BackgroundGradientAnimation
      gradientBackgroundStart="rgb(0, 17, 82)"
      gradientBackgroundEnd="rgb(0, 0, 0)"
      firstColor="59, 130, 246"
      secondColor="139, 92, 246"
      thirdColor="59, 130, 246"
      fourthColor="139, 92, 246"
      fifthColor="236, 72, 153"
      pointerColor="59, 130, 246"
      size="80%"
      blendingValue="hard-light"
      interactive={true}
      containerClassName="min-h-screen"
    >
      <div className="absolute z-10 w-full min-h-screen flex items-center justify-center">
        <div className="container mx-auto px-4">
        <div className="flex gap-8 py-20 items-center justify-center flex-col">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Button variant="secondary" size="sm" className="gap-2 rounded-full">
              Available for opportunities <MoveRight className="w-4 h-4" />
            </Button>
          </motion.div>

          {/* Main heading with animated text */}
          <div className="flex gap-4 flex-col">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl max-w-4xl tracking-tighter text-center font-bold"
            >
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Hi, I'm Yeluru Nitish
              </span>
              <span className="relative flex w-full justify-center overflow-hidden text-center md:pb-4 md:pt-1">
                &nbsp;
                {titles.map((title, index) => (
                  <motion.span
                    key={index}
                    className="absolute font-semibold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent"
                    style={{ y: -100 }}
                    initial={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 50 }}
                    animate={
                      titleNumber === index
                        ? {
                            y: 0,
                            opacity: 1,
                          }
                        : {
                            y: titleNumber > index ? -150 : 150,
                            opacity: 0,
                          }
                    }
                  >
                    {title}
                  </motion.span>
                ))}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl leading-relaxed tracking-tight text-muted-foreground max-w-2xl text-center"
            >
              Building scalable, production-ready applications with 2+ years of experience in MERN stack, 
              AI/ML integration, and cloud technologies. Passionate about creating impactful solutions.
            </motion.p>
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-row gap-3"
          >
            <Button size="lg" className="gap-2 rounded-full" variant="outline" asChild>
              <a href="#contact">
                Get in touch <Mail className="w-4 h-4" />
              </a>
            </Button>
            <Button size="lg" className="gap-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700" asChild>
              <a href="#projects">
                View Projects <MoveRight className="w-4 h-4" />
              </a>
            </Button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex gap-4 mt-4"
          >
            {[
              { name: 'GitHub', icon: Github, url: 'https://github.com/Nitish-1303' },
              { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/yeluru-nitish/' },
              { name: 'Email', icon: Mail, url: 'mailto:yelurunitish006@gmail.com' },
            ].map((social, i) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                whileHover={{ y: -5, scale: 1.1 }}
                className="w-10 h-10 flex items-center justify-center bg-white/10 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-300/20 dark:border-gray-700/20 rounded-full hover:bg-white/20 dark:hover:bg-gray-800/70 transition-all"
                title={social.name}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
      </div>
    </BackgroundGradientAnimation>
  );
}

export { AnimatedHero };
