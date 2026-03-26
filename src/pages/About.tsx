import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative h-[400px] md:h-[480px] overflow-hidden">
          <img src="/images/hero-couple.jpg" alt="About META_COMPANY_NAME" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/80" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-primary-foreground max-w-2xl px-4">
              <span className="inline-block px-4 py-1.5 text-xs font-medium border border-primary-foreground/30 rounded-full mb-6">
                About META_COMPANY_NAME
              </span>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Caring for Families Like Yours{" "}
                <span className="opacity-60">When You Need Us</span>
              </h1>
              <p className="opacity-80 leading-relaxed">
                At META_COMPANY_NAME, we believe dependable, compassionate care should always be within reach. Our mission is simple — to help your loved one live safely, comfortably, and with dignity in the place they call home.
              </p>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Our Mission</h2>
              <div className="w-16 h-1 bg-primary mx-auto mb-8" />
              <p className="text-lg leading-relaxed mb-6">
                At META_COMPANY_NAME, we know that choosing a home care provider is about more than services — it's about trust, compassion, and peace of mind. Our mission is simple: to provide reliable, personalized care that allows our clients to live safely, comfortably, and with dignity in the place they call home.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We offer a wide range of services, from companionship and personal care to respite and specialized support, ensuring every client receives the care that best fits their unique needs. Our caregivers are carefully selected, thoroughly trained, and deeply committed to making a positive difference in the lives of those they serve.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                { title: "Compassion", desc: "We lead with empathy and genuine care in every interaction." },
                { title: "Reliability", desc: "Families count on us to be there, consistently and dependably." },
                { title: "Dignity", desc: "We honor every client's independence, preferences, and worth." },
              ].map((v) => (
                <div key={v.title} className="text-center p-6">
                  <h3 className="font-heading text-xl font-semibold mb-3">{v.title}</h3>
                  <p className="text-muted-foreground text-sm">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
