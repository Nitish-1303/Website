import { LandingAccordionItem } from '@/components/ui/interactive-image-accordion'
import {
  MouseTrackerProvider,
  Pointer,
  PointerFollower,
} from '@/components/ui/cursor'
import { MousePointer2 } from 'lucide-react'

export function ReadyToWork() {
  return (
    <section id="ready-to-work" className="relative">
      <MouseTrackerProvider>
        <Pointer>
          <MousePointer2
            className="fill-blue-500 stroke-white/10"
            size={30}
          />
        </Pointer>
        <PointerFollower align="bottom-right">
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white border border-white/10 text-xs px-3 py-1 rounded-md shadow-lg">
            Let's Work Together! 🚀
          </div>
        </PointerFollower>
        <LandingAccordionItem />
      </MouseTrackerProvider>
    </section>
  )
}
