"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { getIcon } from "../utils/icons";
import { getStyleObjectFromProps } from "../utils/styles";
import { Check } from "lucide-react";
export function FeaturesGridComponent({ instance, siteConfig, }) {
    const props = instance.props;
    const { headline, subheadline, columns = 3, features = [] } = props;
    const customStyles = getStyleObjectFromProps(instance.props);
    const colsClass = {
        2: "md:grid-cols-2",
        3: "md:grid-cols-3",
        4: "md:grid-cols-4",
    }[Number(columns)] || "md:grid-cols-3";
    return (_jsx("section", { className: "py-16 md:py-24 px-4 sm:px-6 lg:px-8", style: customStyles, children: _jsxs("div", { className: "max-w-7xl mx-auto", children: [(headline || subheadline) && (_jsxs("div", { className: "text-center mb-16", children: [headline && (_jsx("h2", { className: "text-3xl md:text-4xl font-bold", style: { color: siteConfig.theme.foregroundColor }, children: headline })), subheadline && (_jsx("p", { className: "mt-4 text-lg max-w-2xl mx-auto", style: { color: siteConfig.theme.mutedForegroundColor }, children: subheadline }))] })), _jsx("div", { className: `grid gap-8 ${colsClass}`, children: features.map((feature, index) => {
                        // Try to get the Lucide icon from our registry
                        const IconComponent = feature.icon ? getIcon(feature.icon) : null;
                        const hasImageIcon = !!feature.iconUrl;
                        return (_jsxs("div", { className: "text-center p-6 rounded-2xl transition-colors", children: [_jsx("div", { className: "w-14 h-14 rounded-xl mx-auto mb-5 flex items-center justify-center overflow-hidden", style: {
                                        backgroundColor: siteConfig.theme.primaryColor + "15",
                                    }, children: hasImageIcon ? (_jsx("img", { src: feature.iconUrl, alt: feature.title, className: "w-8 h-8 object-contain" })) : IconComponent ? (_jsx(IconComponent, { className: "w-7 h-7", style: { color: siteConfig.theme.primaryColor } })) : (_jsx("span", { className: "text-2xl", style: { color: siteConfig.theme.primaryColor }, children: "\u2605" })) }), _jsx("h3", { className: "text-xl font-semibold mb-2", style: { color: siteConfig.theme.primaryColor }, children: feature.title }), _jsx("p", { style: { color: siteConfig.theme.mutedForegroundColor }, children: feature.description })] }, index));
                    }) })] }) }));
}
export function FeaturesListComponent({ instance, siteConfig, }) {
    const props = instance.props;
    const { features = [] } = props;
    const customStyles = getStyleObjectFromProps(instance.props);
    return (_jsx("section", { className: "py-16 md:py-24 px-4 sm:px-6 lg:px-8", style: customStyles, children: _jsx("div", { className: "max-w-7xl mx-auto space-y-24", children: features.map((feature, index) => {
                const isReversed = index % 2 === 1;
                return (_jsxs("div", { className: "grid md:grid-cols-2 gap-12 items-center", children: [_jsxs("div", { className: isReversed ? "md:order-2" : "", children: [_jsx("h3", { className: "text-2xl md:text-3xl font-bold mb-4", style: { color: siteConfig.theme.foregroundColor }, children: feature.headline }), _jsx("p", { className: "text-lg mb-6", style: { color: siteConfig.theme.mutedForegroundColor }, children: feature.description }), feature.bullets && feature.bullets.length > 0 && (_jsx("ul", { className: "space-y-3", children: feature.bullets.map((bullet, bulletIndex) => (_jsxs("li", { className: "flex items-start gap-3", children: [_jsx(Check, { className: "w-5 h-5 mt-0.5 flex-shrink-0", style: { color: siteConfig.theme.primaryColor } }), _jsx("span", { style: {
                                                    color: siteConfig.theme.mutedForegroundColor,
                                                }, children: bullet })] }, bulletIndex))) }))] }), _jsx("div", { className: isReversed ? "md:order-1" : "", children: feature.image ? (_jsx("img", { src: feature.image, alt: feature.headline, className: "w-full h-auto rounded-2xl shadow-lg" })) : (_jsx("div", { className: "w-full aspect-video rounded-2xl", style: {
                                    backgroundColor: siteConfig.theme.primaryColor + "15",
                                } })) })] }, index));
            }) }) }));
}
//# sourceMappingURL=features.js.map