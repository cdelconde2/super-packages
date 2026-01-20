import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function LoadingState({ message = "Loading..." }) {
    return (_jsxs("div", { className: "flex flex-col items-center justify-center py-16 px-6 text-center", children: [_jsx("div", { className: "w-8 h-8 border-2 border-muted border-t-primary rounded-full animate-spin mb-4" }), _jsx("p", { className: "text-sm text-muted-foreground", children: message })] }));
}
//# sourceMappingURL=loading-state.js.map