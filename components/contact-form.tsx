"use client";

import { Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { publicConfig } from "@/lib/public-config";

type ContactValues = {
  name: string;
  phone: string;
  email: string;
  city: string;
  requirement: string;
};

export function ContactForm() {
  const { register, handleSubmit, reset } = useForm<ContactValues>();
  const onSubmit = (values: ContactValues) => {
    const message = `Hello, I am ${values.name} from ${values.city}. ${values.requirement}. Phone: ${values.phone}. Email: ${values.email}`;
    window.open(`https://wa.me/${publicConfig.whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 rounded-3xl bg-white p-6 shadow-premium">
      <div className="grid gap-4 sm:grid-cols-2">
        <input {...register("name", { required: true })} placeholder="Name" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-500" />
        <input {...register("phone", { required: true })} placeholder="Phone" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-500" />
        <input {...register("email")} placeholder="Email" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-500" />
        <input {...register("city")} placeholder="City" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-500" />
      </div>
      <textarea {...register("requirement", { required: true })} placeholder="Tell us what you need" rows={5} className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-500" />
      <button className="flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-4 font-bold text-white">
        <Send size={18} /> Send Enquiry
      </button>
    </form>
  );
}
