"use client";

export type SyncScope = "resorts" | "packages" | "destinations" | "all";

const CHANNEL_NAME = "planetroot-express-sync";
const STORAGE_KEY = "__planetroot_sync_ts";

export function broadcastExpressSync(scope: SyncScope = "all") {
  if (typeof window === "undefined") return;

  const payload = { scope, timestamp: Date.now() };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }

  try {
    window.dispatchEvent(new CustomEvent("planetroot-sync", { detail: payload }));
  } catch {
    // Ignore custom event errors
  }

  try {
    if ("BroadcastChannel" in window) {
      const ch = new BroadcastChannel(CHANNEL_NAME);
      ch.postMessage(payload);
      ch.close();
    }
  } catch {
    // Ignore BroadcastChannel unsupported environments
  }
}

export function subscribeExpressSync(
  scope: SyncScope,
  onSync: () => void
): () => void {
  if (typeof window === "undefined") return () => {};

  const shouldRun = (incoming?: SyncScope) =>
    !incoming || incoming === "all" || scope === "all" || incoming === scope;

  const handleCustom = (e: Event) => {
    const detail = (e as CustomEvent<{ scope?: SyncScope }>).detail;
    if (shouldRun(detail?.scope)) onSync();
  };

  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY && e.newValue) {
      try {
        const parsed = JSON.parse(e.newValue);
        if (shouldRun(parsed?.scope)) onSync();
      } catch {
        onSync();
      }
    }
  };

  const handleFocus = () => {
    onSync();
  };

  const handleVisibility = () => {
    if (document.visibilityState === "visible") {
      onSync();
    }
  };

  let bc: BroadcastChannel | null = null;
  try {
    if ("BroadcastChannel" in window) {
      bc = new BroadcastChannel(CHANNEL_NAME);
      bc.onmessage = (e) => {
        if (shouldRun(e.data?.scope)) onSync();
      };
    }
  } catch {
    bc = null;
  }

  window.addEventListener("planetroot-sync", handleCustom);
  window.addEventListener("storage", handleStorage);
  window.addEventListener("focus", handleFocus);
  document.addEventListener("visibilitychange", handleVisibility);

  return () => {
    window.removeEventListener("planetroot-sync", handleCustom);
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener("focus", handleFocus);
    document.removeEventListener("visibilitychange", handleVisibility);
    if (bc) bc.close();
  };
}
