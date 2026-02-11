import HeroSlider from "@/components/HeroSlider";
import ProductCard from "@/components/ProductCard";
import { Link } from "react-router-dom";
import { products } from "@/data/products";
import { Truck, RefreshCw, Shield, Headphones, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import categorySarees from "@/assets/category-sarees.jpg";
import categoryMenswear from "@/assets/category-menswear.jpg";
import categoryAccessories from "@/assets/category-accessories.jpg";
import categoryLehenga from "@/assets/category-lehenga.jpg";

const categoriesData = [
  { name: "Sarees", image: categorySarees, count: "120+" },
  { name: "Menswear", image: categoryMenswear, count: "60+" },
  { name: "Lehengas", image: categoryLehenga, count: "85+" },
  { name: "Accessories", image: categoryAccessories, count: "200+" },
];

const trustFeatures = [
  { icon: Truck, title: "Free Shipping", desc: "On orders above ₹2,999" },
  { icon: RefreshCw, title: "Easy Returns", desc: "7-day return policy" },
  { icon: Shield, title: "Secure Payment", desc: "100% secure checkout" },
  { icon: Headphones, title: "24/7 Support", desc: "Dedicated assistance" },
];

const Index = () => {
  const featured = products.filter((p) => p.isBestseller || p.isNew).slice(0, 8);
  const newArrivals = products.filter((p) => p.isNew);
  const bestsellers = products.filter((p) => p.isBestseller);

  return (
    <main>
      {/* Hero Slider */}
      <HeroSlider />

      {/* Trust Bar */}
      <section className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {trustFeatures.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 100} direction="up">
                <div className="flex items-center gap-3 justify-center">
                  <f.icon size={24} className="text-accent flex-shrink-0" />
                  <div>
                    <p className="font-body font-bold text-sm text-foreground">{f.title}</p>
                    <p className="font-body text-xs text-muted-foreground">{f.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="font-elegant text-accent text-lg tracking-widest uppercase mb-2">Explore</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">Shop by Category</h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {categoriesData.map((cat, i) => (
              <ScrollReveal key={cat.name} delay={i * 150} direction="scale">
                <Link
                  to="/shop"
                  className="group relative aspect-square rounded-lg overflow-hidden block"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent group-hover:from-foreground/80 transition-colors duration-300" />
                  <div className="absolute bottom-4 left-4 group-hover:bottom-6 transition-all duration-300">
                    <h3 className="font-display text-xl md:text-2xl font-bold text-cream">{cat.name}</h3>
                    <p className="font-body text-sm text-cream/70">{cat.count} Products</p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="font-elegant text-accent text-lg tracking-widest uppercase mb-2">Curated</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">Featured Collection</h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {featured.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 100} direction="up">
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal>
            <div className="text-center mt-10">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 border-2 border-accent text-accent px-8 py-3 rounded-lg font-body font-bold tracking-wider uppercase hover:bg-accent hover:text-accent-foreground transition-colors group"
              >
                View All Products
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* New Arrivals Row */}
      {newArrivals.length > 0 && (
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="left">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="font-elegant text-accent text-lg tracking-widest uppercase mb-1">Just In</p>
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">New Arrivals</h2>
                </div>
                <Link to="/shop" className="text-accent font-body font-bold text-sm uppercase tracking-wider hover:underline flex items-center gap-1">
                  See All <ArrowRight size={14} />
                </Link>
              </div>
            </ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {newArrivals.slice(0, 4).map((product, i) => (
                <ScrollReveal key={product.id} delay={i * 100} direction="up">
                  <ProductCard product={product} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Wedding Banner */}
      <ScrollReveal direction="scale">
        <section className="relative py-20 md:py-28 gradient-hero">
          <div className="container mx-auto px-4 text-center">
            <p className="font-elegant text-gold text-lg tracking-widest uppercase mb-3">Special</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-cream mb-4">Wedding Collection 2025</h2>
            <p className="font-elegant text-xl text-cream/70 max-w-xl mx-auto mb-8">
              Discover our handpicked bridal & groom collection designed to make your special day unforgettable
            </p>
            <Link
              to="/shop"
              className="inline-block bg-accent text-accent-foreground px-8 py-4 rounded-lg font-body font-bold tracking-wider uppercase hover:bg-gold-dark transition-colors shadow-gold"
            >
              Shop Wedding Collection
            </Link>
          </div>
        </section>
      </ScrollReveal>

      {/* Bestsellers Row */}
      {bestsellers.length > 0 && (
        <section className="py-16 md:py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="right">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="font-elegant text-accent text-lg tracking-widest uppercase mb-1">Most Loved</p>
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">Bestsellers</h2>
                </div>
                <Link to="/shop" className="text-accent font-body font-bold text-sm uppercase tracking-wider hover:underline flex items-center gap-1">
                  See All <ArrowRight size={14} />
                </Link>
              </div>
            </ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {bestsellers.slice(0, 4).map((product, i) => (
                <ScrollReveal key={product.id} delay={i * 100} direction="up">
                  <ProductCard product={product} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

export default Index;
