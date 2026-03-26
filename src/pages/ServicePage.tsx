import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Check, ArrowRight } from "lucide-react";

const serviceData: Record<string, { title: string; description: string; image: string; features: string[] }> = {
  "personal-care": {
    title: "Personal Care Services",
    description: "Dignified assistance for daily living activities. We assist with bathing, dressing, grooming, mobility transfers, toileting, incontinence care, and medication reminders.",
    image: "/images/hero-couple.jpg",
    features: ["Bathing & hygiene assistance", "Dressing & grooming", "Mobility & transfer support", "Toileting & incontinence care", "Medication reminders", "Meal preparation"],
  },
  "companion-care": {
    title: "Companion Care",
    description: "Building connections and combating loneliness. Friendly conversations, meal preparation, light housekeeping, errands, and recreational activities.",
    image: "/images/companion-care.jpg",
    features: ["Friendly companionship", "Meal preparation", "Light housekeeping", "Errand assistance", "Recreational activities", "Social engagement support"],
  },
  "respite-care": {
    title: "Respite Care",
    description: "Support for family caregivers when they need it most. Flexible scheduling, reliable caregivers, and peace of mind while you rest and recharge.",
    image: "/images/respite-care.jpg",
    features: ["Flexible scheduling", "Reliable caregiver coverage", "Short-term or ongoing support", "Emergency respite available", "Weekend & holiday care", "Peace of mind for families"],
  },
  "in-facility-care": {
    title: "In-Facility Care",
    description: "Supplemental care for residents in assisted living or skilled nursing facilities. One-on-one companionship, advocacy, and personalized attention.",
    image: "/images/facility-care.jpg",
    features: ["One-on-one companionship", "Patient advocacy", "Personalized attention", "Supplement facility care", "Transition support", "Family communication"],
  },
  "specialized-care": {
    title: "Specialized Care",
    description: "Expert support for chronic and cognitive conditions including Alzheimer's, dementia, Parkinson's disease, and post-surgery recovery care.",
    image: "/images/specialized-care.jpg",
    features: ["Alzheimer's & dementia care", "Parkinson's disease support", "Post-surgery recovery", "Chronic condition management", "Cognitive stimulation", "Safety monitoring"],
  },
  "end-of-life-care": {
    title: "End-of-Life Care",
    description: "Comfort and compassion during life's final journey. Pain management, emotional support, and assistance with daily needs for peace and dignity.",
    image: "/images/end-of-life-care.jpg",
    features: ["Comfort-focused care", "Emotional & spiritual support", "Daily living assistance", "Family support & guidance", "Coordination with hospice", "Dignity-centered approach"],
  },
  "rehabilitation": {
    title: "Rehabilitation Services",
    description: "Comprehensive rehabilitation support to help restore strength, mobility, and independence after illness, injury, or hospitalization.",
    image: "/images/specialized-care.jpg",
    features: ["Physical therapy support", "Occupational therapy assistance", "Strength & mobility exercises", "Balance & fall prevention", "Daily activity retraining", "Progress monitoring & reporting"],
  },
  "post-surgery-recovery": {
    title: "Post-Surgery Recovery Care",
    description: "Dedicated recovery support following surgical procedures. Assistance with mobility, wound care monitoring, medication management, and daily activities.",
    image: "/images/respite-care.jpg",
    features: ["Post-operative mobility support", "Wound care monitoring", "Medication management", "Nutrition & meal preparation", "Transportation to follow-ups", "Recovery progress tracking"],
  },
};

const ServicePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? serviceData[slug] : null;

  if (!service) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Service Not Found</h1>
          <Link to="/" className="text-primary underline">Return Home</Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block px-4 py-1.5 text-xs font-medium border border-border rounded-full mb-6">Our Services</span>
                <h1 className="text-4xl md:text-5xl font-bold mb-6">{service.title}</h1>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">{service.description}</p>
                <div className="space-y-3 mb-8">
                  {service.features.map((f) => (
                    <div key={f} className="flex items-center gap-3">
                      <div className="shrink-0 w-5 h-5 rounded-full bg-primary-light flex items-center justify-center">
                        <Check className="h-3 w-3 text-primary" />
                      </div>
                      <span className="text-sm">{f}</span>
                    </div>
                  ))}
                </div>
                <Link to="/scheduling" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:opacity-90 transition-opacity">
                  Schedule a Consultation <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <img src={service.image} alt={service.title} className="rounded-2xl w-full h-[400px] object-cover shadow-lg" loading="lazy" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ServicePage;
