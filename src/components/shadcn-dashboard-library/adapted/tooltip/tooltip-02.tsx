// Adapted from @shadcn-dashboard/tooltip-02.
// Source: https://shadcndashboard.dev/components/tooltip
// License: Free / MIT with attribution.
import { InfoIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

export default function TooltipContentAdapted() {
  return <Tooltip><TooltipTrigger render={<Button variant="outline" />}>Content Tooltip</TooltipTrigger><TooltipContent className="max-w-64 py-3 text-pretty"><div className="space-y-1"><div className="flex items-center gap-2"><InfoIcon className="size-4" /><span className="text-sm font-medium">Design for Everyone</span></div><span className="text-background/80">Use tooltips as helpful guidance, not as a dependency.</span></div></TooltipContent></Tooltip>
}
