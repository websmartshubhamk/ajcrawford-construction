import Link from "next/link";
import Image from "next/image";

const projects = [
  {
    title: "Modern Extension in Jesmond",
    category: "Extension",
    description:
      "Double storey extension adding a contemporary kitchen and master bedroom suite.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
  {
    title: "Complete Home Renovation",
    category: "Renovation",
    description:
      "Full property renovation transforming a Victorian terrace into a modern family home.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  },
  {
    title: "New Build in Gosforth",
    category: "New Build",
    description:
      "Contemporary 4-bedroom detached home built to the highest energy efficiency standards.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
  },
];

export default function FeaturedProjects() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="text-gold font-semibold mb-3">Our Portfolio</p>
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal">
              Featured Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center text-navy font-semibold hover:text-navy-light transition-colors"
          >
            View All Projects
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
          </Link>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Link
              key={project.title}
              href="/projects"
              className="group block"
            >
              {/* Image Container */}
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-6 relative">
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
                    View Project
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
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </span>
                </div>
              </div>

              {/* Content */}
              <span className="inline-block text-gold text-sm font-medium mb-2">
                {project.category}
              </span>
              <h3 className="text-xl font-bold text-charcoal mb-2 group-hover:text-navy transition-colors">
                {project.title}
              </h3>
              <p className="text-muted leading-relaxed">{project.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
