import type { Metadata } from "next";
import { Award, Eye, Flag, Target } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { businessName } from "@/lib/format";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${businessName}, our mission, process, and achievements.`
};

const values = [
  { title: "Mission", text: "Make modern catalog websites easy for every Indian business.", Icon: Target },
  { title: "Vision", text: "A faster, simpler path from product discovery to qualified leads.", Icon: Eye },
  { title: "Achievements", text: "Reusable architecture, strong SEO, mobile-first design, and conversion-focused flows.", Icon: Award }
];

export default function AboutPage() {
  return (
    <section className="premium-gradient px-4 pb-20 pt-36">
      <SectionHeading eyebrow="About" title={`Built for trust. Designed for growth.`} text={`${businessName} helps customers explore products clearly and contact your team faster.`} />
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <Flag className="mb-5 text-brand-600" size={34} />
          <h2 className="text-3xl font-bold">Company story</h2>
          <p className="mt-4 leading-8 text-slate-600">We combine premium presentation, fast discovery, and simple Google Sheets operations so growing businesses can look enterprise-ready without maintaining complex systems.</p>
        </div>
        <div className="grid gap-6">
          {values.map(({ title, text, Icon }) => (
            <div key={title} className="rounded-3xl bg-white p-6 shadow-sm">
              <Icon className="mb-4 text-brand-600" />
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-2 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-12 grid max-w-7xl gap-4 md:grid-cols-4">
        {["5k+ Leads", "99% Uptime", "95+ Lighthouse", "Zero Admin"].map((stat) => (
          <div key={stat} className="rounded-3xl bg-ink p-7 text-center text-white">
            <div className="text-3xl font-black">{stat.split(" ")[0]}</div>
            <div className="mt-2 text-sm text-white/70">{stat.replace(stat.split(" ")[0], "")}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
