import { EmptyState } from './empty-state'

export interface ErrorStateProps {
  title?: string
  description?: string
  onRetry?: () => void
}

export function ErrorState({
  title = "Something went wrong",
  description,
  onRetry,
}: ErrorStateProps) {
  return (
    <EmptyState
      icon="AlertCircle"
      title={title}
      description={description || "An unexpected error occurred. Please try again."}
      action={
        onRetry
          ? {
              label: "Try Again",
              onClick: onRetry,
              variant: "outline",
            }
          : undefined
      }
    />
  )
}
