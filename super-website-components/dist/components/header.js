"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { getStyleObjectFromProps } from "../utils/styles";
export function HeaderSimpleComponent({ instance, siteConfig, }) {
    const props = instance.props;
    const { logoUrl, siteName = siteConfig.branding.siteName, ctaButton, sticky = true, } = props;
    // Use navigation from siteConfig
    const navItems = siteConfig.navigation || [];
    const customStyles = getStyleObjectFromProps(instance.props);
    return (_jsx("header", { className: `py-4 px-4 sm:px-6 lg:px-8 ${sticky ? "sticky top-0 z-50" : ""}`, style: {
            backgroundColor: siteConfig.theme.backgroundColor,
            borderBottom: `1px solid ${siteConfig.theme.borderColor}`,
            ...customStyles,
        }, children: _jsxs("div", { className: "max-w-7xl mx-auto flex items-center justify-between", children: [_jsx("a", { href: "/", className: "flex items-center gap-3", children: logoUrl ? (_jsx("img", { src: logoUrl, alt: siteName, className: "h-8 w-auto" })) : (_jsx("span", { className: "text-xl font-bold", style: { color: siteConfig.theme.foregroundColor }, children: siteName })) }), _jsx("nav", { className: "hidden md:flex items-center gap-8", children: navItems.map((item) => (_jsx("a", { href: item.path, className: "text-sm font-medium transition-colors hover:opacity-80", style: { color: siteConfig.theme.mutedForegroundColor }, children: item.label }, item.id))) }), ctaButton?.text && ctaButton?.url && (_jsx("a", { href: ctaButton.url, className: "hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white rounded-lg transition-all hover:opacity-90", style: { backgroundColor: siteConfig.theme.primaryColor }, children: ctaButton.text })), _jsx("button", { className: "md:hidden p-2 rounded-lg transition-colors", style: { color: siteConfig.theme.foregroundColor }, children: _jsx("svg", { className: "w-6 h-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", children: _jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M4 6h16M4 12h16M4 18h16" }) }) })] }) }));
}
//# sourceMappingURL=header.js.map