"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { getStyleObjectFromProps } from "../utils/styles";
export function CTABannerComponent({ instance, siteConfig, }) {
    const props = instance.props;
    const { headline, subheadline, primaryCta, backgroundColor } = props;
    const customStyles = getStyleObjectFromProps(instance.props);
    return (_jsx("section", { className: "py-16 md:py-20 px-4 sm:px-6 lg:px-8", style: {
            backgroundColor: backgroundColor || siteConfig.theme.primaryColor,
            ...customStyles,
        }, children: _jsxs("div", { className: "max-w-4xl mx-auto text-center", children: [headline && (_jsx("h2", { className: "text-3xl md:text-4xl font-bold text-white mb-4", children: headline })), subheadline && (_jsx("p", { className: "text-lg text-white/90 mb-8 max-w-2xl mx-auto", children: subheadline })), primaryCta?.text && primaryCta?.url && (_jsx("a", { href: primaryCta.url, className: "inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-lg transition-all hover:opacity-90 shadow-lg", style: {
                        backgroundColor: "#ffffff",
                        color: backgroundColor || siteConfig.theme.primaryColor,
                    }, children: primaryCta.text }))] }) }));
}
export function CTACenteredComponent({ instance, siteConfig, }) {
    const props = instance.props;
    const { headline, description, primaryCta, secondaryCta } = props;
    const customStyles = getStyleObjectFromProps(instance.props);
    return (_jsx("section", { className: "py-16 md:py-24 px-4 sm:px-6 lg:px-8", style: customStyles, children: _jsxs("div", { className: "max-w-3xl mx-auto text-center", children: [headline && (_jsx("h2", { className: "text-3xl md:text-4xl font-bold mb-4", style: { color: siteConfig.theme.foregroundColor }, children: headline })), description && (_jsx("p", { className: "text-lg mb-8 max-w-2xl mx-auto", style: { color: siteConfig.theme.mutedForegroundColor }, children: description })), (primaryCta?.text || secondaryCta?.text) && (_jsxs("div", { className: "flex flex-wrap items-center justify-center gap-4", children: [primaryCta?.text && primaryCta?.url && (_jsx("a", { href: primaryCta.url, className: "inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white rounded-lg transition-all hover:opacity-90", style: { backgroundColor: siteConfig.theme.primaryColor }, children: primaryCta.text })), secondaryCta?.text && secondaryCta?.url && (_jsx("a", { href: secondaryCta.url, className: "inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-lg transition-all", style: {
                                color: siteConfig.theme.foregroundColor,
                                backgroundColor: siteConfig.theme.mutedColor,
                                border: `1px solid ${siteConfig.theme.borderColor}`,
                            }, children: secondaryCta.text }))] }))] }) }));
}
//# sourceMappingURL=cta.js.map