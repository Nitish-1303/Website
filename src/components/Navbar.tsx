import { Home, User, Briefcase, FolderGit2, Mail } from 'lucide-react'
import { NavBar } from '@/components/ui/tubelight-navbar'

export function Navbar() {
  const navItems = [
    { name: 'Home', url: '#home', icon: Home },
    { name: 'About', url: '#about', icon: User },
    { name: 'Experience', url: '#experience', icon: Briefcase },
    { name: 'Projects', url: '#projects', icon: FolderGit2 },
    { name: 'Contact', url: '#contact', icon: Mail },
  ]

  return <NavBar items={navItems} />
}
