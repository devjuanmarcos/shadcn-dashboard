import { useId, useMemo, useState, type ReactNode } from 'react'
import { CheckIcon, ChevronsUpDownIcon, XIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'

export type Option = {
  value: string
  label: string
  disable?: boolean
  fixed?: boolean
}

interface MultipleSelectorProps {
  defaultOptions?: Option[]
  options?: Option[]
  placeholder?: string
  emptyIndicator?: ReactNode
  className?: string
  commandProps?: { label?: string }
  value?: Option[]
  onChange?: (options: Option[]) => void
}

function MultipleSelector({
  defaultOptions = [],
  options,
  placeholder = 'Select options',
  emptyIndicator,
  className,
  commandProps,
  value,
  onChange,
}: MultipleSelectorProps) {
  const inputId = useId()
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<Option[]>(value ?? [])
  const available = options ?? defaultOptions
  const selectedValues = useMemo(() => new Set(selected.map((option) => option.value)), [selected])

  const updateSelected = (next: Option[]) => {
    setSelected(next)
    onChange?.(next)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="outline"
            role="combobox"
            aria-expanded={open}
            aria-label={commandProps?.label ?? placeholder}
            className={cn('h-auto min-h-9 w-full justify-between px-2 py-1', className)}
          >
            <span className="flex flex-1 flex-wrap gap-1 text-left">
              {selected.length === 0 ? <span className="text-muted-foreground">{placeholder}</span> : null}
              {selected.map((option) => (
                <Badge key={option.value} variant="secondary" className="gap-1">
                  {option.label}
                  <span
                    role="button"
                    tabIndex={0}
                    className="rounded-full p-0.5 hover:bg-muted"
                    onClick={(event) => {
                      event.preventDefault()
                      event.stopPropagation()
                      updateSelected(selected.filter((item) => item.value !== option.value))
                    }}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        updateSelected(selected.filter((item) => item.value !== option.value))
                      }
                    }}
                  >
                    <XIcon className="size-3" />
                  </span>
                </Badge>
              ))}
            </span>
            <ChevronsUpDownIcon className="size-4 shrink-0 opacity-50" />
          </Button>
        }
      />
      <PopoverContent className="min-w-64 p-0" align="start">
        <Command aria-label={commandProps?.label ?? placeholder}>
          <CommandInput id={inputId} placeholder={placeholder} />
          <CommandList>
            <CommandEmpty>{emptyIndicator ?? 'No results found'}</CommandEmpty>
            <CommandGroup>
              {available.map((option) => {
                const isSelected = selectedValues.has(option.value)
                return (
                  <CommandItem
                    key={option.value}
                    value={option.label}
                    disabled={option.disable}
                    onSelect={() => {
                      if (option.disable) return
                      updateSelected(
                        isSelected
                          ? selected.filter((item) => item.value !== option.value)
                          : [...selected, option],
                      )
                    }}
                  >
                    <CheckIcon className={cn('size-4', isSelected ? 'opacity-100' : 'opacity-0')} />
                    {option.label}
                  </CommandItem>
                )
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

export { MultipleSelector }
export default MultipleSelector
