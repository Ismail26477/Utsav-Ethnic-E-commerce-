import { Award, Heart, Users, Sparkles } from "lucide-react";

const values = [
  { icon: Award, title: "Heritage Craft", desc: "Every piece celebrates centuries-old Indian textile traditions, handcrafted by skilled artisans." },
  { icon: Heart, title: "Made with Love", desc: "We pour passion into every stitch, ensuring each garment tells a story of dedication." },
  { icon: Users, title: "Community First", desc: "Supporting local artisan communities and preserving traditional weaving techniques." },
  { icon: Sparkles, title: "Premium Quality", desc: "Only the finest fabrics and materials, sourced from trusted mills across India." },
];

const stats = [
  { number: "10K+", label: "Happy Customers" },
  { number: "500+", label: "Artisans Supported" },
  { number: "15K+", label: "Products Crafted" },
  { number: "50+", label: "Cities Served" },
];

const AboutPage = () => {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="gradient-hero py-20 md:py-28">
        <div className="container mx-auto px-4 text-center">
          <p className="font-elegant text-gold text-lg tracking-widest uppercase mb-3">Our Story</p>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-cream mb-4">About Utsav Ethnic</h1>
          <p className="font-elegant text-xl text-cream/70 max-w-2xl mx-auto">
            Where tradition meets elegance — celebrating India's rich textile heritage since 2015
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">Our Journey</h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-4">
              Utsav Ethnic was born from a deep love for Indian craftsmanship. Founded in 2015 in the heart of Delhi's historic Chandni Chowk, we started as a small family-run boutique with a simple mission: to bring the finest handcrafted ethnic wear to every doorstep across India.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed mb-4">
              Today, we work with over 500 artisans from Varanasi, Jaipur, Lucknow, and Surat, preserving age-old weaving techniques like Banarasi brocade, Chikankari embroidery, and Bandhani tie-dye. Each piece in our collection is a testament to the skill and dedication of these master craftsmen.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed">
              From bridal lehengas to festive kurtas, every Utsav Ethnic creation is designed to make you feel extraordinary on your most cherished occasions.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-display text-3xl md:text-4xl font-bold text-gold">{stat.number}</p>
                <p className="font-body text-sm text-primary-foreground/70 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="font-elegant text-accent text-lg tracking-widest uppercase mb-2">What We Stand For</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-card p-6 rounded-lg shadow-card text-center">
                <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <v.icon size={24} className="text-accent" />
                </div>
                <h3 className="font-display text-lg font-bold text-card-foreground mb-2">{v.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
