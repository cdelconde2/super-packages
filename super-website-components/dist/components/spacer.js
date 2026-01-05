"use client";
import { jsx as _jsx } from "react/jsx-runtime";
const heightMap = {
    sm: "24px",
    md: "48px",
    lg: "96px",
    xl: "128px",
};
export function SpacerComponent({ instance }) {
    const props = instance.props;
    const { height = "md" } = props;
    return (_jsx("div", { className: "w-full", style: { height: heightMap[height] || heightMap.md }, "aria-hidden": "true" }));
}
//# sourceMappingURL=spacer.js.map