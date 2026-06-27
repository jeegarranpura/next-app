const CATEGORIES = [
  "Apparel & Textiles",
  "Ancestral Bedding",
  "Artisanal Feeding",
  "Bespoke Toys",
];

const PET_TYPES = ["Cats", "Dogs", "Birds"];

const BRANDS = ["Kindred Atelier", "Royal Paws", "Legacy Goods"];

export default function ProductFilterSidebar() {
  return (
    <aside className="lg:w-64 flex-shrink-0 space-y-md">
      <div className="sticky top-40 space-y-md">
        <button
          type="button"
          className="lg:hidden w-full flex items-center justify-between p-md bg-surface-container rounded-lg border border-outline-variant"
        >
          <span className="font-semibold">Filters</span>
          <span className="material-symbols-outlined">tune</span>
        </button>
        <div className="hidden lg:block space-y-lg bg-surface-container-low p-md rounded-lg shadow-sm border border-outline-variant/30">
          <div>
            <h3 className="font-label-sm text-label-sm uppercase text-primary mb-md">
              Category
            </h3>
            <div className="space-y-sm">
              {CATEGORIES.map((category, index) => (
                <label
                  key={category}
                  className="flex items-center gap-sm cursor-pointer group"
                >
                  <input
                    defaultChecked={index === 0}
                    className="rounded-sm border-outline text-primary focus:ring-primary h-4 w-4"
                    type="checkbox"
                  />
                  <span className="text-body-md text-on-surface-variant group-hover:text-primary">
                    {category}
                  </span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-label-sm text-label-sm uppercase text-primary mb-md">
              Pet Type
            </h3>
            <div className="flex flex-wrap gap-xs">
              {PET_TYPES.map((type, index) => (
                <button
                  key={type}
                  type="button"
                  className={`px-md py-xs rounded-full text-label-sm ${
                    index === 0
                      ? "bg-primary text-on-primary"
                      : "bg-surface-container-high text-on-surface hover:bg-surface-variant transition-colors"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-label-sm text-label-sm uppercase text-primary mb-md">
              Price Range
            </h3>
            <input
              className="w-full h-1 bg-surface-variant rounded-full appearance-none cursor-pointer accent-primary"
              max={1000}
              min={0}
              step={50}
              type="range"
            />
            <div className="flex justify-between mt-sm text-label-sm text-on-surface-variant">
              <span>$0</span>
              <span>$1,000+</span>
            </div>
          </div>
          <div>
            <h3 className="font-label-sm text-label-sm uppercase text-primary mb-md">
              Brand Heritage
            </h3>
            <div className="space-y-sm">
              {BRANDS.map((brand) => (
                <label
                  key={brand}
                  className="flex items-center gap-sm cursor-pointer group"
                >
                  <input
                    className="border-outline text-primary focus:ring-primary h-4 w-4"
                    name="brand"
                    type="radio"
                  />
                  <span className="text-body-md text-on-surface-variant group-hover:text-primary">
                    {brand}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
