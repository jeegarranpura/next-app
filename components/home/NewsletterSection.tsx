"use client";

export default function NewsletterSection() {
  return (
    <section className="py-xl relative overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto px-margin-desktop text-center bg-white/40 backdrop-blur-xl p-xl rounded-lg kindred-shadow-2 border border-white/50">
        <span className="material-symbols-outlined text-secondary text-4xl mb-md">
          local_library
        </span>
        <h2 className="font-display-lg text-display-lg text-primary mb-md">
          Join the Heritage Circle
        </h2>
        <p className="text-on-surface-variant font-body-md mb-xl mx-auto">
          Receive early access to limited artisanal drops, curated veterinary
          advice, and stories of kindred heritage delivered twice monthly.
        </p>
        <form
          className="flex flex-col sm:flex-row gap-sm mx-auto"
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <input
            className="flex-grow bg-white/80 border border-outline-variant/30 rounded-full px-lg py-md focus:ring-primary focus:border-primary transition-all outline-none"
            placeholder="Email address"
            required
            type="email"
          />
          <button
            type="submit"
            className="bg-primary text-on-primary px-xl py-md rounded-full font-body-md hover:bg-primary/90 transition-all kindred-shadow-1"
          >
            Subscribe
          </button>
        </form>
        <p className="mt-lg text-label-sm text-on-surface-variant/60">
          Respecting your privacy as we do our own. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
