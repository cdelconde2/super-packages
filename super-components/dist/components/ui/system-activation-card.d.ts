import { type ReactNode } from "react";
import type { NavigationAdapter } from "../../types/navigation";
import type { ApiAdapter } from "../../types/api";
export interface SystemActivationCardProps {
    systemKey: string;
    onActivate?: () => void | Promise<void>;
    isActivating?: boolean;
    /** Optional navigation adapter for "Coming Soon" redirect */
    navigation?: NavigationAdapter;
    /** Optional API adapter for request access */
    api?: ApiAdapter;
}
export declare function SystemActivationCard({ systemKey, onActivate, isActivating, navigation, api, }: SystemActivationCardProps): import("react/jsx-runtime").JSX.Element | null;
export interface SystemActivationBannerProps {
    systemKey: string;
    onActivate?: () => void | Promise<void>;
    isActivating?: boolean;
    /** Custom button component */
    ButtonComponent?: React.ComponentType<{
        onClick?: () => void;
        disabled?: boolean;
        className?: string;
        children: ReactNode;
    }>;
}
export declare function SystemActivationBanner({ systemKey, onActivate, isActivating, ButtonComponent, }: SystemActivationBannerProps): import("react/jsx-runtime").JSX.Element | null;
//# sourceMappingURL=system-activation-card.d.ts.map