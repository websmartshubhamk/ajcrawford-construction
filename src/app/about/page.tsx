import { Metadata } from "next";
import { Header, Footer, ContactCTA } from "@/components";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about A & J Crawford Construction - award-winning builders with over 30 years of experience serving Newcastle and the North East. FMB members.",
};

const values = [
  {
    title: "Quality Craftsmanship",
    description:
      "Every project is completed to the highest standards using quality materials and skilled workmanship.",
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
          d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
        />
      </svg>
    ),
  },
  {
    title: "Clear Communication",
    description:
      "We keep you informed at every stage, ensuring no surprises and complete transparency throughout.",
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
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>
    ),
  },
  {
    title: "Reliability",
    description:
      "We turn up when we say we will and deliver on our promises. Your project timeline is our priority.",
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
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    title: "Customer Focus",
    description:
      "Your satisfaction is our measure of success. We go above and beyond to exceed expectations.",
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
          d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
];

const team = [
  {
    role: "Painters & Decorators",
    description: "Expert finishing for interiors and exteriors",
  },
  {
    role: "Electricians",
    description: "Certified electrical installations and testing",
  },
  {
    role: "Plumbers",
    description: "Complete plumbing and heating services",
  },
  {
    role: "Plasterers",
    description: "Smooth finishes and decorative plasterwork",
  },
  {
    role: "Tilers",
    description: "Professional wall and floor tiling",
  },
  {
    role: "Roofers",
    description: "Roofing repairs and installations",
  },
  {
    role: "Landscapers",
    description: "Garden design and outdoor construction",
  },
  {
    role: "Bricklayers",
    description: "Structural and decorative brickwork",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-20 bg-navy">
          <div className="container-custom">
            <div className="max-w-3xl">
              <p className="text-gold font-semibold mb-4">About Us</p>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Building Excellence Since 1994
              </h1>
              <p className="text-xl text-white/80 leading-relaxed">
                For over 30 years, A & J Crawford Construction has been
                transforming homes and commercial spaces across Newcastle and
                the North East with quality craftsmanship and exceptional
                service.
              </p>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-gold font-semibold mb-3">Our Story</p>
                <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6">
                  Three Decades of Quality Construction
                </h2>
                <div className="space-y-4 text-muted leading-relaxed">
                  <p>
                    Founded in Newcastle upon Tyne in 1994, A & J Crawford
                    Construction began with a simple mission: to deliver
                    exceptional construction services with honesty, integrity,
                    and uncompromising quality.
                  </p>
                  <p>
                    Over the past three decades, we have grown from a small
                    local builder to an award-winning construction company
                    serving clients across Tyneside, the North East, and
                    nationwide. Our success is built on the foundation of
                    skilled craftsmanship, reliable service, and genuine care
                    for every project we undertake.
                  </p>
                  <p>
                    Today, we remain a family-oriented business that treats
                    every client&apos;s project as if it were our own. Our team of
                    dedicated professionals brings together decades of combined
                    experience across all construction trades, allowing us to
                    handle projects of any size and complexity.
                  </p>
                </div>
              </div>

              {/* Image Placeholder */}
              <div className="relative">
                <div className="aspect-[4/3] bg-cream rounded-2xl overflow-hidden relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-navy/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg
                          className="w-10 h-10 text-navy"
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
                      <p className="text-muted text-sm">Est. 1994</p>
                    </div>
                  </div>
                </div>

                {/* Experience Card */}
                <div className="absolute -bottom-6 -right-6 bg-navy rounded-xl shadow-2xl p-6 text-white">
                  <p className="text-4xl font-bold text-gold">30+</p>
                  <p className="text-white/80 text-sm">Years Experience</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Awards & Accreditations */}
        <section className="section-padding bg-cream">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Award Card */}
              <div className="bg-navy rounded-2xl p-10 text-center">
                <div className="w-24 h-24 bg-gold rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg
                    className="w-12 h-12 text-charcoal"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Northern Heavenly Builder Award
                </h3>
                <p className="text-white/70">
                  Recognised for excellence in construction and customer service
                </p>
              </div>

              {/* FMB Membership */}
              <div>
                <p className="text-gold font-semibold mb-3">
                  Awards & Accreditations
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6">
                  Recognised for Excellence
                </h2>
                <p className="text-muted leading-relaxed mb-8">
                  Our commitment to quality has been recognised with the
                  prestigious Northern Heavenly Builder Award, and we are proud
                  members of the Federation of Master Builders (FMB).
                </p>

                <div className="bg-white rounded-xl p-6 border border-border">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-navy rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-7 h-7 text-gold"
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
                    <div>
                      <h3 className="font-bold text-charcoal text-lg mb-2">
                        Federation of Master Builders
                      </h3>
                      <p className="text-muted text-sm leading-relaxed">
                        As FMB members, we adhere to a strict code of practice
                        that ensures high standards of workmanship, fair
                        contracts, and professional conduct. This gives our
                        clients peace of mind and protection.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-gold font-semibold mb-3">Our Values</p>
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">
                What We Stand For
              </h2>
              <p className="text-muted leading-relaxed">
                These core values guide everything we do and define how we work
                with our clients.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value) => (
                <div key={value.title} className="text-center">
                  <div className="w-16 h-16 bg-navy rounded-xl flex items-center justify-center text-gold mx-auto mb-6">
                    {value.icon}
                  </div>
                  <h3 className="text-lg font-bold text-charcoal mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Team */}
        <section className="section-padding bg-navy">
          <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-gold font-semibold mb-3">Our Team</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Full In-House Expertise
              </h2>
              <p className="text-white/70 leading-relaxed">
                Unlike many contractors, we employ a complete team of skilled
                tradespeople. This means better quality control, consistent
                standards, and seamless project delivery.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member) => (
                <div
                  key={member.role}
                  className="bg-white/5 rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <h3 className="text-lg font-bold text-white mb-2">
                    {member.role}
                  </h3>
                  <p className="text-white/60 text-sm">{member.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-white/70">
                Plus structural engineers, project managers, and administrative
                support
              </p>
            </div>
          </div>
        </section>

        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
