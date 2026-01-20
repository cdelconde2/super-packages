import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Plus, Sparkles } from 'lucide-react';
import { cn } from '../../lib/utils';
import { getIcon } from '../../lib/views/icons';
import { getSystemByKey } from '../../lib/systems/readiness';
export function EmptyState({ icon, title, description, action, secondaryAction, className, size = "default", ButtonComponent, }) {
    // Resolve icon - can be IconName string or actual Lucide component
    const IconComponent = icon
        ? typeof icon === "string"
            ? getIcon(icon)
            : icon
        : null;
    // Resolve action icon
    const ActionIcon = action?.icon
        ? typeof action.icon === "string"
            ? getIcon(action.icon)
            : action.icon
        : null;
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
    };
    const sizes = sizeClasses[size];
    const Button = ButtonComponent || DefaultButton;
    return (_jsxs("div", { className: cn("flex flex-col items-center justify-center text-center", sizes.container, className), children: [IconComponent && (_jsx("div", { className: cn("flex items-center justify-center rounded-full bg-muted mb-4", sizes.iconWrapper), children: _jsx(IconComponent, { className: cn("text-muted-foreground", sizes.icon) }) })), _jsx("h3", { className: cn("font-semibold text-foreground", sizes.title), children: title }), description && (_jsx("p", { className: cn("mt-2 text-muted-foreground max-w-md", sizes.description), children: description })), (action || secondaryAction) && (_jsxs("div", { className: "mt-6 flex items-center gap-3", children: [action && (_jsxs(Button, { onClick: action.onClick, variant: action.variant || "default", children: [ActionIcon && _jsx(ActionIcon, { className: "w-4 h-4" }), action.label] })), secondaryAction && (_jsx(Button, { variant: "ghost", onClick: secondaryAction.onClick, children: secondaryAction.label }))] }))] }));
}
// Default button component for when no custom button is provided
function DefaultButton({ onClick, variant = "default", className, children, }) {
    const variantClasses = {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
    };
    return (_jsx("button", { onClick: onClick, className: cn("inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium px-4 py-2 transition-colors", variantClasses[variant] || variantClasses.default, className), children: children }));
}
// Color classes for different systems
const systemColors = {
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
};
export function NoEntitiesState({ entityName, entityNamePlural, onAdd, systemKey, description, }) {
    const colors = systemColors[systemKey || "default"] || systemColors.default;
    const systemInfo = systemKey ? getSystemByKey(systemKey) : null;
    const SystemIcon = systemInfo?.icon;
    return (_jsx("div", { className: "flex-1 overflow-auto bg-slate-50", children: _jsx("div", { className: "flex items-center justify-center min-h-full p-6", children: _jsxs("div", { className: "text-center max-w-md", children: [_jsx("div", { className: "flex justify-center mb-6", children: _jsxs("button", { onClick: onAdd, className: cn("w-44 h-44 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center transition-all duration-200 group", colors.border, colors.borderHover, colors.bgHover), children: [_jsx("div", { className: cn("w-14 h-14 rounded-xl flex items-center justify-center mb-4", colors.bg), children: SystemIcon ? (_jsx(SystemIcon, { className: cn("h-7 w-7", colors.text) })) : (_jsx(Plus, { className: cn("h-7 w-7", colors.text) })) }), _jsxs("span", { className: cn("inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-white transition-colors", colors.button, colors.buttonHover), children: [_jsx(Plus, { className: "w-4 h-4" }), "Add ", entityName] })] }) }), _jsxs("div", { className: "mb-4", children: [_jsxs("h3", { className: "text-lg font-semibold text-slate-900 mb-2", children: ["No ", entityNamePlural.toLowerCase(), " yet"] }), _jsx("p", { className: "text-sm text-slate-500 leading-relaxed", children: description || `Get started by creating your first ${entityName.toLowerCase()}.` })] }), _jsx("div", { className: "p-3 rounded-xl bg-violet-50 border border-violet-100", children: _jsxs("div", { className: "flex items-center gap-2 text-sm", children: [_jsx(Sparkles, { className: "w-4 h-4 text-violet-500 shrink-0" }), _jsxs("span", { className: "text-violet-700", children: [_jsx("span", { className: "font-medium", children: "Tip:" }), " You can also ask the AI assistant to create a ", entityName.toLowerCase(), " for you"] })] }) })] }) }) }));
}
//# sourceMappingURL=empty-state.js.map