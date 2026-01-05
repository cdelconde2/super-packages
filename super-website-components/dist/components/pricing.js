"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { getStyleObjectFromProps } from "../utils/styles";
import { Check } from "lucide-react";
export function PricingTableComponent({ instance, siteConfig, }) {
    const props = instance.props;
    const { headline, subheadline, plans = [] } = props;
    const customStyles = getStyleObjectFromProps(instance.props);
    if (plans.length === 0)
        return null;
    return (_jsx("section", { className: "py-16 md:py-24 px-4 sm:px-6 lg:px-8", style: customStyles, children: _jsxs("div", { className: "max-w-7xl mx-auto", children: [(headline || subheadline) && (_jsxs("div", { className: "text-center mb-16", children: [headline && (_jsx("h2", { className: "text-3xl md:text-4xl font-bold", style: { color: siteConfig.theme.foregroundColor }, children: headline })), subheadline && (_jsx("p", { className: "mt-4 text-lg", style: { color: siteConfig.theme.mutedForegroundColor }, children: subheadline }))] })), _jsx("div", { className: `grid gap-8 ${plans.length === 3
                        ? "lg:grid-cols-3"
                        : "lg:grid-cols-2 max-w-4xl mx-auto"}`, children: plans.map((plan, index) => (_jsxs("div", { className: "relative rounded-2xl p-8", style: plan.highlighted
                            ? {
                                backgroundColor: siteConfig.theme.foregroundColor,
                                color: siteConfig.theme.backgroundColor,
                                boxShadow: `0 0 0 4px ${siteConfig.theme.primaryColor}40`,
                            }
                            : {
                                backgroundColor: siteConfig.theme.backgroundColor,
                                border: `1px solid ${siteConfig.theme.borderColor}`,
                            }, children: [plan.badge && (_jsx("div", { className: "absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-sm font-medium text-white", style: { backgroundColor: siteConfig.theme.primaryColor }, children: plan.badge })), _jsx("h3", { className: "text-xl font-semibold", style: {
                                    color: plan.highlighted
                                        ? siteConfig.theme.backgroundColor
                                        : siteConfig.theme.foregroundColor,
                                }, children: plan.name }), _jsxs("div", { className: "mt-4 mb-6", children: [_jsx("span", { className: "text-4xl font-bold", style: {
                                            color: plan.highlighted
                                                ? siteConfig.theme.backgroundColor
                                                : siteConfig.theme.foregroundColor,
                                        }, children: plan.price }), plan.period && (_jsxs("span", { className: "text-sm ml-1", style: {
                                            color: plan.highlighted
                                                ? siteConfig.theme.mutedForegroundColor
                                                : siteConfig.theme.mutedForegroundColor,
                                        }, children: ["/", plan.period] }))] }), plan.description && (_jsx("p", { className: "mb-6", style: {
                                    color: plan.highlighted
                                        ? siteConfig.theme.mutedForegroundColor
                                        : siteConfig.theme.mutedForegroundColor,
                                }, children: plan.description })), plan.features && plan.features.length > 0 && (_jsx("ul", { className: "space-y-3 mb-8", children: plan.features.map((feature, featureIndex) => (_jsxs("li", { className: "flex items-start gap-3", children: [_jsx(Check, { className: "w-5 h-5 flex-shrink-0 mt-0.5", style: {
                                                color: plan.highlighted
                                                    ? siteConfig.theme.backgroundColor
                                                    : siteConfig.theme.primaryColor,
                                            } }), _jsx("span", { style: {
                                                color: plan.highlighted
                                                    ? siteConfig.theme.mutedForegroundColor
                                                    : siteConfig.theme.mutedForegroundColor,
                                            }, children: feature })] }, featureIndex))) })), plan.cta?.text && plan.cta?.url && (_jsx("a", { href: plan.cta.url, className: "block w-full text-center py-3 px-6 rounded-lg font-medium transition-all hover:opacity-90", style: plan.highlighted
                                    ? {
                                        backgroundColor: siteConfig.theme.backgroundColor,
                                        color: siteConfig.theme.foregroundColor,
                                    }
                                    : {
                                        backgroundColor: siteConfig.theme.primaryColor,
                                        color: "#ffffff",
                                    }, children: plan.cta.text }))] }, index))) })] }) }));
}
//# sourceMappingURL=pricing.js.map