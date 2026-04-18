import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { toast } from 'react-toastify';
import { products } from '../Data/products';
import {
  buildCartItems,
  calculateCartTotals,
  filterProducts,
  findProductById,
  getCategories,
} from '../Utils/shop';

const StoreContext = createContext(null);

const CART_STORAGE_KEY = 'multinest-cart';
const WISHLIST_STORAGE_KEY = 'multinest-wishlist';
const FILTER_STORAGE_KEY = 'multinest-filters';

const defaultFilters = {
  searchTerm: '',
  category: 'All',
  sortBy: 'featured',
};

function readStorage(key, fallbackValue) {
  if (typeof window === 'undefined') {
    return fallbackValue;
  }

  try {
    const rawValue = window.localStorage.getItem(key);
    return rawValue ? JSON.parse(rawValue) : fallbackValue;
  } catch {
    return fallbackValue;
  }
}

export function StoreProvider({ children }) {
  // refresh-এর পর data ধরে রাখার জন্য শুরুতেই localStorage থেকে state তুলি।
  const [cartItems, setCartItems] = useState(() =>
    readStorage(CART_STORAGE_KEY, []),
  );
  const [wishlistIds, setWishlistIds] = useState(() =>
    readStorage(WISHLIST_STORAGE_KEY, []),
  );
  const [filters, setFilters] = useState(() =>
    readStorage(FILTER_STORAGE_KEY, defaultFilters),
  );
  const cartItemsRef = useRef(cartItems);
  const wishlistIdsRef = useRef(wishlistIds);

  useEffect(() => {
    cartItemsRef.current = cartItems;
  }, [cartItems]);

  useEffect(() => {
    wishlistIdsRef.current = wishlistIds;
  }, [wishlistIds]);

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    window.localStorage.setItem(
      WISHLIST_STORAGE_KEY,
      JSON.stringify(wishlistIds),
    );
  }, [wishlistIds]);

  useEffect(() => {
    window.localStorage.setItem(FILTER_STORAGE_KEY, JSON.stringify(filters));
  }, [filters]);

  const categories = useMemo(() => getCategories(products), []);

  // shop page-ready data এখানেই তৈরি হচ্ছে, page component শুধু consume করে।
  const filteredProducts = useMemo(
    () => filterProducts(products, filters),
    [filters],
  );

  const featuredProducts = useMemo(
    () => products.filter((product) => product.featured).slice(0, 4),
    [],
  );

  const wishlistProducts = useMemo(
    () => products.filter((product) => wishlistIds.includes(product.id)),
    [wishlistIds],
  );

  const detailedCartItems = useMemo(
    () => buildCartItems(cartItems, products),
    [cartItems],
  );

  // total values কখনো manually set করা হয়নি, সবসময় cart থেকে derive হয়েছে।
  const cartTotals = useMemo(
    () => calculateCartTotals(detailedCartItems),
    [detailedCartItems],
  );

  const setSearchTerm = (searchTerm) => {
    setFilters((currentFilters) => ({
      ...currentFilters,
      searchTerm,
    }));
  };

  const setCategory = (category) => {
    setFilters((currentFilters) => ({
      ...currentFilters,
      category,
    }));
  };

  const setSortBy = (sortBy) => {
    setFilters((currentFilters) => ({
      ...currentFilters,
      sortBy,
    }));
  };

  const clearFilters = () => {
    setFilters(defaultFilters);
  };

  const addToCart = (productId, quantity = 1) => {
    const product = findProductById(products, productId);

    if (!product) {
      toast.error('Product was not found.');
      return;
    }

    const currentCartItems = cartItemsRef.current;
    const safeQuantity = Math.max(1, Number(quantity) || 1);
    const existingItem = currentCartItems.find(
      (item) => item.productId === productId,
    );

    // item নতুন হলে cart-এ push করি।
    if (!existingItem) {
      setCartItems([
        ...currentCartItems,
        {
          productId,
          quantity: Math.min(safeQuantity, product.stock),
        },
      ]);
      toast.success(`${product.name} added to cart.`);
      return;
    }

    // item আগে থেকেই থাকলে quantity বাড়াই, তবে stock cross করতে দেই না।
    if (existingItem.quantity >= product.stock) {
      toast.info(`Only ${product.stock} item(s) available in stock.`);
      return;
    }

    setCartItems(
      currentCartItems.map((item) =>
        item.productId === productId
          ? {
              ...item,
              quantity: Math.min(item.quantity + safeQuantity, product.stock),
            }
          : item,
      ),
    );
    toast.success(`${product.name} quantity updated in cart.`);
  };

  const updateCartQuantity = (productId, quantity) => {
    const safeQuantity = Number(quantity);
    const currentCartItems = cartItemsRef.current;

    // quantity 0 বা negative হলে item remove করে দেই।
    if (safeQuantity <= 0) {
      setCartItems(
        currentCartItems.filter((item) => item.productId !== productId),
      );
      return;
    }

    setCartItems(
      currentCartItems.map((item) => {
        if (item.productId !== productId) {
          return item;
        }

        const product = findProductById(products, productId);

        if (!product) {
          return item;
        }

        return {
          ...item,
          quantity: Math.min(Math.max(1, safeQuantity), product.stock),
        };
      }),
    );
  };

  const removeFromCart = (productId) => {
    const product = findProductById(products, productId);
    const currentCartItems = cartItemsRef.current;

    if (product && currentCartItems.some((item) => item.productId === productId)) {
      toast.error(`${product.name} removed from cart.`);
    }

    setCartItems(
      currentCartItems.filter((item) => item.productId !== productId),
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const toggleWishlist = (productId) => {
    const product = findProductById(products, productId);
    const currentWishlistIds = wishlistIdsRef.current;
    const isAlreadySaved = currentWishlistIds.includes(productId);

    // wishlist-এ same action toggle pattern follow করছে।
    setWishlistIds(
      isAlreadySaved
        ? currentWishlistIds.filter((id) => id !== productId)
        : [...currentWishlistIds, productId],
    );

    if (product) {
      if (isAlreadySaved) {
        toast.info(`${product.name} removed from wishlist.`);
      } else {
        toast.success(`${product.name} saved to wishlist.`);
      }
    }
  };

  const getProductById = (productId) => findProductById(products, productId);

  const value = {
    // context value-এর মাধ্যমে page/component গুলো data + action দুইটাই পায়।
    products,
    categories,
    filters,
    filteredProducts,
    featuredProducts,
    wishlistIds,
    wishlistProducts,
    cartItems: detailedCartItems,
    cartTotals,
    cartCount: cartTotals.itemCount,
    wishlistCount: wishlistIds.length,
    setSearchTerm,
    setCategory,
    setSortBy,
    clearFilters,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    getProductById,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);

  if (!context) {
    throw new Error('useStore must be used inside StoreProvider');
  }

  return context;
}
