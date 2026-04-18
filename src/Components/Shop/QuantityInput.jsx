const QuantityInput = ({ max, onChange, value }) => {
  const handleManualChange = (event) => {
    const nextValue = Number(event.target.value);

    if (Number.isNaN(nextValue)) {
      return;
    }

    onChange(Math.min(Math.max(1, nextValue), max));
  };

  return (
    <div className="flex w-fit items-center gap-3 rounded-full border border-slate-300 bg-white px-3 py-2">
      <button
        className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-lg font-semibold text-slate-700 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-50"
        disabled={value <= 1}
        onClick={() => onChange(Math.max(1, value - 1))}
        type="button"
      >
        -
      </button>

      <input
        className="w-14 border-none bg-transparent text-center text-base font-semibold text-slate-950 outline-none"
        max={max}
        min={1}
        onChange={handleManualChange}
        type="number"
        value={value}
      />

      <button
        className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-lg font-semibold text-slate-700 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-50"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        type="button"
      >
        +
      </button>
    </div>
  );
};

export default QuantityInput;
