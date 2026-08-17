// Adapted from @shadcn-dashboard/popover-01.
// Source: https://shadcndashboard.dev/components/popover
// License: Free / MIT with attribution.
import { InfoIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

export default function PopoverAboutAdapted() {
  return <Popover>
    <PopoverTrigger render={<Button variant="outline" size="icon" />}><InfoIcon /><span className="sr-only">About Shadcn Dashboard</span></PopoverTrigger>
    <PopoverContent className="w-80"><div className="grid gap-4"><div className="space-y-1.5 text-center"><div className="text-lg font-semibold">About Shadcn Dashboard</div><p className="text-sm text-muted-foreground">A library of crafted, registry-ready UI components built on shadcn/ui.</p></div><Button size="sm">Learn More</Button></div></PopoverContent>
  </Popover>
}
