"use client";

import { useSyncExternalStore } from "react";
import { ToggleButton, useTheme } from "@once-ui-system/core";

/** The theme script in the layout and Once UI both write the active theme to <html data-theme>. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const getTheme = () => document.documentElement.getAttribute("data-theme") ?? "dark";

export function ThemeToggle() {
  const { setTheme } = useTheme();
  const theme = useSyncExternalStore(subscribe, getTheme, () => "dark");
  const next = theme === "dark" ? "light" : "dark";

  return (
    <ToggleButton
      prefixIcon={next}
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} mode`}
    />
  );
}
