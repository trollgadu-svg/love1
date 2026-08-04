const fs = require('fs');
const path = require('path');

const root = process.cwd();
const roots = [path.join(root, 'src/app/quotes'), path.join(root, 'src/app/messages')];

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath, files);
    } else if (entry.isFile() && entry.name === 'page.tsx' && fullPath.includes(`${path.sep}[page]${path.sep}`)) {
      files.push(fullPath);
    }
  }
  return files;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const files = roots.flatMap((dir) => (fs.existsSync(dir) ? walk(dir) : []));

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  const relativePath = path.relative(root, file).replace(/\\/g, '/');
  const match = relativePath.match(/^src\/app\/(quotes|messages)\/([^/]+)\/\[page\]\/page\.tsx$/);
  if (!match) continue;

  const section = match[1];
  const collection = match[2];
  const basePath = `/${section}/${collection}`;
  const escapedBasePath = escapeRegExp(basePath);

  content = content.replace(/const pageUrl = .*?;/g, (pageUrlLine) => {
    if (pageUrlLine.includes('currentPage === 1') || pageUrlLine.includes('basePath')) {
      return 'const pageUrl = currentPage === 1 ? "https://www.myloveverse.com" + basePath : "https://www.myloveverse.com" + basePath + "/page/" + currentPage;';
    }

    return `const basePath = "${basePath}";\n  const pageUrl = currentPage === 1 ? "https://www.myloveverse.com" + basePath : "https://www.myloveverse.com" + basePath + "/page/" + currentPage;`;
  });

  content = content.replace(/index:\s*currentPage\s*!==\s*1/g, 'index: true');
  content = content.replace(/index:\s*currentPage\s*===\s*1/g, 'index: true');

  content = content.replace(
    new RegExp(`https://myloveverse\\.com${escapedBasePath}/\\$\\{page\\}`, 'g'),
    'pageUrl'
  );
  content = content.replace(
    new RegExp(`https://myloveverse\\.com${escapedBasePath}/\\s*\\+\\s*page`, 'g'),
    'pageUrl'
  );
  content = content.replace(
    new RegExp(`https://myloveverse\\.com${escapedBasePath}/\\" \\+ page`, 'g'),
    'pageUrl'
  );
  content = content.replace(
    new RegExp(`https://myloveverse\\.com${escapedBasePath}/\\"\\+ page`, 'g'),
    'pageUrl'
  );
  content = content.replace(
    new RegExp(`https://myloveverse\\.com${escapedBasePath}/\\' \\+ page`, 'g'),
    'pageUrl'
  );
  content = content.replace(
    new RegExp(`https://myloveverse\\.com${escapedBasePath}/\\'\\+ page`, 'g'),
    'pageUrl'
  );

  fs.writeFileSync(file, content);
}

console.log(`Updated ${files.length} pagination files.`);
