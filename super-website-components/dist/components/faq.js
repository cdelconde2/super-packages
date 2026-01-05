"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { getStyleObjectFromProps } from "../utils/styles";
import { ChevronDown } from "lucide-react";
export function FAQAccordionComponent({ instance, siteConfig, }) {
    const props = instance.props;
    const { headline, subheadline, faqs = [] } = props;
    const [openIndex, setOpenIndex] = useState(null);
    const customStyles = getStyleObjectFromProps(instance.props);
    if (faqs.length === 0)
        return null;
    const toggle = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };
    return (_jsx("section", { className: "py-16 md:py-24 px-4 sm:px-6 lg:px-8", style: customStyles, children: _jsxs("div", { className: "max-w-3xl mx-auto", children: [(headline || subheadline) && (_jsxs("div", { className: "text-center mb-12", children: [headline && (_jsx("h2", { className: "text-3xl md:text-4xl font-bold", style: { color: siteConfig.theme.foregroundColor }, children: headline })), subheadline && (_jsx("p", { className: "mt-4 text-lg", style: { color: siteConfig.theme.mutedForegroundColor }, children: subheadline }))] })), _jsx("div", { className: "space-y-4", children: faqs.map((faq, index) => (_jsxs("div", { className: "rounded-lg overflow-hidden", style: {
                            border: `1px solid ${siteConfig.theme.borderColor}`,
                        }, children: [_jsxs("button", { className: "w-full px-6 py-4 text-left flex items-center justify-between gap-4 transition-colors hover:bg-opacity-50", onClick: () => toggle(index), style: {
                                    backgroundColor: openIndex === index
                                        ? siteConfig.theme.mutedColor
                                        : "transparent",
                                }, children: [_jsx("span", { className: "font-medium", style: { color: siteConfig.theme.foregroundColor }, children: faq.question }), _jsx(ChevronDown, { className: `w-5 h-5 flex-shrink-0 transition-transform ${openIndex === index ? "rotate-180" : ""}`, style: { color: siteConfig.theme.mutedForegroundColor } })] }), openIndex === index && (_jsx("div", { className: "px-6 pb-4", style: { color: siteConfig.theme.mutedForegroundColor }, children: faq.answer }))] }, index))) })] }) }));
}
//# sourceMappingURL=faq.js.map