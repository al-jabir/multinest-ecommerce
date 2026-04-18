import CartSummary from '../Components/Shop/CartSummary';
import EmptyState from '../Components/Shop/EmptyState';
import QuantityInput from '../Components/Shop/QuantityInput';
import { useStore } from '../Context/StoreContext';
import { formatCurrency } from '../Utils/shop';

const Cart = ({ navigate }) => {
  // cartItems আর cartTotals দুটোই context থেকে derived data হিসেবে আসছে।
  const { cartItems, cartTotals, removeFromCart, updateCartQuantity } =
    useStore();

  if (cartItems.length === 0) {
    return (
      <EmptyState
        actionLabel="Browse products"
        onAction={() => navigate('/shop')}
        title="Your cart is empty"
      >
        Start with the catalog, then return here to see how subtotal and total
        calculations change.
      </EmptyState>
    );
  }

  return (
    <div className="grid gap-8 xl:grid-cols-[1.4fr_0.8fr]">
      <section className="flex flex-col gap-4">
        <div className="rounded-[2rem] border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700">
            Cart engine
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-slate-900">
            Update quantity and watch totals change
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
            This is the most practical ecommerce logic to learn first. Every
            quantity change updates line total, subtotal, shipping, VAT, and the
            final payable amount.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {cartItems.map((item) => (
            <article
              className="grid gap-5 rounded-[1.75rem] border border-slate-200/80 bg-white/80 p-5 shadow-sm backdrop-blur sm:grid-cols-[140px_1fr]"
              key={item.productId}
            >
              <div className="overflow-hidden rounded-2xl bg-slate-100 p-4">
                <img
                  alt={item.product.name}
                  className="h-full w-full object-contain"
                  src={item.product.image}
                />
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                      {item.product.category}
                    </p>
                    <h2 className="font-serif text-2xl font-semibold text-slate-900">
                      {item.product.name}
                    </h2>
                    <p className="text-sm text-slate-500">{item.product.brand}</p>
                  </div>
                  <button
                    className="w-fit rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 transition hover:border-rose-300"
                    onClick={() => removeFromCart(item.productId)}
                    type="button"
                  >
                    Remove
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                      Unit price
                    </p>
                    <p className="mt-2 text-lg font-semibold text-slate-900">
                      {formatCurrency(item.salePrice)}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                      Available stock
                    </p>
                    <p className="mt-2 text-lg font-semibold text-slate-900">
                      {item.product.stock}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                      Line total
                    </p>
                    <p className="mt-2 text-lg font-semibold text-slate-900">
                      {formatCurrency(item.lineTotal)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  {/* quantity change হলেই store নতুন summary calculate করবে */}
                  <QuantityInput
                    max={item.product.stock}
                    onChange={(nextValue) =>
                      updateCartQuantity(item.productId, nextValue)
                    }
                    value={item.quantity}
                  />
                  <button
                    className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
                    onClick={() => navigate(`/product/${item.productId}`)}
                    type="button"
                  >
                    Review product
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* summary component reuse করার ফলে cart আর checkout দুই জায়গায় একই math use হয় */}
      <CartSummary
        actionLabel="Continue to checkout"
        onAction={() => navigate('/checkout')}
        title="Order summary"
        totals={cartTotals}
      />
    </div>
  );
};

export default Cart;
