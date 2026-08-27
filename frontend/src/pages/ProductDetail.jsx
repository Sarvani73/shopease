import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice, getMarketplaceLinks } from '../utils';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { userInfo } = useAuth();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const [reviews, setReviews] = useState([]);
  const [avgRating, setAvgRating] = useState(0);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewError, setReviewError] = useState('');

  const loadReviews = () => {
    api.get(`/reviews/${id}`).then(({ data }) => {
      setReviews(data.reviews);
      setAvgRating(data.avgRating);
    });
  };

  useEffect(() => {
    api.get(`/products/${id}`).then(({ data }) => setProduct(data));
    loadReviews();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!product) {
    return <p className="p-6 text-[var(--color-ink-muted)]">Loading...</p>;
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewError('');
    try {
      await api.post(`/reviews/${id}`, { rating: reviewRating, comment: reviewComment });
      setReviewComment('');
      setReviewRating(5);
      loadReviews();
    } catch (err) {
      setReviewError(err.response?.data?.message || 'Failed to submit review');
    }
  };

  const wishlisted = isWishlisted(product._id);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <button onClick={() => navigate(-1)} className="text-sm text-[var(--color-ink-muted)] mb-4">
        ← Back
      </button>

      <div className="bg-[var(--color-card)] border border-[var(--color-line)] rounded-sm p-6 flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-64 h-64 bg-[var(--color-paper)] rounded-sm flex items-center justify-center overflow-hidden shrink-0">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
          ) : (
            <span className="text-[var(--color-ink-muted)]">No image</span>
          )}
        </div>

        <div className="flex-1">
          <div className="flex items-start justify-between">
            <h1 className="font-display text-2xl font-bold text-[var(--color-ink)]">{product.name}</h1>
            {userInfo && (
              <button onClick={() => toggleWishlist(product)} className="text-2xl" aria-label="Toggle wishlist">
                {wishlisted ? '❤️' : '🤍'}
              </button>
            )}
          </div>
          <p className="text-xs uppercase tracking-wide text-[var(--color-forest)] mb-2">{product.category}</p>
          {reviews.length > 0 && (
            <p className="text-sm text-[var(--color-ink-muted)] mb-2">
              {'★'.repeat(Math.round(avgRating))}
              {'☆'.repeat(5 - Math.round(avgRating))} ({reviews.length} review
              {reviews.length !== 1 ? 's' : ''})
            </p>
          )}
          <p className="text-[var(--color-ink)] mb-4">{product.description}</p>
          <div className="tag-notch relative inline-block bg-[var(--color-ink)] text-[var(--color-paper)] price-tag text-lg px-4 py-1.5 rounded-sm mb-4 w-fit">
            {formatPrice(product.price)}
          </div>
          <p className="text-sm text-[var(--color-ink-muted)] mb-4">
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </p>

          <div className="flex items-center gap-3 mb-4">
            <input
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="border border-[var(--color-line)] rounded-sm px-3 py-2 w-20 bg-[var(--color-card)]"
            />
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="bg-[var(--color-forest)] text-white px-4 py-2 rounded-sm disabled:opacity-50 hover:bg-[var(--color-forest-dark)] transition-colors"
            >
              {added ? 'Added!' : 'Add to Cart'}
            </button>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-[var(--color-ink-muted)] mb-2">
              Compare on other sites
            </p>
            <div className="flex flex-wrap gap-2">
              {getMarketplaceLinks(product.name).map((site) => (
                <a
                  key={site.name}
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm border border-[var(--color-line)] rounded-sm px-3 py-1.5 hover:border-[var(--color-forest)] hover:text-[var(--color-forest)] transition-colors"
                >
                  {site.name} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="font-display text-xl font-bold text-[var(--color-ink)] mb-4">Reviews</h2>

        {userInfo && (
          <form
            onSubmit={handleReviewSubmit}
            className="bg-[var(--color-card)] border border-[var(--color-line)] rounded-sm p-4 mb-4 flex flex-col gap-3"
          >
            <div className="flex items-center gap-2">
              <label className="text-sm text-[var(--color-ink-muted)]">Rating:</label>
              <select
                value={reviewRating}
                onChange={(e) => setReviewRating(Number(e.target.value))}
                className="border border-[var(--color-line)] rounded-sm px-2 py-1"
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} star{n !== 1 ? 's' : ''}
                  </option>
                ))}
              </select>
            </div>
            <textarea
              placeholder="Share your thoughts on this product..."
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              required
              className="border border-[var(--color-line)] rounded-sm px-3 py-2"
            />
            {reviewError && <p className="text-[var(--color-clay)] text-sm">{reviewError}</p>}
            <button
              type="submit"
              className="bg-[var(--color-forest)] text-white px-4 py-2 rounded-sm w-fit hover:bg-[var(--color-forest-dark)] transition-colors"
            >
              Submit Review
            </button>
          </form>
        )}

        {reviews.length === 0 ? (
          <p className="text-[var(--color-ink-muted)] text-sm">No reviews yet — be the first to share your thoughts.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {reviews.map((r) => (
              <div key={r._id} className="bg-[var(--color-card)] border border-[var(--color-line)] rounded-sm p-3">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-semibold text-[var(--color-ink)] text-sm">{r.userName}</span>
                  <span className="text-sm text-[var(--color-forest)]">
                    {'★'.repeat(r.rating)}
                    {'☆'.repeat(5 - r.rating)}
                  </span>
                </div>
                <p className="text-sm text-[var(--color-ink-muted)]">{r.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
