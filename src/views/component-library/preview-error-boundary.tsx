import { Component, type ReactNode } from 'react'

interface PreviewErrorBoundaryProps {
  id: string
  children: ReactNode
}

interface PreviewErrorBoundaryState {
  error: Error | null
}

export class PreviewErrorBoundary extends Component<PreviewErrorBoundaryProps, PreviewErrorBoundaryState> {
  state: PreviewErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): PreviewErrorBoundaryState {
    return { error }
  }

  render() {
    if (!this.state.error) return this.props.children

    return (
      <div
        data-testid={`preview-error-${this.props.id}`}
        className="w-full rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-xs text-destructive"
      >
        <p className="font-medium">Falha ao renderizar</p>
        <p className="mt-1 text-destructive/80">{this.state.error.message}</p>
      </div>
    )
  }
}
