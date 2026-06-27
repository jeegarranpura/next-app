const VALUES = [
  {
    icon: "workspace_premium",
    title: "Bespoke Quality",
    description:
      "Each piece is hand-finished by master artisans across our global heritage workshops.",
  },
  {
    icon: "medical_services",
    title: "Vet-Curated",
    description:
      "Every wellness product is vetted by our board of leading integrative veterinarians.",
  },
  {
    icon: "eco",
    title: "Conscious Legacy",
    description:
      "Commitment to low-impact materials and fair-trade sourcing for future generations.",
  },
];

export default function ValuesSection() {
  return (
    <section className="py-xl border-t border-outline-variant/10">
      <div className="max-w-[1440px] mx-auto px-margin-desktop grid grid-cols-1 md:grid-cols-3 gap-xl">
        {VALUES.map((value) => (
          <div key={value.title} className="flex items-start gap-md">
            <div className="w-12 h-12 shrink-0 rounded-full bg-secondary-fixed flex items-center justify-center">
              <span className="material-symbols-outlined text-on-secondary-fixed">
                {value.icon}
              </span>
            </div>
            <div>
              <h4 className="font-headline-lg text-body-md font-bold mb-xs">
                {value.title}
              </h4>
              <p className="text-label-sm text-on-surface-variant">
                {value.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
