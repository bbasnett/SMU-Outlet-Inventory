import { formatCurrency } from '../../utils/formatters';

export default function POSProductCard({ product, onAdd, cartQuantity }) {
  const availableStock = product.stock - cartQuantity;
  const isOutOfStock = availableStock <= 0;

  return (
    <div
      className={`bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex flex-col transition-shadow ${
        isOutOfStock ? 'opacity-60' : 'hover:shadow-md'
      }`}
    >
      <div className="w-full h-32 bg-gray-50 rounded-lg mb-3 flex items-center justify-center overflow-hidden">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <svg
            className="w-12 h-12 text-gray-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
            />
          </svg>
        )}
      </div>

      <h3 className="font-medium text-gray-800 text-sm mb-1">{product.name}</h3>
      {product.description && (
        <p className="text-xs text-gray-500 mb-2 line-clamp-1">
          {product.description}
        </p>
      )}

      <div className="mt-auto flex items-end justify-between">
        <div>
          <p className="text-lg font-bold text-gray-800">
            {formatCurrency(product.pricePerUnit)}
          </p>
          <p className="text-xs text-gray-500">per {product.unit}</p>
        </div>

        <div className="text-right">
          {isOutOfStock ? (
            <span className="inline-block px-2 py-1 text-xs font-medium text-danger bg-red-50 rounded-lg">
              Out of Stock
            </span>
          ) : (
            <>
              <button
                onClick={() => onAdd(product)}
                className="bg-primary hover:bg-primary-dark text-white text-sm font-medium px-3 py-1.5 rounded-lg transition-colors"
              >
                Add
              </button>
              <p className="text-xs text-gray-400 mt-1">{availableStock} left</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
