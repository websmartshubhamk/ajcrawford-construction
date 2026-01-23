import Link from "next/link";

const projects = [
  {
    title: "Modern Extension in Jesmond",
    category: "Extension",
    description:
      "Double storey extension adding a contemporary kitchen and master bedroom suite.",
    image: "/projects/project-1.jpg",
  },
  {
    title: "Complete Home Renovation",
    category: "Renovation",
    description:
      "Full property renovation transforming a Victorian terrace into a modern family home.",
    image: "/projects/project-2.jpg",
  },
  {
    title: "New Build in Gosforth",
    category: "New Build",
    description:
      "Contemporary 4-bedroom detached home built to the highest energy efficiency standards.",
    image: "/projects/project-3.jpg",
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
              <div className="aspect-[4/3] bg-navy rounded-2xl overflow-hidden mb-6 relative">
                {/* Placeholder - replace with actual images */}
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
                    <p className="text-white/40 text-sm">{project.category}</p>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gold/90 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-charcoal font-bold flex items-center gap-2">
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
