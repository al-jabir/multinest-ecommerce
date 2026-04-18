import { useStore } from '../../Context/StoreContext';
import { formatCurrency, getSalePrice } from '../../Utils/shop';

const ProductCard = ({ navigate, product }) => {
  const { addToCart, toggleWishlist, wishlistIds } = useStore();
  // helper থেকে sale price নিয়ে UI-তে original vs discount price দেখাই।
  const salePrice = getSalePrice(product);
  const isWishlisted = wishlistIds.includes(product.id);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white/80 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative overflow-hidden bg-slate-100 p-6">
        <span className="absolute left-4 top-4 z-10 rounded-full bg-rose-500 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-white">
          -{product.discountPercent}%
        </span>
        <button
          className={`absolute right-4 top-4 z-10 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] transition ${
            isWishlisted
              ? 'bg-amber-300 text-slate-950'
              : 'bg-white/90 text-slate-700 hover:bg-white'
          }`}
          onClick={() => toggleWishlist(product.id)}
          type="button"
        >
          {isWishlisted ? 'Saved' : 'Save'}
        </button>
        <img
          alt={product.name}
          className="relative z-0 h-64 w-full object-contain transition duration-300 group-hover:scale-105"
          src={product.image}
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
          <span>{product.category}</span>
          <span className="text-cyan-700">{product.brand}</span>
        </div>

        <div>
          <h3 className="font-serif text-2xl font-semibold text-slate-950">
            {product.name}
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-auto flex items-end justify-between gap-4">
          <div>
            <p className="text-2xl font-bold text-slate-950">
              {formatCurrency(salePrice)}
            </p>
            <p className="text-sm text-slate-500 line-through">
              {formatCurrency(product.price)}
            </p>
          </div>
          <div className="text-right text-sm text-slate-500">
            <p>{product.rating} rating</p>
            <p>{product.stock} in stock</p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            className="rounded-full border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
            onClick={() => navigate(`/product/${product.id}`)}
            type="button"
          >
            Details
          </button>
          <button
            className="rounded-full bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            onClick={() => addToCart(product.id, 1)}
            type="button"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
