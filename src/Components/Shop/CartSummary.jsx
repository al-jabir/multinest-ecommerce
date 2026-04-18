import { formatCurrency } from '../../Utils/shop';

const CartSummary = ({ actionLabel, onAction, title = 'Summary', totals }) => {
  return (
    <aside className="h-fit rounded-[2rem] border border-slate-200/80 bg-slate-950 p-6 text-white shadow-[0_24px_80px_-30px_rgba(15,23,42,0.9)]">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
        {title}
      </p>

      <div className="mt-6 space-y-4 text-sm">
        <div className="flex items-center justify-between gap-3">
          <span className="text-slate-300">Items</span>
          <span className="font-semibold text-white">{totals.itemCount}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-slate-300">Subtotal</span>
          <span className="font-semibold text-white">
            {formatCurrency(totals.subtotal)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-slate-300">Shipping</span>
          <span className="font-semibold text-white">
            {formatCurrency(totals.shipping)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-slate-300">VAT</span>
          <span className="font-semibold text-white">
            {formatCurrency(totals.vat)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-slate-300">Savings</span>
          <span className="font-semibold text-emerald-300">
            {formatCurrency(totals.savings)}
          </span>
        </div>
      </div>

      <div className="mt-6 rounded-[1.5rem] bg-white/5 p-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-base font-medium text-slate-300">Grand total</span>
          <span className="text-2xl font-bold text-white">
            {formatCurrency(totals.total)}
          </span>
        </div>

        {totals.freeShippingGap > 0 && (
          <p className="mt-3 text-sm leading-6 text-amber-200">
            Add {formatCurrency(totals.freeShippingGap)} more to unlock free
            shipping.
          </p>
        )}
      </div>

      {actionLabel && onAction && (
        <button
          className="mt-6 w-full rounded-full bg-amber-300 px-4 py-3 font-semibold text-slate-950 transition hover:bg-amber-200"
          onClick={onAction}
          type="button"
        >
          {actionLabel}
        </button>
      )}
    </aside>
  );
};

export default CartSummary;
