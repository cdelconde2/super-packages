import { jsx as _jsx } from "react/jsx-runtime";
import { EmptyState } from './empty-state';
export function ErrorState({ title = "Something went wrong", description, onRetry, }) {
    return (_jsx(EmptyState, { icon: "AlertCircle", title: title, description: description || "An unexpected error occurred. Please try again.", action: onRetry
            ? {
                label: "Try Again",
                onClick: onRetry,
                variant: "outline",
            }
            : undefined }));
}
//# sourceMappingURL=error-state.js.map