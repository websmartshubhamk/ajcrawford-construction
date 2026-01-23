"use client";

import { useState, FormEvent } from "react";
import { Header, Footer } from "@/components";

const contactInfo = [
  {
    title: "Phone",
    value: "0191 267 6266",
    href: "tel:01912676266",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
        />
      </svg>
    ),
  },
  {
    title: "Mobile",
    value: "07932 161796",
    href: "tel:07932161796",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    title: "Email",
    value: "crawfordconstruction@blueyonder.co.uk",
    href: "mailto:crawfordconstruction@blueyonder.co.uk",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    title: "Address",
    value: "9 Loraine Terrace, Newcastle upon Tyne, NE15 8EA",
    href: "https://maps.google.com/?q=9+Loraine+Terrace+Newcastle+upon+Tyne+NE15+8EA",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
];

const serviceOptions = [
  "Extension",
  "New Build",
  "Loft Conversion",
  "Garage Conversion",
  "Kitchen Installation",
  "Bathroom Installation",
  "Property Renovation",
  "Commercial Project",
  "Other",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to send message");
      }

      setIsSubmitted(true);
      setFormData({ name: "", email: "", phone: "", service: "", message: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-20 bg-[#1E3A5F]">
          <div className="container-custom">
            <div className="max-w-3xl">
              <p className="text-[#D4A84B] font-semibold mb-4">Contact Us</p>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Get Your Free Quote
              </h1>
              <p className="text-xl text-white/80 leading-relaxed">
                Ready to start your project? Contact us today for a free,
                no-obligation quote. We&apos;re here to help bring your vision to
                life.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid lg:grid-cols-5 gap-12">
              {/* Contact Form */}
              <div className="lg:col-span-3">
                <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A1A] mb-6">
                  Send Us a Message
                </h2>

                {isSubmitted ? (
                  <div className="bg-[#2D5016]/10 border border-[#2D5016]/20 rounded-2xl p-8 text-center">
                    <div className="w-16 h-16 bg-[#2D5016] rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg
                        className="w-8 h-8 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">
                      Message Sent Successfully
                    </h3>
                    <p className="text-[#6B7280] mb-6">
                      Thank you for contacting us. We&apos;ll get back to you within
                      24 hours.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="text-[#1E3A5F] font-semibold hover:text-[#2A4D7A] transition-colors"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                        <svg
                          className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <div>
                          <p className="text-red-800 font-medium">Error sending message</p>
                          <p className="text-red-600 text-sm">{error}</p>
                        </div>
                      </div>
                    )}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-[#1A1A1A] mb-2"
                        >
                          Your Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-lg border border-[#E5E7EB] focus:border-[#D4A84B] focus:ring-2 focus:ring-[#D4A84B]/20 transition-colors outline-none"
                          placeholder="John Smith"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-[#1A1A1A] mb-2"
                        >
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-lg border border-[#E5E7EB] focus:border-[#D4A84B] focus:ring-2 focus:ring-[#D4A84B]/20 transition-colors outline-none"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium text-[#1A1A1A] mb-2"
                        >
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-lg border border-[#E5E7EB] focus:border-[#D4A84B] focus:ring-2 focus:ring-[#D4A84B]/20 transition-colors outline-none"
                          placeholder="0191 xxx xxxx"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="service"
                          className="block text-sm font-medium text-[#1A1A1A] mb-2"
                        >
                          Service Required
                        </label>
                        <select
                          id="service"
                          value={formData.service}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              service: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 rounded-lg border border-[#E5E7EB] focus:border-[#D4A84B] focus:ring-2 focus:ring-[#D4A84B]/20 transition-colors outline-none bg-white"
                        >
                          <option value="">Select a service...</option>
                          {serviceOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-[#1A1A1A] mb-2"
                      >
                        Project Details *
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-lg border border-[#E5E7EB] focus:border-[#D4A84B] focus:ring-2 focus:ring-[#D4A84B]/20 transition-colors outline-none resize-none"
                        placeholder="Please describe your project, including any specific requirements or questions..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full md:w-auto inline-flex items-center justify-center px-8 py-4 bg-[#1E3A5F] text-white font-bold rounded-lg hover:bg-[#152942] transition-colors shadow-lg shadow-[#1E3A5F]/20 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <svg
                            className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <svg
                            className="w-5 h-5 ml-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17 8l4 4m0 0l-4 4m4-4H3"
                            />
                          </svg>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>

              {/* Contact Info */}
              <div className="lg:col-span-2">
                <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A1A] mb-6">
                  Contact Information
                </h2>

                <div className="space-y-6 mb-10">
                  {contactInfo.map((item) => (
                    <a
                      key={item.title}
                      href={item.href}
                      target={item.title === "Address" ? "_blank" : undefined}
                      rel={
                        item.title === "Address"
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="flex items-start gap-4 p-4 rounded-xl hover:bg-[#F5F5F0] transition-colors group"
                    >
                      <div className="w-12 h-12 bg-[#1E3A5F] rounded-lg flex items-center justify-center text-[#D4A84B] flex-shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-sm text-[#6B7280] mb-1">
                          {item.title}
                        </p>
                        <p className="font-semibold text-[#1A1A1A] group-hover:text-[#1E3A5F] transition-colors">
                          {item.value}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Opening Hours */}
                <div className="bg-[#F5F5F0] rounded-2xl p-6">
                  <h3 className="font-bold text-[#1A1A1A] mb-4 flex items-center gap-2">
                    <svg
                      className="w-5 h-5 text-[#D4A84B]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    Opening Hours
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#6B7280]">Monday - Friday</span>
                      <span className="font-medium text-[#1A1A1A]">
                        8am - 6pm
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6B7280]">Saturday</span>
                      <span className="font-medium text-[#1A1A1A]">
                        8am - 6pm
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6B7280]">Sunday</span>
                      <span className="font-medium text-[#1A1A1A]">
                        8am - 6pm
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="bg-[#F5F5F0]">
          <div className="container-custom py-8">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-[#D4A84B] font-semibold mb-3">Our Location</p>
                <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A1A] mb-4">
                  Find Us in Newcastle
                </h2>
                <p className="text-[#6B7280] leading-relaxed mb-6">
                  Based in Lemington, Newcastle upon Tyne, we serve customers
                  across Tyneside, the North East, and nationwide. Our central
                  location allows us to efficiently reach projects throughout
                  the region.
                </p>
                <a
                  href="https://maps.google.com/?q=9+Loraine+Terrace+Newcastle+upon+Tyne+NE15+8EA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-[#1E3A5F] font-semibold hover:text-[#2A4D7A] transition-colors"
                >
                  Get Directions
                  <svg
                    className="w-5 h-5 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>
              </div>

              {/* Google Maps Embed */}
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2288.7!2d-1.6892!3d54.9783!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487e70c8d7c0e4e1%3A0x1234567890abcdef!2s9%20Loraine%20Terrace%2C%20Newcastle%20upon%20Tyne%20NE15%208EA%2C%20UK!5e0!3m2!1sen!2suk!4v1705000000000!5m2!1sen!2suk"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="A & J Crawford Construction Location"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Trust Signals */}
        <section className="section-padding bg-[#1E3A5F]">
          <div className="container-custom">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="w-16 h-16 bg-[#D4A84B] rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-[#1A1A1A]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  Award Winning
                </h3>
                <p className="text-white/70 text-sm">
                  Northern Heavenly Builder Award recipient
                </p>
              </div>
              <div>
                <div className="w-16 h-16 bg-[#D4A84B] rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-[#1A1A1A]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  FMB Member
                </h3>
                <p className="text-white/70 text-sm">
                  Federation of Master Builders accredited
                </p>
              </div>
              <div>
                <div className="w-16 h-16 bg-[#D4A84B] rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-[#1A1A1A]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  30+ Years
                </h3>
                <p className="text-white/70 text-sm">
                  Trusted experience since 1994
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
