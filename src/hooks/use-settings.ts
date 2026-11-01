/**
 * useSettings.ts — Milan AI Dating
 * ---------------------------------------------------------------------------
 * A hook that reads the persisted settings toggles from localStorage + gives
 * components a reactive way to check whether a feature is enabled. The
 * SettingsSheet writes to the same `milan-settings-v1` key.
 *
 * Returns `{ settings, refresh }` — `settings` is the current toggle state,
 * `refresh()` re-reads from localStorage (called on a window focus or a
 * custom event so settings changes in the sheet are picked up immediately).
 *
 * Copyright (c) 2025 Z.ai — MIT License
 */
"use client";

import { useEffect, useState, useCallback } from "react";

export interface MilanSettings {
  notifMatches: boolean;
  notifLikes: boolean;
  notifMessages: boolean;
  notifViews: boolean;
  showOnline: boolean;
  showInSearch: boolean;
  showDistance: boolean;
}

const DEFAULTS: MilanSettings = {
  notifMatches: true,
  notifLikes: true,
  notifMessages: true,
  notifViews: false,
  showOnline: true,
  showInSearch: true,
  showDistance: true,
};

const STORAGE_KEY = "milan-settings-v1";

function loadSettings(): MilanSettings {
  if (typeof window === "undefined") return DEFAULTS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULTS;
    return { ...DEFAULTS, ...(JSON.parse(raw) as Partial<MilanSettings>) };
  } catch {
    return DEFAULTS;
  }
}

export function useSettings(): {
  settings: MilanSettings;
  refresh: () => void;
} {
  // Initialize from localStorage on the client (the initializer only runs
  // once per mount so there's no setState-in-effect).
  const [settings, setSettings] = useState<MilanSettings>(() =>
    typeof window === "undefined" ? DEFAULTS : loadSettings(),
  );

  const refresh = useCallback(() => {
    setSettings(loadSettings());
  }, []);

  // Listen for the custom "milan-settings-changed" event (fired by the
  // SettingsSheet on every toggle change) + the window focus + the storage
  // event so changes are picked up reactively.
  useEffect(() => {
    function onChange(): void {
      setSettings(loadSettings());
    }
    window.addEventListener("milan-settings-changed", onChange);
    window.addEventListener("focus", onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener("milan-settings-changed", onChange);
      window.removeEventListener("focus", onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  return { settings, refresh };
}
