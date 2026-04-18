import { useStore } from '../../Context/StoreContext';

const navigationItems = [
  { href: '#/', key: 'home', label: 'Home' },
  { href: '#/shop', key: 'shop', label: 'Shop' },
  { href: '#/wishlist', key: 'wishlist', label: 'Wishlist' },
  { href: '#/cart', key: 'cart', label: 'Cart' },
  { href: '#/checkout', key: 'checkout', label: 'Checkout' },
];

const Header = ({ route }) => {
  // cart/wishlist count global store থেকে নিয়ে header-এ দেখাই।
  const { cartCount, wishlistCount } = useStore();

  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <a className="flex items-center gap-3 text-slate-950" href="#/">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 font-serif text-lg font-semibold text-amber-300">
            M
          </span>
          <div className='hidden sm:block'>
            <p className="font-serif text-2xl font-semibold tracking-tight">
              Multinest
            </p>
            <p className="text-xs uppercase tracking-[0.22em] text-slate-500">
              React ecommerce lab
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-2 lg:flex">
          {navigationItems.map((item) => {
            const isActive =
              item.key === 'home' ? route.page === 'home' : route.page === item.key;

            return (
              <a
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-slate-950 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                }`}
                href={item.href}
                key={item.key}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:text-slate-950"
            href="#/wishlist"
          >
            Wishlist {wishlistCount}
          </a>
          <a
            className="rounded-full bg-amber-300 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
            href="#/cart"
          >
            Cart {cartCount}
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
