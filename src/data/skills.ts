export interface Skill {
  name: string
  category: 'frontend' | 'backend' | 'cloud' | 'ai'
  icon?: string
}

export const skills: Skill[] = [
  // Frontend
  { name: 'React.js', category: 'frontend' },
  { name: 'TypeScript', category: 'frontend' },
  { name: 'JavaScript', category: 'frontend' },
  { name: 'TailwindCSS', category: 'frontend' },
  { name: 'Material-UI', category: 'frontend' },
  { name: 'HTML5/CSS3', category: 'frontend' },
  
  // Backend
  { name: 'Node.js', category: 'backend' },
  { name: 'Express.js', category: 'backend' },
  { name: 'MongoDB', category: 'backend' },
  { name: 'MySQL', category: 'backend' },
  { name: 'REST APIs', category: 'backend' },
  { name: 'JWT Auth', category: 'backend' },
  { name: 'Python', category: 'backend' },
  
  // Cloud & DevOps
  { name: 'AWS', category: 'cloud' },
  { name: 'GCP Vertex AI', category: 'cloud' },
  { name: 'Oracle Cloud (OCI)', category: 'cloud' },
  { name: 'GitHub Actions', category: 'cloud' },
  { name: 'CI/CD', category: 'cloud' },
  { name: 'Vercel', category: 'cloud' },
  
  // AI/ML
  { name: 'OpenAI GPT', category: 'ai' },
  { name: 'PyTorch', category: 'ai' },
  { name: 'Generative AI', category: 'ai' },
  { name: 'Machine Learning', category: 'ai' },
  { name: 'Data Annotation', category: 'ai' },
]
