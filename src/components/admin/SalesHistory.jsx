import { formatCurrency, formatDate } from '../../utils/formatters';

export default function SalesHistory({ sales }) {
  if (sales.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <svg
          className="w-16 h-16 mx-auto mb-4 text-gray-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          />
        </svg>
        <p className="text-lg font-medium">No sales recorded yet</p>
        <p className="text-sm">Sales will appear here after transactions.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {sales.map((sale) => (
        <div
          key={sale.id}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-4"
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-xs text-gray-500 font-mono">
                #{sale.id.slice(0, 8)}
              </span>
              <p className="text-sm text-gray-600">{formatDate(sale.createdAt)}</p>
            </div>
            <span className="text-lg font-bold text-gray-800">
              {formatCurrency(sale.total)}
            </span>
          </div>
          <div className="border-t border-gray-100 pt-2">
            {sale.items.map((item, idx) => (
              <div
                key={idx}
                className="flex justify-between text-sm py-1"
              >
                <span className="text-gray-600">
                  {item.productName} x{item.quantity}
                </span>
                <span className="text-gray-800">
                  {formatCurrency(item.subtotal)}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
