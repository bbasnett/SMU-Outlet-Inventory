import { APP_NAME } from '../../constants/appConfig';
import { formatCurrency, formatDate } from '../../utils/formatters';

export default function Receipt({ sale, onNewSale }) {
  function handlePrint() {
    window.print();
  }

  return (
    <div>
      {/* Printable receipt */}
      <div className="receipt-printable">
        <div className="text-center mb-4">
          <h2 className="text-lg font-bold">{APP_NAME}</h2>
          <p className="text-xs text-gray-500">{formatDate(sale.createdAt)}</p>
          <p className="text-xs text-gray-500 font-mono">
            Receipt #{sale.id.slice(0, 8).toUpperCase()}
          </p>
        </div>

        <div className="border-t border-dashed border-gray-300 my-3" />

        {/* Items table */}
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-gray-500">
              <th className="text-left pb-2">Item</th>
              <th className="text-center pb-2">Qty</th>
              <th className="text-right pb-2">Price</th>
              <th className="text-right pb-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {sale.items.map((item, idx) => (
              <tr key={idx} className="border-t border-gray-100">
                <td className="py-1.5 text-gray-800">{item.productName}</td>
                <td className="py-1.5 text-center text-gray-600">
                  {item.quantity}
                </td>
                <td className="py-1.5 text-right text-gray-600">
                  {formatCurrency(item.pricePerUnit)}
                </td>
                <td className="py-1.5 text-right font-medium text-gray-800">
                  {formatCurrency(item.subtotal)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="border-t border-dashed border-gray-300 my-3" />

        {/* Total */}
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold">Total</span>
          <span className="text-lg font-bold">
            {formatCurrency(sale.total)}
          </span>
        </div>

        <div className="border-t border-dashed border-gray-300 my-3" />

        <p className="text-center text-xs text-gray-500">
          Thank you for shopping with us!
        </p>
      </div>

      {/* Action buttons (hidden when printing) */}
      <div className="flex gap-3 mt-6 no-print">
        <button
          onClick={handlePrint}
          className="flex-1 bg-primary hover:bg-primary-dark text-white font-medium py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2"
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
              d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
            />
          </svg>
          Print Receipt
        </button>
        <button
          onClick={onNewSale}
          className="flex-1 bg-success hover:bg-green-700 text-white font-medium py-2.5 rounded-lg transition-colors"
        >
          New Sale
        </button>
      </div>
    </div>
  );
}
