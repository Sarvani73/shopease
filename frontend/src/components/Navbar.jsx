import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function Navbar() {
  const { userInfo, logout } = useAuth();
  const { cartItems } = useCart();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();

  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-[var(--color-forest-dark)] text-white px-6 py-3 flex items-center justify-between border-b-4 border-[var(--color-clay)]">
      <Link to="/" className="flex items-center gap-2">
        <img src="/logo.svg" alt="Samu" className="h-10 w-10" />
        <span className="font-display text-2xl font-bold tracking-tight">Samu</span>
      </Link>

      <div className="flex items-center gap-5 text-sm font-medium">
        <Link to="/" className="hover:text-[var(--color-clay)] transition-colors">
          Products
        </Link>
        {userInfo && (
          <Link to="/wishlist" className="hover:text-[var(--color-clay)] transition-colors">
            Wishlist ({wishlist.length})
          </Link>
        )}
        <Link to="/cart" className="hover:text-[var(--color-clay)] transition-colors">
          Cart ({itemCount})
        </Link>

        {userInfo ? (
          <>
            <Link to="/orders" className="hover:text-[var(--color-clay)] transition-colors">
              My Orders
            </Link>
            {userInfo.role === 'admin' && (
              <Link to="/admin" className="hover:text-[var(--color-clay)] transition-colors">
                Admin
              </Link>
            )}
            <span className="text-white/60">Hi, {userInfo.name}</span>
            <button onClick={handleLogout} className="hover:text-[var(--color-clay)] transition-colors">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-[var(--color-clay)] transition-colors">
              Login
            </Link>
            <Link
              to="/signup"
              className="bg-[var(--color-clay)] text-white px-3 py-1.5 rounded-full hover:opacity-90 transition-opacity"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}