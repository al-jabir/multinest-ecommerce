import EmptyState from '../Components/Shop/EmptyState';
import ProductCard from '../Components/Shop/ProductCard';
import { useStore } from '../Context/StoreContext';

const sortOptions = [
  { label: 'Featured first', value: 'featured' },
  { label: 'Price: low to high', value: 'price-low' },
  { label: 'Price: high to low', value: 'price-high' },
  { label: 'Highest rated', value: 'rating' },
  { label: 'Most stock', value: 'stock' },
];

const Shop = ({ navigate }) => {
  // এই page নিজে raw data process করে না,
  // shared store থেকে filteredProducts নেয়।
  const {
    categories,
    clearFilters,
    filteredProducts,
    filters,
    setCategory,
    setSearchTerm,
    setSortBy,
  } = useStore();

  return (
    <div className="flex flex-col gap-8">
      <section className="rounded-[2rem] border border-slate-200/80 bg-white/75 p-6 shadow-sm backdrop-blur sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700">
              Shop workspace
            </p>
            <h1 className="font-serif text-3xl font-semibold text-slate-900 sm:text-4xl">
              Search, filter, and sort the catalog
            </h1>
            <p className="max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
              This page shows a very important ecommerce pattern: raw products
              go through a filter pipeline before they are rendered. That means
              the UI stays simple because the business logic is centralized.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium text-slate-700">Search</span>
              <input
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 focus:bg-white"
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search by name, brand, category, or tag"
                type="text"
                value={filters.searchTerm}
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium text-slate-700">Sort by</span>
              <select
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 focus:bg-white"
                onChange={(event) => setSortBy(event.target.value)}
                value={filters.sortBy}
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex flex-wrap gap-3">
            {/* category button click করলে global filter state update হয় */}
            {categories.map((category) => {
              const isActive = filters.category === category;

              return (
                <button
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'border-slate-950 bg-slate-950 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                  }`}
                  key={category}
                  onClick={() => setCategory(category)}
                  type="button"
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-950 px-5 py-4 text-sm text-slate-200">
            <p>
              <span className="font-semibold text-white">
                {filteredProducts.length}
              </span>{' '}
              product(s) match the current logic.
            </p>
            <button
              className="rounded-full border border-white/20 px-4 py-2 font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
              onClick={clearFilters}
              type="button"
            >
              Reset filters
            </button>
          </div>
        </div>
      </section>

      {filteredProducts.length === 0 ? (
        <EmptyState
          actionLabel="Reset and try again"
          onAction={clearFilters}
          title="No products matched your current filters"
        >
          Try a broader search term or return the category back to All.
        </EmptyState>
      ) : (
        <>
          {/* এখানে শুধুই final product list render হচ্ছে। */}
          <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                navigate={navigate}
                product={product}
              />
            ))}
          </section>
        </>
      )}
    </div>
  );
};

export default Shop;
