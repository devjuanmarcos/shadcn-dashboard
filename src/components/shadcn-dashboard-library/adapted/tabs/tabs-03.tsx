// Adapted from @shadcn-dashboard/tabs-03.
// Source: https://shadcndashboard.dev/components/tabs
// License: Free / MIT with attribution.
import { LockKeyhole, NotebookTabs, UserRoundPen, Users } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const tabs = [
  ['my-details', 'My details', NotebookTabs, 'Manage your personal account details.'],
  ['profile', 'Profile', UserRoundPen, 'Customize how others see you.'],
  ['password', 'Password', LockKeyhole, 'Keep your account secure.'],
  ['team', 'Team', Users, 'Manage your team members.'],
] as const

export default function TabsWithIconAdapted() {
  return <Tabs defaultValue="my-details" className="w-full max-w-full min-w-0 gap-4">
    <TabsList>{tabs.map(([value, name, Icon]) => <TabsTrigger key={value} value={value} className="flex items-center gap-1 px-2.5 sm:px-3"><Icon />{name}</TabsTrigger>)}</TabsList>
    {tabs.map(([value, , , content]) => <TabsContent key={value} value={value}><p className="text-sm text-muted-foreground">{content}</p></TabsContent>)}
  </Tabs>
}
