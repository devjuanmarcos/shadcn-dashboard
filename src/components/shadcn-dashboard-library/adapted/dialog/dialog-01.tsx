// Adapted from @shadcn-dashboard/dialog-01.
// Source: https://shadcndashboard.dev/components/dialog
// License: Free / MIT with attribution.
import { BellIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

export default function DialogNotificationAdapted() {
  return <Dialog>
    <DialogTrigger render={<Button variant="outline" />}>Open Notification</DialogTrigger>
    <DialogContent className="duration-300 data-[state=open]:slide-in-from-top-8 data-[state=closed]:slide-out-to-top-8" showCloseButton={false}>
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary"><BellIcon size={20} /></div>
        <DialogHeader className="items-center"><DialogTitle>New Notification</DialogTitle><DialogDescription>You have 3 unread messages from your team.</DialogDescription></DialogHeader>
        <div className="flex w-full gap-2"><DialogClose render={<Button variant="outline" className="flex-1" />}>Dismiss</DialogClose><DialogClose render={<Button className="flex-1" />}>View Messages</DialogClose></div>
      </div>
    </DialogContent>
  </Dialog>
}
