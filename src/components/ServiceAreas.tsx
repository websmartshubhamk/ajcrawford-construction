const areas = [
  "Newcastle upon Tyne",
  "Gateshead",
  "Lemington",
  "Jesmond",
  "Gosforth",
  "Fenham",
  "Heaton",
  "Wallsend",
  "North Shields",
  "Tynemouth",
  "Whitley Bay",
  "Sunderland",
];

export default function ServiceAreas() {
  return (
    <section className="section-padding bg-cream">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Map Placeholder */}
          <div className="order-2 lg:order-1">
            <div className="aspect-square bg-white rounded-2xl shadow-lg overflow-hidden relative">
              {/* Placeholder for map */}
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-navy/5 to-navy/10">
                <div className="text-center p-8">
                  <div className="w-20 h-20 bg-navy rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-10 h-10 text-gold"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <p className="text-charcoal font-bold text-lg mb-2">
                    Newcastle & North East
                  </p>
                  <p className="text-muted text-sm">
                    Serving the region since 1994
                  </p>
                </div>
              </div>

              {/* Decorative pins */}
              <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-gold rounded-full shadow-lg animate-pulse" />
              <div className="absolute top-1/2 right-1/3 w-4 h-4 bg-gold rounded-full shadow-lg animate-pulse delay-300" />
              <div className="absolute bottom-1/3 left-1/2 w-4 h-4 bg-gold rounded-full shadow-lg animate-pulse delay-500" />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <p className="text-gold font-semibold mb-3">Coverage</p>
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6">
              Areas We Serve
            </h2>
            <p className="text-muted leading-relaxed mb-8">
              Based in Newcastle upon Tyne, we provide construction services
              across Tyneside, the North East, and nationwide for larger
              projects. No job is too far for quality work.
            </p>

            {/* Areas Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              {areas.map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-2 text-charcoal"
                >
                  <svg
                    className="w-4 h-4 text-green flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm">{area}</span>
                </div>
              ))}
            </div>

            {/* UK Wide Note */}
            <div className="p-4 bg-navy/5 rounded-xl border border-navy/10">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-navy rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5 text-gold"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-charcoal">UK Wide Projects</p>
                  <p className="text-muted text-sm">
                    For larger projects, we travel across the UK. Contact us to
                    discuss your requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
