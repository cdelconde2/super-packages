import type { ReactNode } from 'react'
import { Plus, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '../../lib/utils'
import type { IconName } from '../../lib/views/types'
import { getIcon } from '../../lib/views/icons'
import { getSystemByKey } from '../../lib/systems/readiness'

interface EmptyStateProps {
  icon?: IconName | LucideIcon
  title: string
  description?: string
  action?: {
    label: string
    onClick: () => void
    icon?: IconName | LucideIcon
    variant?: "default" | "outline" | "secondary"
  }
  secondaryAction?: {
    label: string
    onClick: () => void
  }
  className?: string
  size?: "sm" | "default" | "lg"
  /** Custom button component to use (to allow shadcn/ui Button) */
  ButtonComponent?: React.ComponentType<{
    onClick: () => void
    variant?: string
    className?: string
    children: ReactNode
  }>
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  secondaryAction,
  className,
  size = "default",
  ButtonComponent,
}: EmptyStateProps) {
  // Resolve icon - can be IconName string or actual Lucide component
  const IconComponent = icon
    ? typeof icon === "string"
      ? getIcon(icon as IconName)
      : icon
    : null

  // Resolve action icon
  const ActionIcon = action?.icon
    ? typeof action.icon === "string"
      ? getIcon(action.icon as IconName)
      : action.icon
    : null

  const sizeClasses = {
    sm: {
      container: "py-8 px-4",
      iconWrapper: "w-12 h-12",
      icon: "w-6 h-6",
      title: "text-base",
      description: "text-sm",
    },
    default: {
      container: "py-16 px-6",
      iconWrapper: "w-16 h-16",
      icon: "w-8 h-8",
      title: "text-lg",
      description: "text-sm",
    },
    lg: {
      container: "py-24 px-8",
      iconWrapper: "w-20 h-20",
      icon: "w-10 h-10",
      title: "text-xl",
      description: "text-base",
    },
  }

  const sizes = sizeClasses[size]

  const Button = ButtonComponent || DefaultButton

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center",
        sizes.container,
        className
      )}
    >
      {IconComponent && (
        <div
          className={cn(
            "flex items-center justify-center rounded-full bg-muted mb-4",
            sizes.iconWrapper
          )}
        >
          <IconComponent
            className={cn("text-muted-foreground", sizes.icon)}
          />
        </div>
      )}
      <h3 className={cn("font-semibold text-foreground", sizes.title)}>
        {title}
      </h3>
      {description && (
        <p
          className={cn(
            "mt-2 text-muted-foreground max-w-md",
            sizes.description
          )}
        >
          {description}
        </p>
      )}
      {(action || secondaryAction) && (
        <div className="mt-6 flex items-center gap-3">
          {action && (
            <Button
              onClick={action.onClick}
              variant={action.variant || "default"}
            >
              {ActionIcon && <ActionIcon className="w-4 h-4" />}
              {action.label}
            </Button>
          )}
          {secondaryAction && (
            <Button variant="ghost" onClick={secondaryAction.onClick}>
              {secondaryAction.label}
            </Button>
          )}
        </div>
      )}
    </div>
  )
}

// Default button component for when no custom button is provided
function DefaultButton({
  onClick,
  variant = "default",
  className,
  children,
}: {
  onClick: () => void
  variant?: string
  className?: string
  children: ReactNode
}) {
  const variantClasses = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90",
    outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    ghost: "hover:bg-accent hover:text-accent-foreground",
  }

  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium px-4 py-2 transition-colors",
        variantClasses[variant as keyof typeof variantClasses] || variantClasses.default,
        className
      )}
    >
      {children}
    </button>
  )
}

// Color classes for different systems
const systemColors: Record<string, { 
  bg: string
  bgHover: string
  border: string
  borderHover: string
  text: string
  button: string
  buttonHover: string
}> = {
  // Team (blue)
  projects: { bg: "bg-blue-50", bgHover: "hover:bg-blue-100/50", border: "border-blue-200", borderHover: "hover:border-blue-300", text: "text-blue-400", button: "bg-blue-600", buttonHover: "hover:bg-blue-700" },
  files: { bg: "bg-blue-50", bgHover: "hover:bg-blue-100/50", border: "border-blue-200", borderHover: "hover:border-blue-300", text: "text-blue-400", button: "bg-blue-600", buttonHover: "hover:bg-blue-700" },
  // Marketing (rose)
  brand: { bg: "bg-rose-50", bgHover: "hover:bg-rose-100/50", border: "border-rose-200", borderHover: "hover:border-rose-300", text: "text-rose-400", button: "bg-rose-600", buttonHover: "hover:bg-rose-700" },
  content: { bg: "bg-rose-50", bgHover: "hover:bg-rose-100/50", border: "border-rose-200", borderHover: "hover:border-rose-300", text: "text-rose-400", button: "bg-rose-600", buttonHover: "hover:bg-rose-700" },
  website: { bg: "bg-rose-50", bgHover: "hover:bg-rose-100/50", border: "border-rose-200", borderHover: "hover:border-rose-300", text: "text-rose-400", button: "bg-rose-600", buttonHover: "hover:bg-rose-700" },
  post: { bg: "bg-rose-50", bgHover: "hover:bg-rose-100/50", border: "border-rose-200", borderHover: "hover:border-rose-300", text: "text-rose-400", button: "bg-rose-600", buttonHover: "hover:bg-rose-700" },
  // Sales (emerald)
  crm: { bg: "bg-emerald-50", bgHover: "hover:bg-emerald-100/50", border: "border-emerald-200", borderHover: "hover:border-emerald-300", text: "text-emerald-400", button: "bg-emerald-600", buttonHover: "hover:bg-emerald-700" },
  contact: { bg: "bg-emerald-50", bgHover: "hover:bg-emerald-100/50", border: "border-emerald-200", borderHover: "hover:border-emerald-300", text: "text-emerald-400", button: "bg-emerald-600", buttonHover: "hover:bg-emerald-700" },
  // Tools (sky)
  importer: { bg: "bg-sky-50", bgHover: "hover:bg-sky-100/50", border: "border-sky-200", borderHover: "hover:border-sky-300", text: "text-sky-400", button: "bg-sky-600", buttonHover: "hover:bg-sky-700" },
  // Default (slate)
  default: { bg: "bg-slate-50", bgHover: "hover:bg-slate-100/50", border: "border-slate-200", borderHover: "hover:border-slate-300", text: "text-slate-400", button: "bg-slate-600", buttonHover: "hover:bg-slate-700" },
}

export interface NoEntitiesStateProps {
  entityName: string
  entityNamePlural: string
  onAdd: () => void
  systemKey?: string
  description?: string
}

export function NoEntitiesState({
  entityName,
  entityNamePlural,
  onAdd,
  systemKey,
  description,
}: NoEntitiesStateProps) {
  const colors = systemColors[systemKey || "default"] || systemColors.default
  const systemInfo = systemKey ? getSystemByKey(systemKey) : null
  const SystemIcon = systemInfo?.icon

  return (
    <div className="flex-1 overflow-auto bg-slate-50">
      <div className="flex items-center justify-center min-h-full p-6">
        <div className="text-center max-w-md">
        {/* Visual add button inside dashed square */}
        <div className="flex justify-center mb-6">
          <button 
            onClick={onAdd}
            className={cn(
              "w-44 h-44 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center transition-all duration-200 group",
              colors.border,
              colors.borderHover,
              colors.bgHover
            )}
          >
            <div className={cn("w-14 h-14 rounded-xl flex items-center justify-center mb-4", colors.bg)}>
              {SystemIcon ? (
                <SystemIcon className={cn("h-7 w-7", colors.text)} />
              ) : (
                <Plus className={cn("h-7 w-7", colors.text)} />
              )}
            </div>
            <span className={cn(
              "inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-white transition-colors",
              colors.button,
              colors.buttonHover
            )}>
              <Plus className="w-4 h-4" />
              Add {entityName}
            </span>
          </button>
        </div>

        {/* Text content */}
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-slate-900 mb-2">
            No {entityNamePlural.toLowerCase()} yet
          </h3>
          <p className="text-sm text-slate-500 leading-relaxed">
            {description || `Get started by creating your first ${entityName.toLowerCase()}.`}
          </p>
        </div>

          {/* AI Tip */}
          <div className="p-3 rounded-xl bg-violet-50 border border-violet-100">
            <div className="flex items-center gap-2 text-sm">
              <Sparkles className="w-4 h-4 text-violet-500 shrink-0" />
              <span className="text-violet-700">
                <span className="font-medium">Tip:</span> You can also ask the AI assistant to create a {entityName.toLowerCase()} for you
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
