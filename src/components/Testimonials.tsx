"use client";

import { useState } from "react";

const testimonials = [
  {
    name: "Sarah Thompson",
    location: "Jesmond, Newcastle",
    project: "Kitchen Extension",
    content:
      "The team at A & J Crawford were fantastic from start to finish. They transformed our cramped kitchen into a beautiful open-plan living space. The attention to detail was exceptional and they kept us informed throughout the entire process.",
  },
  {
    name: "David Richardson",
    location: "Gosforth, Newcastle",
    project: "Loft Conversion",
    content:
      "We had our loft converted into a master bedroom with en-suite. The craftsmanship was outstanding and they managed to complete the work ahead of schedule. Highly recommend their services to anyone looking for quality builders.",
  },
  {
    name: "Helen & Mark Davies",
    location: "Lemington, Newcastle",
    project: "Full Renovation",
    content:
      "After buying an older property that needed significant work, we chose Crawford Construction for the renovation. They brought our vision to life while offering practical suggestions that improved the final result. Professional throughout.",
  },
  {
    name: "James Patterson",
    location: "Gateshead",
    project: "New Build Garage",
    content:
      "Had a double garage with home office above built by the Crawford team. The project management was excellent and the finished building exceeded our expectations. A truly professional outfit.",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="section-padding bg-navy">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-gold font-semibold mb-3">Testimonials</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            What Our Clients Say
          </h2>
          <p className="text-white/70 leading-relaxed">
            We take pride in delivering exceptional results and building lasting
            relationships with our clients.
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-8 md:p-12 relative">
            {/* Star Rating */}
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-5 h-5 text-gold"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>

            {/* Content - No quotation marks */}
            <p className="text-charcoal text-lg md:text-xl leading-relaxed mb-8">
              {testimonials[activeIndex].content}
            </p>

            {/* Author Info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-navy rounded-full flex items-center justify-center">
                  <span className="text-gold font-bold text-lg">
                    {testimonials[activeIndex].name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div>
                  <p className="font-bold text-charcoal">
                    {testimonials[activeIndex].name}
                  </p>
                  <p className="text-muted text-sm">
                    {testimonials[activeIndex].location}
                  </p>
                </div>
              </div>
              <div className="hidden sm:block">
                <span className="inline-block px-4 py-2 bg-cream rounded-full text-sm font-medium text-charcoal">
                  {testimonials[activeIndex].project}
                </span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors flex items-center justify-center"
              aria-label="Previous testimonial"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === activeIndex
                      ? "bg-gold"
                      : "bg-white/30 hover:bg-white/50"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors flex items-center justify-center"
              aria-label="Next testimonial"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
