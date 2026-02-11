import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Newsletter */}
      <div className="border-b border-maroon-light">
        <div className="container mx-auto px-4 py-12 text-center">
          <h3 className="font-display text-2xl md:text-3xl text-gold mb-2">Stay Connected</h3>
          <p className="font-elegant text-lg text-primary-foreground/70 mb-6">
            Subscribe for exclusive offers, new arrivals & styling tips
          </p>
          <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-background/10 border border-gold/30 rounded-lg px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/40 font-body focus:outline-none focus:border-gold"
            />
            <button className="bg-accent text-accent-foreground px-6 py-3 rounded-lg font-body font-bold tracking-wider uppercase hover:bg-gold-dark transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h4 className="font-display text-xl text-gold mb-4">✦ Utsav Ethnic</h4>
            <p className="font-body text-sm text-primary-foreground/70 leading-relaxed mb-4">
              Celebrating the rich heritage of Indian ethnic fashion with handcrafted elegance since 2015.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-primary-foreground/60 hover:text-gold transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-primary-foreground/60 hover:text-gold transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-primary-foreground/60 hover:text-gold transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-display text-lg text-gold mb-4">Quick Links</h5>
            <ul className="space-y-2 font-body text-sm">
              {[
                { name: "Home", path: "/" },
                { name: "Shop All", path: "/shop" },
                { name: "About Us", path: "/about" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-primary-foreground/70 hover:text-gold transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h5 className="font-display text-lg text-gold mb-4">Categories</h5>
            <ul className="space-y-2 font-body text-sm">
              {["Sarees", "Lehengas", "Sherwanis", "Kurtas", "Jewelry", "Anarkalis"].map((cat) => (
                <li key={cat}>
                  <Link to="/shop" className="text-primary-foreground/70 hover:text-gold transition-colors">
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="font-display text-lg text-gold mb-4">Contact Us</h5>
            <ul className="space-y-3 font-body text-sm">
              <li className="flex items-center gap-2 text-primary-foreground/70">
                <Phone size={16} className="text-gold" /> +91 98765 43210
              </li>
              <li className="flex items-center gap-2 text-primary-foreground/70">
                <Mail size={16} className="text-gold" /> info@utsavethnic.com
              </li>
              <li className="flex items-start gap-2 text-primary-foreground/70">
                <MapPin size={16} className="text-gold mt-0.5" /> 
                <span>123 Fashion Street, Chandni Chowk, Delhi 110006</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-maroon-light">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-primary-foreground/50 font-body">
            <p>© 2025 Utsav Ethnic. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-gold">Privacy Policy</a>
              <a href="#" className="hover:text-gold">Terms of Service</a>
              <a href="#" className="hover:text-gold">Shipping Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
