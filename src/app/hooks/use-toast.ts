import { toast as sonnerToast, type ExternalToast } from 'sonner'
import type { ReactNode } from 'react'

type ToastOptions = ExternalToast & {
  description?: ReactNode
}

export function toast(title: string, options?: ToastOptions) {
  return sonnerToast(title, options)
}

export function useToast() {
  return { toast }
}
