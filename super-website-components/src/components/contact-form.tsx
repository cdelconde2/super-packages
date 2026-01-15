"use client";

import { useState } from "react";
import type { WebsiteComponentProps } from "../types";
import { getStyleObjectFromProps } from "../utils/styles";

// ============================================================================
// Contact Form Component
// ============================================================================

interface ContactFormProps {
  headline?: string;
  subheadline?: string;
  fields?: string[];
  submitText?: string;
  successMessage?: string;
}

export function ContactFormComponent({
  instance,
  siteConfig,
}: WebsiteComponentProps) {
  const props = instance.props as ContactFormProps;
  const {
    headline,
    subheadline,
    fields = ["name", "email", "message"],
    submitText = "Send Message",
    successMessage = "Thank you! We'll get back to you soon.",
  } = props;

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<Record<string, string>>({});

  const customStyles = getStyleObjectFromProps(
    instance.props as Record<string, unknown>
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, this would submit to an API
    console.log("Form submitted:", formData);
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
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

  return (
    <section
      className="py-16 md:py-24 px-4 sm:px-6 lg:px-8"
      style={customStyles}
    >
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        {(headline || subheadline) && (
          <div className="text-center mb-12">
            {headline && (
              <h2
                className="text-3xl md:text-4xl font-bold"
                style={{ color: siteConfig.theme.foregroundColor }}
              >
                {headline}
              </h2>
            )}
            {subheadline && (
              <p
                className="mt-4 text-lg"
                style={{ color: siteConfig.theme.mutedForegroundColor }}
              >
                {subheadline}
              </p>
            )}
          </div>
        )}

        {submitted ? (
          // Success State
          <div
            className="text-center p-8 rounded-xl"
            style={{ backgroundColor: siteConfig.theme.mutedColor }}
          >
            <div
              className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
              style={{ backgroundColor: siteConfig.theme.primaryColor + "20" }}
            >
              <svg
                className="w-8 h-8"
                style={{ color: siteConfig.theme.primaryColor }}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <p
              className="text-lg font-medium"
              style={{ color: siteConfig.theme.foregroundColor }}
            >
              {successMessage}
            </p>
          </div>
        ) : (
          // Form
          <form onSubmit={handleSubmit} className="space-y-6">
            {fields.includes("name") && (
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2"
                  style={{ color: siteConfig.theme.foregroundColor }}
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg transition-colors focus:outline-none focus:ring-2"
                  style={{
                    ...inputStyles,
                    // @ts-ignore - ring color for focus
                    "--tw-ring-color": siteConfig.theme.primaryColor,
                  }}
                  placeholder="Your name"
                />
              </div>
            )}

            {fields.includes("email") && (
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2"
                  style={{ color: siteConfig.theme.foregroundColor }}
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg transition-colors focus:outline-none focus:ring-2"
                  style={inputStyles}
                  placeholder="you@example.com"
                />
              </div>
            )}

            {fields.includes("phone") && (
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium mb-2"
                  style={{ color: siteConfig.theme.foregroundColor }}
                >
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg transition-colors focus:outline-none focus:ring-2"
                  style={inputStyles}
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            )}

            {fields.includes("company") && (
              <div>
                <label
                  htmlFor="company"
                  className="block text-sm font-medium mb-2"
                  style={{ color: siteConfig.theme.foregroundColor }}
                >
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg transition-colors focus:outline-none focus:ring-2"
                  style={inputStyles}
                  placeholder="Your company"
                />
              </div>
            )}

            {fields.includes("message") && (
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                  style={{ color: siteConfig.theme.foregroundColor }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg transition-colors focus:outline-none focus:ring-2 resize-none"
                  style={inputStyles}
                  placeholder="Your message..."
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full py-4 px-8 rounded-lg font-medium text-white transition-all hover:opacity-90"
              style={{ backgroundColor: siteConfig.theme.primaryColor }}
            >
              {submitText}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}


