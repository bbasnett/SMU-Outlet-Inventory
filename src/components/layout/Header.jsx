import { Link, useLocation } from 'react-router-dom';
import { useInventory } from '../../context/InventoryContext';
import { APP_NAME } from '../../constants/appConfig';

export default function Header() {
  const { isAuthenticated, logout } = useInventory();
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path
      ? 'bg-primary-dark text-white'
      : 'text-blue-100 hover:bg-primary-dark hover:text-white';

  return (
    <header className="bg-primary shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
              />
            </svg>
            <span className="text-white font-bold text-xl">{APP_NAME}</span>
          </Link>

          <nav className="flex items-center gap-2">
            <Link
              to="/"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/')}`}
            >
              POS
            </Link>
            <Link
              to={isAuthenticated ? '/admin' : '/admin/login'}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/admin')}`}
            >
              Admin
            </Link>
            {isAuthenticated && (
              <button
                onClick={logout}
                className="ml-2 px-3 py-2 rounded-md text-sm font-medium text-blue-100 hover:bg-primary-dark hover:text-white transition-colors"
              >
                Logout
              </button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
