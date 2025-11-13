import { Github, Linkedin, Mail, Twitter, Code2, MapPin, Phone } from 'lucide-react'
import { TextHoverEffect, FooterBackgroundGradient } from '@/components/ui/hover-footer'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const sections = [
    {
      title: 'Quick Links',
      links: [
        { name: 'About', href: '#about' },
        { name: 'Experience', href: '#experience' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
      ],
    },
    {
      title: 'Services',
      links: [
        { name: 'Full Stack Development', href: '#' },
        { name: 'Prompt Engineering', href: '#' },
        { name: 'AI/ML Integration', href: '#' },
        { name: 'Cloud Solutions', href: '#' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { name: 'GitHub', href: 'https://github.com/Nitish-1303' },
        { name: 'LinkedIn', href: 'https://www.linkedin.com/in/yeluru-nitish/' },
        { name: 'Resume', href: '#' },
        { name: 'Blog', href: '#' },
      ],
    },
  ]

  const contactInfo = [
    {
      icon: <Mail size={18} className="text-blue-500" />,
      text: 'yelurunitish006@gmail.com',
      href: 'mailto:yelurunitish006@gmail.com',
    },
    {
      icon: <Phone size={18} className="text-blue-500" />,
      text: '+91-9676446375',
      href: 'tel:+919676446375',
    },
    {
      icon: <MapPin size={18} className="text-blue-500" />,
      text: 'Visakhapatnam, India',
    },
  ]

  const socialLinks = [
    { icon: <Github size={20} />, href: 'https://github.com/Nitish-1303', label: 'GitHub' },
    { icon: <Linkedin size={20} />, href: 'https://www.linkedin.com/in/yeluru-nitish/', label: 'LinkedIn' },
    { icon: <Mail size={20} />, href: 'mailto:yelurunitish006@gmail.com', label: 'Email' },
    { icon: <Twitter size={20} />, href: '#', label: 'Twitter' },
  ]

  // const legalLinks = [
  //   { name: 'Privacy Policy', href: '#' },
  //   { name: 'Terms of Service', href: '#' },
  // ]

  return (
    <footer className="bg-[#0F0F11]/10 relative h-fit rounded-3xl overflow-hidden m-8">
      <div className="max-w-7xl mx-auto p-14 z-40 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8 lg:gap-16 pb-12">
          {/* Brand section */}
          <div className="flex flex-col space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Code2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-white text-2xl font-bold">Nitish</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Full Stack Engineer & Prompt Engineer specializing in MERN stack, AI/ML integration, 
              and scalable web applications.
            </p>
          </div>

          {/* Footer link sections */}
          {sections.map((section) => (
            <div key={section.title}>
              <h4 className="text-white text-lg font-semibold mb-6">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name} className="relative">
                    <a
                      href={link.href}
                      className="text-slate-400 hover:text-blue-500 transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact section */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              {contactInfo.map((item, i) => (
                <li key={i} className="flex items-center space-x-3">
                  {item.icon}
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-slate-400 hover:text-blue-500 transition-colors text-sm"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span className="text-slate-400 text-sm">{item.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="border-t border-gray-700 my-8" />

        {/* Footer bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm space-y-4 md:space-y-0">
          {/* Social icons */}
          <div className="flex space-x-6 text-gray-400">
            {socialLinks.map(({ icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-500 transition-colors"
              >
                {icon}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-center md:text-left text-slate-400">
            © {currentYear} Yeluru Nitish. All rights reserved.
          </p>
        </div>
      </div>

      {/* Text hover effect */}
      <div className="lg:flex hidden h-[30rem] -mt-52 -mb-36">
        <TextHoverEffect text="NITISH" className="z-50" />
      </div>

      <FooterBackgroundGradient />
    </footer>
  )
}
