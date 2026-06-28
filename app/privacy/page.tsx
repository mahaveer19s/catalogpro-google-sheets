import { businessName } from "@/lib/format";

export default function PrivacyPage() {
  return (
    <section className="premium-gradient min-h-screen px-4 pb-20 pt-36">
      <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-sm">
        <h1 className="text-4xl font-black">Privacy Policy</h1>
        <p className="mt-4 leading-8 text-slate-600">
          {businessName} collects enquiry details only to respond to customer requests. Form submissions are stored in the connected Google Form or Google Sheet owned by the business.
        </p>
      </div>
    </section>
  );
}
