import { useState } from "react";
import { toast } from "sonner";

const Checkout = ({ isOpen, onClose, items, total, onComplete }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Here you would integrate with your backend and SMS service
    // For now, we'll just show a success message
    toast.success("Order placed successfully! You'll receive an SMS confirmation soon.");
    onComplete();
    onClose();
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-card border border-border rounded-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Dialog Header */}
        <div className="p-6 border-b border-border">
          <h2 className="text-2xl font-bold">Checkout</h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Order Summary */}
          <div className="bg-secondary p-4 rounded-lg space-y-2">
            <h3 className="font-semibold mb-3">Order Summary</h3>
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {item.title} x {item.quantity}
                </span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="border-t border-border pt-2 mt-2">
              <div className="flex justify-between font-bold text-lg">
                <span>Total:</span>
                <span className="gradient-gold bg-clip-text text-transparent">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Customer Information */}
          <div className="space-y-4">
            <h3 className="font-semibold">Customer Information</h3>
            
            <div className="grid md-grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="name" className="block text-sm font-medium text-foreground">
                  Full Name *
                </label>
                <input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 bg-secondary border border-border rounded text-foreground placeholder-muted-foreground"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-medium text-foreground">
                  Email *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 bg-secondary border border-border rounded text-foreground placeholder-muted-foreground"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="phone" className="block text-sm font-medium text-foreground">
                  Phone Number (for SMS) *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="+1234567890"
                  className="w-full px-3 py-2 bg-secondary border border-border rounded text-foreground placeholder-muted-foreground"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="zipCode" className="block text-sm font-medium text-foreground">
                  ZIP Code *
                </label>
                <input
                  id="zipCode"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 bg-secondary border border-border rounded text-foreground placeholder-muted-foreground"
                />
              </div>

              <div className="space-y-2 md-col-span-2">
                <label htmlFor="address" className="block text-sm font-medium text-foreground">
                  Address *
                </label>
                <input
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 bg-secondary border border-border rounded text-foreground placeholder-muted-foreground"
                />
              </div>

              <div className="space-y-2 md-col-span-2">
                <label htmlFor="city" className="block text-sm font-medium text-foreground">
                  City *
                </label>
                <input
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 bg-secondary border border-border rounded text-foreground placeholder-muted-foreground"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full btn btn-primary shadow-gold text-lg py-3"
          >
            Complete Order
          </button>
        </form>
      </div>
    </div>
  );
};

export default Checkout;