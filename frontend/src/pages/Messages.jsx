import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import client from "../api/client.js";
import { useAuth } from "../auth/AuthContext.jsx";

export default function Messages() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeUserId = searchParams.get("with") ? Number(searchParams.get("with")) : null;
  const { refreshUnreadMessageCount } = useAuth();

  const [conversations, setConversations] = useState([]);
  const [thread, setThread] = useState([]);
  const [activeName, setActiveName] = useState("");
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const scrollRef = useRef(null);

  function loadConversations() {
    client.get("/messages/conversations").then(({ data }) => setConversations(data));
  }

  function loadThread(userId) {
    client.get(`/messages/with/${userId}`).then(({ data }) => {
      setThread(data);
      refreshUnreadMessageCount();
      loadConversations();
    });
  }

  useEffect(() => {
    loadConversations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (activeUserId) {
      loadThread(activeUserId);
    } else {
      setThread([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeUserId]);

  useEffect(() => {
    const match = conversations.find((c) => c.other_user_id === activeUserId);
    if (match) {
      setActiveName(match.other_user_name);
    } else if (searchParams.get("name")) {
      setActiveName(searchParams.get("name"));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [conversations, activeUserId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [thread]);

  function openConversation(userId) {
    setSearchParams({ with: String(userId) });
  }

  async function sendMessage(e) {
    e.preventDefault();
    const content = input.trim();
    if (!content || !activeUserId || sending) return;
    setError("");
    setSending(true);
    try {
      await client.post("/messages", { recipient_id: activeUserId, content });
      setInput("");
      loadThread(activeUserId);
    } catch (err) {
      setError(err.response?.data?.detail || "Could not send message.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-2xl font-semibold text-brand-charcoal">Messages</h1>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-[16rem_1fr]">
        <div className={`space-y-1 ${activeUserId ? "hidden sm:block" : ""}`}>
          {conversations.map((c) => (
            <button
              key={c.other_user_id}
              onClick={() => openConversation(c.other_user_id)}
              className={`flex w-full items-center gap-3 rounded-md p-2 text-left hover:bg-brand-gray ${
                activeUserId === c.other_user_id ? "bg-brand-gray" : ""
              }`}
            >
              <span className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-brand-gray">
                {c.other_user_avatar_url ? (
                  <img src={c.other_user_avatar_url} alt={c.other_user_name} className="h-full w-full object-cover" />
                ) : (
                  <span className="flex h-full w-full items-center justify-center text-sm font-semibold text-gray-400">
                    {c.other_user_name?.[0]?.toUpperCase() || "?"}
                  </span>
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-medium text-brand-charcoal">{c.other_user_name}</span>
                  {c.unread_count > 0 && (
                    <span className="shrink-0 rounded-full bg-brand-green px-1.5 text-xs font-semibold text-white">
                      {c.unread_count}
                    </span>
                  )}
                </span>
                <span className="block truncate text-xs text-gray-500">{c.last_message}</span>
              </span>
            </button>
          ))}
          {conversations.length === 0 && (
            <p className="p-2 text-sm text-gray-500">
              No conversations yet. Follow a star and message them from their profile.
            </p>
          )}
        </div>

        <div className={activeUserId ? "" : "hidden sm:block"}>
          {activeUserId ? (
            <div className="card flex h-[28rem] flex-col p-0">
              <div className="flex items-center gap-2 border-b border-brand-border px-4 py-3">
                <button className="sm:hidden text-gray-500" onClick={() => setSearchParams({})}>
                  ←
                </button>
                <p className="font-semibold text-brand-charcoal">{activeName || "Conversation"}</p>
              </div>
              <div ref={scrollRef} className="flex-1 space-y-2 overflow-y-auto px-4 py-3">
                {thread.map((m) => (
                  <div key={m.id} className={`flex ${m.sender_id === activeUserId ? "justify-start" : "justify-end"}`}>
                    <div
                      className={`max-w-[75%] rounded-lg px-3 py-2 text-sm ${
                        m.sender_id === activeUserId
                          ? "bg-brand-gray text-brand-charcoal"
                          : "bg-brand-green text-white"
                      }`}
                    >
                      {m.content}
                    </div>
                  </div>
                ))}
                {thread.length === 0 && (
                  <p className="text-sm text-gray-500">Say hello!</p>
                )}
              </div>
              {error && <p className="px-4 text-xs text-red-600">{error}</p>}
              <form onSubmit={sendMessage} className="flex gap-2 border-t border-brand-border p-3">
                <input
                  className="input-field"
                  placeholder="Type a message..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={sending}
                />
                <button type="submit" className="btn-primary shrink-0" disabled={sending}>
                  Send
                </button>
              </form>
            </div>
          ) : (
            <div className="card hidden h-[28rem] items-center justify-center text-sm text-gray-500 sm:flex">
              Select a conversation to start messaging.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
