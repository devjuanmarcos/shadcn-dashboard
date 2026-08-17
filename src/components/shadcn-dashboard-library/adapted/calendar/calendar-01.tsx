// Adapted from @shadcn-dashboard/calendar-01.
// Source: https://shadcndashboard.dev/components/calendar
// License: Free / MIT with attribution.
import { useState } from 'react'
import { Calendar } from '@/components/ui/calendar'

const now = new Date()
const selectedDates = [new Date(now.getFullYear(), now.getMonth(), 5), new Date(now.getFullYear(), now.getMonth(), 14), new Date(now.getFullYear(), now.getMonth(), 22)]

export default function CalendarMultipleAdapted() {
  const [dates, setDates] = useState<Date[] | undefined>(selectedDates)
  return <div className="flex items-center justify-center px-4"><Calendar className="rounded-md border" mode="multiple" onSelect={setDates} selected={dates} /></div>
}
