"use client";

import { useState } from "react";
import { Header, Footer, ContactCTA } from "@/components";

const categories = [
  "All",
  "Extensions",
  "New Builds",
  "Loft Conversions",
  "Renovations",
  "Commercial",
];

const projects = [
  {
    id: 1,
    title: "Contemporary Kitchen Extension",
    category: "Extensions",
    location: "Jesmond, Newcastle",
    description:
      "A stunning open-plan kitchen extension featuring bi-fold doors and a modern design that seamlessly connects indoor and outdoor living spaces.",
  },
  {
    id: 2,
    title: "Victorian Terrace Renovation",
    category: "Renovations",
    location: "Heaton, Newcastle",
    description:
      "Complete renovation of a period property, restoring original features while adding modern amenities and improving energy efficiency.",
  },
  {
    id: 3,
    title: "Modern Family Home",
    category: "New Builds",
    location: "Gosforth, Newcastle",
    description:
      "A bespoke 4-bedroom detached home built to high energy efficiency standards with contemporary design throughout.",
  },
  {
    id: 4,
    title: "Master Bedroom Loft Conversion",
    category: "Loft Conversions",
    location: "Fenham, Newcastle",
    description:
      "Dormer loft conversion creating a luxurious master bedroom suite with en-suite bathroom and walk-in wardrobe.",
  },
  {
    id: 5,
    title: "Office Fit-Out",
    category: "Commercial",
    location: "Newcastle City Centre",
    description:
      "Complete office refurbishment including partitioning, electrical upgrades, and modern finishes for a growing tech company.",
  },
  {
    id: 6,
    title: "Double Storey Extension",
    category: "Extensions",
    location: "Tynemouth",
    description:
      "Two-storey rear extension adding a large kitchen-diner on the ground floor and two additional bedrooms above.",
  },
  {
    id: 7,
    title: "Barn Conversion",
    category: "Renovations",
    location: "Northumberland",
    description:
      "Sympathetic conversion of a traditional stone barn into a stunning three-bedroom family home.",
  },
  {
    id: 8,
    title: "Retail Shop Fit-Out",
    category: "Commercial",
    location: "Gateshead",
    description:
      "Complete interior fit-out for a new retail unit, including flooring, lighting, and bespoke display fixtures.",
  },
  {
    id: 9,
    title: "Bungalow Extension & Modernisation",
    category: "Extensions",
    location: "Whitley Bay",
    description:
      "Single storey extension and full interior modernisation of a 1960s bungalow.",
  },
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-20 bg-navy">
          <div className="container-custom">
            <div className="max-w-3xl">
              <p className="text-gold font-semibold mb-4">Our Work</p>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Project Portfolio
              </h1>
              <p className="text-xl text-white/80 leading-relaxed">
                Explore our completed projects across Newcastle and the North
                East. Each project showcases our commitment to quality
                craftsmanship and attention to detail.
              </p>
            </div>
          </div>
        </section>

        {/* Portfolio */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-3 justify-center mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2.5 rounded-full font-medium transition-all ${
                    activeCategory === category
                      ? "bg-navy text-white shadow-lg shadow-navy/20"
                      : "bg-cream text-charcoal hover:bg-cream-dark"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Projects Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group bg-cream rounded-2xl overflow-hidden hover:shadow-xl transition-all"
                >
                  {/* Image Placeholder */}
                  <div className="aspect-[4/3] bg-navy relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-navy to-navy-dark">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-3">
                          <svg
                            className="w-8 h-8 text-gold"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                        </div>
                        <p className="text-white/40 text-sm">
                          {project.category}
                        </p>
                      </div>
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gold/90 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-charcoal font-bold flex items-center gap-2">
                        View Details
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
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="inline-block px-3 py-1 bg-navy/10 rounded-full text-xs font-medium text-navy">
                        {project.category}
                      </span>
                      <span className="text-muted text-xs">
                        {project.location}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-charcoal mb-2 group-hover:text-navy transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Empty State */}
            {filteredProjects.length === 0 && (
              <div className="text-center py-16">
                <p className="text-muted">
                  No projects found in this category.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Call to Action */}
        <section className="section-padding bg-cream">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6">
                Start Your Project Today
              </h2>
              <p className="text-muted leading-relaxed mb-8">
                Ready to transform your space? Contact us to discuss your
                project and receive a free, no-obligation quote.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-navy text-white font-bold rounded-lg hover:bg-navy-dark transition-colors shadow-lg shadow-navy/20"
              >
                Get Your Free Quote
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
              </a>
            </div>
          </div>
        </section>

        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
