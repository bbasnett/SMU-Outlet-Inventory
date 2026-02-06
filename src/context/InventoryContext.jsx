import { createContext, useContext, useReducer, useState, useEffect } from 'react';
import { STORAGE_KEYS, ADMIN_PIN } from '../constants/appConfig';
import { DEFAULT_PRODUCTS } from '../constants/defaultProducts';
import { loadFromStorage, saveToStorage } from '../utils/storage';

const InventoryContext = createContext();

function productReducer(state, action) {
  switch (action.type) {
    case 'ADD_PRODUCT':
      return [...state, action.payload];
    case 'EDIT_PRODUCT':
      return state.map((p) =>
        p.id === action.payload.id
          ? { ...p, ...action.payload, updatedAt: new Date().toISOString() }
          : p
      );
    case 'DELETE_PRODUCT':
      return state.filter((p) => p.id !== action.payload);
    case 'UPDATE_STOCK':
      return state.map((p) =>
        p.id === action.payload.productId
          ? {
              ...p,
              stock: p.stock + action.payload.quantity,
              updatedAt: new Date().toISOString(),
            }
          : p
      );
    case 'PROCESS_SALE':
      return state.map((product) => {
        const cartItem = action.payload.items.find(
          (i) => i.productId === product.id
        );
        if (cartItem) {
          return {
            ...product,
            stock: product.stock - cartItem.quantity,
            updatedAt: new Date().toISOString(),
          };
        }
        return product;
      });
    default:
      return state;
  }
}

function initProducts() {
  const initialized = loadFromStorage(STORAGE_KEYS.INITIALIZED, false);
  if (!initialized) {
    saveToStorage(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
    saveToStorage(STORAGE_KEYS.INITIALIZED, true);
    return DEFAULT_PRODUCTS;
  }
  return loadFromStorage(STORAGE_KEYS.PRODUCTS, []);
}

export function InventoryProvider({ children }) {
  const [products, dispatch] = useReducer(productReducer, null, initProducts);
  const [sales, setSales] = useState(() =>
    loadFromStorage(STORAGE_KEYS.SALES, [])
  );
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.PRODUCTS, products);
  }, [products]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SALES, sales);
  }, [sales]);

  function login(pin) {
    if (pin === ADMIN_PIN) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  }

  function logout() {
    setIsAuthenticated(false);
  }

  function addProduct(product) {
    dispatch({
      type: 'ADD_PRODUCT',
      payload: {
        ...product,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    });
  }

  function editProduct(product) {
    dispatch({ type: 'EDIT_PRODUCT', payload: product });
  }

  function deleteProduct(productId) {
    dispatch({ type: 'DELETE_PRODUCT', payload: productId });
  }

  function updateStock(productId, quantity) {
    dispatch({ type: 'UPDATE_STOCK', payload: { productId, quantity } });
  }

  function processSale(cartItems) {
    const saleItems = cartItems.map((item) => ({
      productId: item.productId,
      productName: item.name,
      quantity: item.quantity,
      pricePerUnit: item.pricePerUnit,
      subtotal: item.quantity * item.pricePerUnit,
    }));

    const total = saleItems.reduce((sum, item) => sum + item.subtotal, 0);

    const sale = {
      id: crypto.randomUUID(),
      items: saleItems,
      total,
      createdAt: new Date().toISOString(),
    };

    dispatch({ type: 'PROCESS_SALE', payload: { items: saleItems } });
    setSales((prev) => [sale, ...prev]);

    return sale;
  }

  const value = {
    products,
    sales,
    isAuthenticated,
    login,
    logout,
    addProduct,
    editProduct,
    deleteProduct,
    updateStock,
    processSale,
  };

  return (
    <InventoryContext.Provider value={value}>
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return context;
}
