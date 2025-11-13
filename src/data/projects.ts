export interface Project {
  id: string
  title: string
  description: string
  tech: string[]
  github?: string
  demo?: string
  image?: string
  impact?: string
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'College Infrastructure Management System (CIMS)',
    description: 'Role-based complaint tracking, lab equipment management, fault reporting, and automated notifications system',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'JWT'],
    impact: '+40% efficiency improvement',
    github: 'https://github.com/Nitish-1303/Batch-24-College-Infrastructure-Management-system-',
  },
  {
    id: '2',
    title: 'E-Commerce Platform',
    description: 'Scalable e-commerce platform with admin dashboards, user management, and secure payment integration',
    tech: ['MERN Stack', 'Stripe', 'JWT', 'TailwindCSS'],
    impact: '-25% transaction latency',
    github: 'https://github.com/Nitish-1303/pulse-shop-plus',
  },
  {
    id: '3',
    title: 'NoteAI Dashboard',
    description: 'AI-powered note-taking dashboard with intelligent organization, smart search, and automated summarization features',
    tech: ['React', 'Node.js', 'OpenAI API', 'MongoDB'],
    github: 'https://github.com/Nitish-1303/Note-AI',
  },
  {
    id: '4',
    title: 'Sewna',
    description: 'Modern e-commerce platform with seamless shopping experience, secure payments, and real-time inventory management',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    github: 'https://github.com/Nitish-1303/Sewna-Web-app',
  },
]
