import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { businessName } from "@/lib/format";
import { publicConfig } from "@/lib/public-config";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${businessName} for quotes, demos, product enquiries, and consultations.`
};

export default function ContactPage() {
  const map = publicConfig.googleMapsEmbedUrl;
  const contactItems = [
    { Icon: MapPin, text: publicConfig.address || "Your showroom, city, India" },
    { Icon: Clock, text: "Mon-Sat, 10:00 AM to 7:00 PM" },
    { Icon: Phone, text: publicConfig.phoneNumber || "+91 99999 99999" },
    { Icon: Mail, text: publicConfig.email || "hello@example.com" }
  ];

  return (
    <section id="contact" className="premium-gradient px-4 pb-20 pt-36">
      <SectionHeading eyebrow="Contact" title="Tell us what you need" text="Send a quick enquiry, call, WhatsApp, or book through the connected Google Form." />
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="grid gap-4">
          {contactItems.map(({ Icon, text }) => (
            <div key={text} className="flex items-center gap-4 rounded-3xl bg-white p-5 shadow-sm">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600"><Icon /></div>
              <p className="font-semibold">{text}</p>
            </div>
          ))}
          <Link href={publicConfig.whatsappNumber ? `https://wa.me/${publicConfig.whatsappNumber}` : "/contact"} className="flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-4 font-bold text-white">
            <MessageCircle size={18} /> Chat on WhatsApp
          </Link>
          {map && <iframe src={map} className="h-72 w-full rounded-3xl border-0 shadow-sm" loading="lazy" />}
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
