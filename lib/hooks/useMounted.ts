"use client";

import { useEffect, useState } from "react";

/**
 * Returns false on the server and the first client render, then true after
 * mount. Gate any `Math.random()`-positioned decoration behind this so the
 * server and client markup match (avoids hydration warnings).
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
