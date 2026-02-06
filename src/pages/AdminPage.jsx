import { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import ProductList from '../components/admin/ProductList';
import ProductForm from '../components/admin/ProductForm';
import SalesHistory from '../components/admin/SalesHistory';
import Modal from '../components/shared/Modal';

export default function AdminPage() {
  const { products, sales, addProduct, editProduct, deleteProduct, updateStock } =
    useInventory();
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [activeTab, setActiveTab] = useState('products');

  function handleAddProduct(product) {
    addProduct(product);
    setShowProductForm(false);
  }

  function handleEditProduct(product) {
    editProduct(product);
    setEditingProduct(null);
  }

  function handleStartEdit(product) {
    setEditingProduct(product);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
        {activeTab === 'products' && (
          <button
            onClick={() => setShowProductForm(true)}
            className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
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
                d="M12 4v16m8-8H4"
              />
            </svg>
            Add Product
          </button>
        )}
      </div>

      <div className="flex gap-4 mb-6 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('products')}
          className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'products'
              ? 'border-primary text-primary'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Products ({products.length})
        </button>
        <button
          onClick={() => setActiveTab('sales')}
          className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'sales'
              ? 'border-primary text-primary'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Sales History ({sales.length})
        </button>
      </div>

      {activeTab === 'products' && (
        <ProductList
          products={products}
          onEdit={handleStartEdit}
          onDelete={deleteProduct}
          onUpdateStock={updateStock}
        />
      )}

      {activeTab === 'sales' && <SalesHistory sales={sales} />}

      <Modal
        isOpen={showProductForm}
        onClose={() => setShowProductForm(false)}
        title="Add New Product"
      >
        <ProductForm
          onSubmit={handleAddProduct}
          onCancel={() => setShowProductForm(false)}
        />
      </Modal>

      <Modal
        isOpen={!!editingProduct}
        onClose={() => setEditingProduct(null)}
        title="Edit Product"
      >
        {editingProduct && (
          <ProductForm
            product={editingProduct}
            onSubmit={handleEditProduct}
            onCancel={() => setEditingProduct(null)}
          />
        )}
      </Modal>
    </div>
  );
}
