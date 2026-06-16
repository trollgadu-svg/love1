const fs = require('fs');
const path = require('path');

const images = [
  { name: 'loveGame.svg', label: 'Love Calculator' },
  { name: 'coupleGame.svg', label: 'Couple Quiz' },
  { name: 'loveChallenge.svg', label: 'Love Challenge' },
  { name: 'soulmateQuiz.svg', label: 'Soulmate Quiz' },
  { name: 'thisOrThat.svg', label: 'This Or That' },
  { name: 'compatibilityGame.svg', label: 'Compatibility Test' },
  { name: 'loveLanguage.svg', label: 'Love Language Quiz' },
  { name: 'truthOrDare.svg', label: 'Truth Or Dare' }
];

const outputDir = path.join(__dirname, '..', 'public', 'game');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

images.forEach((img) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1067" viewBox="0 0 800 1067">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#1a1a2e" />
      <stop offset="50%" style="stop-color:#16213e" />
      <stop offset="100%" style="stop-color:#0f3460" />
    </linearGradient>
    <linearGradient id="glow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#e94560;stop-opacity:0.3" />
      <stop offset="100%" style="stop-color:#533483;stop-opacity:0.3" />
    </linearGradient>
  </defs>
  <rect width="800" height="1067" fill="url(#bg)" />
  <rect width="800" height="1067" fill="url(#glow)" />
  <circle cx="150" cy="200" r="180" fill="#e94560" opacity="0.08" />
  <circle cx="650" cy="850" r="220" fill="#533483" opacity="0.08" />
  <circle cx="400" cy="500" r="250" fill="#e94560" opacity="0.05" />
  <circle cx="100" cy="100" r="3" fill="white" opacity="0.6" />
  <circle cx="200" cy="300" r="2" fill="white" opacity="0.4" />
  <circle cx="600" cy="150" r="2.5" fill="white" opacity="0.5" />
  <circle cx="700" cy="400" r="2" fill="white" opacity="0.3" />
  <g transform="translate(400,350) scale(3)" opacity="0.15">
    <path d="M0-30 C-20-50,-50-30,-50-10 C-50,10,0,40,0,40 C0,40,50,10,50-10 C50-30,20-50,0-30Z" fill="#e94560"/>
  </g>
  <rect x="100" y="350" width="600" height="400" rx="30" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
  <text x="400" y="470" text-anchor="middle" font-size="80">&#x2764;</text>
  <text x="400" y="590" text-anchor="middle" font-family="Georgia, serif" font-size="36" fill="white" font-weight="bold" letter-spacing="1">${img.label}</text>
  <text x="400" y="640" text-anchor="middle" font-family="Georgia, serif" font-size="16" fill="rgba(255,255,255,0.5)" letter-spacing="3">LOVEVERSE</text>
</svg>`;
  
  fs.writeFileSync(path.join(outputDir, img.name), svg);
  console.log('Created ' + img.name);
});

console.log('All game images created in public/game/');