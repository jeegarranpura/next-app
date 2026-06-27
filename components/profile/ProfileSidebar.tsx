import Image from "next/image";

const NAV_ITEMS = [
  { icon: "dashboard", label: "Dashboard", active: true, filled: true },
  { icon: "package_2", label: "My Orders" },
  { icon: "pets", label: "My Pets" },
  { icon: "location_on", label: "Addresses" },
  { icon: "credit_card", label: "Payment Methods" },
  { icon: "settings", label: "Settings", divider: true },
];

export default function ProfileSidebar() {
  return (
    <aside className="md:col-span-3 flex flex-col gap-md">
      <div className="bg-surface-container-lowest rounded-lg p-md kindred-shadow-1">
        <div className="flex items-center gap-sm mb-lg">
          <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-secondary-fixed relative">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_COc3y5_-GpicVuruQb6MadOlxVjP4duGA2nkYv4_2ZONUDIxY9_hLxBKSoH756HGZvzAZ0w_OpZYemre0qNOmo4IBBdXx2weoFse2gZeubaMtVh6Xjpv_3oDVl6rmmd8ATYuRSxMY_meN06DcMmWRNAxaNDi4Pq1GqvM1JTgXTwooGm8UWQd2OrYjpSIQhFzRz3wx8_SXKCDlOMrtn7Bp9GLBSrr2WrEcB6cT8pgRT61LaMfcwkxVzR3EQ40vkTA2balqGwpNsEy"
              alt="Profile"
              fill
              className="object-cover"
              sizes="64px"
            />
          </div>
          <div>
            <h2 className="font-headline-lg text-[20px] leading-tight text-primary">
              Julian Thorne
            </h2>
            <span className="px-sm py-xs bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm rounded-full">
              GOLD MEMBER
            </span>
          </div>
        </div>
        <nav className="flex flex-col gap-xs">
          {NAV_ITEMS.map((item) => (
            <div key={item.label}>
              {item.divider && (
                <div className="h-px bg-outline-variant my-sm" />
              )}
              <a
                href="#"
                className={`flex items-center gap-sm px-md py-sm rounded-full transition-all ${
                  item.active
                    ? "bg-primary-container text-white"
                    : "text-on-surface-variant hover:bg-surface-container"
                }`}
              >
                <span
                  className="material-symbols-outlined"
                  style={
                    item.filled
                      ? { fontVariationSettings: "'FILL' 1" }
                      : undefined
                  }
                >
                  {item.icon}
                </span>
                <span className="font-body-md">{item.label}</span>
              </a>
            </div>
          ))}
        </nav>
      </div>
      <div className="bg-primary p-lg rounded-lg text-white relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="font-headline-lg text-[24px] mb-sm">Private Concierge</h3>
          <p className="font-body-md text-on-primary-container mb-md opacity-90">
            Expert advice for your pet&apos;s lifestyle, available 24/7.
          </p>
          <button
            type="button"
            className="w-full py-sm bg-white text-primary rounded-full font-bold hover:scale-[1.02] transition-transform"
          >
            Contact Concierge
          </button>
        </div>
      </div>
    </aside>
  );
}
