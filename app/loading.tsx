export default function Loading() {
  return (
    <section className="premium-gradient min-h-screen px-4 pb-20 pt-36">
      <div className="mx-auto max-w-7xl">
        <div className="shimmer h-12 max-w-xl rounded-2xl" />
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="rounded-3xl bg-white p-4 shadow-sm">
              <div className="shimmer aspect-[4/3] rounded-2xl" />
              <div className="shimmer mt-4 h-5 rounded-full" />
              <div className="shimmer mt-3 h-4 w-2/3 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
