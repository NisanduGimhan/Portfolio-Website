"use client";

import React, { useState } from "react";
import { portfolioConfig } from "@/config/portfolio.config";
import { Mail, CheckCircle, Send } from "lucide-react";

export default function ContactPage() {
  const { contact } = portfolioConfig;
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
  };

  return (
    <div className="site-container py-12 md:py-16">
      <div className="max-w-2xl mx-auto text-left">
        <h1
          className="text-3xl md:text-4xl font-light uppercase tracking-[2px] text-[rgba(26,26,26,0.9)] mb-2"
          style={{ letterSpacing: "2px" }}
        >
          {contact.heading}
        </h1>
        <div className="w-12 h-0.5 bg-neutral-300 mt-4 mb-8"></div>

        <p className="text-[16px] text-neutral-600 mb-8 leading-relaxed">
          {contact.subtext}
        </p>

        {/* Direct Email Box */}
        <div className="p-6 bg-neutral-50 border border-neutral-200 mb-10 flex items-center gap-4">
          <div className="w-12 h-12 bg-white flex items-center justify-center rounded-none border border-neutral-200 text-[#297acc] flex-shrink-0">
            <Mail className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-neutral-400 mb-1">
              Direct Email
            </div>
            <a
              href={`mailto:${contact.email}`}
              className="text-lg font-medium text-neutral-900 hover:text-[#297acc] transition-colors"
            >
              {contact.email}
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="border border-neutral-200 p-8">
          <h2 className="text-lg font-medium uppercase tracking-[1px] text-neutral-800 mb-6">
            Send a Message
          </h2>

          {submitted ? (
            <div className="p-6 bg-green-50 border border-green-200 text-green-800 flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
              <div>
                <div className="font-medium">Thank you for your message!</div>
                <div className="text-sm text-green-700 mt-1">
                  I will get back to you as soon as possible.
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-neutral-600 mb-2 font-medium">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-neutral-300 rounded-none focus:outline-none focus:border-black text-sm"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-neutral-600 mb-2 font-medium">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-neutral-300 rounded-none focus:outline-none focus:border-black text-sm"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-neutral-600 mb-2 font-medium">
                  Subject
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-neutral-300 rounded-none focus:outline-none focus:border-black text-sm"
                  placeholder="Subject of inquiry"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-neutral-600 mb-2 font-medium">
                  Message *
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-neutral-300 rounded-none focus:outline-none focus:border-black text-sm"
                  placeholder="Your message here..."
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#272727] text-white uppercase text-xs tracking-[1px] font-semibold px-8 py-3.5 hover:bg-black transition-colors"
                style={{ letterSpacing: "1px" }}
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
