import { useState, useEffect } from 'react';

export const useWishlist = () => {
  const [wishlist, setWishlist] = useState([]);

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('buza_wishlist');
    if (saved) {
      try {
        setWishlist(JSON.parse(saved));
      } catch (error) {
        console.error('Error loading wishlist:', error);
      }
    }
  }, []);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('buza_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const addToWishlist = (item) => {
    const exists = wishlist.find((w) => w.id === item.id);
    if (!exists) {
      setWishlist([...wishlist, item]);
      return true;
    }
    return false;
  };

  const removeFromWishlist = (itemId) => {
    setWishlist(wishlist.filter((w) => w.id !== itemId));
  };

  const isInWishlist = (itemId) => {
    return wishlist.some((w) => w.id === itemId);
  };

  const clearWishlist = () => {
    setWishlist([]);
  };

  return {
    wishlist,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    clearWishlist,
  };
};

export default useWishlist;
