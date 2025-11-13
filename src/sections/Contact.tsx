import { ContactHighlighter } from '@/components/ui/contact-highlighter'
import {
  MouseTrackerProvider,
  Pointer,
  PointerFollower,
} from '@/components/ui/cursor'
import { Mail } from 'lucide-react'

export function Contact() {
  return (
    <section id="contact" className="py-20 relative">
      <MouseTrackerProvider>
        <Pointer>
          <Mail className="fill-violet-500 stroke-white/10" size={30} />
        </Pointer>
        <PointerFollower align="bottom-right">
          <div className="bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white border border-white/10 text-xs px-3 py-1 rounded-md shadow-lg">
            Get In Touch 📧
          </div>
        </PointerFollower>
        <ContactHighlighter />
      </MouseTrackerProvider>
    </section>
  )
}
