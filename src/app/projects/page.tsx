"use client";

import { useState } from "react";
import Image from "next/image";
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
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
  {
    id: 2,
    title: "Victorian Terrace Renovation",
    category: "Renovations",
    location: "Heaton, Newcastle",
    description:
      "Complete renovation of a period property, restoring original features while adding modern amenities and improving energy efficiency.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  },
  {
    id: 3,
    title: "Modern Family Home",
    category: "New Builds",
    location: "Gosforth, Newcastle",
    description:
      "A bespoke 4-bedroom detached home built to high energy efficiency standards with contemporary design throughout.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
  },
  {
    id: 4,
    title: "Master Bedroom Loft Conversion",
    category: "Loft Conversions",
    location: "Fenham, Newcastle",
    description:
      "Dormer loft conversion creating a luxurious master bedroom suite with en-suite bathroom and walk-in wardrobe.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80",
  },
  {
    id: 5,
    title: "Office Fit-Out",
    category: "Commercial",
    location: "Newcastle City Centre",
    description:
      "Complete office refurbishment including partitioning, electrical upgrades, and modern finishes for a growing tech company.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  },
  {
    id: 6,
    title: "Double Storey Extension",
    category: "Extensions",
    location: "Tynemouth",
    description:
      "Two-storey rear extension adding a large kitchen-diner on the ground floor and two additional bedrooms above.",
    image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80",
  },
  {
    id: 7,
    title: "Barn Conversion",
    category: "Renovations",
    location: "Northumberland",
    description:
      "Sympathetic conversion of a traditional stone barn into a stunning three-bedroom family home.",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
  },
  {
    id: 8,
    title: "Retail Shop Fit-Out",
    category: "Commercial",
    location: "Gateshead",
    description:
      "Complete interior fit-out for a new retail unit, including flooring, lighting, and bespoke display fixtures.",
    image: "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=800&q=80",
  },
  {
    id: 9,
    title: "Bungalow Extension & Modernisation",
    category: "Extensions",
    location: "Whitley Bay",
    description:
      "Single storey extension and full interior modernisation of a 1960s bungalow.",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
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
                  {/* Project Image */}
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-[#D4A84B]/90 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-[#1A1A1A] font-bold flex items-center gap-2">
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
