// Adapted from @shadcn-dashboard/button-01.
// Source: https://shadcndashboard.dev/components/button
// License: Free / MIT with attribution.
import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function ButtonWithIconAdapted() {
  return (
    <Button className="group relative h-12 w-fit overflow-hidden rounded-full p-1 ps-6 pe-14 text-sm font-medium transition-all duration-500 hover:ps-14 hover:pe-6">
      <span className="relative z-10 transition-all duration-500">Let's Collaborate</span>
      <span className="absolute right-1 flex size-10 items-center justify-center rounded-full bg-background text-foreground transition-all duration-500 group-hover:right-[calc(100%-44px)] group-hover:rotate-45">
        <ArrowUpRight size={16} />
      </span>
    </Button>
  )
}
