import type { Metadata } from "next";
import { FiClock, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import ContactForm from "@/components/home/ContactForm";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = { title: "Contact" };

const DETAILS = [
  { icon: FiMapPin, label: "Office", value: "House 12, Road 5, Dhanmondi, Dhaka 1205, Bangladesh" },
  { icon: FiPhone, label: "Phone", value: "+880 1700-000000" },
  { icon: FiMail, label: "Email", value: "support@rentforge.example" },
  { icon: FiClock, label: "Hours", value: "Every day, 8 AM - 10 PM (Asia/Dhaka)" },
];

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      <SectionHeading
        align="left"
        eyebrow="Contact us"
        title="Talk to the RentForge team"
        description="Questions about a booking, listing your equipment, or payments? Send us a message."
      />
      <div className="mt-10 grid gap-8 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          {DETAILS.map((item) => (
            <div key={item.label} className="flex gap-4 rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-neutral text-lg text-primary">
                <item.icon />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider opacity-60">{item.label}</p>
                <p className="mt-1 font-semibold">{item.value}</p>
              </div>
            </div>
          ))}
          <div className="hazard h-2.5 rounded-full" aria-hidden="true" />
          <p className="text-sm opacity-75">
            For booking-specific help, include your equipment name and rental
            dates so we can assist faster.
          </p>
        </div>
        <div className="lg:col-span-3">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
