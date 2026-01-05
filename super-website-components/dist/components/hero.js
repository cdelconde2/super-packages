"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { getStyleObjectFromProps } from "../utils/styles";
export function HeroCenteredComponent({ instance, siteConfig, }) {
    const props = instance.props;
    const { headline, subheadline, primaryCta, secondaryCta, backgroundImage, backgroundOverlay = true, } = props;
    const hasBackground = !!backgroundImage;
    const customStyles = getStyleObjectFromProps(instance.props);
    return (_jsxs("section", { className: "relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden", style: {
            backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
            ...customStyles,
        }, children: [hasBackground && backgroundOverlay && (_jsx("div", { className: "absolute inset-0 bg-slate-900/70" })), !hasBackground && (_jsx("div", { className: "absolute inset-0", style: {
                    background: `linear-gradient(135deg, ${siteConfig.theme.primaryColor}10 0%, transparent 50%, ${siteConfig.theme.secondaryColor || siteConfig.theme.primaryColor}10 100%)`,
                } })), _jsxs("div", { className: "relative max-w-4xl mx-auto text-center", children: [_jsx("h1", { className: "text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight", style: {
                            color: hasBackground ? "#ffffff" : siteConfig.theme.foregroundColor,
                        }, children: headline }), subheadline && (_jsx("p", { className: "mt-6 text-xl max-w-2xl mx-auto", style: {
                            color: hasBackground
                                ? "#e2e8f0"
                                : siteConfig.theme.mutedForegroundColor,
                        }, children: subheadline })), (primaryCta?.text || secondaryCta?.text) && (_jsxs("div", { className: "mt-10 flex flex-wrap items-center justify-center gap-4", children: [primaryCta?.text && primaryCta?.url && (_jsx("a", { href: primaryCta.url, className: "inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white rounded-lg transition-all hover:opacity-90 shadow-lg", style: { backgroundColor: siteConfig.theme.primaryColor }, children: primaryCta.text })), secondaryCta?.text && secondaryCta?.url && (_jsx("a", { href: secondaryCta.url, className: "inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-lg transition-all", style: hasBackground
                                    ? {
                                        color: "#ffffff",
                                        border: "2px solid rgba(255,255,255,0.3)",
                                    }
                                    : {
                                        color: siteConfig.theme.foregroundColor,
                                        backgroundColor: siteConfig.theme.mutedColor,
                                        border: `1px solid ${siteConfig.theme.borderColor}`,
                                    }, children: secondaryCta.text }))] }))] })] }));
}
export function HeroSplitComponent({ instance, siteConfig, }) {
    const props = instance.props;
    const { headline, subheadline, primaryCta, image, imagePosition = "right" } = props;
    const isImageLeft = imagePosition === "left";
    const customStyles = getStyleObjectFromProps(instance.props);
    return (_jsx("section", { className: "py-16 md:py-24 px-4 sm:px-6 lg:px-8", style: customStyles, children: _jsx("div", { className: "max-w-7xl mx-auto", children: _jsxs("div", { className: `grid md:grid-cols-2 gap-12 items-center ${isImageLeft ? "md:flex-row-reverse" : ""}`, children: [_jsxs("div", { className: isImageLeft ? "md:order-2" : "", children: [_jsx("h1", { className: "text-4xl sm:text-5xl font-bold leading-tight", style: { color: siteConfig.theme.foregroundColor }, children: headline }), subheadline && (_jsx("p", { className: "mt-6 text-xl", style: { color: siteConfig.theme.mutedForegroundColor }, children: subheadline })), primaryCta?.text && primaryCta?.url && (_jsx("div", { className: "mt-8", children: _jsx("a", { href: primaryCta.url, className: "inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white rounded-lg transition-all hover:opacity-90", style: { backgroundColor: siteConfig.theme.primaryColor }, children: primaryCta.text }) }))] }), _jsx("div", { className: isImageLeft ? "md:order-1" : "", children: image ? (_jsx("img", { src: image, alt: headline, className: "w-full h-auto rounded-2xl shadow-2xl" })) : (_jsx("div", { className: "w-full aspect-[4/3] rounded-2xl", style: {
                                backgroundColor: siteConfig.theme.primaryColor + "20",
                            } })) })] }) }) }));
}
//# sourceMappingURL=hero.js.map