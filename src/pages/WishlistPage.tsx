import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

const WishlistPage = () => {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const moveToCart = (product: typeof items[0]) => {
    addToCart(product, product.sizes[0], product.colors[0]);
    removeFromWishlist(product.id);
  };

  return (
    <main className="min-h-screen">
      <div className="gradient-hero py-12 md:py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-3xl md:text-5xl font-bold text-cream">My Wishlist</h1>
          <p className="font-elegant text-lg text-cream/70 mt-2">{items.length} saved items</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-12">
        {items.length === 0 ? (
          <div className="text-center py-20">
            <Heart size={64} className="mx-auto text-muted-foreground/30 mb-6" />
            <h2 className="font-display text-2xl text-foreground mb-2">Your wishlist is empty</h2>
            <p className="font-body text-muted-foreground mb-6">Save your favorite items to buy later</p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-body font-bold uppercase tracking-wider hover:bg-maroon-light transition-colors"
            >
              Explore Shop <ArrowRight size={18} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((product) => {
              const discount = product.originalPrice
                ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
                : 0;

              return (
                <div
                  key={product.id}
                  className="bg-card rounded-lg overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 group"
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Link to={`/product/${product.id}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </Link>
                    {discount > 0 && (
                      <span className="absolute top-3 left-3 bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded font-body">
                        -{discount}%
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-muted-foreground font-body uppercase tracking-wider mb-1">
                      {product.subcategory}
                    </p>
                    <Link to={`/product/${product.id}`}>
                      <h3 className="font-display text-base font-semibold text-card-foreground hover:text-accent transition-colors line-clamp-1">
                        {product.name}
                      </h3>
                    </Link>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="font-body font-bold text-foreground">₹{product.price.toLocaleString()}</span>
                      {product.originalPrice && (
                        <span className="font-body text-sm text-muted-foreground line-through">
                          ₹{product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2 mt-4">
                      <button
                        onClick={() => moveToCart(product)}
                        className="flex-1 flex items-center justify-center gap-1.5 bg-primary text-primary-foreground py-2.5 rounded-lg font-body text-sm font-bold hover:bg-maroon-light transition-colors"
                      >
                        <ShoppingBag size={14} /> Move to Bag
                      </button>
                      <button
                        onClick={() => removeFromWishlist(product.id)}
                        className="w-10 h-10 border border-border rounded-lg flex items-center justify-center text-muted-foreground hover:text-destructive hover:border-destructive transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};

export default WishlistPage;
