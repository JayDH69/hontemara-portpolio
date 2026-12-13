"use client";

import { usePathname } from "next/navigation";
export default function PageReveal({ children }) {
  const pathname = usePathname();

  return (
    <div
      key={pathname}
      className="motion-safe:animate-[page-in_700ms_ease-out]"
    >
      {children}
    </div>
  );
}
