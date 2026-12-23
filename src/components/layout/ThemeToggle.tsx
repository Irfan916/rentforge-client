"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import { DARK_THEME, LIGHT_THEME } from "@/lib/theme";

const emptySubscribe = () => () => {};

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  // False during SSR/hydration, true afterwards — avoids theme icon mismatch.
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  const isDark = resolvedTheme === DARK_THEME;
  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="btn btn-ghost btn-circle btn-sm"
      onClick={() => setTheme(isDark ? LIGHT_THEME : DARK_THEME)}
    >
      {mounted ? isDark ? <FiSun className="text-lg" /> : <FiMoon className="text-lg" /> : <FiMoon className="text-lg opacity-0" />}
    </button>
  );
}
