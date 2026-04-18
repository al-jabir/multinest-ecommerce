import payment1 from '../../assets/payment-1.svg';
import payment2 from '../../assets/payment-2.svg';
import payment3 from '../../assets/payment-3.svg';
import payment4 from '../../assets/payment-4.svg';
import payment5 from '../../assets/payment-5.svg';
import payment6 from '../../assets/payment-6.svg';
import serviceIcon1 from '../../assets/service-icon-1.svg';
import serviceIcon2 from '../../assets/service-icon-2.svg';
import serviceIcon3 from '../../assets/service-icon-3.svg';
import serviceIcon4 from '../../assets/service-icon-4.svg';
import { useStore } from '../../Context/StoreContext';

const quickLinks = [
  { href: '#/', label: 'Home' },
  { href: '#/shop', label: 'Shop' },
  { href: '#/wishlist', label: 'Wishlist' },
  { href: '#/cart', label: 'Cart' },
  { href: '#/checkout', label: 'Checkout' },
];

const learningLinks = [
  'Catalog data stays in one source of truth.',
  'Cart totals are derived, not hardcoded.',
  'Checkout turns form data into an order object.',
];

const serviceCards = [
  {
    icon: serviceIcon1,
    title: 'Fast Delivery',
    description: 'Shipping rules are already connected to cart total logic.',
  },
  {
    icon: serviceIcon2,
    title: 'Secure Payment',
    description: 'Accepted payment methods are ready to support checkout flow.',
  },
  {
    icon: serviceIcon3,
    title: 'Easy Returns',
    description: 'A good store footer should lower friction and build trust.',
  },
  {
    icon: serviceIcon4,
    title: 'Live Support',
    description: 'Use support messaging to reassure shoppers before purchase.',
  },
];

const paymentIcons = [payment1, payment2, payment3, payment4, payment5, payment6];

const Footer = () => {
  const { cartCount, categories, products, wishlistCount } = useStore();

  return (
    <footer className="mt-6 border-t border-slate-200/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.55),rgba(241,245,249,0.92))]">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <section className="overflow-hidden rounded-[2.4rem] border border-slate-200/80 bg-slate-950 text-white shadow-[0_30px_90px_-35px_rgba(15,23,42,0.95)]">
          <div className="grid gap-6 p-6 sm:p-8 xl:grid-cols-[1.05fr_0.95fr] xl:p-10">
            <div className="flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-200">
                  Footer / Store Confidence
                </p>
                <h2 className="max-w-2xl font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  A better footer should close the page with trust, clarity, and
                  direction.
                </h2>
                <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                  Instead of ending with a plain text block, this footer now
                  behaves more like a real ecommerce footer: service promises,
                  quick links, payment visibility, and useful store context.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  className="rounded-full bg-amber-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-200"
                  href="#/shop"
                >
                  Explore products
                </a>
                <a
                  className="rounded-full border border-white/15 px-5 py-3 font-semibold text-white transition hover:border-white/35 hover:bg-white/5"
                  href="#/checkout"
                >
                  Go to checkout
                </a>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
                  <p className="text-3xl font-semibold">{products.length}</p>
                  <p className="mt-1 text-sm text-slate-300">Products live</p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
                  <p className="text-3xl font-semibold">{categories.length - 1}</p>
                  <p className="mt-1 text-sm text-slate-300">Shop categories</p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
                  <p className="text-3xl font-semibold">{cartCount + wishlistCount}</p>
                  <p className="mt-1 text-sm text-slate-300">Saved interactions</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {serviceCards.map((card) => (
                <article
                  className="rounded-[1.8rem] border border-white/10 bg-white/5 p-5 backdrop-blur"
                  key={card.title}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                    <img alt={card.title} className="h-6 w-6 object-contain" src={card.icon} />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    {card.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.15fr_0.75fr_0.85fr_1fr]">
          <article className="rounded-[2rem] border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700">
              Multinest
            </p>
            <h3 className="mt-3 font-serif text-3xl font-semibold text-slate-950">
              React ecommerce lab with business logic first.
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">
              This project is structured to help you understand how catalog
              data, cart math, wishlist state, and checkout payloads connect in
              a real storefront flow.
            </p>
          </article>

          <article className="rounded-[2rem] border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700">
              Quick Links
            </p>
            <div className="mt-4 flex flex-col gap-3">
              {quickLinks.map((link) => (
                <a
                  className="w-fit text-sm font-medium text-slate-600 transition hover:text-slate-950"
                  href={link.href}
                  key={link.label}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </article>

          <article className="rounded-[2rem] border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700">
              Learning Notes
            </p>
            <div className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
              {learningLinks.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </article>

          <article className="rounded-[2rem] border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700">
              Payment Methods
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {paymentIcons.map((icon, index) => (
                <div
                  className="flex h-14 w-20 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50"
                  key={index + 1}
                >
                  <img alt={`Payment ${index + 1}`} className="max-h-7 w-auto object-contain" src={icon} />
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Clear payment visibility makes the footer feel more trustworthy
              and more complete on real storefront screens.
            </p>
          </article>
        </section>

        <div className="flex flex-col gap-3 border-t border-slate-200/80 pt-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>Multinest ecommerce lab. Built for learning, shaped like a store.</p>
          <div className="flex flex-wrap gap-4">
            <a className="transition hover:text-slate-900" href="#/shop">
              Catalog
            </a>
            <a className="transition hover:text-slate-900" href="#/cart">
              Cart
            </a>
            <a className="transition hover:text-slate-900" href="#/checkout">
              Checkout
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
