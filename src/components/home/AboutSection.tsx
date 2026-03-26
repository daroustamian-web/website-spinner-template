import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block px-4 py-1.5 text-xs font-medium border border-border rounded-full mb-6">
              About META_COMPANY_NAME
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Providing Reliable Care{" "}
              <span className="text-muted-foreground">for Your Peace of Mind</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              At META_COMPANY_NAME, we believe home is where care feels most meaningful. That's why we provide individualized in-home support designed to meet the unique needs of each client and their family. Whether it's assistance with daily routines, companionship, or specialized care, our trusted team of caregivers brings compassion, professionalism, and dedication into every visit. Serving META_SERVICE_AREA, we are committed to helping clients live comfortably and independently while giving families the reassurance they deserve.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="/images/about-caregiver.jpg"
              alt="Compassionate caregiving"
              className="rounded-2xl w-full h-[400px] object-cover shadow-lg"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
