import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import RadioCards from '@/components/shadcn-dashboard-library/adapted/radio-group/radio-group-03'
import ComboboxDemo from '@/components/shadcn-dashboard-library/adapted/combobox/combobox-01'
import DatePickerDemo from '@/components/shadcn-dashboard-library/adapted/date-picker/date-picker-01'
import InputMaskDemo from '@/components/shadcn-dashboard-library/adapted/input-mask/input-mask-01'
import InputOtpDemo from '@/components/shadcn-dashboard-library/adapted/input-otp/input-otp-01'
import FileUploadDemo from '@/components/shadcn-dashboard-library/adapted/file-upload/file-upload-01'

export function FormShowcase() {
  return (
    <Card className="border-primary/20 shadow-none">
      <CardHeader>
        <CardTitle>Formulários e entrada de dados</CardTitle>
        <p className="text-sm text-muted-foreground">Variantes oficiais para seleção, datas, máscaras, OTP e upload com estados interativos.</p>
      </CardHeader>
      <CardContent className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {[
          ['Radio Group 03', <RadioCards key="radio" />],
          ['Combobox 01', <ComboboxDemo key="combobox" />],
          ['Date Picker 01', <DatePickerDemo key="date-picker" />],
          ['Input Mask 01', <InputMaskDemo key="input-mask" />],
          ['Input OTP 01', <InputOtpDemo key="input-otp" />],
          ['File Upload 01', <FileUploadDemo key="file-upload" />],
        ].map(([name, component]) => (
          <div key={name as string} className="min-w-0 space-y-2 overflow-hidden rounded-lg border border-border/60 p-3">
            <p className="text-xs font-medium text-muted-foreground">{name}</p>
            {component}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
