import Image from "next/image";

export default function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto grid w-full max-w-6xl gap-0 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:py-16">
      <div className="relative hidden overflow-hidden rounded-l-2xl lg:block">
        <Image
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
          alt="Construction equipment on a building site"
          fill
          sizes="50vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-neutral/55" />
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="hazard-thin mb-4 h-2 w-24 rounded-sm" aria-hidden="true" />
          <p className="font-heading text-4xl font-bold uppercase leading-tight">
            Rent the gear.
            <br />
            Skip the purchase.
          </p>
          <p className="mt-3 max-w-sm text-sm opacity-90">
            Join RentForge to rent equipment from trusted owners across
            Bangladesh — or list your own gear and earn from it.
          </p>
        </div>
      </div>
      <div className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm sm:p-9 lg:rounded-l-none">
        <h1 className="!text-4xl">{title}</h1>
        <p className="mt-2 text-sm opacity-75">{subtitle}</p>
        <div className="mt-7">{children}</div>
      </div>
    </section>
  );
}
