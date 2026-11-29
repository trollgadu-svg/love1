"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { isRevBidExcluded } from "./revbid-routes";

// Set this to the exact account-specific tag URL supplied by RevBid.
const scriptUrl = process.env.NEXT_PUBLIC_REVBID_SCRIPT_URL;

export default function RevBidScript() {
  const pathname = usePathname();
  if (!scriptUrl || !pathname || isRevBidExcluded(pathname)) return null;

  return <Script id="revbid-publisher-script" src={scriptUrl} strategy="lazyOnload" />;
}
