"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { getStyleObjectFromProps } from "../utils/styles";
import { Star } from "lucide-react";
export function TestimonialsComponent({ instance, siteConfig, }) {
    const props = instance.props;
    const { headline, layout = "grid", testimonials = [] } = props;
    const customStyles = getStyleObjectFromProps(instance.props);
    if (testimonials.length === 0)
        return null;
    return (_jsx("section", { className: "py-16 md:py-24 px-4 sm:px-6 lg:px-8", style: {
            backgroundColor: siteConfig.theme.mutedColor,
            ...customStyles,
        }, children: _jsxs("div", { className: "max-w-7xl mx-auto", children: [headline && (_jsx("h2", { className: "text-3xl md:text-4xl font-bold text-center mb-16", style: { color: siteConfig.theme.foregroundColor }, children: headline })), layout === "carousel" ? (
                // Carousel Layout
                _jsxs("div", { className: "relative overflow-hidden", children: [_jsx("div", { className: "flex gap-6 animate-carousel", children: [...testimonials, ...testimonials].map((testimonial, index) => (_jsx(TestimonialCard, { testimonial: testimonial, siteConfig: siteConfig, className: "flex-shrink-0 w-[350px]" }, index))) }), _jsx("style", { dangerouslySetInnerHTML: {
                                __html: `
              @keyframes carousel {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
              .animate-carousel {
                animation: carousel 30s linear infinite;
              }
              .animate-carousel:hover {
                animation-play-state: paused;
              }
            `,
                            } })] })) : (
                // Grid Layout
                _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-8", children: testimonials.map((testimonial, index) => (_jsx(TestimonialCard, { testimonial: testimonial, siteConfig: siteConfig }, index))) }))] }) }));
}
function TestimonialCard({ testimonial, siteConfig, className = "", }) {
    return (_jsxs("div", { className: `p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow ${className}`, style: {
            backgroundColor: siteConfig.theme.backgroundColor,
            border: `1px solid ${siteConfig.theme.borderColor}`,
        }, children: [testimonial.rating && (_jsx("div", { className: "flex gap-1 mb-4", children: Array.from({ length: 5 }).map((_, i) => (_jsx(Star, { className: "w-4 h-4", style: {
                        color: i < testimonial.rating
                            ? "#FBBF24"
                            : siteConfig.theme.mutedForegroundColor,
                        fill: i < testimonial.rating ? "#FBBF24" : "transparent",
                    } }, i))) })), _jsxs("p", { className: "text-lg mb-6 italic", style: { color: siteConfig.theme.foregroundColor }, children: ["\u201C", testimonial.quote, "\u201D"] }), _jsxs("div", { className: "flex items-center gap-4", children: [testimonial.avatar ? (_jsx("img", { src: testimonial.avatar, alt: testimonial.author, className: "w-12 h-12 rounded-full object-cover" })) : (_jsx("div", { className: "w-12 h-12 rounded-full flex items-center justify-center text-white font-medium", style: { backgroundColor: siteConfig.theme.primaryColor }, children: testimonial.author.charAt(0) })), _jsxs("div", { children: [_jsx("p", { className: "font-semibold", style: { color: siteConfig.theme.foregroundColor }, children: testimonial.author }), (testimonial.role || testimonial.company) && (_jsx("p", { className: "text-sm", style: { color: siteConfig.theme.mutedForegroundColor }, children: [testimonial.role, testimonial.company]
                                    .filter(Boolean)
                                    .join(", ") }))] })] })] }));
}
//# sourceMappingURL=testimonials.js.map