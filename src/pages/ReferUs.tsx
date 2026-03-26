import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Check } from "lucide-react";

const ReferUs = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Refer Someone You Care About</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">Know someone who could benefit from our home care services? Your referral helps us extend our compassionate care to more families in need.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl font-bold mb-6">Why Refer to META_COMPANY_NAME?</h2>
              <div className="space-y-6">
                {[
                  { title: "Certified Home Care Services", desc: "Our caregivers are thoroughly vetted, certified, and trained." },
                  { title: "Compassionate Professional Care", desc: "We treat each client with dignity, respect, and genuine care." },
                  { title: "Referral Appreciation Program", desc: "Ask about our referral appreciation program for families." },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="shrink-0 w-6 h-6 rounded-full bg-primary-light flex items-center justify-center mt-0.5">
                      <Check className="h-3 w-3 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/scheduling" className="inline-flex mt-8 px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:opacity-90 transition-opacity">
                Refer Someone Today
              </Link>
            </div>
            <img src="/images/specialized-care.jpg" alt="Caregiver helping senior" className="rounded-2xl w-full h-[380px] object-cover shadow-lg" loading="lazy" />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ReferUs;
