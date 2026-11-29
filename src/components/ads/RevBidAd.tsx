"use client";

import { usePathname } from "next/navigation";
import { isRevBidExcluded } from "./revbid-routes";
import styles from "./revbid.module.css";

type Placement = "mobile" | "square1" | "square2" | "leaderboard";

const placements = {
  mobile: { id: "revbid-mobile-3906", placementId: "revbid-mobile", width: 300, height: 100 },
  square1: { id: "revbid-square-16859", placementId: "revbid-square", width: 300, height: 250 },
  square2: { id: "revbid-square-16860", placementId: "revbid-square", width: 300, height: 250 },
  leaderboard: { id: "revbid-leaderboard-12939", placementId: "revbid-leaderboard", width: 468, height: 60 },
} as const;

export default function RevBidAd({ placement }: { placement: Placement }) {
  const pathname = usePathname();
  if (!process.env.NEXT_PUBLIC_REVBID_SCRIPT_URL || !pathname || isRevBidExcluded(pathname)) return null;

  const ad = placements[placement];
  return (
    <div className={`${styles.slot} ${placement === "mobile" ? styles.mobile : placement === "leaderboard" ? styles.leaderboard : styles.square}`} aria-label="Advertisement">
      <div
        data-placement-id={ad.placementId}
        id={ad.id}
        style={{ minWidth: ad.width, minHeight: ad.height, textAlign: "center" }}
      />
    </div>
  );
}
