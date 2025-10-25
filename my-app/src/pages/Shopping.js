import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Navbar from "../components/Navbar";
import ProductGrid from "../components/ProductGrid";
import ShoppingCart from "../components/ShoppingCart";
import ProductDetail from "../components/ProductDetail";
import Checkout from "../components/Checkout";
import { toast } from "sonner";

const Shopping = () => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch products from Platzi Fake Store API
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const response = await fetch("https://fakestoreapi.com/products");
      if (!response.ok) throw new Error("Failed to fetch products");
      return response.json();
    },
  });

  // Extract unique categories from products
  const categories = ["all", ...new Set(products.map(product => product.category))];

  // Filter products by selected category AND search query
  const filteredProducts = products.filter(product => {
    // Category filter
    const categoryMatch = selectedCategory === "all" || product.category === selectedCategory;
    
    // Search filter - only apply if there's a search query
    const searchMatch = searchQuery === "" || 
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    return categoryMatch && searchMatch;
  });

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      
      if (existingItem) {
        toast.success("Quantity updated in cart");
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      
      toast.success("Added to cart");
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id, quantity) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    toast.success("Item removed from cart");
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleCheckoutComplete = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Format category name for display
  const formatCategoryName = (category) => {
    if (category === "all") return "All Products";
    
    return category.split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <div className="min-h-screen gradient-dark">
      <Navbar 
        cartCount={cartCount} 
        onCartClick={() => setIsCartOpen(true)}
        onSearch={handleSearch}
      />
      
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 gradient-gold opacity-5"></div>
        <div className="container text-center relative z-10">
          <h1 className="text-5xl md-text-7xl font-bold mb-6 gradient-gold bg-clip-text text-transparent">
            Luxury Redefined
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our curated collection of premium products, handpicked for the discerning customer
          </p>
        </div>
      </section>

      {/* Categories Section */}
      {categories.length > 1 && (
        <section className="py-8 px-4 border-b border-border">
          <div className="container">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? "gradient-gold text-primary-foreground shadow-gold"
                      : "bg-secondary text-foreground hover:bg-secondary/80"
                  }`}
                >
                  {formatCategoryName(category)}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Products Section */}
      <section className="py-12 px-4">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold">
                {selectedCategory === "all" ? "Featured Collection" : formatCategoryName(selectedCategory)}
              </h2>
              {selectedCategory !== "all" && (
                <p className="text-muted-foreground mt-2">
                  {filteredProducts.length} products found
                </p>
              )}
            </div>
            <span className="text-muted-foreground">
              {isLoading ? "Loading..." : `${filteredProducts.length} Products`}
            </span>
          </div>

          {/* No Results Message - Only show when no products found */}
          {!isLoading && filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🛍️</div>
              <h3 className="text-xl font-semibold text-muted-foreground mb-2">
                No products found
              </h3>
              <p className="text-muted-foreground">
                {selectedCategory !== "all" 
                  ? `No products available in ${formatCategoryName(selectedCategory)}`
                  : "No products available at the moment"
                }
              </p>
            </div>
          )}
          
          <ProductGrid
            products={filteredProducts}
            onAddToCart={handleAddToCart}
            onProductClick={setSelectedProduct}
            isLoading={isLoading}
          />
        </div>
      </section>

      {/* Shopping Cart */}
      <ShoppingCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      {/* Product Detail Modal */}
      <ProductDetail
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Checkout Modal */}
      <Checkout
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        total={cartTotal}
        onComplete={handleCheckoutComplete}
      />
    </div>
  );
};

export default Shopping;