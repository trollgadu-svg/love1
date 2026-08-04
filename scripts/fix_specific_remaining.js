const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const TARGET_DIRS = ['src/app', 'src/components', 'src/modules', 'src/data', 'src/lib', 'content', 'public'];
const mapping = {
	'/quotes/quotes/quotes/quotes/marriage-quotes': '/quotes/marriage-quotes',
	'/travel/romantic-destinations-for-couples': '/travel/romantic-destinations',
	'/travel/romantic-destinations-romance-guide': '/travel/romantic-destinations'
};

function walk(dir) {
	const res = [];
	if (!fs.existsSync(dir)) return res;
	for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, e.name);
		if (e.isDirectory()) res.push(...walk(full));
		else res.push(full);
	}
	return res;
}

const exts = ['.ts', '.tsx', '.js', '.jsx', '.json', '.md', '.html', '.mjs', '.py'];
const changedFiles = [];

for (const dir of TARGET_DIRS) {
	const files = walk(path.join(ROOT, dir)).filter((f) => exts.includes(path.extname(f)));
	for (const f of files) {
		let content = fs.readFileSync(f, 'utf8');
		const orig = content;
		for (const [s, d] of Object.entries(mapping)) {
			const variants = [s, 'https://www.myloveverse.com' + s, 'https://www.myloveverse.com' + s];
			for (const v of variants) {
				const esc = v.replace(/[.*+?^${}()|[\\]\\]/g, '\\$&');
				content = content.replace(new RegExp(esc, 'g'), d);
			}
		}
		if (content !== orig) {
			fs.writeFileSync(f, content, 'utf8');
			changedFiles.push(path.relative(ROOT, f));
		}
	}
}

fs.writeFileSync('fix-specific-remaining-report.json', JSON.stringify({ changed: changedFiles.length, files: changedFiles }, null, 2));
console.log('Done. changed', changedFiles.length);