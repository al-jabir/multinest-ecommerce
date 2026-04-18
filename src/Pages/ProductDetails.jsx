import { useEffect, useState } from 'react';
import EmptyState from '../Components/Shop/EmptyState';
import ProductCard from '../Components/Shop/ProductCard';
import QuantityInput from '../Components/Shop/QuantityInput';
import { useStore } from '../Context/StoreContext';
import {
  formatCurrency,
  getRelatedProducts,
  getSalePrice,
} from '../Utils/shop';

const ProductDetails = ({ navigate, productId }) => {
  const {
    addToCart,
    getProductById,
    products,
    toggleWishlist,
    wishlistIds,
  } = useStore();
  const [quantity, setQuantity] = useState(1);

  const product = getProductById(productId);

  useEffect(() => {
    // অন্য product-এ গেলে quantity আবার 1 থেকে শুরু করি।
    setQuantity(1);
  }, [productId]);

  if (!product) {
    return (
      <EmptyState
        actionLabel="Back to shop"
        onAction={() => navigate('/shop')}
        title="This product does not exist"
      >
        The product id in the URL did not match anything in the catalog.
      </EmptyState>
    );
  }

  const salePrice = getSalePrice(product);
  // related product logic helper function-এ রাখা হয়েছে।
  const relatedProducts = getRelatedProducts(products, product);
  const isWishlisted = wishlistIds.includes(product.id);

  return (
    <div className="flex flex-col gap-10">
      <section className="grid gap-8 rounded-[2rem] border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur lg:grid-cols-[1fr_1fr] lg:p-8">
        <div className="space-y-4">
          <div className="overflow-hidden rounded-[1.75rem] bg-slate-100 p-6">
            <img
              alt={product.name}
              className="h-full w-full object-contain"
              src={product.image}
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {product.gallery.map((galleryImage, index) => (
              <div
                className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3"
                key={`${product.id}-${index + 1}`}
              >
                <img
                  alt={`${product.name} gallery ${index + 1}`}
                  className="h-24 w-full object-contain"
                  src={galleryImage}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="rounded-full bg-cyan-100 px-3 py-1 font-semibold text-cyan-800">
                {product.category}
              </span>
              <span className="rounded-full bg-amber-100 px-3 py-1 font-semibold text-amber-700">
                {product.brand}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">
                {product.rating} / 5 rating
              </span>
            </div>
            <h1 className="font-serif text-4xl font-semibold text-slate-900">
              {product.name}
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              {product.description}
            </p>
          </div>

          <div className="flex flex-wrap items-end gap-4">
            <div>
              <p className="text-3xl font-bold text-slate-950">
                {formatCurrency(salePrice)}
              </p>
              <p className="text-sm text-slate-500 line-through">
                {formatCurrency(product.price)}
              </p>
            </div>
            <div className="rounded-2xl bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
              Save {product.discountPercent}% on this pair
            </div>
          </div>

          <div className="grid gap-5 rounded-[1.75rem] bg-slate-950 p-5 text-white sm:grid-cols-3">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                Stock
              </p>
              <p className="mt-2 text-2xl font-semibold">{product.stock}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                Sizes
              </p>
              <p className="mt-2 text-lg font-semibold">
                {product.sizes.join(', ')}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                Colors
              </p>
              <p className="mt-2 text-lg font-semibold">
                {product.colors.join(', ')}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
              Quantity
            </p>
            {/* local quantity state change হচ্ছে,
                cart update হবে addToCart click-এর পর */}
            <QuantityInput
              max={product.stock}
              onChange={setQuantity}
              value={quantity}
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              className="rounded-full bg-slate-950 px-5 py-3 font-semibold text-white transition hover:bg-slate-800"
              onClick={() => addToCart(product.id, quantity)}
              type="button"
            >
              Add {quantity} item(s) to cart
            </button>
            <button
              className="rounded-full border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
              onClick={() => toggleWishlist(product.id)}
              type="button"
            >
              {isWishlisted ? 'Saved in wishlist' : 'Save for later'}
            </button>
            <button
              className="rounded-full border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
              onClick={() => navigate('/cart')}
              type="button"
            >
              Go to cart
            </button>
          </div>

          <div className="grid gap-4 rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5 sm:grid-cols-3">
            {product.highlights.map((highlight) => (
              <div className="rounded-2xl bg-white p-4 shadow-sm" key={highlight}>
                <p className="text-sm font-medium leading-6 text-slate-700">
                  {highlight}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700">
              Related products
            </p>
            <h2 className="font-serif text-3xl font-semibold text-slate-900">
              Similar products for cross-sell logic
            </h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {relatedProducts.map((relatedProduct) => (
            <ProductCard
              key={relatedProduct.id}
              navigate={navigate}
              product={relatedProduct}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductDetails;
