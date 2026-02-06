import { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import POSProductCard from '../components/pos/POSProductCard';
import Cart from '../components/pos/Cart';
import Receipt from '../components/receipt/Receipt';
import Modal from '../components/shared/Modal';

export default function POSPage() {
  const { products, processSale } = useInventory();
  const [cart, setCart] = useState([]);
  const [completedSale, setCompletedSale] = useState(null);
  const [showCart, setShowCart] = useState(false);

  function getCartQuantity(productId) {
    const item = cart.find((i) => i.productId === productId);
    return item ? item.quantity : 0;
  }

  function addToCart(product) {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) return prev;
        return prev.map((i) =>
          i.productId === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          pricePerUnit: product.pricePerUnit,
          quantity: 1,
        },
      ];
    });
  }

  function updateQuantity(productId, quantity) {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity } : i))
    );
  }

  function removeFromCart(productId) {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  }

  function clearCart() {
    setCart([]);
  }

  function handleCheckout() {
    if (cart.length === 0) return;

    // Validate stock
    for (const item of cart) {
      const product = products.find((p) => p.id === item.productId);
      if (!product || product.stock < item.quantity) {
        alert(
          `Insufficient stock for ${item.name}. Available: ${product?.stock ?? 0}`
        );
        return;
      }
    }

    const sale = processSale(cart);
    setCompletedSale(sale);
    setCart([]);
  }

  function handleNewSale() {
    setCompletedSale(null);
  }

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Point of Sale</h1>
        {/* Mobile cart toggle */}
        <button
          onClick={() => setShowCart(!showCart)}
          className="lg:hidden relative bg-primary text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
            />
          </svg>
          Cart
          {cartItemCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-danger text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {cartItemCount}
            </span>
          )}
        </button>
      </div>

      <div className="flex gap-6">
        {/* Product Grid */}
        <div className="flex-1">
          {products.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p className="text-lg font-medium">No products available</p>
              <p className="text-sm">Products need to be added by an admin.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
              {products.map((product) => (
                <POSProductCard
                  key={product.id}
                  product={product}
                  onAdd={addToCart}
                  cartQuantity={getCartQuantity(product.id)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Cart Sidebar - Desktop */}
        <div className="hidden lg:block w-80 flex-shrink-0">
          <div className="sticky top-6">
            <Cart
              items={cart}
              products={products}
              onUpdateQuantity={updateQuantity}
              onRemove={removeFromCart}
              onClear={clearCart}
              onCheckout={handleCheckout}
            />
          </div>
        </div>
      </div>

      {/* Cart - Mobile overlay */}
      {showCart && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowCart(false)}
          />
          <div className="absolute bottom-0 left-0 right-0 max-h-[80vh] overflow-y-auto bg-gray-50 rounded-t-2xl p-4">
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4" />
            <Cart
              items={cart}
              products={products}
              onUpdateQuantity={updateQuantity}
              onRemove={removeFromCart}
              onClear={clearCart}
              onCheckout={() => {
                handleCheckout();
                setShowCart(false);
              }}
            />
          </div>
        </div>
      )}

      {/* Receipt Modal */}
      <Modal
        isOpen={!!completedSale}
        onClose={handleNewSale}
        title="Sale Complete"
      >
        {completedSale && (
          <Receipt sale={completedSale} onNewSale={handleNewSale} />
        )}
      </Modal>
    </div>
  );
}
