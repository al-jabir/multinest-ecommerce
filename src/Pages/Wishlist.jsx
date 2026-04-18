import EmptyState from '../Components/Shop/EmptyState';
import ProductCard from '../Components/Shop/ProductCard';
import { useStore } from '../Context/StoreContext';

const Wishlist = ({ navigate }) => {
  const { wishlistProducts } = useStore();

  if (wishlistProducts.length === 0) {
    return (
      <EmptyState
        actionLabel="Explore shop"
        onAction={() => navigate('/shop')}
        title="Wishlist is empty"
      >
        Save products here when you are not ready to buy immediately.
      </EmptyState>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <section className="rounded-[2rem] border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700">
          Wishlist
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold text-slate-900">
          Saved products for later decisions
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
          Wishlist is useful business logic because not every shopper purchases
          immediately. Sometimes they compare, save, and return later.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {wishlistProducts.map((product) => (
          <ProductCard key={product.id} navigate={navigate} product={product} />
        ))}
      </section>
    </div>
  );
};

export default Wishlist;
