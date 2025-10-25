import { useState } from "react";
import { ShoppingCart, Search, Menu } from "lucide-react";

const Navbar = ({ cartCount, onCartClick, onSearch }) => {
  const [searchValue, setSearchValue] = useState("");

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchValue(value);
    if (onSearch) {
      onSearch(value); // Pass search query to parent
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="container px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 gradient-gold rounded-lg flex items-center justify-center">
              <span className="text-2xl font-bold text-primary-foreground">L</span>
            </div>
            <span className="text-2xl font-bold gradient-gold bg-clip-text text-transparent">
              LUXE
            </span>
          </div>

          {/* Search Bar */}
          <div className="hidden md-flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <input
                type="text"
                placeholder="Search luxury products..."
                value={searchValue}
                onChange={handleSearchChange}
                className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus-ring-2 focus-ring-primary text-foreground"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button className="btn-ghost w-8 h-8 md-hidden">
              <Search className="w-5 h-5" />
            </button>
            
            <button 
              className="btn-ghost w-8 h-8 relative"
              onClick={onCartClick}
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs min-w-5 h-5 flex items-center justify-center rounded-full p-0">
                  {cartCount}
                </span>
              )}
            </button>

            <button className="btn-ghost w-8 h-8 md-hidden">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;