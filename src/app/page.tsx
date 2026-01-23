import {
  Header,
  Footer,
  Hero,
  ServicesGrid,
  WhyChooseUs,
  FeaturedProjects,
  Testimonials,
  ServiceAreas,
  ContactCTA,
} from "@/components";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServicesGrid />
        <WhyChooseUs />
        <FeaturedProjects />
        <Testimonials />
        <ServiceAreas />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
