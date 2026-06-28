const fs = require('fs');
let c = fs.readFileSync('scripts/generate-message-og-images.js', 'utf8');
// Fix XML escaping in the escapeXml function
// The issue is that & was being output as literal & in the SVG instead of &
const search = "return s.replace(/&/g, '&')\n          .replace(/</g, '<')\n          .replace(/>/g, '>')\n          .replace(/\"/g, '\"')\n          .replace(/'/g, '&#39;');";
const replace = "return s.replace(/&/g, '&')\n          .replace(/</g, '<')\n          .replace(/>/g, '>')\n          .replace(/\"/g, '"')\n          .replace(/'/g, '&#39;');";
c = c.replace(search, replace);
fs.writeFileSync('scripts/generate-message-og-images.js', c);
console.log('Fixed escapeXml - done');