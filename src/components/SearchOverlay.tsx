import { useState, useEffect, useRef } from "react";
import { Search, X } from "lucide-react";
import { Link } from "react-router-dom";
import { products } from "@/data/products";

interface SearchOverlayProps {
  onClose: () => void;
}

const SearchOverlay = ({ onClose }: SearchOverlayProps) => {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const filtered = query.length > 1
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.subcategory.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="fixed inset-0 z-[100] bg-primary/95 flex flex-col">
      <div className="container mx-auto px-4 pt-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-2xl text-gold">Search</h2>
          <button onClick={onClose} className="text-primary-foreground hover:text-gold">
            <X size={28} />
          </button>
        </div>

        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for sarees, sherwanis, lehengas..."
            className="w-full bg-background/10 border border-gold/30 rounded-lg py-4 pl-12 pr-4 text-primary-foreground placeholder:text-primary-foreground/50 font-body text-lg focus:outline-none focus:border-gold transition-colors"
          />
        </div>

        <div className="max-h-[60vh] overflow-y-auto">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  onClick={onClose}
                  className="flex items-center gap-4 p-4 rounded-lg bg-background/5 hover:bg-background/10 transition-colors"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div>
                    <p className="font-body text-primary-foreground font-medium">{product.name}</p>
                    <p className="text-gold font-bold">₹{product.price.toLocaleString()}</p>
                  </div>
                </Link>
              ))}
            </div>
          ) : query.length > 1 ? (
            <p className="text-primary-foreground/60 text-center font-body text-lg">
              No products found for "{query}"
            </p>
          ) : (
            <div className="text-center text-primary-foreground/40">
              <p className="font-elegant text-2xl">Start typing to search our collection</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchOverlay;
