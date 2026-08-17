// Adapted from @shadcn-dashboard/input-16.
// Source: https://shadcndashboard.dev/components/input
// License: Free / MIT with attribution.
import { Input } from '@/components/ui/input'

export default function InputDefaultAdapted() {
  return (
    <div className="w-full max-w-sm">
      <Input type="email" placeholder="example@shadcndashboard.com" />
    </div>
  )
}
