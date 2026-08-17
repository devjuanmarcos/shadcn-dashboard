import { isValidElement, type ReactNode } from 'react'

export function inferNativeButton(
  children: ReactNode,
  render?: unknown,
  nativeButton?: boolean,
) {
  if (typeof nativeButton === 'boolean') return nativeButton
  if (render) return true
  return !isValidElement(children)
}

export function resolveTriggerRender<T>(children: ReactNode, render?: T) {
  if (render) return { render, children: undefined as ReactNode }
  if (isValidElement(children)) return { render: children as T, children: undefined as ReactNode }
  return { render: undefined, children }
}
