import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice } from '../utils';

export default function ProductCard({ product }) {
  const { userInfo } = useAuth();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const wishlisted = isWishlisted(product._id);

  const handleWishlist = (e) => {
    e.preventDefault();
    if (!userInfo) return;
    toggleWishlist(product);
  };

  return (
    <Link
      to={`/products/${product._id}`}
      className="bg-[var(--color-card)] border border-[var(--color-line)] rounded-sm hover:shadow-lg hover:-translate-y-0.5 transition-all p-4 flex flex-col relative"
    >
      {userInfo && (
        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 z-10 text-lg"
          aria-label="Toggle wishlist"
        >
          {wishlisted ? '❤️' : '🤍'}
        </button>
      )}

      <div className="h-40 bg-[var(--color-paper)] rounded-sm mb-3 flex items-center justify-center overflow-hidden">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
        ) : (
          <span className="text-[var(--color-ink-muted)] text-sm">No image</span>
        )}
      </div>

      <h3 className="font-display font-semibold text-[var(--color-ink)]">{product.name}</h3>
      <p className="text-xs uppercase tracking-wide text-[var(--color-forest)] mb-2">
        {product.category}
      </p>

      <div className="tag-notch relative mt-auto inline-block bg-[var(--color-ink)] text-[var(--color-paper)] price-tag text-sm px-3 py-1 rounded-sm w-fit">
        {formatPrice(product.price)}
      </div>
    </Link>
  );
}
