"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { getStyleObjectFromProps } from "../utils/styles";
export function TextContentComponent({ instance, siteConfig, }) {
    const props = instance.props;
    const { headline, content, alignment = "left", maxWidth = "prose" } = props;
    const customStyles = getStyleObjectFromProps(instance.props);
    const alignmentClasses = {
        left: "",
        center: "text-center mx-auto",
        right: "text-right ml-auto",
    }[alignment];
    const widthClass = maxWidth === "prose" ? "max-w-prose" : "max-w-7xl";
    return (_jsx("section", { className: "py-16 px-4 sm:px-6 lg:px-8", style: customStyles, children: _jsxs("div", { className: `${widthClass} ${alignmentClasses} mx-auto`, children: [headline && (_jsx("h2", { className: "text-2xl md:text-3xl font-bold mb-6", style: { color: siteConfig.theme.foregroundColor }, children: headline })), content && (_jsx("div", { className: "prose prose-lg max-w-none", style: { color: siteConfig.theme.foregroundColor }, dangerouslySetInnerHTML: { __html: content } }))] }) }));
}
//# sourceMappingURL=text-block.js.map