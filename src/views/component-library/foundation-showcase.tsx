import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import ButtonWithIconAdapted from '@/components/shadcn-dashboard-library/adapted/button/button-01'
import BadgeDefaultAdapted from '@/components/shadcn-dashboard-library/adapted/badge/badge-01'
import InputDefaultAdapted from '@/components/shadcn-dashboard-library/adapted/input/input-16'
import SelectRequiredAdapted from '@/components/shadcn-dashboard-library/adapted/select/select-01'
import CheckboxSizesAdapted from '@/components/shadcn-dashboard-library/adapted/checkbox/checkbox-01'
import TabsWithIconAdapted from '@/components/shadcn-dashboard-library/adapted/tabs/tabs-03'
import DialogNotificationAdapted from '@/components/shadcn-dashboard-library/adapted/dialog/dialog-01'
import PopoverAboutAdapted from '@/components/shadcn-dashboard-library/adapted/popover/popover-01'
import TooltipContentAdapted from '@/components/shadcn-dashboard-library/adapted/tooltip/tooltip-02'
import CalendarMultipleAdapted from '@/components/shadcn-dashboard-library/adapted/calendar/calendar-01'
import PaginationFloatingPillAdapted from '@/components/shadcn-dashboard-library/adapted/pagination/pagination-01'

export function FoundationShowcase() {
  return (
    <Card className="border-primary/20 shadow-none">
      <CardHeader>
        <CardTitle>Foundation adaptada</CardTitle>
        <p className="text-sm text-muted-foreground">Primeiro lote promovido para validação dentro dos primitives atuais.</p>
      </CardHeader>
      <CardContent className="grid min-w-0 gap-6 md:grid-cols-2 xl:grid-cols-2">
        <div className="min-w-0 space-y-2"><p className="text-xs font-medium text-muted-foreground">Button 01</p><ButtonWithIconAdapted /></div>
        <div className="min-w-0 space-y-2"><p className="text-xs font-medium text-muted-foreground">Badge 01</p><BadgeDefaultAdapted /></div>
        <div className="min-w-0 space-y-2"><p className="text-xs font-medium text-muted-foreground">Input 16</p><InputDefaultAdapted /></div>
        <div className="min-w-0 space-y-2"><p className="text-xs font-medium text-muted-foreground">Select 01</p><SelectRequiredAdapted /></div>
        <div className="min-w-0 space-y-2"><p className="text-xs font-medium text-muted-foreground">Checkbox 01</p><CheckboxSizesAdapted /></div>
        <div className="min-w-0 space-y-2"><p className="text-xs font-medium text-muted-foreground">Tabs 03</p><TabsWithIconAdapted /></div>
        <div className="min-w-0 space-y-2"><p className="text-xs font-medium text-muted-foreground">Dialog 01</p><DialogNotificationAdapted /></div>
        <div className="min-w-0 space-y-2"><p className="text-xs font-medium text-muted-foreground">Popover 01</p><PopoverAboutAdapted /></div>
        <div className="min-w-0 space-y-2"><p className="text-xs font-medium text-muted-foreground">Tooltip 02</p><TooltipContentAdapted /></div>
        <div className="min-w-0 space-y-2"><p className="text-xs font-medium text-muted-foreground">Calendar 01</p><CalendarMultipleAdapted /></div>
        <div className="min-w-0 space-y-2"><p className="text-xs font-medium text-muted-foreground">Pagination 01</p><PaginationFloatingPillAdapted /></div>
      </CardContent>
    </Card>
  )
}
