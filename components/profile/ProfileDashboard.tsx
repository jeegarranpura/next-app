import Image from "next/image";

const STATS = [
  { label: "TOTAL SAVINGS", value: "$482.00", border: "border-secondary-fixed" },
  { label: "ORDERS THIS YEAR", value: "14", border: "border-primary-fixed" },
  { label: "PET BIRTHDAYS", value: "May 12", border: "border-tertiary-fixed" },
];

const ORDERS = [
  {
    id: "PC-88291",
    date: "Nov 12, 2023",
    status: "DELIVERED",
    statusColor: "bg-green-100 text-green-800",
    title: "Heritage Leather Collar - Noir Edition",
    detail: "Size: Medium • Qty: 1",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD1FoJICByI9001qfn4dSk7LRT_AP32eWUWBv4yM6SUbZOjLD_1R7fMhtBWPNYs5fyAHhDyGPkf8A2EsfVJOueV2P-cwcArJ5keVKJSgb22Jj885V3DDp5Uk1G9qUBQTI-lwj0d28vrfp_3XvvPPw7tV5yMSeRfU96eGykNCZBPKDquDPX6OiRMX9o-XKBVCT4H2ps5t9yV2YyHlprBBQIAaiTUOftU_IJePGPPebwRePMr6OBHd1jGUl6kuQ_31z-NSTlat_wY7lL7",
    primaryAction: "Reorder",
    secondaryAction: "Details",
  },
  {
    id: "PC-88104",
    date: "Nov 08, 2023",
    status: "SHIPPED",
    statusColor: "bg-blue-100 text-blue-800",
    title: "Gourmet Salmon Treats - Gold Tin",
    detail: "3-Pack Bundle • Qty: 1",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDN1uXOUKeF0_FToNE7_9KVS4Yg4MY80xFu2VMVWmBrFjFRbUHwb97bK_LC2FjIU-c6S-Ec_UkBiSC1KhyDqSo4Z6s-SISzYynUtzFEd6oYzMN7P2WxzkEqkduiUv2YkXZzd8hcy53tGX9O30yCf6XiP3Hpm5cCWgjc0ffu_sjMNypxHRDK-sld_LCoU_MWxRDq5rhstq9JCO3ZW6jm6eED1_OGsOssjyLbN076XcSwH5q5RwentXqlxE5GD7pTqNAGxfcZ37aUAe6s",
    primaryAction: "Track Order",
    secondaryAction: "Details",
  },
];

export default function ProfileDashboard() {
  return (
    <section className="md:col-span-9 flex flex-col gap-gutter">
      <div className="flex flex-col md:flex-row gap-gutter">
        <div className="flex-1 bg-surface-container-lowest rounded-lg p-lg kindred-shadow-1">
          <div className="mb-md">
            <h1 className="font-display-lg text-[32px] text-primary">
              Welcome Back, Julian.
            </h1>
            <p className="font-body-md text-on-surface-variant mt-xs">
              Your tailored heritage selection is ready for viewing.
            </p>
          </div>
          <div className="mt-lg">
            <div className="flex justify-between items-end mb-xs">
              <span className="font-label-sm text-secondary uppercase tracking-widest">
                Platinum Tier Progress
              </span>
              <span className="font-body-md font-bold text-primary">
                1,240 / 2,000 pts
              </span>
            </div>
            <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
              <div className="h-full bg-secondary-container w-[62%] rounded-full shadow-[0_0_10px_rgba(254,214,91,0.5)]" />
            </div>
            <p className="text-label-sm text-on-surface-variant mt-sm">
              You are 760 points away from unlocking{" "}
              <span className="font-bold">Platinum Concierge</span> benefits.
            </p>
          </div>
        </div>
        <div className="md:w-64 bg-surface-container-low rounded-lg p-lg flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center mb-sm">
            <span className="material-symbols-outlined text-on-secondary-fixed text-4xl filled-icon">
              workspace_premium
            </span>
          </div>
          <span className="font-label-sm text-on-surface-variant">NEXT REWARD</span>
          <p className="font-headline-lg text-[18px] text-primary mt-xs">
            Free Tailored Bedding
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className={`bg-surface-container-lowest p-md rounded-lg kindred-shadow-1 border-l-4 ${stat.border}`}
          >
            <p className="font-label-sm text-on-surface-variant">{stat.label}</p>
            <p className="font-headline-lg text-[24px] text-primary mt-xs">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-surface-container-lowest rounded-lg p-lg kindred-shadow-1">
        <div className="flex justify-between items-center mb-lg">
          <h3 className="font-headline-lg text-[24px] text-primary">
            Recent Orders
          </h3>
          <button
            type="button"
            className="text-primary font-bold hover:underline font-body-md"
          >
            View All
          </button>
        </div>
        <div className="flex flex-col gap-md">
          {ORDERS.map((order) => (
            <div
              key={order.id}
              className="group flex flex-col md:flex-row items-center gap-md p-md rounded-lg border border-surface-variant hover:border-primary transition-all"
            >
              <div className="w-24 h-24 bg-surface rounded-lg overflow-hidden shrink-0 relative">
                <Image
                  src={order.image}
                  alt={order.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                  sizes="96px"
                />
              </div>
              <div className="flex-1 flex flex-col gap-xs">
                <div className="flex justify-between">
                  <span className="font-label-sm text-on-surface-variant">
                    Order #{order.id} • {order.date}
                  </span>
                  <span
                    className={`px-sm py-xs rounded-full text-label-sm font-bold ${order.statusColor}`}
                  >
                    {order.status}
                  </span>
                </div>
                <h4 className="font-headline-lg text-[18px] text-primary">
                  {order.title}
                </h4>
                <p className="font-body-md text-on-surface-variant">
                  {order.detail}
                </p>
              </div>
              <div className="flex gap-sm w-full md:w-auto">
                <button
                  type="button"
                  className="flex-1 md:flex-none px-md py-sm rounded-full bg-primary text-white font-bold text-body-md hover:opacity-90 transition-opacity"
                >
                  {order.primaryAction}
                </button>
                <button
                  type="button"
                  className="flex-1 md:flex-none px-md py-sm rounded-full border border-primary text-primary font-bold text-body-md hover:bg-primary hover:text-white transition-all"
                >
                  {order.secondaryAction}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-headline-lg text-[24px] text-primary mb-lg">
          My Kindred Pets
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter">
          <div className="bg-surface-container-lowest p-lg rounded-lg kindred-shadow-1 relative overflow-hidden">
            <div className="flex items-center gap-md">
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-secondary-fixed relative">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYT-rN1OFwJPoWqMm9502phh3IyuoH9T1b41PyL7mf0EfAQ9HFNGdlGb7LEBWRK24Hf19mWou56RlsfytIkfiNFA8Phy9cBUEyotzqGrTruhwSDKVmmL9wUO7eCxRDI5TBVTcXF3K8LISPMe3E5iPWauVOwj4PtBI6HGEEorei0QLil_f9iQuNwJc8XAMFHrJEw4J3fBuRmfmTM8w8oNPo9_ksRDEE24Bf8hr9ckVbgM4lWYwA1qx2feq7tc2afP9cBu3cxZ_42Jot"
                  alt="Apollo"
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </div>
              <div>
                <h4 className="font-headline-lg text-[20px] text-primary">
                  Apollo
                </h4>
                <p className="text-label-sm text-on-surface-variant">
                  Golden Retriever • 4 Years
                </p>
              </div>
            </div>
            <div className="mt-md flex gap-sm">
              <button
                type="button"
                className="px-md py-sm bg-surface-container rounded-full text-primary font-bold text-body-md"
              >
                Medical Log
              </button>
              <button
                type="button"
                className="px-md py-sm bg-surface-container rounded-full text-primary font-bold text-body-md"
              >
                Edit Profile
              </button>
            </div>
          </div>
          <div className="bg-surface-container-lowest p-lg rounded-lg kindred-shadow-1 flex items-center justify-center border-2 border-dashed border-outline-variant hover:border-primary transition-colors cursor-pointer group">
            <div className="text-center group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-outline text-4xl mb-sm">
                add_circle
              </span>
              <p className="font-bold text-primary">Add a New Pet</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
