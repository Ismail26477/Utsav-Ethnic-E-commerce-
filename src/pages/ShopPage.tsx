import { useState, useMemo } from "react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { SlidersHorizontal, X } from "lucide-react";

const categoryFilters = ["All", "Women", "Men", "Accessories"];
const subcategoryFilters = ["All", "Sarees", "Lehengas", "Sherwanis", "Kurtas", "Anarkalis", "Jewelry", "Dupattas", "Gowns", "Suits"];
const sortOptions = [
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Rating", value: "rating" },
];

const ShopPage = () => {
  const [category, setCategory] = useState("All");
  const [subcategory, setSubcategory] = useState("All");
  const [sort, setSort] = useState("newest");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 70000]);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = [...products];

    if (category !== "All") {
      result = result.filter((p) => p.category === category.toLowerCase());
    }
    if (subcategory !== "All") {
      result = result.filter((p) => p.subcategory === subcategory);
    }
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    return result;
  }, [category, subcategory, sort, priceRange]);

  return (
    <main className="min-h-screen">
      {/* Header */}
      <div className="gradient-hero py-12 md:py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-3xl md:text-5xl font-bold text-cream">Our Collection</h1>
          <p className="font-elegant text-lg text-cream/70 mt-2">
            Discover {products.length}+ handcrafted ethnic wear pieces
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Mobile filter toggle */}
        <div className="flex items-center justify-between mb-6 lg:hidden">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-foreground font-body border border-border px-4 py-2 rounded-lg"
          >
            <SlidersHorizontal size={16} /> Filters
          </button>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-background border border-border rounded-lg px-3 py-2 font-body text-sm"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside className={`${showFilters ? 'fixed inset-0 z-50 bg-background p-6 overflow-y-auto' : 'hidden'} lg:block lg:static lg:w-64 flex-shrink-0`}>
            <div className="flex items-center justify-between lg:hidden mb-6">
              <h3 className="font-display text-xl">Filters</h3>
              <button onClick={() => setShowFilters(false)}><X size={24} /></button>
            </div>

            {/* Category */}
            <div className="mb-8">
              <h4 className="font-display text-sm font-bold text-foreground mb-3 uppercase tracking-wider">Category</h4>
              <div className="space-y-2">
                {categoryFilters.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCategory(c)}
                    className={`block w-full text-left px-3 py-2 rounded-lg font-body text-sm transition-colors ${
                      category === c ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Subcategory */}
            <div className="mb-8">
              <h4 className="font-display text-sm font-bold text-foreground mb-3 uppercase tracking-wider">Type</h4>
              <div className="space-y-2">
                {subcategoryFilters.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSubcategory(s)}
                    className={`block w-full text-left px-3 py-2 rounded-lg font-body text-sm transition-colors ${
                      subcategory === s ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="mb-8">
              <h4 className="font-display text-sm font-bold text-foreground mb-3 uppercase tracking-wider">Price Range</h4>
              <input
                type="range"
                min={0}
                max={70000}
                step={1000}
                value={priceRange[1]}
                onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                className="w-full accent-accent"
              />
              <div className="flex justify-between text-xs text-muted-foreground font-body mt-1">
                <span>₹0</span>
                <span>₹{priceRange[1].toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={() => setShowFilters(false)}
              className="w-full lg:hidden bg-primary text-primary-foreground py-3 rounded-lg font-body font-bold mt-4"
            >
              Apply Filters ({filtered.length} products)
            </button>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Desktop sort & count */}
            <div className="hidden lg:flex items-center justify-between mb-6">
              <p className="font-body text-muted-foreground">{filtered.length} products found</p>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="bg-background border border-border rounded-lg px-3 py-2 font-body text-sm"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-20">
                <p className="font-elegant text-2xl text-muted-foreground">No products found</p>
                <p className="font-body text-sm text-muted-foreground mt-2">Try adjusting your filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default ShopPage;
