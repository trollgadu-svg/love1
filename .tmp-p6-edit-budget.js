const fs = require("fs");
const path = "src/app/proposal-ideas/[slug]/page.tsx";
let src = fs.readFileSync(path, "utf8");

const startMarker = "{/* Budget tips */}";
const i = src.indexOf(startMarker);
if (i < 0) throw new Error("start marker not found");
const j = src.indexOf("</section>", i);
if (j < 0) throw new Error("end marker not found");
// keep the whitespace + section close that follows the block
const block = src.slice(i, j);

const label1 = block.match(/\/60">([^<]*Average Cost)</);
const label2 = block.match(/\/60">([^<]*Save Money Tip)</);
const label3 = block.match(/\/60">([^<]*Luxury Upgrade)</);
const avg = block.match(/text-\[16px\][^>]*>([^<]*)</);
const saving = block.match(/Save Money Tip<\/p>\s*<p[^>]*>([^<]*)</);
const luxury = block.match(/Luxury Upgrade<\/p>\s*<p[^>]*>([^<]*)</);
for (const [name, m] of Object.entries({ label1, label2, label3, avg, saving, luxury })) {
  if (!m) throw new Error("failed to extract: " + name);
}

const next =
  startMarker +
  `\n              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-[#B76E79]/20 bg-[#FFF9F5] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/60">${label1[1]}</p>
                  <p className="mt-1 text-[16px] font-bold text-[#171717]">{budgetHighlights?.average ?? ${JSON.stringify(avg[1])}}</p>
                </div>
                <div className="rounded-lg border border-[#B76E79]/20 bg-[#FFF9F5] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/60">${label2[1]}</p>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#4a4a4a]">{budgetHighlights?.saving ?? ${JSON.stringify(saving[1])}}</p>
                </div>
                <div className="rounded-lg border border-[#B76E79]/20 bg-[#FFF9F5] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/60">${label3[1]}</p>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#4a4a4a]">{budgetHighlights?.luxury ?? ${JSON.stringify(luxury[1])}}</p>
                </div>
              </div>
            `;

src = src.slice(0, i) + next + src.slice(j);
fs.writeFileSync(path, src);
console.log("OK budget boxes rewritten");
console.log("avg:", JSON.stringify(avg[1]));
console.log("saving:", JSON.stringify(saving[1]));
console.log("luxury:", JSON.stringify(luxury[1]));
