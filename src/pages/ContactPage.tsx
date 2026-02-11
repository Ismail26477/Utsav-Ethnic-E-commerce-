import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { toast } from "sonner";

const contactInfo = [
  { icon: Phone, title: "Phone", details: ["+91 98765 43210", "+91 11 2345 6789"] },
  { icon: Mail, title: "Email", details: ["info@utsavethnic.com", "support@utsavethnic.com"] },
  { icon: MapPin, title: "Visit Us", details: ["123 Fashion Street", "Chandni Chowk, Delhi 110006"] },
  { icon: Clock, title: "Working Hours", details: ["Mon - Sat: 10AM - 8PM", "Sunday: 11AM - 6PM"] },
];

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent successfully! We'll get back to you within 24 hours.");
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="gradient-hero py-20 md:py-28">
        <div className="container mx-auto px-4 text-center">
          <p className="font-elegant text-gold text-lg tracking-widest uppercase mb-3">Get In Touch</p>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-cream mb-4">Contact Us</h1>
          <p className="font-elegant text-xl text-cream/70 max-w-xl mx-auto">
            We'd love to hear from you. Reach out for orders, queries, or just to say hello!
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 md:py-16">
        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12 md:mb-16">
          {contactInfo.map((c) => (
            <div key={c.title} className="bg-card p-6 rounded-lg shadow-card text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <c.icon size={20} className="text-accent" />
              </div>
              <h3 className="font-display text-base font-bold text-card-foreground mb-2">{c.title}</h3>
              {c.details.map((d) => (
                <p key={d} className="font-body text-sm text-muted-foreground">{d}</p>
              ))}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Form */}
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground mb-6">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-border rounded-lg px-4 py-3 font-body text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent"
                />
                <input
                  type="email"
                  required
                  placeholder="Your Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-border rounded-lg px-4 py-3 font-body text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full border border-border rounded-lg px-4 py-3 font-body text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent"
                />
                <input
                  type="text"
                  placeholder="Subject"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full border border-border rounded-lg px-4 py-3 font-body text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent"
                />
              </div>
              <textarea
                required
                placeholder="Your Message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full border border-border rounded-lg px-4 py-3 font-body text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent resize-none"
              />
              <button
                type="submit"
                className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-body font-bold tracking-wider uppercase hover:bg-maroon-light transition-colors flex items-center gap-2"
              >
                <Send size={16} /> Send Message
              </button>
            </form>
          </div>

          {/* Map */}
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground mb-6">Find Our Store</h2>
            <div className="rounded-lg overflow-hidden shadow-card h-80 md:h-full min-h-[320px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.6743784484377!2d77.2273!3d28.6562!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd0b0f7f5b23%3A0x2b0b0b0b0b0b0b0b!2sChandni%20Chowk%2C%20Delhi!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Utsav Ethnic Store Location"
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ContactPage;
