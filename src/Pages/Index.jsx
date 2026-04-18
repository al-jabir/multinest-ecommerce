import aboutImage1 from '../assets/About.webp';
import aboutImage2 from '../assets/About2.webp';
import aboutImage3 from '../assets/About3.webp';
import brandLogo1 from '../assets/brand-logo-1.png';
import brandLogo2 from '../assets/brand-logo-2.png';
import brandLogo3 from '../assets/brand-logo-3.png';
import brandLogo4 from '../assets/brand-logo-4.png';
import brandLogo5 from '../assets/brand-logo-5.png';
import brandLogo6 from '../assets/brand-logo-6.png';
import collectionImage1 from '../assets/Collection_Image1.webp';
import collectionImage2 from '../assets/Collection_Image2.webp';
import collectionImage3 from '../assets/Collection_Image3.webp';
import collectionImage4 from '../assets/Collection_Image4.webp';
import heroLead from '../assets/Hero-1.png';
import sectionBanner from '../assets/section-banner.jpg';
import heroImage from '../assets/shoes-banner-image-01.png';
import nightRunner from '../assets/shoes_block.webp';
import sprintBanner from '../assets/your_snacker_banner.webp';
import teamImage1 from '../assets/team-1.webp';
import teamImage2 from '../assets/team-2.webp';
import teamImage3 from '../assets/team-3.webp';
import ProductCard from '../Components/Shop/ProductCard';
import { useStore } from '../Context/StoreContext';

const partnerLogos = [
  { image: brandLogo1, name: 'Stride Union' },
  { image: brandLogo2, name: 'Apex Motion' },
  { image: brandLogo3, name: 'North Sprint' },
  { image: brandLogo4, name: 'Prime Court' },
  { image: brandLogo5, name: 'Urban Track' },
  { image: brandLogo6, name: 'Mono Fleet' },
];

const collectionCards = [
  {
    image: collectionImage1,
    title: 'Travel Light',
    description:
      'Neutral daily sneakers built for airport days, city walks, and easy layering.',
  },
  {
    image: collectionImage2,
    title: 'Studio Clean',
    description:
      'Minimal pairs designed for clean silhouettes and soft premium finishing.',
  },
  {
    image: collectionImage3,
    title: 'Street Edit',
    description:
      'Statement soles and bold lines for shoppers who want more edge in their outfits.',
  },
  {
    image: collectionImage4,
    title: 'Weekend Motion',
    description:
      'Casual collections that sit between comfort, movement, and all-day styling.',
  },
];

const aboutHighlights = [
  'Premium materials chosen for repeat wear, not shelf display only.',
  'Balanced catalog mix so casual, running, and training shoppers all find a fit.',
  'Product pages designed to teach pricing, stock, and cart logic together.',
];

const discoverCards = [
  {
    image: sectionBanner,
    kicker: 'Discover / Court Heat',
    title: 'Editorial campaigns help products feel like a drop, not just a list.',
    description:
      'This block is where a real storefront usually pushes seasonal launches, limited colors, or a new category story.',
  },
  {
    image: sprintBanner,
    kicker: 'Discover / Sprint Lab',
    title: 'Performance styles for athletes who buy with intent.',
    description:
      'Use focused promo sections like this to guide users into a narrower, high-conversion product journey.',
  },
  {
    image: nightRunner,
    kicker: 'Discover / Night Run',
    title: 'Dark-mode energy for training and after-hours release drops.',
    description:
      'Strong contrast banners help different collections feel distinct without changing the entire store.',
  },
];

const teamMembers = [
  {
    image: teamImage1,
    name: 'Ari Nolan',
    role: 'Product Curator',
    description:
      'Shapes the catalog so best sellers, new drops, and low-stock products stay balanced.',
  },
  {
    image: teamImage2,
    name: 'Maya Quinn',
    role: 'Visual Merchant',
    description:
      'Turns raw products into landing page stories through collection, brand, and discover sections.',
  },
  {
    image: teamImage3,
    name: 'Leo Hart',
    role: 'Customer Experience Lead',
    description:
      'Focuses on the details shoppers actually feel: pricing clarity, trust, and checkout confidence.',
  },
];

const Index = ({ navigate }) => {
  const { categories, featuredProducts, products, cartTotals } = useStore();

  return (
    <div className="flex flex-col gap-12">
      <section className="relative overflow-hidden rounded-[2.5rem] border border-white/70 bg-slate-950 px-6 py-8 text-white shadow-[0_30px_90px_-35px_rgba(15,23,42,0.95)] sm:px-8 lg:px-12 lg:py-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(251,191,36,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(56,189,248,0.14),transparent_24%)]" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="flex flex-col gap-7">
            <span className="w-fit rounded-full border border-amber-300/25 bg-amber-300/10 px-4 py-1 text-sm font-medium text-amber-100">
              Hero Section / Storefront Landing
            </span>

            <div className="space-y-5">
              <h1 className="max-w-2xl font-serif text-4xl font-semibold leading-[0.95] tracking-tight sm:text-5xl xl:text-[4.6rem]">
                Built for movement. Styled for shoppers with taste.
              </h1>
              <p className="max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
                A cleaner hero now leads the storefront with one primary visual,
                a sharper message, and store rules that shoppers can understand
                before they even open the cart.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 text-sm font-medium text-slate-200">
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                Premium everyday styles
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                Free shipping after $250
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                Wishlist and cart ready
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                className="rounded-full bg-amber-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-200"
                onClick={() => navigate('/shop')}
                type="button"
              >
                Shop the catalog
              </button>
              <button
                className="rounded-full border border-white/20 px-5 py-3 font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
                onClick={() => navigate('/cart')}
                type="button"
              >
                Review cart logic
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
                <p className="text-3xl font-semibold">{products.length}</p>
                <p className="mt-1 text-sm text-slate-300">Active products</p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
                <p className="text-3xl font-semibold">{categories.length - 1}</p>
                <p className="mt-1 text-sm text-slate-300">Shop categories</p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
                <p className="text-3xl font-semibold">{cartTotals.itemCount}</p>
                <p className="mt-1 text-sm text-slate-300">Items in cart</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            <article className="relative overflow-hidden rounded-[2.2rem] border border-white/10 bg-gradient-to-br from-amber-50 via-white to-orange-100 p-5 shadow-[0_28px_80px_-35px_rgba(249,115,22,0.55)] sm:p-7">
              <div className="absolute left-5 top-5 rounded-full border border-slate-300/70 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-700 backdrop-blur">
                New season drop
              </div>
              <div className="grid items-center gap-6 sm:grid-cols-[0.72fr_1.28fr]">
                <div className="pt-12 sm:pt-16">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">
                    Curated Hero
                  </p>
                  <h2 className="mt-3 font-serif text-3xl font-semibold text-slate-950">
                    Motion-first sneakers with a cleaner visual story.
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    One strong product visual works better than several cramped
                    cards. It helps the store feel more premium and easier to scan.
                  </p>
                </div>
                <div className="relative flex min-h-[280px] items-end justify-center sm:min-h-[360px]">
                  <div className="absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.35),transparent_62%)] blur-2xl" />
                  <img
                    alt="Featured shoe render"
                    className="relative z-10 max-h-[340px] w-full object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.3)] sm:max-h-[390px]"
                    src={heroImage}
                  />
                </div>
              </div>
            </article>

            <div className="grid gap-4 md:grid-cols-[1.15fr_0.85fr]">
              <article className="overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/90 shadow-xl">
                <img
                  alt="Hero promo banner"
                  className="h-44 w-full object-cover object-center"
                  src={heroLead}
                />
                <div className="border-t border-slate-200/80 px-5 py-4 text-slate-900">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
                    Weekend offer
                  </p>
                  <p className="mt-2 text-lg font-semibold">
                    Sports shoes with lighter friction in the buying journey.
                  </p>
                </div>
              </article>

              <article className="rounded-[1.8rem] border border-white/10 bg-white/5 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-200">
                  Fast insight
                </p>
                <h2 className="mt-3 max-w-xs font-serif text-3xl font-semibold leading-tight text-white">
                  Free shipping starts after $250.
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Clear store rules reduce friction and help users understand
                  the value of adding one more item before checkout.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-[2rem] border border-slate-200/80 bg-white/75 p-6 shadow-sm backdrop-blur sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700">
              Brand Section
            </p>
            <h2 className="font-serif text-3xl font-semibold text-slate-900">
              Partner labels that make the storefront feel established
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-slate-600">
            A brand strip builds trust fast. It tells shoppers the store carries
            recognizable names and gives the landing page a more commercial
            feel.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
          {partnerLogos.map((logo) => (
            <article
              className="flex min-h-28 items-center justify-center rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-1 hover:bg-white hover:shadow-lg"
              key={logo.name}
            >
              <img
                alt={logo.name}
                className="max-h-10 w-auto object-contain grayscale transition hover:grayscale-0"
                src={logo.image}
              />
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="flex flex-col justify-center gap-5 rounded-[2rem] border border-slate-200/80 bg-white/75 p-6 shadow-sm backdrop-blur sm:p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700">
              About Section
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-slate-900">
              A storefront story gives the catalog a point of view
            </h2>
          </div>

          <p className="text-sm leading-7 text-slate-600 sm:text-base">
            About blocks are not just filler. In a real ecommerce site, they
            explain why the store exists, what kind of products it curates, and
            why the customer should trust the buying experience.
          </p>

          <div className="space-y-3">
            {aboutHighlights.map((highlight) => (
              <div
                className="rounded-[1.5rem] border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-7 text-slate-700"
                key={highlight}
              >
                {highlight}
              </div>
            ))}
          </div>

          <button
            className="w-fit rounded-full bg-slate-950 px-5 py-3 font-semibold text-white transition hover:bg-slate-800"
            onClick={() => navigate('/shop')}
            type="button"
          >
            Browse all styles
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-[1.05fr_0.95fr]">
          <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-xl">
            <img
              alt="About lifestyle one"
              className="h-full w-full object-cover"
              src={aboutImage1}
            />
          </div>
          <div className="grid gap-4">
            <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-xl">
              <img
                alt="About lifestyle two"
                className="h-56 w-full object-cover"
                src={aboutImage2}
              />
            </div>
            <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-xl">
              <img
                alt="About lifestyle three"
                className="h-56 w-full object-cover"
                src={aboutImage3}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700">
              Collection Section
            </p>
            <h2 className="font-serif text-3xl font-semibold text-slate-900">
              Curated collections make browsing feel intentional
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-slate-600">
            Collections are useful because they group products by mood and use
            case, not only by raw category names.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {collectionCards.map((collection) => (
            <article
              className="group overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white/80 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-xl"
              key={collection.title}
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  alt={collection.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  src={collection.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">
                    Collection
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold">
                    {collection.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-200">
                    {collection.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700">
              Discover Section
            </p>
            <h2 className="font-serif text-3xl font-semibold text-slate-900">
              Promo storytelling zones that guide what shoppers notice first
            </h2>
          </div>
          <button
            className="w-fit rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
            onClick={() => navigate('/shop')}
            type="button"
          >
            Discover products
          </button>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
          <article className="relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-slate-950 text-white shadow-[0_24px_80px_-30px_rgba(15,23,42,0.85)]">
            <img
              alt={discoverCards[0].title}
              className="h-full min-h-[360px] w-full object-cover opacity-70"
              src={discoverCards[0].image}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
            <div className="absolute inset-0 flex max-w-xl flex-col justify-end p-6 sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-200">
                {discoverCards[0].kicker}
              </p>
              <h3 className="mt-3 font-serif text-3xl font-semibold">
                {discoverCards[0].title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-200 sm:text-base">
                {discoverCards[0].description}
              </p>
            </div>
          </article>

          <div className="grid gap-6">
            {discoverCards.slice(1).map((card) => (
              <article
                className="relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-sm"
                key={card.title}
              >
                <img
                  alt={card.title}
                  className="h-72 w-full object-cover"
                  src={card.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">
                    {card.kicker}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-200">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700">
              Team Section
            </p>
            <h2 className="font-serif text-3xl font-semibold text-slate-900">
              The people shaping how this store feels to browse
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-slate-600">
            Team cards make a brand feel human. They also give your landing page
            breathing room between heavy product-focused sections.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {teamMembers.map((member) => (
            <article
              className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white/80 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-xl"
              key={member.name}
            >
              <div className="overflow-hidden bg-slate-100">
                <img
                  alt={member.name}
                  className="h-80 w-full object-cover"
                  src={member.image}
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700">
                  {member.role}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-slate-900">
                  {member.name}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {member.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700">
              Featured Catalog
            </p>
            <h2 className="font-serif text-3xl font-semibold text-slate-900">
              Products ready for the ecommerce workflow
            </h2>
          </div>
          <button
            className="w-fit rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
            onClick={() => navigate('/shop')}
            type="button"
          >
            Open full shop
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              navigate={navigate}
              product={product}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
