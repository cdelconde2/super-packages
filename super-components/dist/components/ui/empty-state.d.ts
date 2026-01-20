import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import type { IconName } from '../../lib/views/types';
interface EmptyStateProps {
    icon?: IconName | LucideIcon;
    title: string;
    description?: string;
    action?: {
        label: string;
        onClick: () => void;
        icon?: IconName | LucideIcon;
        variant?: "default" | "outline" | "secondary";
    };
    secondaryAction?: {
        label: string;
        onClick: () => void;
    };
    className?: string;
    size?: "sm" | "default" | "lg";
    /** Custom button component to use (to allow shadcn/ui Button) */
    ButtonComponent?: React.ComponentType<{
        onClick: () => void;
        variant?: string;
        className?: string;
        children: ReactNode;
    }>;
}
export declare function EmptyState({ icon, title, description, action, secondaryAction, className, size, ButtonComponent, }: EmptyStateProps): import("react/jsx-runtime").JSX.Element;
export interface NoEntitiesStateProps {
    entityName: string;
    entityNamePlural: string;
    onAdd: () => void;
    systemKey?: string;
    description?: string;
}
export declare function NoEntitiesState({ entityName, entityNamePlural, onAdd, systemKey, description, }: NoEntitiesStateProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=empty-state.d.ts.map