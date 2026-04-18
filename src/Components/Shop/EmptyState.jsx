const EmptyState = ({ actionLabel, children, onAction, title }) => {
  return (
    <section className="rounded-[2rem] border border-dashed border-slate-300 bg-white/70 px-6 py-12 text-center shadow-sm backdrop-blur sm:px-10">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700">
        Empty state
      </p>
      <h1 className="mt-3 font-serif text-4xl font-semibold text-slate-950">
        {title}
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
        {children}
      </p>

      {actionLabel && onAction && (
        <button
          className="mt-6 rounded-full bg-slate-950 px-5 py-3 font-semibold text-white transition hover:bg-slate-800"
          onClick={onAction}
          type="button"
        >
          {actionLabel}
        </button>
      )}
    </section>
  );
};

export default EmptyState;
