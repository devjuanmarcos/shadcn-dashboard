// Adapted from @shadcn-dashboard/checkbox-01.
// Source: https://shadcndashboard.dev/components/checkbox
// License: Free / MIT with attribution.
import { Checkbox } from '@/components/ui/checkbox'

export default function CheckboxSizesAdapted() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox defaultChecked aria-label="Size default" />
      <Checkbox className="size-5" defaultChecked aria-label="Size small" />
      <Checkbox className="size-6" defaultChecked aria-label="Size large" />
    </div>
  )
}
