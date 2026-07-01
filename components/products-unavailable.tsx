import { RefreshCw } from "lucide-react";

export function ProductsUnavailable({ title = "Products temporarily unavailable" }: { title?: string }) {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm">
      <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-brand-50 text-brand-600">
        <RefreshCw size={26} />
      </div>
      <h3 className="text-2xl font-bold text-ink">{title}</h3>
      <p className="mx-auto mt-3 max-w-2xl leading-7 text-slate-600">
        The catalogue could not be loaded right now. Please check the Google Sheet connection or try again after a few minutes.
      </p>
    </div>
  );
}
