const fs = require("fs");
function check(file) {
  const s = fs.readFileSync(`.next/server/app/${file}`, "utf8");
  const title = (s.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
  const canonical = (s.match(/rel="canonical" href="([^"]+)/) || [])[1] || "";
  const noindex = /noindex/.test(s);
  const og = /og:title/.test(s);
  const ogImage = (s.match(/property="og:image" content="([^"]+)/) || [])[1] || "";
  console.log(`\n=== ${file} ===`);
  console.log("TITLE    :", title.trim().slice(0, 120));
  console.log("CANONICAL:", canonical);
  console.log("NOINDEX  :", noindex);
  console.log("OG-TITLE :", og);
  console.log("OG-IMAGE :", ogImage);
}
check("editorial-policy.html");
check("affiliate-disclosure.html");