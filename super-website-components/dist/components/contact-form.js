"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { getStyleObjectFromProps } from "../utils/styles";
export function ContactFormComponent({ instance, siteConfig, }) {
    const props = instance.props;
    const { headline, subheadline, fields = ["name", "email", "message"], submitText = "Send Message", successMessage = "Thank you! We'll get back to you soon.", } = props;
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({});
    const customStyles = getStyleObjectFromProps(instance.props);
    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real implementation, this would submit to an API
        console.log("Form submitted:", formData);
        setSubmitted(true);
    };
    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };
    const inputStyles = {
        backgroundColor: siteConfig.theme.backgroundColor,
        color: siteConfig.theme.foregroundColor,
        border: `1px solid ${siteConfig.theme.borderColor}`,
    };
    return (_jsx("section", { className: "py-16 md:py-24 px-4 sm:px-6 lg:px-8", style: customStyles, children: _jsxs("div", { className: "max-w-2xl mx-auto", children: [(headline || subheadline) && (_jsxs("div", { className: "text-center mb-12", children: [headline && (_jsx("h2", { className: "text-3xl md:text-4xl font-bold", style: { color: siteConfig.theme.foregroundColor }, children: headline })), subheadline && (_jsx("p", { className: "mt-4 text-lg", style: { color: siteConfig.theme.mutedForegroundColor }, children: subheadline }))] })), submitted ? (
                // Success State
                _jsxs("div", { className: "text-center p-8 rounded-xl", style: { backgroundColor: siteConfig.theme.mutedColor }, children: [_jsx("div", { className: "w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center", style: { backgroundColor: siteConfig.theme.primaryColor + "20" }, children: _jsx("svg", { className: "w-8 h-8", style: { color: siteConfig.theme.primaryColor }, fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", children: _jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M5 13l4 4L19 7" }) }) }), _jsx("p", { className: "text-lg font-medium", style: { color: siteConfig.theme.foregroundColor }, children: successMessage })] })) : (
                // Form
                _jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [fields.includes("name") && (_jsxs("div", { children: [_jsx("label", { htmlFor: "name", className: "block text-sm font-medium mb-2", style: { color: siteConfig.theme.foregroundColor }, children: "Name" }), _jsx("input", { type: "text", id: "name", name: "name", required: true, onChange: handleChange, className: "w-full px-4 py-3 rounded-lg transition-colors focus:outline-none focus:ring-2", style: {
                                        ...inputStyles,
                                        // @ts-ignore - ring color for focus
                                        "--tw-ring-color": siteConfig.theme.primaryColor,
                                    }, placeholder: "Your name" })] })), fields.includes("email") && (_jsxs("div", { children: [_jsx("label", { htmlFor: "email", className: "block text-sm font-medium mb-2", style: { color: siteConfig.theme.foregroundColor }, children: "Email" }), _jsx("input", { type: "email", id: "email", name: "email", required: true, onChange: handleChange, className: "w-full px-4 py-3 rounded-lg transition-colors focus:outline-none focus:ring-2", style: inputStyles, placeholder: "you@example.com" })] })), fields.includes("phone") && (_jsxs("div", { children: [_jsx("label", { htmlFor: "phone", className: "block text-sm font-medium mb-2", style: { color: siteConfig.theme.foregroundColor }, children: "Phone" }), _jsx("input", { type: "tel", id: "phone", name: "phone", onChange: handleChange, className: "w-full px-4 py-3 rounded-lg transition-colors focus:outline-none focus:ring-2", style: inputStyles, placeholder: "+1 (555) 000-0000" })] })), fields.includes("company") && (_jsxs("div", { children: [_jsx("label", { htmlFor: "company", className: "block text-sm font-medium mb-2", style: { color: siteConfig.theme.foregroundColor }, children: "Company" }), _jsx("input", { type: "text", id: "company", name: "company", onChange: handleChange, className: "w-full px-4 py-3 rounded-lg transition-colors focus:outline-none focus:ring-2", style: inputStyles, placeholder: "Your company" })] })), fields.includes("message") && (_jsxs("div", { children: [_jsx("label", { htmlFor: "message", className: "block text-sm font-medium mb-2", style: { color: siteConfig.theme.foregroundColor }, children: "Message" }), _jsx("textarea", { id: "message", name: "message", required: true, rows: 5, onChange: handleChange, className: "w-full px-4 py-3 rounded-lg transition-colors focus:outline-none focus:ring-2 resize-none", style: inputStyles, placeholder: "Your message..." })] })), _jsx("button", { type: "submit", className: "w-full py-4 px-8 rounded-lg font-medium text-white transition-all hover:opacity-90", style: { backgroundColor: siteConfig.theme.primaryColor }, children: submitText })] }))] }) }));
}
//# sourceMappingURL=contact-form.js.map