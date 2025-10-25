import { X, Minus, Plus, Trash2 } from "lucide-react";

const ShoppingCart = ({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQuantity, 
  onRemoveItem,
  onCheckout 
}) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      
      {/* Cart Sidebar */}
      <div className="absolute right-0 top-0 h-full w-full sm-max-w-lg bg-card border-l border-border flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Shopping Cart</h2>
            <button onClick={onClose} className="btn-ghost w-8 h-8">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex flex-col h-full mt-6 p-6">
          {items.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <p className="text-muted-foreground">Your cart is empty</p>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 p-4 bg-secondary rounded-lg">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 object-cover rounded"
                    />
                    
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm line-clamp-2 mb-2">
                        {item.title}
                      </h4>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-primary font-bold">
                          ${item.price}
                        </span>
                        
                        <div className="flex items-center gap-2">
                          <button
                            className="btn-outline h-8 w-8 flex items-center justify-center"
                            onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          
                          <span className="w-8 text-center font-semibold">
                            {item.quantity}
                          </span>
                          
                          <button
                            className="btn-outline h-8 w-8 flex items-center justify-center"
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                          
                          <button
                            className="btn-ghost h-8 w-8 flex items-center justify-center text-destructive hover-text-destructive"
                            onClick={() => onRemoveItem(item.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-4 space-y-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span className="gradient-gold bg-clip-text text-transparent">
                    ${total.toFixed(2)}
                  </span>
                </div>
                
                <button 
                  className="w-full btn btn-primary shadow-gold text-lg py-3"
                  onClick={onCheckout}
                >
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;