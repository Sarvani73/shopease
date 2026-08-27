import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice } from '../utils';

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <div className="p-6 max-w-3xl mx-auto text-center">
        <p className="text-[var(--color-ink-muted)] mb-4">Your wishlist is empty.</p>
        <Link to="/" className="text-[var(--color-forest)] underline">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="font-display text-2xl font-bold mb-4 text-[var(--color-ink)]">Wishlist</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {wishlist.map((product) => (
          <div
            key={product._id}
            className="bg-[var(--color-card)] border border-[var(--color-line)] rounded-sm p-4 flex flex-col relative"
          >
            <button
              onClick={() => toggleWishlist(product)}
              className="absolute top-3 right-3 z-10 text-lg"
              aria-label="Remove from wishlist"
            >
              ❤️
            </button>
            <Link to={`/products/${product._id}`}>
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
              <div className="tag-notch relative inline-block bg-[var(--color-ink)] text-[var(--color-paper)] price-tag text-sm px-3 py-1 rounded-sm w-fit">
                {formatPrice(product.price)}
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
