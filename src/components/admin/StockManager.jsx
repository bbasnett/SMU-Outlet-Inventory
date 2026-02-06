import { useState } from 'react';

export default function StockManager({ productId, onUpdateStock, onClose }) {
  const [quantity, setQuantity] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const qty = Number(quantity);
    if (qty > 0) {
      onUpdateStock(productId, qty);
      onClose();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-2 flex items-center gap-2">
      <input
        type="number"
        min="1"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
        placeholder="Qty"
        className="w-20 px-2 py-1 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary"
        autoFocus
      />
      <button
        type="submit"
        className="text-xs px-2 py-1 bg-success text-white rounded-lg hover:bg-green-700 transition-colors"
      >
        Add
      </button>
      <button
        type="button"
        onClick={onClose}
        className="text-xs px-2 py-1 text-gray-500 hover:text-gray-700"
      >
        Cancel
      </button>
    </form>
  );
}
