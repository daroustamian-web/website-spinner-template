import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Careers = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Join Our Care Team</h1>
          <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
            At META_COMPANY_NAME, we're always looking for compassionate, dedicated individuals who want to make a real difference in people's lives. If you're passionate about caregiving and want to be part of a supportive team, we'd love to hear from you.
          </p>
          <div className="bg-secondary rounded-2xl p-8 md:p-12 text-left">
            <h2 className="text-2xl font-bold mb-4">Why Work With Us?</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex gap-3"><span className="text-primary">•</span>Competitive pay and flexible scheduling</li>
              <li className="flex gap-3"><span className="text-primary">•</span>Supportive and collaborative work environment</li>
              <li className="flex gap-3"><span className="text-primary">•</span>Ongoing training and professional development</li>
              <li className="flex gap-3"><span className="text-primary">•</span>Make a meaningful impact in your community</li>
            </ul>
            <div className="mt-8">
              <Link to="/contact" className="inline-flex px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:opacity-90 transition-opacity">
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Careers;
