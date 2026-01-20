import { useState, type ReactNode } from "react"
import { 
  Check, 
  ArrowRight, 
  Zap,
  LockKeyhole,
  Loader2,
  Send
} from "lucide-react"
import { 
  getSystemByKey, 
  type SystemReadinessInfo 
} from "../../lib/systems/readiness"
import { getSystemDefinition, type SystemDefinition } from "../../lib/systems/definitions"
import type { NavigationAdapter } from "../../types/navigation"
import type { ApiAdapter } from "../../types/api"

// ============================================================================
// Color Classes
// ============================================================================

const colorClasses: Record<string, { gradient: string, shadow: string, bg: string, text: string, badge: string, button: string }> = {
  emerald: {
    gradient: "from-emerald-500 to-emerald-600",
    shadow: "shadow-emerald-500/25",
    bg: "bg-emerald-100",
    text: "text-emerald-600",
    badge: "bg-emerald-100 text-emerald-700",
    button: "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700",
  },
  red: {
    gradient: "from-red-500 to-red-600",
    shadow: "shadow-red-500/25",
    bg: "bg-red-100",
    text: "text-red-600",
    badge: "bg-red-100 text-red-700",
    button: "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700",
  },
  blue: {
    gradient: "from-blue-500 to-blue-600",
    shadow: "shadow-blue-500/25",
    bg: "bg-blue-100",
    text: "text-blue-600",
    badge: "bg-blue-100 text-blue-700",
    button: "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700",
  },
  rose: {
    gradient: "from-rose-500 to-rose-600",
    shadow: "shadow-rose-500/25",
    bg: "bg-rose-100",
    text: "text-rose-600",
    badge: "bg-rose-100 text-rose-700",
    button: "bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700",
  },
  violet: {
    gradient: "from-violet-500 to-violet-600",
    shadow: "shadow-violet-500/25",
    bg: "bg-violet-100",
    text: "text-violet-600",
    badge: "bg-violet-100 text-violet-700",
    button: "bg-gradient-to-r from-violet-500 to-violet-600 hover:from-violet-600 hover:to-violet-700",
  },
  amber: {
    gradient: "from-amber-500 to-amber-600",
    shadow: "shadow-amber-500/25",
    bg: "bg-amber-100",
    text: "text-amber-600",
    badge: "bg-amber-100 text-amber-700",
    button: "bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700",
  },
  sky: {
    gradient: "from-sky-500 to-sky-600",
    shadow: "shadow-sky-500/25",
    bg: "bg-sky-100",
    text: "text-sky-600",
    badge: "bg-sky-100 text-sky-700",
    button: "bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700",
  },
  teal: {
    gradient: "from-teal-500 to-teal-600",
    shadow: "shadow-teal-500/25",
    bg: "bg-teal-100",
    text: "text-teal-600",
    badge: "bg-teal-100 text-teal-700",
    button: "bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700",
  },
  pink: {
    gradient: "from-pink-500 to-pink-600",
    shadow: "shadow-pink-500/25",
    bg: "bg-pink-100",
    text: "text-pink-600",
    badge: "bg-pink-100 text-pink-700",
    button: "bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700",
  },
  purple: {
    gradient: "from-purple-500 to-purple-600",
    shadow: "shadow-purple-500/25",
    bg: "bg-purple-100",
    text: "text-purple-600",
    badge: "bg-purple-100 text-purple-700",
    button: "bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700",
  },
}

// Helper to extract color from systemInfo.color (e.g., "text-emerald-500" -> "emerald")
function extractColor(colorClass: string): string {
  const match = colorClass.match(/text-(\w+)-/)
  return match ? match[1] : "blue"
}

// ============================================================================
// Types
// ============================================================================

export interface SystemActivationCardProps {
  systemKey: string
  onActivate?: () => void | Promise<void>
  isActivating?: boolean
  /** Optional navigation adapter for "Coming Soon" redirect */
  navigation?: NavigationAdapter
  /** Optional API adapter for request access */
  api?: ApiAdapter
}

// ============================================================================
// System Activation Card
// ============================================================================

export function SystemActivationCard({ 
  systemKey, 
  onActivate,
  isActivating = false,
  navigation,
  api,
}: SystemActivationCardProps) {
  const systemInfo = getSystemByKey(systemKey)
  const systemDef = getSystemDefinition(systemKey)
  
  if (!systemInfo) {
    return null
  }

  // Coming soon systems get a different treatment
  if (systemInfo.readiness === "coming_soon") {
    return <ComingSoonCard systemInfo={systemInfo} systemDef={systemDef} navigation={navigation} api={api} />
  }

  const Icon = systemInfo.icon
  const colorKey = extractColor(systemInfo.color)
  const colors = colorClasses[colorKey] || colorClasses.blue
  const features = systemDef?.features?.slice(0, 4) || []
  const capabilities = systemDef?.capabilities || []

  return (
    <div className="flex-1 overflow-auto bg-slate-50">
      <div className="py-8 flex min-h-full">
        <div className="max-w-2xl w-full m-auto px-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${colors.gradient} mb-3 shadow-lg ${colors.shadow}`}>
              <Icon className="w-8 h-8 text-white" />
            </div>
            <div className="mb-4">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${colors.badge} text-xs font-medium`}>
                <Zap className="w-3 h-3" />
                Ready to Activate
              </span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">
              {systemInfo.name}
            </h1>
            <p className="text-slate-600 max-w-md mx-auto">
              {systemDef?.description || systemInfo.description}
            </p>
          </div>

        {/* Features */}
        {features.length > 0 && (
          <div className="grid grid-cols-2 gap-4 mb-8">
            {features.map((feature, i) => (
              <div
                key={i}
                className="flex gap-3 p-4 rounded-xl bg-white border border-slate-200 hover:shadow-sm transition-all"
              >
                <div className={`w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center shrink-0`}>
                  <Icon className={`w-5 h-5 ${colors.text}`} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900">{feature.title}</p>
                  <p className="text-xs text-slate-500 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Capabilities */}
        {capabilities.length > 0 && (
          <div className="mb-8">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3 text-center">
              Key Capabilities
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {capabilities.map((capability, i) => (
                <span
                  key={i}
                  className="inline-flex items-center px-3 py-1.5 text-xs bg-slate-100 text-slate-600 rounded-full font-medium"
                >
                  {capability}
                </span>
              ))}
            </div>
          </div>
        )}

          {/* CTA */}
          <div className="text-center">
            <button
              onClick={onActivate}
              disabled={isActivating}
              className={`inline-flex items-center justify-center gap-2 px-6 py-3 ${colors.button} text-white font-medium rounded-xl shadow-lg ${colors.shadow} transition-all disabled:opacity-70 disabled:cursor-not-allowed`}
            >
              {isActivating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Activating...</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  <span>Activate {systemInfo.name}</span>
                </>
              )}
            </button>
            <p className="text-xs text-slate-400 mt-2">
              Takes less than 30 seconds
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

// ============================================================================
// Coming Soon Card
// ============================================================================

interface ComingSoonCardProps {
  systemInfo: SystemReadinessInfo
  systemDef: SystemDefinition | null
  navigation?: NavigationAdapter
  api?: ApiAdapter
}

function ComingSoonCard({ systemInfo, systemDef, navigation, api }: ComingSoonCardProps) {
  const [isRequesting, setIsRequesting] = useState(false)
  const [requested, setRequested] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState("")

  const Icon = systemInfo.icon
  const colorKey = extractColor(systemInfo.color)
  const colors = colorClasses[colorKey] || colorClasses.blue
  const features = systemDef?.features?.slice(0, 4) || []
  const capabilities = systemDef?.capabilities || []

  const handleRequestAccess = async () => {
    if (!api) {
      setError("Request access is not available")
      return
    }

    setIsRequesting(true)
    setError(null)
    
    try {
      const result = await api.post('/api/systems/request-access', {
        systemKey: systemInfo.key,
        systemTitle: systemInfo.name,
        message: message.trim() || undefined,
      })

      if (result.error) {
        throw new Error(result.error.message || 'Failed to submit request')
      }

      setRequested(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit request')
    } finally {
      setIsRequesting(false)
    }
  }

  const handleBackToDashboard = () => {
    if (navigation) {
      navigation.push("/")
    }
  }

  if (requested) {
    return (
      <div className="flex-1 overflow-auto bg-slate-50">
        <div className="py-8 flex min-h-full">
          <div className="max-w-md w-full text-center m-auto px-8">
            <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${colors.gradient} mb-4 shadow-lg ${colors.shadow}`}>
              <Check className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">
              Request Submitted!
            </h1>
            <p className="text-slate-600 mb-6">
              We've received your request for access to <strong>{systemInfo.name}</strong>. 
              We'll notify you when it's ready for your organization.
            </p>
            {navigation && (
              <button
                onClick={handleBackToDashboard}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors"
              >
                Back to Dashboard
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-auto bg-slate-50">
      <div className="py-8 flex min-h-full">
        <div className="max-w-2xl w-full m-auto px-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${colors.gradient} mb-3 shadow-lg ${colors.shadow}`}>
              <Icon className="w-8 h-8 text-white" />
            </div>
            <div className="mb-4">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${colors.badge} text-xs font-medium`}>
                <LockKeyhole className="w-3 h-3" />
                Coming Soon
              </span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">
              {systemInfo.name}
            </h1>
            <p className="text-sm text-slate-500 mb-3">
              This system is not currently available for your account
            </p>
            <p className="text-slate-600 max-w-md mx-auto">
              {systemDef?.description || systemInfo.description}
            </p>
          </div>

        {/* Features */}
        {features.length > 0 && (
          <div className="grid grid-cols-2 gap-4 mb-8">
            {features.map((feature, i) => (
              <div
                key={i}
                className="flex gap-3 p-4 rounded-xl bg-white border border-slate-200 hover:shadow-sm transition-all"
              >
                <div className={`w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center shrink-0`}>
                  <Icon className={`w-5 h-5 ${colors.text}`} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900">{feature.title}</p>
                  <p className="text-xs text-slate-500 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Capabilities */}
        {capabilities.length > 0 && (
          <div className="mb-8">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3 text-center">
              Key Capabilities
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {capabilities.map((capability, i) => (
                <span
                  key={i}
                  className="inline-flex items-center px-3 py-1.5 text-xs bg-slate-100 text-slate-600 rounded-full font-medium"
                >
                  {capability}
                </span>
              ))}
            </div>
          </div>
        )}

          {/* Message Input */}
          {api && (
            <>
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2 text-center">
                  Why do you need access? (optional)
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={`Tell us how you plan to use ${systemInfo.name}...`}
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-slate-400 resize-none"
                />
              </div>

              {/* Error */}
              {error && (
                <div className="mb-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-center">
                  <p className="text-sm text-rose-600">{error}</p>
                </div>
              )}

              {/* CTA */}
              <div className="text-center">
                <button
                  onClick={handleRequestAccess}
                  disabled={isRequesting}
                  className={`inline-flex items-center justify-center gap-2 px-6 py-3 ${colors.button} text-white font-medium rounded-xl shadow-lg ${colors.shadow} transition-all disabled:opacity-70 disabled:cursor-not-allowed`}
                >
                  {isRequesting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Request Access</span>
                    </>
                  )}
                </button>
                <p className="text-xs text-slate-400 mt-2">
                  Your request will be reviewed and you'll be notified when access is granted
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

// ============================================================================
// Compact Activation Banner (for inline use)
// ============================================================================

export interface SystemActivationBannerProps {
  systemKey: string
  onActivate?: () => void | Promise<void>
  isActivating?: boolean
  /** Custom button component */
  ButtonComponent?: React.ComponentType<{
    onClick?: () => void
    disabled?: boolean
    className?: string
    children: ReactNode
  }>
}

export function SystemActivationBanner({ 
  systemKey, 
  onActivate,
  isActivating = false,
  ButtonComponent,
}: SystemActivationBannerProps) {
  const systemInfo = getSystemByKey(systemKey)
  
  if (!systemInfo) return null

  const Icon = systemInfo.icon
  const colorKey = extractColor(systemInfo.color)
  const colors = colorClasses[colorKey] || colorClasses.blue
  const isComingSoon = systemInfo.readiness === "coming_soon"

  const Button = ButtonComponent || DefaultBannerButton

  return (
    <div className={`p-6 rounded-2xl border ${isComingSoon ? 'bg-slate-50 border-slate-200' : `${colors.bg} border-slate-200`}`}>
      <div className="flex items-center gap-6">
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 bg-gradient-to-br ${colors.gradient}`}>
          <Icon className="w-7 h-7 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-slate-900">
              {systemInfo.name}
            </h3>
            {isComingSoon && (
              <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-200 text-slate-600">
                Coming Soon
              </span>
            )}
          </div>
          <p className="text-sm text-slate-500">
            {systemInfo.description}
          </p>
        </div>
        {!isComingSoon && (
          <Button
            onClick={onActivate}
            disabled={isActivating}
            className={`shrink-0 ${colors.button} text-white px-4 py-2 rounded-lg font-medium inline-flex items-center gap-2`}
          >
            {isActivating ? "Activating..." : "Activate"}
            <ArrowRight className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  )
}

function DefaultBannerButton({
  onClick,
  disabled,
  className,
  children,
}: {
  onClick?: () => void
  disabled?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={className}
    >
      {children}
    </button>
  )
}
