import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import client from "../../api/client.js";
import ImageUploadField from "../../components/ImageUploadField.jsx";
import ShareProfileLink from "../../components/ShareProfileLink.jsx";
import { toUtcIso } from "../../utils/datetime.js";

function formatNaira(kobo) {
  return `₦${(kobo / 100).toLocaleString()}`;
}

const AUCTION_STATUS_STYLES = {
  active: "bg-brand-greenLight text-brand-greenDark",
  sold: "bg-blue-100 text-blue-700",
  unsold: "bg-gray-100 text-gray-600",
  cancelled: "bg-red-100 text-red-700",
};

export default function CelebrityDashboard() {
  const [profile, setProfile] = useState(null);
  const [requests, setRequests] = useState([]);
  const [requestFilter, setRequestFilter] = useState("all");
  const [streams, setStreams] = useState([]);
  const [myConcerts, setMyConcerts] = useState([]);
  const [publishForm, setPublishForm] = useState({ request_id: "", content_url: "", caption: "" });
  const [streamForm, setStreamForm] = useState({
    title: "",
    embed_url: "",
    scheduled_at: "",
    concert_id: "",
    price_naira: "",
  });
  const [error, setError] = useState("");

  const [referrals, setReferrals] = useState([]);
  const [salesAgentForms, setSalesAgentForms] = useState({});

  const [issuedAutographs, setIssuedAutographs] = useState([]);
  const [physicalForm, setPhysicalForm] = useState({
    request_id: "",
    recipient_name: "",
    recipient_email: "",
    content_url: "",
    caption: "",
    is_publicly_visible: true,
  });

  const [merchItems, setMerchItems] = useState([]);
  const [merchSales, setMerchSales] = useState([]);
  const [merchForm, setMerchForm] = useState({
    title: "",
    description: "",
    image_url: "",
    price: "",
    quantity_total: "",
  });
  const [merchEditForms, setMerchEditForms] = useState({});
  const [merchStatus, setMerchStatus] = useState("");

  const [auctions, setAuctions] = useState([]);
  const [auctionForm, setAuctionForm] = useState({
    title: "",
    description: "",
    image_url: "",
    starting_price: "",
    duration_hours: "24",
  });
  const [auctionStatus, setAuctionStatus] = useState("");

  const [wallet, setWallet] = useState(null);
  const [earningsTransactions, setEarningsTransactions] = useState([]);

  async function loadAll() {
    const { data: me } = await client.get("/celebrities/me");
    setProfile(me);
    const { data: incoming } = await client.get("/autographs/requests/incoming");
    setRequests(incoming);
    const { data: myStreams } = await client.get(`/streams/celebrity/${me.id}`);
    setStreams(myStreams);
    const { data: allConcerts } = await client.get("/concerts");
    setMyConcerts(allConcerts.filter((c) => c.celebrities.some((celeb) => celeb.id === me.id)));
    const { data: myReferrals } = await client.get("/tickets/referrals/mine");
    setReferrals(myReferrals);
    const { data: issued } = await client.get("/autographs/issued");
    setIssuedAutographs(issued);
    loadMerch();
    loadAuctions();
    loadEarnings();
  }

  function loadEarnings() {
    client.get("/wallet/me").then(({ data }) => setWallet(data));
    client.get("/wallet/transactions").then(({ data }) => setEarningsTransactions(data));
  }

  function loadMerch() {
    client.get("/merchandise/mine").then(({ data }) => setMerchItems(data));
    client.get("/merchandise/mine/sales").then(({ data }) => setMerchSales(data));
  }

  function loadAuctions() {
    client.get("/star-auctions/mine").then(({ data }) => setAuctions(data));
  }

  async function createAuction(e) {
    e.preventDefault();
    setAuctionStatus("");
    try {
      await client.post("/star-auctions", {
        title: auctionForm.title,
        description: auctionForm.description,
        image_url: auctionForm.image_url,
        starting_price_kobo: Math.round(Number(auctionForm.starting_price || 0) * 100),
        duration_hours: Number(auctionForm.duration_hours || 24),
      });
      setAuctionForm({ title: "", description: "", image_url: "", starting_price: "", duration_hours: "24" });
      loadAuctions();
    } catch (err) {
      setAuctionStatus(err.response?.data?.detail || "Could not start this auction.");
    }
  }

  async function cancelAuction(id) {
    setAuctionStatus("");
    try {
      await client.delete(`/star-auctions/${id}`);
      loadAuctions();
    } catch (err) {
      setAuctionStatus(err.response?.data?.detail || "Could not cancel this auction.");
    }
  }

  async function createMerchandise(e) {
    e.preventDefault();
    setMerchStatus("");
    try {
      await client.post("/merchandise", {
        title: merchForm.title,
        description: merchForm.description,
        image_url: merchForm.image_url,
        price_kobo: Math.round(Number(merchForm.price || 0) * 100),
        quantity_total: Number(merchForm.quantity_total || 0),
      });
      setMerchForm({ title: "", description: "", image_url: "", price: "", quantity_total: "" });
      loadMerch();
    } catch (err) {
      setMerchStatus(err.response?.data?.detail || "Could not list this item.");
    }
  }

  async function updateMerchandise(id, updates) {
    setMerchStatus("");
    try {
      await client.patch(`/merchandise/${id}`, updates);
      loadMerch();
    } catch (err) {
      setMerchStatus(err.response?.data?.detail || "Could not update this item.");
    }
  }

  function saveMerchEdit(item) {
    const edits = merchEditForms[item.id] || {};
    const updates = {};
    if (edits.price !== undefined && edits.price !== "") {
      updates.price_kobo = Math.round(Number(edits.price) * 100);
    }
    if (edits.quantity_total !== undefined && edits.quantity_total !== "") {
      updates.quantity_total = Number(edits.quantity_total);
    }
    updateMerchandise(item.id, updates);
    setMerchEditForms({ ...merchEditForms, [item.id]: {} });
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function updateStatus(id, status) {
    await client.patch(`/autographs/requests/${id}`, { status });
    loadAll();
  }

  async function publishAutograph(e) {
    e.preventDefault();
    setError("");
    try {
      await client.post("/autographs", {
        request_id: publishForm.request_id ? Number(publishForm.request_id) : null,
        content_url: publishForm.content_url,
        caption: publishForm.caption,
      });
      setPublishForm({ request_id: "", content_url: "", caption: "" });
      loadAll();
    } catch (err) {
      setError(err.response?.data?.detail || "Could not publish autograph.");
    }
  }

  async function logPhysicalAutograph(e) {
    e.preventDefault();
    setError("");
    try {
      await client.post("/autographs/physical", {
        ...physicalForm,
        request_id: physicalForm.request_id ? Number(physicalForm.request_id) : null,
      });
      setPhysicalForm({
        request_id: "",
        recipient_name: "",
        recipient_email: "",
        content_url: "",
        caption: "",
        is_publicly_visible: true,
      });
      loadAll();
    } catch (err) {
      setError(err.response?.data?.detail || "Could not log this autograph.");
    }
  }

  async function scheduleStream(e) {
    e.preventDefault();
    setError("");
    try {
      await client.post("/streams", {
        title: streamForm.title,
        embed_url: streamForm.embed_url,
        scheduled_at: toUtcIso(streamForm.scheduled_at),
        concert_id: streamForm.concert_id ? Number(streamForm.concert_id) : null,
        price_kobo: Math.round(Number(streamForm.price_naira || 0) * 100),
      });
      setStreamForm({ title: "", embed_url: "", scheduled_at: "", concert_id: "", price_naira: "" });
      loadAll();
    } catch (err) {
      setError(err.response?.data?.detail || "Could not schedule stream.");
    }
  }

  async function toggleLive(id) {
    await client.patch(`/streams/${id}/go-live`);
    loadAll();
  }

  async function respondToReferral(id, action) {
    setError("");
    try {
      await client.post(`/tickets/referrals/${id}/${action}`);
      loadAll();
    } catch (err) {
      setError(err.response?.data?.detail || "Could not respond to invite.");
    }
  }

  async function inviteSalesAgent(e, concertId) {
    e.preventDefault();
    setError("");
    const commission = salesAgentForms[concertId]?.commission_percent;
    try {
      await client.post(`/tickets/concerts/${concertId}/referrals/sales-agents`, {
        commission_percent: Number(commission),
      });
      setSalesAgentForms({ ...salesAgentForms, [concertId]: { commission_percent: "" } });
      loadAll();
    } catch (err) {
      setError(err.response?.data?.detail || "Could not create sales agent invite.");
    }
  }

  if (!profile) {
    return <div className="mx-auto max-w-4xl px-6 py-16 text-sm text-gray-500">Loading...</div>;
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-2xl font-semibold text-brand-charcoal">
        Celebrity dashboard — {profile.stage_name}
      </h1>
      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

      <div className="card mt-4">
        <p className="text-sm font-medium text-brand-charcoal">Share your autograph page</p>
        <p className="mt-1 text-sm text-gray-500">
          Send this link to friends and fans so they can follow you.
        </p>
        <div className="mt-3">
          <ShareProfileLink celebrityId={profile.id} />
        </div>
      </div>

      {profile.verification_status === "pending" && (
        <div className="card mt-4 border-l-4 border-yellow-400 bg-yellow-50">
          <p className="text-sm font-medium text-yellow-800">Your account is pending verification</p>
          <p className="mt-1 text-sm text-yellow-700">
            You'll be able to publish autographs once an admin approves your profile.
          </p>
        </div>
      )}
      {profile.verification_status === "rejected" && (
        <div className="card mt-4 border-l-4 border-red-400 bg-red-50">
          <p className="text-sm font-medium text-red-800">Your verification was not approved</p>
          {profile.rejection_reason && (
            <p className="mt-1 text-sm text-red-700">Reason: {profile.rejection_reason}</p>
          )}
        </div>
      )}

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-brand-charcoal">Earnings</h2>
        <div className="card mt-3">
          <p className="text-sm text-gray-500">Wallet balance</p>
          <p className="mt-1 text-2xl font-semibold text-brand-greenDark">
            {formatNaira(wallet?.balance_kobo ?? 0)}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-4 border-t border-brand-border pt-4">
            <div>
              <p className="text-sm text-gray-500">Merchandise sales</p>
              <p className="mt-1 text-lg font-semibold text-brand-charcoal">
                {formatNaira(
                  earningsTransactions
                    .filter((t) => t.type === "merch_sale")
                    .reduce((sum, t) => sum + t.amount_kobo, 0)
                )}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Auction sales</p>
              <p className="mt-1 text-lg font-semibold text-brand-charcoal">
                {formatNaira(
                  earningsTransactions
                    .filter((t) => t.type === "auction_sale")
                    .reduce((sum, t) => sum + t.amount_kobo, 0)
                )}
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-2 border-t border-brand-border pt-3">
            <h3 className="text-sm font-semibold text-brand-charcoal">Recent activity</h3>
            {earningsTransactions.map((t) => (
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
            {earningsTransactions.length === 0 && (
              <p className="text-sm text-gray-500">No earnings recorded yet.</p>
            )}
          </div>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-brand-charcoal">Incoming requests</h2>
        <div className="mt-3 flex gap-2">
          {["all", "online", "onsite"].map((f) => (
            <button
              key={f}
              onClick={() => setRequestFilter(f)}
              className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                requestFilter === f
                  ? "bg-brand-greenLight text-brand-greenDark"
                  : "bg-brand-gray text-gray-500"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="mt-4 space-y-3">
          {requests
            .filter((r) => requestFilter === "all" || r.request_type === requestFilter)
            .map((r) => (
              <div key={r.id} className="card flex items-center justify-between gap-4">
                {r.reference_image_url && (
                  <img src={r.reference_image_url} alt="" className="h-14 w-14 shrink-0 rounded-md object-cover" />
                )}
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        r.request_type === "onsite"
                          ? "bg-purple-100 text-purple-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {r.request_type}
                    </span>
                    <p className="text-sm text-gray-600">{r.message || "(no message)"}</p>
                  </div>
                  <p className="mt-1 text-xs uppercase tracking-wide text-gray-400">{r.status}</p>
                  {r.offered_amount_kobo > 0 && (
                    <p className="mt-1 text-xs font-medium text-brand-greenDark">
                      Offered {formatNaira(r.offered_amount_kobo)}
                    </p>
                  )}
                  <Link to={`/messages?with=${r.fan_id}`} className="mt-1 inline-block text-xs text-brand-green hover:underline">
                    Message this fan
                  </Link>
                </div>
                {r.status === "pending" && (
                  <div className="flex shrink-0 gap-2">
                    <button className="btn-primary" onClick={() => updateStatus(r.id, "fulfilled")}>
                      Fulfill
                    </button>
                    <button className="btn-secondary" onClick={() => updateStatus(r.id, "declined")}>
                      Decline
                    </button>
                  </div>
                )}
              </div>
            ))}
          {requests.filter((r) => requestFilter === "all" || r.request_type === requestFilter).length === 0 && (
            <p className="text-sm text-gray-500">No requests yet.</p>
          )}
        </div>
      </section>

      {profile.verification_status === "approved" && (
        <>
          <section className="mt-10">
            <h2 className="text-lg font-semibold text-brand-charcoal">Publish an autograph</h2>
            <form onSubmit={publishAutograph} className="card mt-3 space-y-3">
              <div>
                <label className="label">Link to request (optional)</label>
                <select
                  className="input-field"
                  value={publishForm.request_id}
                  onChange={(e) => setPublishForm({ ...publishForm, request_id: e.target.value })}
                >
                  <option value="">Not tied to a request</option>
                  {requests
                    .filter((r) => r.status === "pending" && r.request_type === "online")
                    .map((r) => (
                      <option key={r.id} value={r.id}>
                        Request #{r.id} — {r.message?.slice(0, 40) || "(no message)"}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className="label">Image URL</label>
                <input
                  required
                  className="input-field"
                  value={publishForm.content_url}
                  onChange={(e) => setPublishForm({ ...publishForm, content_url: e.target.value })}
                />
              </div>
              <div>
                <label className="label">Caption</label>
                <input
                  className="input-field"
                  value={publishForm.caption}
                  onChange={(e) => setPublishForm({ ...publishForm, caption: e.target.value })}
                />
              </div>
              <button type="submit" className="btn-primary">Publish</button>
            </form>
          </section>

          <section className="mt-10">
            <h2 className="text-lg font-semibold text-brand-charcoal">Log a physical autograph</h2>
            <p className="mt-1 text-sm text-gray-500">
              Authenticate an autograph you gave out in person and add it to the fan's vault.
            </p>
            <form onSubmit={logPhysicalAutograph} className="card mt-3 space-y-3">
              <div>
                <label className="label">Link to an onsite request (optional)</label>
                <select
                  className="input-field"
                  value={physicalForm.request_id}
                  onChange={(e) => setPhysicalForm({ ...physicalForm, request_id: e.target.value })}
                >
                  <option value="">Not tied to a request</option>
                  {requests
                    .filter((r) => r.status === "pending" && r.request_type === "onsite")
                    .map((r) => (
                      <option key={r.id} value={r.id}>
                        Request #{r.id} — {r.message?.slice(0, 40) || "(no message)"}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className="label">Recipient name</label>
                <input
                  required
                  className="input-field"
                  value={physicalForm.recipient_name}
                  onChange={(e) => setPhysicalForm({ ...physicalForm, recipient_name: e.target.value })}
                />
              </div>
              <div>
                <label className="label">Recipient email (optional — links it to their account if they have one)</label>
                <input
                  type="email"
                  className="input-field"
                  value={physicalForm.recipient_email}
                  onChange={(e) => setPhysicalForm({ ...physicalForm, recipient_email: e.target.value })}
                />
              </div>
              <ImageUploadField
                label="Photo of the autograph"
                value={physicalForm.content_url}
                onUploaded={(url) => setPhysicalForm({ ...physicalForm, content_url: url })}
              />
              <div>
                <label className="label">Caption</label>
                <input
                  className="input-field"
                  value={physicalForm.caption}
                  onChange={(e) => setPhysicalForm({ ...physicalForm, caption: e.target.value })}
                />
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={physicalForm.is_publicly_visible}
                  onChange={(e) => setPhysicalForm({ ...physicalForm, is_publicly_visible: e.target.checked })}
                />
                Show recipient name publicly when this autograph is verified
              </label>
              <button type="submit" disabled={!physicalForm.content_url} className="btn-primary">
                Log autograph
              </button>
            </form>
          </section>

          <section className="mt-10">
            <h2 className="text-lg font-semibold text-brand-charcoal">My merchandise</h2>
            <p className="mt-1 text-sm text-gray-500">
              List autographed material for fans to buy — photo, description, price, and how many you have.
            </p>

            <form onSubmit={createMerchandise} className="card mt-3 space-y-3">
              <div>
                <label className="label">Title</label>
                <input
                  required
                  className="input-field"
                  value={merchForm.title}
                  onChange={(e) => setMerchForm({ ...merchForm, title: e.target.value })}
                />
              </div>
              <div>
                <label className="label">About this item</label>
                <input
                  className="input-field"
                  value={merchForm.description}
                  onChange={(e) => setMerchForm({ ...merchForm, description: e.target.value })}
                />
              </div>
              <ImageUploadField
                label="Photo"
                value={merchForm.image_url}
                onUploaded={(url) => setMerchForm({ ...merchForm, image_url: url })}
              />
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="label">Price (₦)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    className="input-field"
                    value={merchForm.price}
                    onChange={(e) => setMerchForm({ ...merchForm, price: e.target.value })}
                  />
                </div>
                <div className="flex-1">
                  <label className="label">Quantity available</label>
                  <input
                    type="number"
                    min="1"
                    required
                    className="input-field"
                    value={merchForm.quantity_total}
                    onChange={(e) => setMerchForm({ ...merchForm, quantity_total: e.target.value })}
                  />
                </div>
              </div>
              <button type="submit" disabled={!merchForm.image_url} className="btn-primary">
                List item
              </button>
              {merchStatus && <p className="text-sm text-red-600">{merchStatus}</p>}
            </form>

            <div className="mt-4 space-y-3">
              {merchItems.map((m) => (
                <div key={m.id} className="card">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img src={m.image_url} alt={m.title} className="h-14 w-14 rounded-md object-cover" />
                      <div>
                        <p className="font-medium text-brand-charcoal">{m.title}</p>
                        <p className="text-sm text-gray-500">
                          {formatNaira(m.price_kobo)} · {m.quantity_available} available · {m.quantity_sold} sold
                        </p>
                      </div>
                    </div>
                    <button
                      className="btn-secondary shrink-0"
                      onClick={() => updateMerchandise(m.id, { is_active: !m.is_active })}
                    >
                      {m.is_active ? "Deactivate" : "Reactivate"}
                    </button>
                  </div>
                  <div className="mt-3 flex gap-2 border-t border-brand-border pt-3">
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="New price (₦)"
                      className="input-field"
                      value={merchEditForms[m.id]?.price || ""}
                      onChange={(e) =>
                        setMerchEditForms({
                          ...merchEditForms,
                          [m.id]: { ...merchEditForms[m.id], price: e.target.value },
                        })
                      }
                    />
                    <input
                      type="number"
                      min={m.quantity_total - m.quantity_available}
                      placeholder="New total quantity"
                      className="input-field"
                      value={merchEditForms[m.id]?.quantity_total || ""}
                      onChange={(e) =>
                        setMerchEditForms({
                          ...merchEditForms,
                          [m.id]: { ...merchEditForms[m.id], quantity_total: e.target.value },
                        })
                      }
                    />
                    <button className="btn-secondary shrink-0" onClick={() => saveMerchEdit(m)}>
                      Update
                    </button>
                  </div>
                </div>
              ))}
              {merchItems.length === 0 && (
                <p className="text-sm text-gray-500">You haven't listed any merchandise yet.</p>
              )}
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-semibold text-brand-charcoal">Sales</h3>
              <div className="mt-2 space-y-2">
                {merchSales.map((s) => (
                  <div key={s.order_id} className="card flex items-center justify-between text-sm">
                    <div>
                      <p className="font-medium text-brand-charcoal">{s.merchandise_title}</p>
                      <p className="text-gray-500">
                        {s.buyer_name} ({s.buyer_email}) · qty {s.quantity} ·{" "}
                        {new Date(s.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <p className="font-semibold text-brand-greenDark">{formatNaira(s.amount_kobo)}</p>
                  </div>
                ))}
                {merchSales.length === 0 && <p className="text-sm text-gray-500">No sales yet.</p>}
              </div>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-lg font-semibold text-brand-charcoal">My auctions</h2>
            <p className="mt-1 text-sm text-gray-500">
              Auction autographed material — fans bid using their wallet balance, and the highest
              bidder is charged automatically once bidding ends.
            </p>

            <form onSubmit={createAuction} className="card mt-3 space-y-3">
              <div>
                <label className="label">Title</label>
                <input
                  required
                  className="input-field"
                  value={auctionForm.title}
                  onChange={(e) => setAuctionForm({ ...auctionForm, title: e.target.value })}
                />
              </div>
              <div>
                <label className="label">About this item</label>
                <input
                  className="input-field"
                  value={auctionForm.description}
                  onChange={(e) => setAuctionForm({ ...auctionForm, description: e.target.value })}
                />
              </div>
              <ImageUploadField
                label="Photo"
                value={auctionForm.image_url}
                onUploaded={(url) => setAuctionForm({ ...auctionForm, image_url: url })}
              />
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="label">Starting price (₦)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    className="input-field"
                    value={auctionForm.starting_price}
                    onChange={(e) => setAuctionForm({ ...auctionForm, starting_price: e.target.value })}
                  />
                </div>
                <div className="flex-1">
                  <label className="label">Duration (hours)</label>
                  <input
                    type="number"
                    min="1"
                    required
                    className="input-field"
                    value={auctionForm.duration_hours}
                    onChange={(e) => setAuctionForm({ ...auctionForm, duration_hours: e.target.value })}
                  />
                </div>
              </div>
              <button type="submit" disabled={!auctionForm.image_url} className="btn-primary">
                Start auction
              </button>
              {auctionStatus && <p className="text-sm text-red-600">{auctionStatus}</p>}
            </form>

            <div className="mt-4 space-y-3">
              {auctions.map((a) => (
                <div key={a.id} className="card flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img src={a.image_url} alt={a.title} className="h-14 w-14 rounded-md object-cover" />
                    <div>
                      <p className="font-medium text-brand-charcoal">{a.title}</p>
                      <p className="text-sm text-gray-500">
                        {formatNaira(a.current_highest_bid_kobo ?? a.starting_price_kobo)} · {a.bid_count} bids
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${AUCTION_STATUS_STYLES[a.status]}`}
                    >
                      {a.status}
                    </span>
                    {a.status === "active" && a.bid_count === 0 && (
                      <button className="btn-secondary" onClick={() => cancelAuction(a.id)}>
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {auctions.length === 0 && (
                <p className="text-sm text-gray-500">You haven't started any auctions yet.</p>
              )}
            </div>
          </section>
        </>
      )}

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-brand-charcoal">My autograph history</h2>
        <div className="mt-3 space-y-2">
          {issuedAutographs.map((a) => (
            <div key={a.id} className="card flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-brand-charcoal capitalize">
                  {a.medium} {a.recipient_name && `— ${a.recipient_name}`}
                </p>
                <p className="text-xs text-gray-500">
                  {new Date(a.issued_at).toLocaleDateString()} · code: {a.verification_code}
                  {!a.owner_user_id && a.medium === "physical" && " · unclaimed"}
                </p>
              </div>
            </div>
          ))}
          {issuedAutographs.length === 0 && <p className="text-sm text-gray-500">No autographs issued yet.</p>}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-brand-charcoal">Streams</h2>
        <form onSubmit={scheduleStream} className="card mt-3 space-y-3">
          <div>
            <label className="label">Title</label>
            <input
              required
              className="input-field"
              value={streamForm.title}
              onChange={(e) => setStreamForm({ ...streamForm, title: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Embed URL (YouTube, Twitch, Vimeo)</label>
            <input
              required
              className="input-field"
              value={streamForm.embed_url}
              onChange={(e) => setStreamForm({ ...streamForm, embed_url: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Scheduled at</label>
            <input
              type="datetime-local"
              required
              className="input-field"
              value={streamForm.scheduled_at}
              onChange={(e) => setStreamForm({ ...streamForm, scheduled_at: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Attach to one of your events (optional)</label>
            <select
              className="input-field"
              value={streamForm.concert_id}
              onChange={(e) => setStreamForm({ ...streamForm, concert_id: e.target.value })}
            >
              <option value="">Not tied to an event</option>
              {myConcerts.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Price (₦, 0 = free)</label>
            <input
              type="number"
              min="0"
              className="input-field"
              value={streamForm.price_naira}
              onChange={(e) => setStreamForm({ ...streamForm, price_naira: e.target.value })}
            />
          </div>
          <button type="submit" className="btn-primary">Schedule stream</button>
        </form>

        <div className="mt-4 space-y-2">
          {streams.map((s) => (
            <div key={s.id} className="card flex items-center justify-between">
              <div>
                <p className="font-medium text-brand-charcoal">{s.title}</p>
                <p className="text-sm text-gray-500">
                  {new Date(s.scheduled_at).toLocaleString()}
                  {s.concert_id && ` · ${myConcerts.find((c) => c.id === s.concert_id)?.title || "event"}`}
                  {" · "}
                  {s.price_kobo > 0 ? formatNaira(s.price_kobo) : "Free"}
                </p>
              </div>
              <button
                className={s.is_live ? "btn-secondary" : "btn-primary"}
                onClick={() => toggleLive(s.id)}
              >
                {s.is_live ? "End live" : "Go live"}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-brand-charcoal">Ticket sales</h2>

        <div className="mt-3 space-y-3">
          {referrals
            .filter((r) => r.invitee_role === "celebrity" && r.status === "pending")
            .map((r) => (
              <div key={r.id} className="card flex items-center justify-between gap-4">
                <p className="text-sm text-gray-600">
                  Invite to sell tickets for concert #{r.concert_id} — {r.commission_percent}% commission
                </p>
                <div className="flex shrink-0 gap-2">
                  <button className="btn-primary" onClick={() => respondToReferral(r.id, "accept")}>
                    Accept
                  </button>
                  <button className="btn-secondary" onClick={() => respondToReferral(r.id, "decline")}>
                    Decline
                  </button>
                </div>
              </div>
            ))}

          {referrals
            .filter((r) => r.invitee_role === "celebrity" && r.status === "accepted")
            .map((r) => {
              const purchaseLink = `${window.location.origin}/concerts/${r.concert_id}?ref=${r.code}`;
              const subAgents = referrals.filter((s) => s.parent_referral_link_id === r.id);
              return (
                <div key={r.id} className="card">
                  <p className="text-sm text-gray-600">
                    Concert #{r.concert_id} — {r.commission_percent}% commission
                  </p>
                  <p className="mt-2 break-all text-xs text-gray-500">{purchaseLink}</p>

                  {subAgents.length > 0 && (
                    <div className="mt-3 space-y-1">
                      {subAgents.map((s) => (
                        <p key={s.id} className="text-xs text-gray-500">
                          Sales agent invite ({s.commission_percent}% commission) — {s.status}
                          {s.status === "pending" && (
                            <>
                              {" — "}
                              <span className="break-all">
                                {`${window.location.origin}/signup?role=sales_agent&ref=${s.code}`}
                              </span>
                            </>
                          )}
                        </p>
                      ))}
                    </div>
                  )}

                  <form
                    onSubmit={(e) => inviteSalesAgent(e, r.concert_id)}
                    className="mt-3 flex items-end gap-2 border-t border-brand-border pt-3"
                  >
                    <div className="flex-1">
                      <label className="label">Invite a sales agent — commission %</label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        required
                        className="input-field"
                        value={salesAgentForms[r.concert_id]?.commission_percent || ""}
                        onChange={(e) =>
                          setSalesAgentForms({
                            ...salesAgentForms,
                            [r.concert_id]: { commission_percent: e.target.value },
                          })
                        }
                      />
                    </div>
                    <button type="submit" className="btn-secondary">Invite</button>
                  </form>
                </div>
              );
            })}

          {referrals.filter((r) => r.invitee_role === "celebrity").length === 0 && (
            <p className="text-sm text-gray-500">No ticket sales invites yet.</p>
          )}
        </div>
      </section>
    </div>
  );
}
