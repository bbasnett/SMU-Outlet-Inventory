import QuantityInput from '../shared/QuantityInput';
import { formatCurrency } from '../../utils/formatters';

function CartItem({ item, onUpdateQuantity, onRemove, maxStock }) {
  return (
    <div className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-800 truncate">{item.name}</p>
        <p className="text-xs text-gray-500">
          {formatCurrency(item.pricePerUnit)} x {item.quantity}
        </p>
      </div>
      <QuantityInput
        value={item.quantity}
        onChange={(qty) => onUpdateQuantity(item.productId, qty)}
        min={1}
        max={maxStock}
      />
      <p className="text-sm font-medium text-gray-800 w-20 text-right">
        {formatCurrency(item.pricePerUnit * item.quantity)}
      </p>
      <button
        onClick={() => onRemove(item.productId)}
        className="text-gray-400 hover:text-danger transition-colors"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  );
}

export default function Cart({
  items,
  products,
  onUpdateQuantity,
  onRemove,
  onClear,
  onCheckout,
}) {
  const total = items.reduce(
    (sum, item) => sum + item.pricePerUnit * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
        <svg
          className="w-12 h-12 mx-auto mb-3 text-gray-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
          />
        </svg>
        <p className="text-gray-500 text-sm">Cart is empty</p>
        <p className="text-gray-400 text-xs mt-1">Add products to start billing</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
        <h2 className="font-semibold text-gray-800">
          Cart ({items.length} {items.length === 1 ? 'item' : 'items'})
        </h2>
        <button
          onClick={onClear}
          className="text-xs text-danger hover:underline"
        >
          Clear All
        </button>
      </div>

      <div className="px-4 flex-1 overflow-y-auto max-h-[400px]">
        {items.map((item) => {
          const product = products.find((p) => p.id === item.productId);
          return (
            <CartItem
              key={item.productId}
              item={item}
              onUpdateQuantity={onUpdateQuantity}
              onRemove={onRemove}
              maxStock={product ? product.stock : item.quantity}
            />
          );
        })}
      </div>

      <div className="px-4 py-3 border-t border-gray-200 bg-gray-50 rounded-b-xl">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-gray-600">Total</span>
          <span className="text-xl font-bold text-gray-800">
            {formatCurrency(total)}
          </span>
        </div>
        <button
          onClick={onCheckout}
          className="w-full bg-success hover:bg-green-700 text-white font-medium py-2.5 rounded-lg transition-colors"
        >
          Complete Sale
        </button>
      </div>
    </div>
  );
}
