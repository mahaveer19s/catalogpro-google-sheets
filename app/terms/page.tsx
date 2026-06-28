import { businessName } from "@/lib/format";

export default function TermsPage() {
  return (
    <section className="premium-gradient min-h-screen px-4 pb-20 pt-36">
      <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-sm">
        <h1 className="text-4xl font-black">Terms</h1>
        <p className="mt-4 leading-8 text-slate-600">
          Product pricing, offers, availability, and specifications shown on {businessName} are indicative and can change based on the connected Google Sheet. Final quotes are confirmed by the business team.
        </p>
      </div>
    </section>
  );
}
