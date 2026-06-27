import Link from "next/link";

const BENTO_ITEMS = [
  {
    title: "Canine Couture",
    description: "Tailored elegance for the modern walk.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAO72FjS6knOuT-3ue9oqsZqZdur1bozJZ0TGIeBHcPS7ihELTwQxS9c84TZA2voRbvqA0JxvKoMDrNXBVzACLiZrVizl_2W9QmLDo9_fnx-66OXvMsznhenrjBrI2oDADO5F-0_acd_mPjNuI4A_DgimjEXFbGPQbFLItafTRMryMifTJ4C2-5mQYQTv5Px4QKLP2Aep7XRj2_1PE5I7nU4-dbjeyc3BaocdhzhuDs5CUSJ9ASoDdL6FtP5ntSqh8r5Qxbhss2Wd38",
    className: "md:col-span-2 lg:col-span-3 row-span-2",
    gradient: true,
    cta: true,
  },
  {
    title: "The Artisan Collection",
    badge: "New Arrival",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAkWVhhNotCs0FuRfhTcE1ToQ8hWBmVtlzCAaiBmXGna5D3-WklPbt49S4jrx71r48vFwY6MhWUUCXWAuoTdBqeVb3_25-X9R2YPz3x_tBvIIiBEaoUXXrQMLY-eD6SrySE-3MGvPa2i706kyjuOm41O2JL78kngzX30gpQAI5glZgHc9NfOsU5N3mcNubNSPETW0iF-71CjlVM6N5Xjx1MXDaa5iW0dCZT6fM4NkI0s197aNiajgGLPWecUL5jKQCxCAyWdBf-O0_D",
    className: "md:col-span-2 lg:col-span-3 row-span-1",
    topRight: true,
  },
  {
    title: "Petite Luxury",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC3gRcojjOQVY8czhYTnBaEk3upSQL2XIxhiX0pghf14355PhRPhLVcTncjU6N4SLUif8YLG0jVo_e1Yso4UNzYlFLcQi-Jb8a7_2geLwHjLanC-hmpuN_1YnuURepI3X3IHmF1GC0wF0VMd8eG9N7ZjTkW2zMG0z7hfNocTkQay3Df7qFmn99PihiitvfOC4HPVTdvReyTQ2yA7x91rhVxodqf-esAInU4L8gVXEsj0yEY0KWY_t8AKcZdwVrOdjFKm6V5DBu803cN",
    className: "md:col-span-1 lg:col-span-1.5 row-span-1",
    small: true,
  },
];

export default function CategoryBento() {
  return (
    <section className="py-xl max-w-[1440px] mx-auto px-margin-desktop">
      <div className="flex flex-col md:flex-row justify-between items-end mb-lg gap-md">
        <div>
          <h2 className="font-display-lg text-headline-lg text-primary">
            Curation by Essence
          </h2>
          <p className="text-on-surface-variant mt-xs">
            Meticulously selected for the discerning pet owner.
          </p>
        </div>
        <Link
          href="/products"
          className="text-primary font-body-md border-b border-primary/20 pb-1 hover:border-primary transition-all"
        >
          View All Categories
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 grid-rows-2 gap-gutter h-auto md:h-[600px]">
        {BENTO_ITEMS.map((item) => (
          <div
            key={item.title}
            className={`${item.className} relative group overflow-hidden rounded-lg kindred-shadow-1`}
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url('${item.image}')` }}
            />
            {item.gradient && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            )}
            {item.topRight && (
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
            )}
            {item.small && (
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
            )}
            {item.gradient && (
              <div className="absolute bottom-0 left-0 p-lg text-white">
                <h3 className="font-headline-lg text-headline-lg">{item.title}</h3>
                <p className="text-body-md text-surface-variant mb-md">
                  {item.description}
                </p>
                <Link
                  href="/products"
                  className="flex items-center gap-xs font-label-sm uppercase tracking-wider text-secondary-fixed transition-all group-hover:translate-x-2"
                >
                  Shop Now{" "}
                  <span className="material-symbols-outlined text-sm">
                    arrow_forward
                  </span>
                </Link>
              </div>
            )}
            {item.topRight && (
              <div className="absolute top-0 right-0 p-lg text-right">
                <h3 className="font-headline-lg text-headline-lg text-white">
                  {item.title}
                </h3>
                {item.badge && (
                  <span className="bg-secondary-container text-on-secondary-container px-sm py-xs rounded-full text-label-sm font-bold">
                    {item.badge}
                  </span>
                )}
              </div>
            )}
            {item.small && (
              <div className="absolute bottom-0 left-0 p-md text-white">
                <h4 className="font-headline-lg text-body-md font-bold">
                  {item.title}
                </h4>
              </div>
            )}
          </div>
        ))}
        <div className="md:col-span-1 lg:col-span-1.5 row-span-1 relative group overflow-hidden rounded-lg kindred-shadow-1 bg-surface-container-low flex flex-col justify-center items-center p-lg text-center">
          <span className="material-symbols-outlined text-secondary-container text-5xl mb-md">
            spa
          </span>
          <h4 className="font-headline-lg text-headline-lg text-primary mb-xs">
            Holistic Wellness
          </h4>
          <p className="text-on-surface-variant text-label-sm mb-md">
            Botanical rituals for kindred spirits.
          </p>
          <Link
            href="/products?category=pharmacy"
            className="bg-primary text-on-primary w-full py-sm rounded-full font-body-md"
          >
            Explore Pharmacy
          </Link>
        </div>
      </div>
    </section>
  );
}
