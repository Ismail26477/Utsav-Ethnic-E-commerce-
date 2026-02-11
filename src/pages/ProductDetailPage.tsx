import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Star, Heart, Truck, RefreshCw, Shield, Minus, Plus, ChevronRight, Ruler } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import ReviewSection from "@/components/ReviewSection";
import SizeGuideModal from "@/components/SizeGuideModal";

const ProductDetailPage = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-display text-2xl text-foreground mb-4">Product Not Found</h2>
          <Link to="/shop" className="text-accent hover:underline font-body">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const isWished = isInWishlist(product.id);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, selectedSize || product.sizes[0], selectedColor || product.colors[0]);
  };

  const toggleWish = () => {
    if (isWished) removeFromWishlist(product.id);
    else addToWishlist(product);
  };

  return (
    <main className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-muted/50 py-3">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm font-body text-muted-foreground">
            <Link to="/" className="hover:text-accent">Home</Link>
            <ChevronRight size={14} />
            <Link to="/shop" className="hover:text-accent">Shop</Link>
            <ChevronRight size={14} />
            <span className="text-foreground">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Image */}
          <div className="relative aspect-[3/4] rounded-lg overflow-hidden group">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            {discount > 0 && (
              <span className="absolute top-4 left-4 bg-destructive text-destructive-foreground text-sm font-bold px-3 py-1 rounded font-body">
                -{discount}% OFF
              </span>
            )}
          </div>

          {/* Details */}
          <div>
            <p className="font-body text-sm text-accent uppercase tracking-wider mb-2">{product.subcategory}</p>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-border"}
                  />
                ))}
              </div>
              <span className="font-body text-sm text-muted-foreground">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="font-display text-3xl font-bold text-foreground">₹{product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <>
                  <span className="font-body text-lg text-muted-foreground line-through">
                    ₹{product.originalPrice.toLocaleString()}
                  </span>
                  <span className="font-body text-sm font-bold text-destructive">Save ₹{(product.originalPrice - product.price).toLocaleString()}</span>
                </>
              )}
            </div>

            <p className="font-body text-muted-foreground leading-relaxed mb-6">{product.description}</p>

            {/* Size */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-body font-bold text-sm uppercase tracking-wider">Size</h3>
                <button
                  onClick={() => setShowSizeGuide(true)}
                  className="flex items-center gap-1 font-body text-sm text-accent hover:underline"
                >
                  <Ruler size={14} /> Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border rounded-lg font-body text-sm transition-all hover:scale-105 ${
                      selectedSize === size
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-border text-foreground hover:border-accent"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color */}
            <div className="mb-6">
              <h3 className="font-body font-bold text-sm uppercase tracking-wider mb-3">Color</h3>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 border rounded-lg font-body text-sm transition-all hover:scale-105 ${
                      selectedColor === color
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-border text-foreground hover:border-accent"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <h3 className="font-body font-bold text-sm uppercase tracking-wider mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border border-border rounded-lg flex items-center justify-center hover:bg-muted transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="font-body font-bold text-lg w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 border border-border rounded-lg flex items-center justify-center hover:bg-muted transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-8">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-primary text-primary-foreground py-4 rounded-lg font-body font-bold tracking-wider uppercase hover:bg-maroon-light transition-all hover:shadow-elevated"
              >
                Add to Bag
              </button>
              <button
                onClick={toggleWish}
                className={`w-14 border rounded-lg flex items-center justify-center transition-all hover:scale-105 ${
                  isWished ? "border-destructive bg-destructive/10" : "border-border hover:border-accent"
                }`}
              >
                <Heart size={20} className={isWished ? "fill-destructive text-destructive" : ""} />
              </button>
            </div>

            {/* Trust */}
            <div className="grid grid-cols-3 gap-4 border-t border-border pt-6">
              {[
                { icon: Truck, text: "Free Shipping" },
                { icon: RefreshCw, text: "Easy Returns" },
                { icon: Shield, text: "Secure Payment" },
              ].map((f) => (
                <div key={f.text} className="flex flex-col items-center gap-1 text-center">
                  <f.icon size={18} className="text-accent" />
                  <span className="font-body text-xs text-muted-foreground">{f.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews */}
        <ReviewSection productRating={product.rating} productReviews={product.reviews} />

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-16 md:mt-20">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      <SizeGuideModal isOpen={showSizeGuide} onClose={() => setShowSizeGuide(false)} category={product.category} />
    </main>
  );
};

export default ProductDetailPage;
