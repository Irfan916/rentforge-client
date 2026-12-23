import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { HowItWorksSteps } from "@/components/home/HomeSections";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = { title: "How It Works" };

const FAQS = [
  ["Who can rent equipment?", "Anyone with a RentForge customer account. Owners and admins manage listings instead of renting."],
  ["How is the price calculated?", "Rental price x rental units (days, weeks or months covering your dates, rounded up) x quantity. The server confirms the final amount before payment."],
  ["How do I pay?", "Through Stripe Checkout with a card. Your booking is confirmed and marked paid as soon as Stripe verifies the payment."],
  ["I own equipment. How do I list it?", "Register as an owner, add your equipment from the dashboard, and wait for admin approval. Approved items appear in the public catalogue."],
  ["What if payment is not configured yet?", "Your booking is still saved as pending under My Rentals, and you will see a message explaining that online payment is unavailable."],
];

export default function HowItWorksPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      <SectionHeading
        eyebrow="How it works"
        title="Renting, without the runaround"
        description="Four steps from finding gear to getting the job done - for customers and owners alike."
      />
      <HowItWorksSteps />

      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-base-300 bg-base-100 p-7 shadow-sm">
          <h2 className="!text-2xl">For customers</h2>
          <ul className="mt-4 space-y-3 text-sm opacity-90">
            {["Create a free customer account", "Search approved equipment by name, location or category", "Open the details page and choose dates + quantity", "Pay securely with Stripe and track it in My Rentals"].map((item) => (
              <li key={item} className="flex gap-2.5"><FiCheckCircle className="mt-0.5 shrink-0 text-success" /> {item}</li>
            ))}
          </ul>
          <Link href="/equipment" className="btn btn-primary mt-6">Start Browsing <FiArrowRight /></Link>
        </div>
        <div className="rounded-2xl bg-neutral p-7 text-neutral-content shadow-sm">
          <h2 className="!text-2xl">For owners</h2>
          <ul className="mt-4 space-y-3 text-sm opacity-95">
            {["Register as an owner and complete your profile", "Add equipment with photos, pricing and terms", "Admin reviews and approves your listing", "Track rentals and earnings from your analytics dashboard"].map((item) => (
              <li key={item} className="flex gap-2.5"><FiCheckCircle className="mt-0.5 shrink-0 text-primary" /> {item}</li>
            ))}
          </ul>
          <Link href="/register" className="btn btn-primary mt-6">Become an Owner <FiArrowRight /></Link>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-3xl">
        <SectionHeading eyebrow="FAQ" title="Common questions" />
        <div className="mt-8 space-y-3">
          {FAQS.map(([question, answer]) => (
            <div key={question} className="collapse collapse-arrow border border-base-300 bg-base-100">
              <input type="checkbox" aria-label={question} />
              <div className="collapse-title font-semibold">{question}</div>
              <div className="collapse-content text-sm opacity-85"><p>{answer}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
