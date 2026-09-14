import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import client from "../../api/client.js";
import TicketCard from "../../components/TicketCard.jsx";

const STATUS_STYLES = {
  pending: "bg-yellow-100 text-yellow-800",
  fulfilled: "bg-brand-greenLight text-brand-greenDark",
  declined: "bg-red-100 text-red-700",
};

const LISTING_STATUS_STYLES = {
  active: "bg-brand-greenLight text-brand-greenDark",
  pending_sale: "bg-yellow-100 text-yellow-800",
  sold: "bg-blue-100 text-blue-700",
  cancelled: "bg-red-100 text-red-700",
};

const AUCTION_STATUS_STYLES = {
  active: "bg-brand-greenLight text-brand-greenDark",
  sold: "bg-blue-100 text-blue-700",
  unsold: "bg-gray-100 text-gray-600",
  cancelled: "bg-red-100 text-red-700",
};

function formatNaira(kobo) {
  return `₦${(kobo / 100).toLocaleString()}`;
}

const REVIEW_TARGET_LABELS = {
  celebrity: "Celebrity",
  concert: "Concert",
  marketplace_listing: "Marketplace purchase",
};

const REVIEW_TARGET_PATHS = {
  celebrity: (id) => `/celebrities/${id}`,
  concert: (id) => `/concerts/${id}`,
  marketplace_listing: (id) => `/marketplace/${id}`,
};

export default function FanDashboard() {
  const [requests, setRequests] = useState([]);
  const [autographs, setAutographs] = useState([]);
  const [streams, setStreams] = useState([]);
  const [celebrities, setCelebrities] = useState({});
  const [following, setFollowing] = useState([]);
  const [requestStatus, setRequestStatus] = useState("");
  const [tickets, setTickets] = useState([]);
  const [transferForms, setTransferForms] = useState({});
  const [transferStatus, setTransferStatus] = useState({});
  const [sellForms, setSellForms] = useState({});
  const [sellOpenFor, setSellOpenFor] = useState(null);
  const [sellStatus, setSellStatus] = useState({});
  const [myListings, setMyListings] = useState([]);
  const [myBids, setMyBids] = useState([]);
  const [myReviews, setMyReviews] = useState([]);
  const [myMerchOrders, setMyMerchOrders] = useState([]);
  const [myAuctionBids, setMyAuctionBids] = useState([]);
  const [wallet, setWallet] = useState(null);
  const [walletTransactions, setWalletTransactions] = useState([]);
  const [fundAmount, setFundAmount] = useState("");
  const [walletStatus, setWalletStatus] = useState("");

  function loadWallet() {
    client.get("/wallet/me").then(({ data }) => setWallet(data));
    client.get("/wallet/transactions").then(({ data }) => setWalletTransactions(data));
  }

  async function fundWallet(e) {
    e.preventDefault();
    setWalletStatus("");
    try {
      const { data } = await client.post("/wallet/fund", {
        amount_kobo: Math.round(Number(fundAmount || 0) * 100),
      });
      if (data.authorization_url) {
        window.location.href = data.authorization_url;
      }
    } catch (err) {
      setWalletStatus(err.response?.data?.detail || "Could not start wallet funding.");
    }
  }

  function loadAutographs() {
    client.get("/autographs/mine").then(({ data }) => setAutographs(data));
  }

  function loadMarketplace() {
    client.get("/marketplace/mine").then(({ data }) => setMyListings(data));
    client.get("/marketplace/mine/bids").then(({ data }) => setMyBids(data));
  }

  function loadReviews() {
    client.get("/reviews/mine").then(({ data }) => setMyReviews(data));
  }

  function loadMerchOrders() {
    client.get("/merchandise/mine/orders").then(({ data }) => setMyMerchOrders(data));
  }

  function loadAuctionBids() {
    client.get("/star-auctions/mine/bids").then(({ data }) => setMyAuctionBids(data));
  }

  function loadRequests() {
    client.get("/autographs/requests/mine").then(({ data }) => setRequests(data));
  }

  function loadFollowing() {
    client.get("/social/following/celebrities/details").then(({ data }) => setFollowing(data));
  }

  async function withdrawRequest(requestId) {
    setRequestStatus("");
    try {
      await client.delete(`/autographs/requests/${requestId}`);
      loadRequests();
    } catch (err) {
      setRequestStatus(err.response?.data?.detail || "Could not withdraw this request.");
    }
  }

  useEffect(() => {
    loadRequests();
    loadFollowing();
    loadAutographs();
    loadMarketplace();
    loadReviews();
    loadMerchOrders();
    loadAuctionBids();
    loadWallet();
    client.get("/streams/upcoming").then(({ data }) => setStreams(data));
    client.get("/tickets/my").then(({ data }) => setTickets(data));
    client.get("/celebrities").then(({ data }) => {
      const map = {};
      data.forEach((c) => (map[c.id] = c.stage_name));
      setCelebrities(map);
    });
  }, []);

  async function transferAutograph(e, autographId) {
    e.preventDefault();
    const to_email = transferForms[autographId]?.to_email;
    setTransferStatus({ ...transferStatus, [autographId]: "" });
    try {
      await client.post(`/autographs/${autographId}/transfer`, { to_email });
      setTransferForms({ ...transferForms, [autographId]: { to_email: "" } });
      loadAutographs();
    } catch (err) {
      setTransferStatus({
        ...transferStatus,
        [autographId]: err.response?.data?.detail || "Could not transfer this autograph.",
      });
    }
  }

  async function listForSale(e, autographId) {
    e.preventDefault();
    const form = sellForms[autographId] || {};
    setSellStatus({ ...sellStatus, [autographId]: "" });
    try {
      await client.post("/marketplace/listings", {
        autograph_id: autographId,
        listing_type: form.listing_type || "fixed_price",
        price_kobo: Math.round((form.price || 0) * 100),
        auction_duration_hours:
          form.listing_type === "auction" ? Number(form.duration_hours || 24) : undefined,
      });
      setSellOpenFor(null);
      setSellForms({ ...sellForms, [autographId]: {} });
      loadMarketplace();
    } catch (err) {
      setSellStatus({
        ...sellStatus,
        [autographId]: err.response?.data?.detail || "Could not list this autograph.",
      });
    }
  }

  async function cancelListing(listingId) {
    await client.delete(`/marketplace/listings/${listingId}`);
    loadMarketplace();
  }

  async function deleteReview(reviewId) {
    await client.delete(`/reviews/${reviewId}`);
    loadReviews();
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-2xl font-semibold text-brand-charcoal">Fan dashboard</h1>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-brand-charcoal">My wallet</h2>
        <div className="card mt-3">
          <p className="text-sm text-gray-500">Balance</p>
          <p className="mt-1 text-2xl font-semibold text-brand-greenDark">
            {formatNaira(wallet?.balance_kobo ?? 0)}
          </p>
          {wallet && wallet.held_kobo > 0 && (
            <p className="mt-1 text-xs text-gray-500">
              {formatNaira(wallet.held_kobo)} held on active auction bids ·{" "}
              {formatNaira(wallet.available_kobo)} available
            </p>
          )}
          <form onSubmit={fundWallet} className="mt-3 flex gap-2">
            <input
              type="number"
              step="0.01"
              min="100"
              required
              placeholder="Amount (₦)"
              className="input-field"
              value={fundAmount}
              onChange={(e) => setFundAmount(e.target.value)}
            />
            <button type="submit" className="btn-primary shrink-0">Add funds</button>
          </form>
          {walletStatus && <p className="mt-1 text-xs text-red-600">{walletStatus}</p>}

          <div className="mt-4 space-y-2 border-t border-brand-border pt-3">
            {walletTransactions.map((t) => (
              <div key={t.id} className="flex items-center justify-between text-sm">
                <span className="text-gray-500">
                  {t.description || t.type} · {new Date(t.created_at).toLocaleDateString()}
                </span>
                <span className={t.amount_kobo >= 0 ? "text-brand-greenDark" : "text-red-600"}>
                  {t.amount_kobo >= 0 ? "+" : "-"}
                  {formatNaira(Math.abs(t.amount_kobo))}
                </span>
              </div>
            ))}
            {walletTransactions.length === 0 && (
              <p className="text-sm text-gray-500">No wallet activity yet.</p>
            )}
          </div>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-brand-charcoal">My autograph requests</h2>
        {requestStatus && <p className="mt-2 text-sm text-red-600">{requestStatus}</p>}
        <div className="mt-3 space-y-3">
          {requests.map((r) => (
            <div key={r.id} className="card flex items-center gap-4">
              {r.reference_image_url && (
                <img src={r.reference_image_url} alt="" className="h-14 w-14 shrink-0 rounded-md object-cover" />
              )}
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-brand-charcoal">
                    {celebrities[r.celebrity_id] || `Celebrity #${r.celebrity_id}`}
                  </p>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      r.request_type === "onsite"
                        ? "bg-purple-100 text-purple-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {r.request_type}
                  </span>
                </div>
                {r.message && <p className="text-sm text-gray-500">{r.message}</p>}
                <p className="text-xs text-gray-400">
                  {r.offered_amount_kobo > 0 ? `Offered ${formatNaira(r.offered_amount_kobo)}` : "No offer attached"}
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-2">
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${STATUS_STYLES[r.status]}`}>
                  {r.status}
                </span>
                {r.status === "pending" && (
                  <button className="btn-secondary text-xs" onClick={() => withdrawRequest(r.id)}>
                    Withdraw
                  </button>
                )}
              </div>
            </div>
          ))}
          {requests.length === 0 && <p className="text-sm text-gray-500">No requests yet.</p>}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-brand-charcoal">Following</h2>
        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {following.map((c) => (
            <div key={c.id} className="card flex items-center gap-3">
              <Link to={`/celebrities/${c.id}`} className="flex flex-1 items-center gap-3 hover:opacity-80">
                <span className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-brand-gray">
                  {c.avatar_url || c.profile_image_url ? (
                    <img
                      src={c.avatar_url || c.profile_image_url}
                      alt={c.stage_name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center font-semibold text-gray-400">
                      {c.stage_name?.[0]?.toUpperCase() || "?"}
                    </span>
                  )}
                </span>
                <div>
                  <p className="font-medium text-brand-charcoal">{c.stage_name}</p>
                  {c.category && <p className="text-xs text-gray-500">{c.category}</p>}
                </div>
              </Link>
              <Link
                to={`/messages?with=${c.user_id}&name=${encodeURIComponent(c.stage_name)}`}
                className="btn-secondary shrink-0 text-xs"
              >
                Message
              </Link>
            </div>
          ))}
          {following.length === 0 && (
            <p className="text-sm text-gray-500">
              You're not following any celebrities yet. Visit a profile to follow them.
            </p>
          )}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-brand-charcoal">My autograph vault</h2>
        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {autographs.map((a) => (
            <div key={a.id} className="card">
              <img src={a.content_url} alt={a.caption} className="w-full rounded-md object-cover" />
              {a.caption && <p className="mt-2 text-sm text-gray-600">{a.caption}</p>}
              <Link to={`/verify?code=${a.verification_code}`} className="mt-2 block text-xs text-brand-green hover:underline">
                Verify · {a.verification_code}
              </Link>

              <form
                onSubmit={(e) => transferAutograph(e, a.id)}
                className="mt-3 flex gap-2 border-t border-brand-border pt-3"
              >
                <input
                  type="email"
                  required
                  placeholder="Transfer to email..."
                  className="input-field"
                  value={transferForms[a.id]?.to_email || ""}
                  onChange={(e) =>
                    setTransferForms({ ...transferForms, [a.id]: { to_email: e.target.value } })
                  }
                />
                <button type="submit" className="btn-secondary shrink-0">Transfer</button>
              </form>
              {transferStatus[a.id] && (
                <p className="mt-1 text-xs text-red-600">{transferStatus[a.id]}</p>
              )}

              <div className="mt-3 border-t border-brand-border pt-3">
                {sellOpenFor === a.id ? (
                  <form onSubmit={(e) => listForSale(e, a.id)} className="space-y-2">
                    <div className="flex gap-2">
                      <select
                        className="input-field"
                        value={sellForms[a.id]?.listing_type || "fixed_price"}
                        onChange={(e) =>
                          setSellForms({
                            ...sellForms,
                            [a.id]: { ...sellForms[a.id], listing_type: e.target.value },
                          })
                        }
                      >
                        <option value="fixed_price">Fixed price</option>
                        <option value="auction">Auction</option>
                      </select>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        required
                        placeholder="Price (₦)"
                        className="input-field"
                        value={sellForms[a.id]?.price || ""}
                        onChange={(e) =>
                          setSellForms({
                            ...sellForms,
                            [a.id]: { ...sellForms[a.id], price: e.target.value },
                          })
                        }
                      />
                    </div>
                    {sellForms[a.id]?.listing_type === "auction" && (
                      <input
                        type="number"
                        min="1"
                        placeholder="Auction duration (hours)"
                        className="input-field"
                        value={sellForms[a.id]?.duration_hours || ""}
                        onChange={(e) =>
                          setSellForms({
                            ...sellForms,
                            [a.id]: { ...sellForms[a.id], duration_hours: e.target.value },
                          })
                        }
                      />
                    )}
                    <div className="flex gap-2">
                      <button type="submit" className="btn-primary flex-1">List for sale</button>
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => setSellOpenFor(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <button className="btn-secondary w-full" onClick={() => setSellOpenFor(a.id)}>
                    List for sale
                  </button>
                )}
                {sellStatus[a.id] && <p className="mt-1 text-xs text-red-600">{sellStatus[a.id]}</p>}
              </div>
            </div>
          ))}
        </div>
        {autographs.length === 0 && <p className="mt-3 text-sm text-gray-500">Nothing collected yet.</p>}
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-brand-charcoal">My marketplace listings</h2>
        <div className="mt-3 space-y-3">
          {myListings.map((l) => (
            <div key={l.id} className="card flex items-center justify-between">
              <Link to={`/marketplace/${l.id}`} className="flex-1">
                <p className="font-medium text-brand-charcoal">{l.celebrity_stage_name}</p>
                <p className="text-sm text-gray-500">
                  {l.listing_type === "fixed_price"
                    ? formatNaira(l.price_kobo)
                    : `Current bid: ${formatNaira(l.current_highest_bid_kobo ?? l.price_kobo)}`}
                </p>
              </Link>
              <div className="flex items-center gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${LISTING_STATUS_STYLES[l.status]}`}
                >
                  {l.status.replace("_", " ")}
                </span>
                {l.status === "active" && (
                  <button className="btn-secondary" onClick={() => cancelListing(l.id)}>
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
          {myListings.length === 0 && <p className="text-sm text-gray-500">You haven't listed anything for sale.</p>}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-brand-charcoal">My bids</h2>
        <div className="mt-3 space-y-3">
          {myBids.map((l) => (
            <Link key={l.id} to={`/marketplace/${l.id}`} className="card flex items-center justify-between hover:shadow-md">
              <div>
                <p className="font-medium text-brand-charcoal">{l.celebrity_stage_name}</p>
                <p className="text-sm text-gray-500">
                  Current bid: {formatNaira(l.current_highest_bid_kobo ?? l.price_kobo)}
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${LISTING_STATUS_STYLES[l.status]}`}
              >
                {l.status.replace("_", " ")}
              </span>
            </Link>
          ))}
          {myBids.length === 0 && <p className="text-sm text-gray-500">You haven't bid on any auctions.</p>}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-brand-charcoal">My reviews</h2>
        <div className="mt-3 space-y-3">
          {myReviews.map((r) => (
            <div key={r.id} className="card flex items-center justify-between">
              <Link to={REVIEW_TARGET_PATHS[r.target_type](r.target_id)} className="flex-1">
                <p className="font-medium text-brand-charcoal">{REVIEW_TARGET_LABELS[r.target_type]}</p>
                <p className="text-sm text-brand-green">
                  {"★".repeat(r.rating)}
                  <span className="text-brand-border">{"★".repeat(5 - r.rating)}</span>
                </p>
                {r.comment && <p className="text-sm text-gray-500">{r.comment}</p>}
              </Link>
              <button className="btn-secondary" onClick={() => deleteReview(r.id)}>
                Delete
              </button>
            </div>
          ))}
          {myReviews.length === 0 && <p className="text-sm text-gray-500">You haven't written any reviews yet.</p>}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-brand-charcoal">My merch orders</h2>
        <div className="mt-3 space-y-3">
          {myMerchOrders.map((o) => (
            <div key={o.id} className="card flex items-center gap-4">
              <img
                src={o.merchandise_image_url}
                alt={o.merchandise_title}
                className="h-14 w-14 rounded-md object-cover"
              />
              <div className="flex-1">
                <p className="font-medium text-brand-charcoal">{o.merchandise_title}</p>
                <p className="text-sm text-gray-500">
                  Qty {o.quantity} · {formatNaira(o.amount_kobo)} · {new Date(o.created_at).toLocaleDateString()}
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  o.status === "paid"
                    ? "bg-brand-greenLight text-brand-greenDark"
                    : o.status === "failed"
                    ? "bg-red-100 text-red-700"
                    : "bg-yellow-100 text-yellow-800"
                }`}
              >
                {o.status}
              </span>
            </div>
          ))}
          {myMerchOrders.length === 0 && <p className="text-sm text-gray-500">No merch orders yet.</p>}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-brand-charcoal">My auction bids</h2>
        <div className="mt-3 space-y-3">
          {myAuctionBids.map((a) => (
            <Link
              key={a.id}
              to={`/star-auctions/${a.id}`}
              className="card flex items-center justify-between hover:shadow-md"
            >
              <div>
                <p className="font-medium text-brand-charcoal">{a.title}</p>
                <p className="text-sm text-gray-500">
                  {a.celebrity_stage_name} · Current bid:{" "}
                  {formatNaira(a.current_highest_bid_kobo ?? a.starting_price_kobo)}
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${AUCTION_STATUS_STYLES[a.status]}`}
              >
                {a.status}
              </span>
            </Link>
          ))}
          {myAuctionBids.length === 0 && <p className="text-sm text-gray-500">You haven't bid on any auctions.</p>}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-brand-charcoal">Streams</h2>
        <div className="mt-3 space-y-2">
          {streams.map((s) => (
            <Link
              key={s.id}
              to={`/celebrities/${s.celebrity_id}`}
              className="card flex items-center justify-between hover:shadow-md"
            >
              <div>
                <p className="font-medium text-brand-charcoal">{s.title}</p>
                <p className="text-sm text-gray-500">
                  {celebrities[s.celebrity_id] || `Celebrity #${s.celebrity_id}`}
                </p>
              </div>
              {s.is_live && (
                <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
                  LIVE
                </span>
              )}
            </Link>
          ))}
          {streams.length === 0 && <p className="text-sm text-gray-500">No streams scheduled.</p>}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-brand-charcoal">My ticket vault</h2>
        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {tickets.map((t) => (
            <TicketCard key={t.id} ticket={t} />
          ))}
          {tickets.length === 0 && <p className="text-sm text-gray-500">No tickets yet.</p>}
        </div>
      </section>
    </div>
  );
}
