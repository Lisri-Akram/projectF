import { ShoppingCart, Star } from "lucide-react";

const ProductCard = ({ product, onAddToCart, onProductClick }) => {
  return (
    <div 
      className="card group relative overflow-hidden gradient-card border-border hover-border-primary transition-all duration-300 cursor-pointer hover-shadow-gold"
      onClick={() => onProductClick(product)}
    >
      <div className="aspect-square overflow-hidden bg-secondary/50">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover group-hover-scale-110 transition-transform duration-500"
        />
      </div>
      
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-foreground line-clamp-2 group-hover-text-primary transition-colors">
            {product.title}
          </h3>
        </div>

        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 fill-primary text-primary" />
          <span className="text-sm text-muted-foreground">
            {product.rating.rate} ({product.rating.count})
          </span>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between pt-2">
          <span className="text-2xl font-bold gradient-gold bg-clip-text text-transparent">
            ${product.price}
          </span>
          
          <button
            className="btn-primary w-10 h-10 flex items-center justify-center shadow-gold"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;