"use client";

import { useEffect, useState } from "react";
import { usePathname as getPathname } from "next/navigation";

export default function PageReveal({ children }) {
  const pathname = getPathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    const frame = window.requestAnimationFrame(() => setVisible(true));
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return (
    <div
      key={pathname}
      className={`transition-all duration-700 ease-out motion-safe:transform ${
        visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
      }`}
    >
      {children}
    </div>
  );
}
