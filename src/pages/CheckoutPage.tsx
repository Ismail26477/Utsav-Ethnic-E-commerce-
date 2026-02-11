import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Link } from "react-router-dom";
import { Check, CreditCard, Truck, Package, ChevronRight, ShieldCheck, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const steps = [
  { id: 1, label: "Shipping", icon: Truck },
  { id: 2, label: "Payment", icon: CreditCard },
  { id: 3, label: "Review", icon: Package },
];

const CheckoutPage = () => {
  const { items, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const { toast } = useToast();

  const [shipping, setShipping] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", state: "", pincode: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("cod");

  const shippingCost = totalPrice > 2999 ? 0 : 199;
  const grandTotal = totalPrice + shippingCost;

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    clearCart();
    toast({ title: "Order placed successfully!", description: "You will receive a confirmation email shortly." });
  };

  if (items.length === 0 && !orderPlaced) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Package size={64} className="mx-auto text-muted-foreground/30 mb-4" />
          <h2 className="font-display text-2xl text-foreground mb-2">Your bag is empty</h2>
          <Link to="/shop" className="text-accent hover:underline font-body">Continue Shopping</Link>
        </div>
      </main>
    );
  }

  if (orderPlaced) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={40} className="text-accent" />
          </div>
          <h2 className="font-display text-3xl font-bold text-foreground mb-2">Order Confirmed!</h2>
          <p className="font-body text-muted-foreground mb-2">Order #UE{Date.now().toString().slice(-8)}</p>
          <p className="font-body text-muted-foreground mb-8">
            Thank you for your purchase. A confirmation has been sent to your email.
          </p>
          <Link
            to="/shop"
            className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg font-body font-bold uppercase tracking-wider hover:bg-maroon-light transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-muted/30">
      {/* Step Indicator */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-center gap-2 md:gap-4">
            {steps.map((s, i) => (
              <div key={s.id} className="flex items-center gap-2 md:gap-4">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-body font-bold text-sm transition-colors ${
                      step >= s.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-border text-muted-foreground"
                    }`}
                  >
                    {step > s.id ? <Check size={16} /> : s.id}
                  </div>
                  <span className="hidden md:block font-body text-sm font-bold text-foreground">{s.label}</span>
                </div>
                {i < steps.length - 1 && (
                  <ChevronRight size={16} className="text-muted-foreground" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {step === 1 && (
              <div className="bg-card rounded-lg p-6 md:p-8 shadow-card">
                <h2 className="font-display text-xl font-bold text-foreground mb-6">Shipping Address</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { label: "First Name", key: "firstName", type: "text" },
                    { label: "Last Name", key: "lastName", type: "text" },
                    { label: "Email", key: "email", type: "email" },
                    { label: "Phone", key: "phone", type: "tel" },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="font-body text-sm font-bold text-foreground block mb-1.5">{field.label}</label>
                      <input
                        type={field.type}
                        value={shipping[field.key as keyof typeof shipping]}
                        onChange={(e) => setShipping({ ...shipping, [field.key]: e.target.value })}
                        className="w-full px-4 py-3 bg-background border border-border rounded-lg font-body text-foreground focus:outline-none focus:border-accent transition-colors"
                      />
                    </div>
                  ))}
                  <div className="md:col-span-2">
                    <label className="font-body text-sm font-bold text-foreground block mb-1.5">Address</label>
                    <input
                      type="text"
                      value={shipping.address}
                      onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg font-body text-foreground focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  {[
                    { label: "City", key: "city" },
                    { label: "State", key: "state" },
                    { label: "Pincode", key: "pincode" },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="font-body text-sm font-bold text-foreground block mb-1.5">{field.label}</label>
                      <input
                        type="text"
                        value={shipping[field.key as keyof typeof shipping]}
                        onChange={(e) => setShipping({ ...shipping, [field.key]: e.target.value })}
                        className="w-full px-4 py-3 bg-background border border-border rounded-lg font-body text-foreground focus:outline-none focus:border-accent transition-colors"
                      />
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setStep(2)}
                  className="mt-6 w-full bg-primary text-primary-foreground py-3.5 rounded-lg font-body font-bold tracking-wider uppercase hover:bg-maroon-light transition-colors"
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="bg-card rounded-lg p-6 md:p-8 shadow-card">
                <h2 className="font-display text-xl font-bold text-foreground mb-6">Payment Method</h2>
                <div className="space-y-3">
                  {[
                    { id: "cod", label: "Cash on Delivery", desc: "Pay when you receive" },
                    { id: "upi", label: "UPI", desc: "Google Pay, PhonePe, Paytm" },
                    { id: "card", label: "Credit / Debit Card", desc: "Visa, Mastercard, RuPay" },
                    { id: "netbanking", label: "Net Banking", desc: "All major banks supported" },
                  ].map((method) => (
                    <label
                      key={method.id}
                      className={`flex items-center gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${
                        paymentMethod === method.id
                          ? "border-accent bg-accent/5"
                          : "border-border hover:border-accent/50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={paymentMethod === method.id}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="accent-accent"
                      />
                      <div>
                        <p className="font-body font-bold text-foreground">{method.label}</p>
                        <p className="font-body text-sm text-muted-foreground">{method.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>

                {paymentMethod === "card" && (
                  <div className="mt-6 space-y-4 border-t border-border pt-6">
                    <div>
                      <label className="font-body text-sm font-bold text-foreground block mb-1.5">Card Number</label>
                      <input type="text" placeholder="1234 5678 9012 3456" className="w-full px-4 py-3 bg-background border border-border rounded-lg font-body focus:outline-none focus:border-accent" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="font-body text-sm font-bold text-foreground block mb-1.5">Expiry</label>
                        <input type="text" placeholder="MM/YY" className="w-full px-4 py-3 bg-background border border-border rounded-lg font-body focus:outline-none focus:border-accent" />
                      </div>
                      <div>
                        <label className="font-body text-sm font-bold text-foreground block mb-1.5">CVV</label>
                        <input type="text" placeholder="***" className="w-full px-4 py-3 bg-background border border-border rounded-lg font-body focus:outline-none focus:border-accent" />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setStep(1)}
                    className="px-6 py-3.5 border border-border rounded-lg font-body font-bold text-foreground hover:bg-muted transition-colors flex items-center gap-2"
                  >
                    <ArrowLeft size={16} /> Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="flex-1 bg-primary text-primary-foreground py-3.5 rounded-lg font-body font-bold tracking-wider uppercase hover:bg-maroon-light transition-colors"
                  >
                    Review Order
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="bg-card rounded-lg p-6 md:p-8 shadow-card">
                <h2 className="font-display text-xl font-bold text-foreground mb-6">Review Your Order</h2>
                
                <div className="mb-6">
                  <h3 className="font-body font-bold text-sm uppercase tracking-wider text-muted-foreground mb-3">Shipping To</h3>
                  <p className="font-body text-foreground">
                    {shipping.firstName} {shipping.lastName}<br />
                    {shipping.address}<br />
                    {shipping.city}, {shipping.state} - {shipping.pincode}<br />
                    {shipping.phone}
                  </p>
                </div>

                <div className="mb-6">
                  <h3 className="font-body font-bold text-sm uppercase tracking-wider text-muted-foreground mb-3">Payment</h3>
                  <p className="font-body text-foreground capitalize">{paymentMethod === "cod" ? "Cash on Delivery" : paymentMethod === "upi" ? "UPI" : paymentMethod === "card" ? "Credit/Debit Card" : "Net Banking"}</p>
                </div>

                <div>
                  <h3 className="font-body font-bold text-sm uppercase tracking-wider text-muted-foreground mb-3">Items ({items.length})</h3>
                  <div className="space-y-4">
                    {items.map((item) => (
                      <div key={item.product.id} className="flex gap-4">
                        <img src={item.product.image} alt={item.product.name} className="w-16 h-20 object-cover rounded" />
                        <div className="flex-1">
                          <p className="font-body font-medium text-sm text-foreground">{item.product.name}</p>
                          <p className="text-xs text-muted-foreground mt-1">{item.size} · {item.color} · Qty: {item.quantity}</p>
                        </div>
                        <p className="font-body font-bold text-foreground">₹{(item.product.price * item.quantity).toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 mt-8">
                  <button
                    onClick={() => setStep(2)}
                    className="px-6 py-3.5 border border-border rounded-lg font-body font-bold text-foreground hover:bg-muted transition-colors flex items-center gap-2"
                  >
                    <ArrowLeft size={16} /> Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    className="flex-1 bg-accent text-accent-foreground py-3.5 rounded-lg font-body font-bold tracking-wider uppercase hover:bg-gold-dark transition-colors flex items-center justify-center gap-2"
                  >
                    <ShieldCheck size={18} /> Place Order — ₹{grandTotal.toLocaleString()}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg p-6 shadow-card sticky top-24">
              <h3 className="font-display text-lg font-bold text-foreground mb-4">Order Summary</h3>
              <div className="space-y-3 font-body text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal ({items.length} items)</span>
                  <span className="text-foreground">₹{totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className={shippingCost === 0 ? "text-accent font-bold" : "text-foreground"}>
                    {shippingCost === 0 ? "FREE" : `₹${shippingCost}`}
                  </span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between font-bold text-base">
                  <span className="text-foreground">Total</span>
                  <span className="text-foreground">₹{grandTotal.toLocaleString()}</span>
                </div>
              </div>
              {shippingCost > 0 && (
                <p className="font-body text-xs text-accent mt-3">
                  Add ₹{(2999 - totalPrice).toLocaleString()} more for free shipping
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CheckoutPage;
