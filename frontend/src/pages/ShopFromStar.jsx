import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import client from "../api/client.js";

function formatNaira(kobo) {
  return `₦${(kobo / 100).toLocaleString()}`;
}

function timeRemaining(endsAt) {
  const diffMs = new Date(endsAt) - new Date();
  if (diffMs <= 0) return "Ended";
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  if (hours >= 24) return `${Math.floor(hours / 24)}d left`;
  if (hours >= 1) return `${hours}h left`;
  return `${Math.floor(diffMs / (1000 * 60))}m left`;
}

const FILTERS = [
  { key: "all", label: "All" },
  { key: "marketplace", label: "Marketplace" },
  { key: "merch", label: "Merch" },
];

export default function ShopFromStar() {
  const [filter, setFilter] = useState("all");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      client.get("/marketplace/listings").then(({ data }) =>
        data.map((l) => ({ kind: "marketplace", ...l }))
      ),
      client.get("/merchandise").then(({ data }) => data.map((m) => ({ kind: "merch", ...m }))),
    ])
      .then(([listings, merch]) => {
        const combined = [...listings, ...merch].sort(
          (a, b) => new Date(b.created_at) - new Date(a.created_at)
        );
        setItems(combined);
      })
      .finally(() => setLoading(false));
  }, []);

  const visible = filter === "all" ? items : items.filter((i) => i.kind === filter);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-2xl font-semibold text-brand-charcoal">Shop from Star</h1>
      <p className="mt-1 text-sm text-gray-500">
        Autographs fans resell or auction, and merchandise sold straight from celebrities — all in
        one place.
      </p>

      <div className="mt-6 flex gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              filter === f.key ? "bg-brand-greenLight text-brand-greenDark" : "bg-brand-gray text-gray-500"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {loading && <p className="mt-8 text-sm text-gray-500">Loading...</p>}

      {!loading && (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) =>
            item.kind === "marketplace" ? (
              <Link
                key={`marketplace-${item.id}`}
                to={`/marketplace/${item.id}`}
                className="card block hover:shadow-md"
              >
                <div className="relative">
                  <img src={item.content_url} alt={item.caption} className="h-40 w-full rounded-md object-cover" />
                  <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-xs font-medium text-brand-charcoal">
                    Marketplace
                  </span>
                </div>
                <p className="mt-3 font-medium text-brand-charcoal">{item.celebrity_stage_name}</p>
                {item.caption && <p className="text-sm text-gray-500 line-clamp-2">{item.caption}</p>}

                {item.listing_type === "fixed_price" ? (
                  <p className="mt-2 text-lg font-semibold text-brand-greenDark">
                    {formatNaira(item.price_kobo)}
                  </p>
                ) : (
                  <div className="mt-2 flex items-center justify-between">
                    <p className="text-lg font-semibold text-brand-greenDark">
                      {formatNaira(item.current_highest_bid_kobo ?? item.price_kobo)}
                    </p>
                    <span className="rounded-full bg-brand-greenLight px-2 py-0.5 text-xs font-medium text-brand-greenDark">
                      {timeRemaining(item.auction_ends_at)}
                    </span>
                  </div>
                )}
              </Link>
            ) : (
              <Link key={`merch-${item.id}`} to={`/merch/${item.id}`} className="card block hover:shadow-md">
                <div className="relative">
                  <img src={item.image_url} alt={item.title} className="h-40 w-full rounded-md object-cover" />
                  <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-xs font-medium text-brand-charcoal">
                    Merch
                  </span>
                </div>
                <p className="mt-3 font-medium text-brand-charcoal">{item.title}</p>
                <p className="text-sm text-gray-500">{item.celebrity_stage_name}</p>
                <div className="mt-2 flex items-center justify-between">
                  <p className="text-lg font-semibold text-brand-greenDark">{formatNaira(item.price_kobo)}</p>
                  <span className="text-xs text-gray-500">
                    {item.quantity_available > 0 ? `${item.quantity_available} left` : "Sold out"}
                  </span>
                </div>
              </Link>
            )
          )}
          {visible.length === 0 && <p className="text-sm text-gray-500">Nothing listed yet.</p>}
        </div>
      )}
    </div>
  );
}
