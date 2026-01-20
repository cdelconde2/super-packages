import { type LucideIcon } from "lucide-react";
export interface SystemFeature {
    title: string;
    description: string;
}
export interface SystemDefinition {
    key: string;
    title: string;
    description: string;
    icon: LucideIcon;
    color: string;
    features: SystemFeature[];
    capabilities: string[];
}
export declare const systemDefinitions: Record<string, SystemDefinition>;
export declare function getSystemDefinition(key: string): SystemDefinition | null;
export declare function getAllSystemKeys(): string[];
//# sourceMappingURL=definitions.d.ts.map