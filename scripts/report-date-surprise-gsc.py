from pathlib import Path
import csv, json, collections
ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "docs/date-surprise-gsc"
audit = json.loads((OUT / "exports-audit.json").read_text(encoding="utf-8"))
runtime = json.loads((OUT / "runtime-validation.json").read_text(encoding="utf-8")) if (OUT / "runtime-validation.json").exists() else {}
lookup = {r["path"]: r for r in runtime.get("coverage", [])}
from urllib.parse import urlsplit
records = []
for row in audit["coverage"]:
    parts = urlsplit(row["url"])
    observed = lookup.get(parts.path + ("?" + parts.query if parts.query else ""), {})
    status = observed.get("status", "pending")
    if row["resource_type"] != "html":
        action = "Asset, not an article to rank; review availability if used, do not request article indexing."
    elif status in (301, 302, 307, 308):
        action = "Redirect observed locally; confirm equivalent destination and deploy."
    elif status == 200:
        action = "Page present locally; inspect live canonical and Google indexing after deployment."
        if row["issue"] == "Alternate page with proper canonical tag":
            action = "Confirm clean-page canonical; parameter alternates normally need no separate indexing."
    elif status == 404:
        action = "Retired or unmatched path: retain 404 unless equivalent content exists; check source references."
    else:
        action = "Runtime check pending or failed; review evidence."
    records.append({"historical_issue": row["issue"], "url": row["url"], "resource_type": row["resource_type"], "source_classification": row["local_classification"], "local_status": status, "local_canonical": observed.get("canonical", ""), "local_redirect": observed.get("location", ""), "action": action})
with (OUT / "coverage-actions.csv").open("w", newline="", encoding="utf-8-sig") as file:
    writer = csv.DictWriter(file, fieldnames=list(records[0]))
    writer.writeheader(); writer.writerows(records)
summary = {"historical_url_rows": len(records), "unique_local_requests": len(lookup), "resources": dict(collections.Counter(r["resource_type"] for r in records)), "local_statuses_across_historical_rows": dict(collections.Counter(str(r["local_status"]) for r in records))}
(OUT / "coverage-summary.json").write_text(json.dumps(summary, indent=2) + "\n", encoding="utf-8")
print(json.dumps(summary, indent=2))
