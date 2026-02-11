import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";

const slides = [
  {
    image: hero1,
    title: "Timeless Elegance",
    subtitle: "Handcrafted Saree Collection",
    cta: "Explore Sarees",
    link: "/shop",
  },
  {
    image: hero2,
    title: "Royal Heritage",
    subtitle: "Premium Sherwani Collection",
    cta: "Shop Sherwanis",
    link: "/shop",
  },
  {
    image: hero3,
    title: "Wedding Season",
    subtitle: "Bridal & Groom Collection 2025",
    cta: "View Collection",
    link: "/shop",
  },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent((p) => (p + 1) % slides.length), []);
  const prev = useCallback(() => setCurrent((p) => (p - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative h-[60vh] md:h-[80vh] overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 gradient-overlay" />
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4">
              <div
                className={`max-w-xl transition-all duration-700 delay-200 ${
                  i === current ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                <p className="font-elegant text-gold text-lg md:text-xl mb-2 tracking-widest uppercase">
                  {slide.subtitle}
                </p>
                <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-cream mb-6 leading-tight">
                  {slide.title}
                </h2>
                <Link
                  to={slide.link}
                  className="inline-block bg-accent text-accent-foreground px-8 py-3 md:py-4 rounded-lg font-body font-bold tracking-wider uppercase hover:bg-gold-dark transition-colors shadow-gold"
                >
                  {slide.cta}
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Controls */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-background/20 backdrop-blur-sm flex items-center justify-center text-cream hover:bg-background/40 transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-background/20 backdrop-blur-sm flex items-center justify-center text-cream hover:bg-background/40 transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-all ${
              i === current ? "bg-gold w-8" : "bg-cream/40"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
