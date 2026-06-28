import Link from "next/link";

export default function NotFound() {
  return (
    <section className="premium-gradient grid min-h-screen place-items-center px-4 pt-24 text-center">
      <div>
        <div className="text-8xl font-black text-brand-600">404</div>
        <h1 className="mt-4 text-4xl font-black">Page not found</h1>
        <p className="mt-3 text-slate-600">This page may have moved or the product ID may no longer be active.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-ink px-6 py-3 font-bold text-white">Back Home</Link>
      </div>
    </section>
  );
}
