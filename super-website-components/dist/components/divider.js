"use client";
import { jsx as _jsx } from "react/jsx-runtime";
const widthMap = {
    full: "100%",
    "3/4": "75%",
    "1/2": "50%",
    "1/4": "25%",
};
export function DividerComponent({ instance, siteConfig, }) {
    const props = instance.props;
    const { style = "solid", width = "full" } = props;
    return (_jsx("div", { className: "py-4 px-4 sm:px-6 lg:px-8", children: _jsx("hr", { className: "mx-auto", style: {
                width: widthMap[width] || widthMap.full,
                borderStyle: style,
                borderColor: siteConfig.theme.borderColor,
                borderWidth: "1px 0 0 0",
            } }) }));
}
//# sourceMappingURL=divider.js.map