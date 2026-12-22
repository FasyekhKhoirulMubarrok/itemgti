"use client";
import { useSyncExternalStore } from "react";
import { isOpen } from "@/lib/hours";
import type { SettingsDTO } from "@/lib/types";
function subscribe(update: () => void) {
  const timer = setInterval(update, 1000);
  document.addEventListener("visibilitychange", update);
  return () => {
    clearInterval(timer);
    document.removeEventListener("visibilitychange", update);
  };
}
export default function StoreStatus({ settings }: { settings: SettingsDTO }) {
  const open = useSyncExternalStore(
    subscribe,
    () => settings.status === "online" && isOpen(settings.hours, new Date()),
    () => null,
  );
  const state = open === null ? "" : open ? "OPEN" : "CLOSE";
  const label = state + " · " + settings.hours;
  return (
    <span className="nav-store-state" title={label}>
      {state && (
        <img
          className="store-sign"
          src={"/world/ItemGTI-" + state + "-Neon.gif"}
          width={720}
          height={360}
          alt={label}
        />
      )}
      <span className="store-status-text">{label}</span>
    </span>
  );
}
