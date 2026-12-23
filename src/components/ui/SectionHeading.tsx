export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-accent ${centered ? "justify-center" : ""}`}>
        <span className="hazard-thin inline-block h-2 w-8 rounded-sm" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="mt-3">{title}</h2>
      {description && <p className="mt-3 opacity-75">{description}</p>}
    </div>
  );
}
