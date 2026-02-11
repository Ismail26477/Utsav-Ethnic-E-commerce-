import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ShoppingBag, Heart, Menu, X, User } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import SearchOverlay from "./SearchOverlay";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();
  const { totalWishlistItems } = useWishlist();
  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-primary shadow-elevated">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Mobile menu toggle */}
            <button
              className="lg:hidden text-primary-foreground"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <h1 className="font-display text-xl md:text-2xl font-bold text-gold">
                ✦ Utsav Ethnic
              </h1>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-primary-foreground font-body text-sm tracking-wider uppercase hover:text-gold transition-colors duration-300"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3 md:gap-5">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="text-primary-foreground hover:text-gold transition-colors"
                aria-label="Search"
              >
                <Search size={20} />
              </button>
              <Link to="/wishlist" className="relative text-primary-foreground hover:text-gold transition-colors hidden md:block">
                <Heart size={20} />
                {totalWishlistItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {totalWishlistItems}
                  </span>
                )}
              </Link>
              <Link to="/auth" className="text-primary-foreground hover:text-gold transition-colors hidden md:block">
                <User size={20} />
              </Link>
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative text-primary-foreground hover:text-gold transition-colors"
                aria-label="Cart"
              >
                <ShoppingBag size={20} />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-primary border-t border-maroon-light">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-primary-foreground font-body text-sm tracking-wider uppercase hover:text-gold transition-colors py-2"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/wishlist"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-primary-foreground font-body text-sm tracking-wider uppercase hover:text-gold transition-colors py-2 flex items-center gap-2"
              >
                <Heart size={16} /> Wishlist {totalWishlistItems > 0 && `(${totalWishlistItems})`}
              </Link>
              <Link
                to="/auth"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-primary-foreground font-body text-sm tracking-wider uppercase hover:text-gold transition-colors py-2 flex items-center gap-2"
              >
                <User size={16} /> Login / Sign Up
              </Link>
            </nav>
          </div>
        )}
      </header>

      {isSearchOpen && <SearchOverlay onClose={() => setIsSearchOpen(false)} />}
    </>
  );
};

export default Navbar;
