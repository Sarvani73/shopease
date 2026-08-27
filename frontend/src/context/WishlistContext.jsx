import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const { userInfo } = useAuth();
  const [wishlist, setWishlist] = useState([]);

  const refreshWishlist = async () => {
    if (!userInfo) {
      setWishlist([]);
      return;
    }
    try {
      const { data } = await api.get('/wishlist');
      setWishlist(data);
    } catch {
      setWishlist([]);
    }
  };

  useEffect(() => {
    refreshWishlist();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo]);

  const isWishlisted = (productId) => wishlist.some((p) => p._id === productId);

  const toggleWishlist = async (product) => {
    if (isWishlisted(product._id)) {
      await api.delete(`/wishlist/${product._id}`);
      setWishlist((prev) => prev.filter((p) => p._id !== product._id));
    } else {
      await api.post(`/wishlist/${product._id}`);
      setWishlist((prev) => [...prev, product]);
    }
  };

  return (
    <WishlistContext.Provider value={{ wishlist, isWishlisted, toggleWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
