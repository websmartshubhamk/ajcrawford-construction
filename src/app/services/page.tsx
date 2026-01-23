import { Metadata } from "next";
import Link from "next/link";
import { Header, Footer, ContactCTA } from "@/components";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Comprehensive construction services from A & J Crawford Construction. Extensions, new builds, loft conversions, renovations, and commercial projects in Newcastle.",
};

const residentialServices = [
  {
    id: "extensions",
    title: "Extensions",
    description:
      "Transform your home with expertly designed and built extensions. We specialise in both single and double storey extensions that seamlessly integrate with your existing property, creating additional living space without compromising on style or structural integrity.",
    features: [
      "Single storey extensions",
      "Double storey extensions",
      "Wrap-around extensions",
      "Kitchen extensions",
      "Living room extensions",
      "Planning permission assistance",
    ],
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
      </svg>
    ),
  },
  {
    id: "new-builds",
    title: "New Builds",
    description:
      "From foundation to finishing touches, we deliver complete new build projects to the highest standards. Our comprehensive service covers every aspect of the construction process, ensuring your dream home becomes a reality.",
    features: [
      "Full project management",
      "Architectural liaison",
      "Foundation work",
      "Structural construction",
      "Interior finishing",
      "Energy efficient builds",
    ],
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
        />
      </svg>
    ),
  },
  {
    id: "loft-conversions",
    title: "Loft Conversions",
    description:
      "Unlock the potential of your unused attic space with a professionally converted loft. We create beautiful bedrooms, home offices, and living spaces that add significant value to your property.",
    features: [
      "Dormer conversions",
      "Velux conversions",
      "Hip to gable conversions",
      "Mansard conversions",
      "En-suite bathrooms",
      "Staircase installation",
    ],
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"
        />
      </svg>
    ),
  },
  {
    id: "garage-conversions",
    title: "Garage Conversions",
    description:
      "Convert your unused garage into valuable living space. Whether you need an extra bedroom, home office, or playroom, we transform garages into fully functional rooms that complement your home.",
    features: [
      "Single garage conversions",
      "Double garage conversions",
      "Integrated garage conversions",
      "Detached garage conversions",
      "Full insulation",
      "Heating installation",
    ],
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"
        />
      </svg>
    ),
  },
  {
    id: "kitchen-bathroom",
    title: "Kitchen & Bathroom",
    description:
      "Create the kitchen or bathroom of your dreams with our bespoke installation service. From contemporary designs to traditional styles, we handle every aspect of the installation to the highest standards.",
    features: [
      "Bespoke kitchen design",
      "Complete bathroom fitting",
      "Plumbing & electrical",
      "Tiling & flooring",
      "Unit installation",
      "Worktop fitting",
    ],
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
        />
      </svg>
    ),
  },
  {
    id: "renovations",
    title: "Property Renovations",
    description:
      "Breathe new life into tired properties with our comprehensive renovation service. We restore, modernise, and transform homes while preserving character and adding modern conveniences.",
    features: [
      "Full house renovations",
      "Period property restoration",
      "Structural alterations",
      "Modernisation works",
      "Interior remodelling",
      "External improvements",
    ],
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
        />
      </svg>
    ),
  },
];

const specialistServices = [
  {
    title: "Roofing",
    description: "Complete roofing services including repairs, replacements, and new installations.",
  },
  {
    title: "Brickwork",
    description: "Expert bricklaying, repointing, and structural brickwork repairs.",
  },
  {
    title: "Plastering",
    description: "Internal plastering, rendering, and decorative plasterwork.",
  },
  {
    title: "Carpentry",
    description: "Bespoke joinery, fitted furniture, and structural carpentry.",
  },
  {
    title: "Tiling",
    description: "Professional wall and floor tiling for all areas of your home.",
  },
  {
    title: "Landscaping",
    description: "Garden design, patios, driveways, and outdoor structures.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-20 bg-navy">
          <div className="container-custom">
            <div className="max-w-3xl">
              <p className="text-gold font-semibold mb-4">Our Services</p>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Comprehensive Construction Services
              </h1>
              <p className="text-xl text-white/80 leading-relaxed">
                From residential extensions to commercial fit-outs, we deliver
                quality craftsmanship across all aspects of construction. Our
                full in-house team ensures exceptional results on every project.
              </p>
            </div>
          </div>
        </section>

        {/* Residential Services */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-gold font-semibold mb-3">Residential</p>
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">
                Home Construction Services
              </h2>
              <p className="text-muted leading-relaxed">
                Transform your home with our comprehensive range of residential
                construction services.
              </p>
            </div>

            <div className="space-y-16">
              {residentialServices.map((service, index) => (
                <div
                  key={service.id}
                  id={service.id}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Content */}
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="w-16 h-16 bg-navy rounded-xl flex items-center justify-center text-gold mb-6">
                      {service.icon}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-charcoal mb-4">
                      {service.title}
                    </h3>
                    <p className="text-muted leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <ul className="grid sm:grid-cols-2 gap-3 mb-8">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-charcoal"
                        >
                          <svg
                            className="w-5 h-5 text-green flex-shrink-0"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/contact"
                      className="inline-flex items-center text-navy font-semibold hover:text-navy-light transition-colors"
                    >
                      Get a Quote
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

                  {/* Image Placeholder */}
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="aspect-[4/3] bg-cream rounded-2xl overflow-hidden relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-20 h-20 bg-navy/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <span className="text-navy">{service.icon}</span>
                          </div>
                          <p className="text-muted text-sm">{service.title}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sleek divider */}
        <div className="section-divider" />

        {/* Specialist Services */}
        <section className="section-padding bg-cream">
          <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-gold font-semibold mb-3">Specialist</p>
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">
                Trade Services
              </h2>
              <p className="text-muted leading-relaxed">
                Our skilled in-house team covers all trades, ensuring quality
                control and seamless project delivery.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {specialistServices.map((service) => (
                <div
                  key={service.title}
                  className="p-6 bg-white rounded-xl hover:shadow-lg transition-shadow"
                >
                  <h3 className="text-lg font-bold text-charcoal mb-2">
                    {service.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Commercial Services */}
        <section id="commercial" className="section-padding bg-navy">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-gold font-semibold mb-3">Commercial</p>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Commercial Construction
                </h2>
                <p className="text-white/80 leading-relaxed mb-8">
                  We provide comprehensive commercial construction services,
                  from office fit-outs to factory refurbishments. Our team
                  understands the unique requirements of commercial projects,
                  delivering on time and within budget.
                </p>
                <ul className="space-y-4 mb-8">
                  {[
                    "Office fit-outs & refurbishments",
                    "Factory & warehouse renovations",
                    "Retail shop fit-outs",
                    "Restaurant & hospitality projects",
                    "Healthcare facility upgrades",
                    "Educational building works",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-white"
                    >
                      <div className="w-6 h-6 bg-gold rounded-full flex items-center justify-center flex-shrink-0">
                        <svg
                          className="w-4 h-4 text-charcoal"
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
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-6 py-3 bg-gold text-charcoal font-semibold rounded-lg hover:bg-gold-light transition-colors"
                >
                  Discuss Your Project
                </Link>
              </div>

              {/* Image Placeholder */}
              <div className="aspect-square bg-navy-dark rounded-2xl overflow-hidden relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg
                        className="w-12 h-12 text-gold"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                        />
                      </svg>
                    </div>
                    <p className="text-white/40 text-sm">
                      Commercial Projects
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
