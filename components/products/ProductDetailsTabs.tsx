interface ProductDetailsTabsProps {
  reviews: {
    rating: number;
    comment: string;
    date: string;
    reviewerName: string;
    reviewerEmail: string;
  }[];
}

export default function ProductDetailsTabs({
  reviews,
}: ProductDetailsTabsProps) {
  return (
    <div className="mt-xl">
      <div className="md:col-span-2 bg-surface-container-lowest p-lg rounded-lg kindred-shadow-1 border border-surface-container">
        <h3 className="font-display-lg text-headline-lg text-primary mb-md">
          Reviews
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
          {reviews.map((item) => (
            <div
              key={item.reviewerName}
              className="space-y-xs border-b border-outline-variant pb-md bg-surface-container-lowest p-lg rounded-lg kindred-shadow-1 border border-surface-container"
            >
              <p className="text-on-surface-variant text-body-md flex items-center gap-xs">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-secondary-fixed-dim filled-icon text-[18px]"
                  >
                    star
                  </span>
                ))}
              </p>
              <p className="text-on-surface-variant text-body-md flex items-center gap-xs my-md">
                &quot;{item.comment}&quot;
              </p>
              <div className="font-bold text-body-md text-label-sm text-secondary flex items-center gap-xs mt-auto bg-surface-container-low p-sm rounded-full">
                <span className="material-symbols-outlined text-secondary-fixed-dim !text-[30px]">
                account_circle
                </span>

                <div className="flex flex-col">
                  <span className="font-bold text-body-md text-label-sm text-secondary">
                    {item.reviewerName}
                  </span>
                  <span className="text-on-surface-variant/60 text-body-xs ">
                    {item.reviewerEmail}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
