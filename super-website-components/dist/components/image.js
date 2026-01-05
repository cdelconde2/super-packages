"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { getStyleObjectFromProps } from "../utils/styles";
export function ImageBlockComponent({ instance, siteConfig, }) {
    const props = instance.props;
    const { image, alt = "", caption, fullWidth = false } = props;
    const customStyles = getStyleObjectFromProps(instance.props);
    return (_jsx("section", { className: "py-12 px-4 sm:px-6 lg:px-8", style: customStyles, children: _jsx("div", { className: fullWidth ? "w-full" : "max-w-4xl mx-auto", children: image ? (_jsxs("figure", { children: [_jsx("img", { src: image, alt: alt, className: "w-full h-auto rounded-2xl shadow-lg" }), caption && (_jsx("figcaption", { className: "mt-4 text-sm text-center", style: { color: siteConfig.theme.mutedForegroundColor }, children: caption }))] })) : (_jsx("div", { className: "w-full aspect-video rounded-2xl flex items-center justify-center", style: { backgroundColor: siteConfig.theme.mutedColor }, children: _jsx("span", { style: { color: siteConfig.theme.mutedForegroundColor }, children: "No image selected" }) })) }) }));
}
export function ImageTextComponent({ instance, siteConfig, }) {
    const props = instance.props;
    const { image, headline, content, imagePosition = "left", cta, } = props;
    const isImageLeft = imagePosition === "left";
    const customStyles = getStyleObjectFromProps(instance.props);
    return (_jsx("section", { className: "py-16 md:py-24 px-4 sm:px-6 lg:px-8", style: customStyles, children: _jsx("div", { className: "max-w-7xl mx-auto", children: _jsxs("div", { className: "grid md:grid-cols-2 gap-12 items-center", children: [_jsx("div", { className: isImageLeft ? "" : "md:order-2", children: image ? (_jsx("img", { src: image, alt: headline || "", className: "w-full h-auto rounded-2xl shadow-lg" })) : (_jsx("div", { className: "w-full aspect-video rounded-2xl", style: { backgroundColor: siteConfig.theme.primaryColor + "15" } })) }), _jsxs("div", { className: isImageLeft ? "" : "md:order-1", children: [headline && (_jsx("h2", { className: "text-2xl md:text-3xl font-bold mb-4", style: { color: siteConfig.theme.foregroundColor }, children: headline })), content && (_jsx("p", { className: "text-lg mb-6", style: { color: siteConfig.theme.mutedForegroundColor }, children: content })), cta?.text && cta?.url && (_jsx("a", { href: cta.url, className: "inline-flex items-center justify-center px-6 py-3 font-medium text-white rounded-lg transition-all hover:opacity-90", style: { backgroundColor: siteConfig.theme.primaryColor }, children: cta.text }))] })] }) }) }));
}
//# sourceMappingURL=image.js.map