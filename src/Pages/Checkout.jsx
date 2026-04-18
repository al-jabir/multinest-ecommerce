import { useState } from 'react';
import { toast } from 'react-toastify';
import CartSummary from '../Components/Shop/CartSummary';
import EmptyState from '../Components/Shop/EmptyState';
import { useStore } from '../Context/StoreContext';

const initialForm = {
  fullName: '',
  email: '',
  city: '',
  address: '',
  paymentMethod: 'cash-on-delivery',
};

const Checkout = ({ navigate }) => {
  const { cartItems, cartTotals, clearCart } = useStore();
  const [checkoutForm, setCheckoutForm] = useState(initialForm);
  const [placedOrder, setPlacedOrder] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setCheckoutForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (cartItems.length === 0) {
      return;
    }

    // customer form data আর cart summary একসাথে final order object তৈরি করছে।
    const order = {
      customerName: checkoutForm.fullName.trim(),
      orderNumber: `MN-${Date.now().toString().slice(-6)}`,
      totalItems: cartTotals.itemCount,
      total: cartTotals.total,
      paymentMethod: checkoutForm.paymentMethod,
    };

    setPlacedOrder(order);
    clearCart();
    setCheckoutForm(initialForm);
    toast.success(`Order ${order.orderNumber} placed successfully.`);
  };

  if (placedOrder) {
    return (
      <section className="rounded-[2rem] border border-emerald-200 bg-emerald-50 p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-700">
          Order placed
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-slate-950">
          Your demo order was created successfully
        </h1>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Order number</p>
            <p className="mt-2 text-2xl font-semibold text-slate-950">
              {placedOrder.orderNumber}
            </p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Payment method</p>
            <p className="mt-2 text-2xl font-semibold text-slate-950">
              {placedOrder.paymentMethod}
            </p>
          </div>
        </div>
        <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
          This step is valuable for learning because it shows that checkout is
          mainly about collecting customer info and converting cart totals into
          a final order object.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            className="rounded-full bg-slate-950 px-5 py-3 font-semibold text-white transition hover:bg-slate-800"
            onClick={() => navigate('/shop')}
            type="button"
          >
            Continue shopping
          </button>
          <button
            className="rounded-full border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
            onClick={() => navigate('/')}
            type="button"
          >
            Back to home
          </button>
        </div>
      </section>
    );
  }

  if (cartItems.length === 0) {
    return (
      <EmptyState
        actionLabel="Go to shop"
        onAction={() => navigate('/shop')}
        title="Checkout is empty because the cart has no items"
      >
        Add products first, then come back here to complete the order flow.
      </EmptyState>
    );
  }

  return (
    <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
      <section className="rounded-[2rem] border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700">
          Checkout
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold text-slate-900">
          Convert customer details into an order
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
          A real app would validate fields and send this data to a backend. For
          now, we are learning how the frontend prepares the order payload.
        </p>

        <form className="mt-8 grid gap-5" onSubmit={handleSubmit}>
          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-slate-700">Full name</span>
            <input
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 focus:bg-white"
              name="fullName"
              onChange={handleChange}
              placeholder="Alex Johnson"
              required
              type="text"
              value={checkoutForm.fullName}
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-slate-700">Email</span>
            <input
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 focus:bg-white"
              name="email"
              onChange={handleChange}
              placeholder="alex@example.com"
              required
              type="email"
              value={checkoutForm.email}
            />
          </label>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium text-slate-700">City</span>
              <input
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 focus:bg-white"
                name="city"
                onChange={handleChange}
                placeholder="Dhaka"
                required
                type="text"
                value={checkoutForm.city}
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium text-slate-700">
                Payment method
              </span>
              <select
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 focus:bg-white"
                name="paymentMethod"
                onChange={handleChange}
                value={checkoutForm.paymentMethod}
              >
                <option value="cash-on-delivery">Cash on delivery</option>
                <option value="card">Card payment</option>
                <option value="mobile-banking">Mobile banking</option>
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-slate-700">
              Delivery address
            </span>
            <textarea
              className="min-h-32 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 focus:bg-white"
              name="address"
              onChange={handleChange}
              placeholder="House, road, area"
              required
              value={checkoutForm.address}
            />
          </label>

          <button
            className="mt-2 rounded-full bg-slate-950 px-5 py-3 font-semibold text-white transition hover:bg-slate-800"
            type="submit"
          >
            Place demo order
          </button>
        </form>
      </section>

      {/* checkout-এও same reusable summary component use করছি */}
      <CartSummary title="Payable summary" totals={cartTotals} />
    </div>
  );
};

export default Checkout;
