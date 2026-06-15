const fs = require('fs');
const path = require('path');

const pages = [
  { file: 'src/app/date-ideas/goa/page.tsx', title: '25 Best Date Ideas In Goa For Couples (2026)', desc: 'Explore the most romantic date ideas in Goa with beach sunsets, luxury resorts, water sports and unforgettable experiences for couples.', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1800&auto=format&fit=crop' },
  { file: 'src/app/date-ideas/hyderabad/page.tsx', title: '25 Best Date Ideas In Hyderabad For Couples (2026)', desc: 'Discover romantic date ideas in Hyderabad with luxury dining, heritage walks, Hussain Sagar sunsets and memorable couple experiences.', img: 'https://images.unsplash.com/photo-1596900779742-29e4b76659c6?q=80&w=1800&auto=format&fit=crop' },
  { file: 'src/app/date-ideas/mumbai/page.tsx', title: '25 Best Date Ideas In Mumbai For Couples (2026)', desc: 'Explore romantic date ideas in Mumbai with beachside dining, Marine Drive walks, rooftop bars and luxury couple experiences.', img: 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?q=80&w=1800&auto=format&fit=crop' },
  { file: 'src/app/date-ideas/delhi/page.tsx', title: '25 Best Date Ideas In Delhi For Couples (2026)', desc: 'Explore romantic places in Delhi with luxury restaurants, heritage walks, rooftop evenings and unforgettable date experiences.', img: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1800&auto=format&fit=crop' },
];

for (const p of pages) {
  const fullPath = path.join(__dirname, '..', p.file);
  let content = fs.readFileSync(fullPath, 'utf-8');
  
  // Already has twitter?
  if (content.includes('twitter:')) {
    console.log(`  EXISTS: ${p.file}`);
    continue;
  }
  
  // Find the openGraph closing
  const ogClose = content.indexOf('  },\n};');
  if (ogClose === -1) {
    console.log(`  FAIL: ${p.file}`);
    continue;
  }
  
  const twitterBlock = `  },\n  twitter: {\n    card: "summary_large_image",\n    title: "${p.title}",\n    description: "${p.desc}",\n    images: ["${p.img}"],\n  },\n};`;
  
  content = content.substring(0, ogClose) + twitterBlock + content.substring(ogClose + 4);
  fs.writeFileSync(fullPath, content, 'utf-8');
  console.log(`  ADDED TWITTER: ${p.file}`);
}

console.log('\nDone!');