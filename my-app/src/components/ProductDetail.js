import { X, Star, ShoppingCart } from "lucide-react";

const ProductDetail = ({ product, isOpen, onClose, onAddToCart }) => {
  if (!product || !isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-card border border-border rounded-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 btn-ghost w-8 h-8 z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid md-grid-cols-2 gap-0">
          {/* Image */}
          <div className="aspect-square bg-secondary/50 p-8">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Content */}
          <div className="p-8 space-y-6">
            <div>
              <span className="text-sm text-primary uppercase tracking-wider">
                {product.category}
              </span>
              <h2 className="text-3xl font-bold mt-2 mb-4">
                {product.title}
              </h2>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating.rate)
                          ? "fill-primary text-primary"
                          : "text-muted-foreground"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-muted-foreground">
                  ({product.rating.count} reviews)
                </span>
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            <div className="pt-4 border-t border-border">
              <div className="flex items-center justify-between mb-6">
                <span className="text-4xl font-bold gradient-gold bg-clip-text text-transparent">
                  ${product.price}
                </span>
                <span className="text-sm text-green-500">In Stock</span>
              </div>

              <button
                className="w-full btn btn-primary shadow-gold text-lg py-3"
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;