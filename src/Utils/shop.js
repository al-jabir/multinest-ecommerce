const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export function formatCurrency(value) {
  return currencyFormatter.format(value);
}

export function getSalePrice(product) {
  // discount percent apply করে final selling price বের করি।
  const discount = (product.price * product.discountPercent) / 100;
  return Number((product.price - discount).toFixed(2));
}

export function getCategories(products) {
  // duplicate category বাদ দিয়ে filter list বানাই।
  return ['All', ...new Set(products.map((product) => product.category))];
}

export function findProductById(products, productId) {
  return products.find((product) => product.id === productId) ?? null;
}

export function filterProducts(products, filters) {
  // search input normalize করলে matching সহজ হয়।
  const normalizedSearch = filters.searchTerm.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      filters.category === 'All' || product.category === filters.category;

    // search শুধু name না, brand/category/tag এর উপরও কাজ করে।
    const searchableContent = [
      product.name,
      product.brand,
      product.category,
      ...product.tags,
    ]
      .join(' ')
      .toLowerCase();

    const matchesSearch =
      normalizedSearch.length === 0 ||
      searchableContent.includes(normalizedSearch);

    return matchesCategory && matchesSearch;
  });

  return filteredProducts.sort((firstProduct, secondProduct) => {
    // filter-এর পর sort apply করি।
    switch (filters.sortBy) {
      case 'price-low':
        return getSalePrice(firstProduct) - getSalePrice(secondProduct);
      case 'price-high':
        return getSalePrice(secondProduct) - getSalePrice(firstProduct);
      case 'rating':
        return secondProduct.rating - firstProduct.rating;
      case 'stock':
        return secondProduct.stock - firstProduct.stock;
      default:
        return Number(secondProduct.featured) - Number(firstProduct.featured);
    }
  });
}

export function buildCartItems(cartItems, products) {
  // cart-এ শুধু productId + quantity রাখি,
  // পরে main product data join করে detailed item বানাই।
  return cartItems
    .map((cartItem) => {
      const product = findProductById(products, cartItem.productId);

      if (!product) {
        return null;
      }

      const salePrice = getSalePrice(product);
      const quantity = Math.min(cartItem.quantity, product.stock);

      return {
        ...cartItem,
        product,
        quantity,
        salePrice,
        lineTotal: Number((salePrice * quantity).toFixed(2)),
        originalLineTotal: Number((product.price * quantity).toFixed(2)),
      };
    })
    .filter(Boolean);
}

export function calculateCartTotals(cartItems) {
  // subtotal, shipping, vat, total সব cart data থেকে derive করি।
  const subtotal = cartItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const originalSubtotal = cartItems.reduce(
    (sum, item) => sum + item.originalLineTotal,
    0,
  );
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const shipping = subtotal === 0 ? 0 : subtotal >= 250 ? 0 : 12;
  const vat = Number((subtotal * 0.05).toFixed(2));
  const savings = Number((originalSubtotal - subtotal).toFixed(2));
  const total = Number((subtotal + shipping + vat).toFixed(2));

  return {
    itemCount,
    lineCount: cartItems.length,
    subtotal,
    shipping,
    vat,
    savings,
    total,
    freeShippingGap: subtotal >= 250 ? 0 : Number((250 - subtotal).toFixed(2)),
  };
}

export function getRelatedProducts(products, currentProduct, limit = 4) {
  // একই category বা কাছাকাছি tag match হলে related product দেখাই।
  return products
    .filter(
      (product) =>
        product.id !== currentProduct.id &&
        (product.category === currentProduct.category ||
          product.tags.some((tag) => currentProduct.tags.includes(tag))),
    )
    .slice(0, limit);
}
