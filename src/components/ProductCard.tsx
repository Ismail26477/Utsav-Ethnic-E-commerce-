import { Heart, ShoppingBag, Eye, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const wished = isInWishlist(product.id);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const toggleWish = () => {
    if (wished) removeFromWishlist(product.id);
    else addToWishlist(product);
  };

  return (
    <div className="group bg-card rounded-lg overflow-hidden shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all duration-300">
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-accent text-accent-foreground text-xs font-bold px-2 py-1 rounded font-body">
              NEW
            </span>
          )}
          {discount > 0 && (
            <span className="bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded font-body">
              -{discount}%
            </span>
          )}
          {product.isBestseller && (
            <span className="bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded font-body">
              BESTSELLER
            </span>
          )}
        </div>

        {/* Hover actions */}
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100">
          <div className="flex gap-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={() => addToCart(product, product.sizes[0], product.colors[0])}
              className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-body text-sm font-bold flex items-center gap-2 hover:bg-maroon-light transition-colors"
            >
              <ShoppingBag size={16} /> Add to Bag
            </button>
            <Link
              to={`/product/${product.id}`}
              className="bg-background text-foreground p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <Eye size={16} />
            </Link>
          </div>
        </div>

        {/* Wishlist */}
        <button
          onClick={toggleWish}
          className="absolute top-3 right-3 w-8 h-8 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-background transition-all hover:scale-110"
        >
          <Heart size={16} className={wished ? "fill-destructive text-destructive" : "text-foreground"} />
        </button>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs text-muted-foreground font-body uppercase tracking-wider mb-1">
          {product.subcategory}
        </p>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-display text-sm md:text-base font-semibold text-card-foreground hover:text-accent transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                className={i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-border"}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground font-body">({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mt-2">
          <span className="font-body font-bold text-foreground">₹{product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <span className="font-body text-sm text-muted-foreground line-through">
              ₹{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
