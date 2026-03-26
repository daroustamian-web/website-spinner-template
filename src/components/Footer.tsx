import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <img src="/images/logo.png" alt="META_COMPANY_NAME" className="h-10 w-auto" />
              <span className="font-heading text-base font-bold leading-tight">META_COMPANY_NAME</span>
            </Link>
            <p className="text-sm opacity-70 leading-relaxed">
              Professional, non-medical home care services with genuine compassion. Serving META_SERVICE_AREA.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li><Link to="/services/personal-care" className="hover:opacity-100 transition-opacity">Personal Care Services</Link></li>
              <li><Link to="/services/companion-care" className="hover:opacity-100 transition-opacity">Companion Care</Link></li>
              <li><Link to="/services/respite-care" className="hover:opacity-100 transition-opacity">Respite Care</Link></li>
              <li><Link to="/services/in-facility-care" className="hover:opacity-100 transition-opacity">In-Facility Care</Link></li>
              <li><Link to="/services/specialized-care" className="hover:opacity-100 transition-opacity">Specialized Care</Link></li>
              <li><Link to="/services/end-of-life-care" className="hover:opacity-100 transition-opacity">End-of-Life Care</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li><Link to="/about" className="hover:opacity-100 transition-opacity">About Us</Link></li>
              <li><Link to="/careers" className="hover:opacity-100 transition-opacity">Careers</Link></li>
              <li><Link to="/blog" className="hover:opacity-100 transition-opacity">Blog</Link></li>
              <li><Link to="/refer-us" className="hover:opacity-100 transition-opacity">Refer Us</Link></li>
              <li><Link to="/contact" className="hover:opacity-100 transition-opacity">Contact</Link></li>
              <li><Link to="/scheduling" className="hover:opacity-100 transition-opacity">Schedule Care</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3 text-sm opacity-70">
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 mt-0.5 shrink-0" />
                <span>META_EMAIL</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 mt-0.5 shrink-0" />
                <span>META_PHONE</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>META_SERVICE_AREA</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mt-12 pt-8 text-center text-sm opacity-50">
          <p>© {new Date().getFullYear()} META_COMPANY_NAME. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
