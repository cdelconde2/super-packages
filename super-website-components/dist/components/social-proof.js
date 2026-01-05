"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { getStyleObjectFromProps } from "../utils/styles";
import { getPresetLogos } from "../definitions";
export function LogoCloudComponent({ instance, siteConfig, }) {
    const props = instance.props;
    const { headline, logos = [], preset = "", grayscale = true, layout = "inline", animated = false, } = props;
    const customStyles = getStyleObjectFromProps(instance.props);
    // Use preset logos if specified and no custom logos
    const displayLogos = logos.length > 0 ? logos : preset ? getPresetLogos(preset) : [];
    if (displayLogos.length === 0)
        return null;
    const logoClasses = `h-8 md:h-10 w-auto object-contain transition-all ${grayscale ? "grayscale opacity-60 hover:grayscale-0 hover:opacity-100" : ""}`;
    return (_jsxs("section", { className: "py-12 px-4 sm:px-6 lg:px-8 overflow-hidden", style: customStyles, children: [_jsxs("div", { className: "max-w-7xl mx-auto", children: [headline && (_jsx("p", { className: "text-center text-sm font-medium mb-8", style: { color: siteConfig.theme.mutedForegroundColor }, children: headline })), layout === "grid" ? (
                    // Grid layout
                    _jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 items-center justify-items-center", children: displayLogos.map((logo, index) => (_jsx(LogoImage, { logo: logo, className: logoClasses }, index))) })) : animated ? (
                    // Animated infinite scroll
                    _jsx("div", { className: "relative", children: _jsx("div", { className: "flex animate-scroll gap-12 md:gap-16", children: [...displayLogos, ...displayLogos].map((logo, index) => (_jsx(LogoImage, { logo: logo, className: `${logoClasses} flex-shrink-0` }, index))) }) })) : (
                    // Standard inline layout
                    _jsx("div", { className: "flex flex-wrap items-center justify-center gap-8 md:gap-12", children: displayLogos.map((logo, index) => (_jsx(LogoImage, { logo: logo, className: logoClasses }, index))) }))] }), animated && (_jsx("style", { dangerouslySetInnerHTML: {
                    __html: `
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-scroll {
            animation: scroll 20s linear infinite;
          }
          .animate-scroll:hover {
            animation-play-state: paused;
          }
        `,
                } }))] }));
}
function LogoImage({ logo, className, }) {
    const image = (_jsx("img", { src: logo.url, alt: logo.alt, className: className, loading: "lazy" }));
    if (logo.href) {
        return (_jsx("a", { href: logo.href, target: "_blank", rel: "noopener noreferrer", className: "block", children: image }));
    }
    return image;
}
export function StatsSectionComponent({ instance, siteConfig, }) {
    const props = instance.props;
    const { stats = [], backgroundColor, animated = true } = props;
    const customStyles = getStyleObjectFromProps(instance.props);
    if (stats.length === 0)
        return null;
    return (_jsxs("section", { className: "py-16 px-4 sm:px-6 lg:px-8", style: {
            backgroundColor: backgroundColor || siteConfig.theme.mutedColor,
            ...customStyles,
        }, children: [_jsx("div", { className: "max-w-7xl mx-auto", children: _jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-8 text-center", children: stats.map((stat, index) => (_jsxs("div", { className: animated ? "animate-fadeIn" : "", children: [_jsxs("p", { className: "text-4xl md:text-5xl font-bold", style: { color: siteConfig.theme.primaryColor }, children: [stat.prefix, stat.value, stat.suffix] }), _jsx("p", { className: "mt-2 text-sm font-medium", style: { color: siteConfig.theme.mutedForegroundColor }, children: stat.label })] }, index))) }) }), animated && (_jsx("style", { dangerouslySetInnerHTML: {
                    __html: `
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeIn {
            animation: fadeIn 0.6s ease-out forwards;
          }
          .animate-fadeIn:nth-child(1) { animation-delay: 0.1s; }
          .animate-fadeIn:nth-child(2) { animation-delay: 0.2s; }
          .animate-fadeIn:nth-child(3) { animation-delay: 0.3s; }
          .animate-fadeIn:nth-child(4) { animation-delay: 0.4s; }
        `,
                } }))] }));
}
//# sourceMappingURL=social-proof.js.map