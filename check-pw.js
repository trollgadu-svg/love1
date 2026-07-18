const fs = require('fs');
const path = require('path');
const os = require('os');
const homedir = os.homedir();
const pwDir = path.join(homedir, 'AppData', 'Local', 'ms-playwright');
const exists = fs.existsSync(pwDir);
if (exists) {
  const contents = fs.readdirSync(pwDir);
  console.log('BROWSER_DIR_EXISTS. Contents:');
  contents.forEach(c => console.log('  - ' + c));
} else {
  console.log('NO_BROWSER_DIR');
}

// Also check node_modules playwright
try {
  const pw = require.resolve('playwright');
  console.log('playwright module:', pw);
} catch(e) {
  console.log('playwright module NOT found');
}