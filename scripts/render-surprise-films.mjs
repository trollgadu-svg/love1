// Original silent sample films, composed only from our generated example photos.
// Run intentionally when replacing the film assets; this is not a build step.
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const films = [
  { id: "birthday", photos: ["birthday-celebration", "birthday-picnic"], lines: ["The world is brighter with you.", "For the little adventures.", "And all the birthdays still to come."], label: "A LITTLE MORE SUNSHINE" },
  { id: "anniversary", photos: ["anniversary-dance", "anniversary-coffee"], lines: ["It started with a hello.", "It became our everyday.", "Here's to choosing each other, again."], label: "A SUNDAY KIND OF LOVE" },
  { id: "proposal", photos: ["proposal-coast", "proposal-ring"], lines: ["Of all the paths we could have taken.", "I'm glad mine led to you.", "There's one more thing I'd like to ask."], label: "UNDER THE SAME SKY" },
];
await mkdir("public/videos/surprise-examples", { recursive: true });
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  await page.setContent('<canvas width="960" height="640"></canvas>');
  for (const film of films) {
    const photos = await Promise.all(film.photos.map(async name => "data:image/webp;base64," + (await readFile(`public/images/surprise-examples/${name}.webp`)).toString("base64")));
    const base64 = await page.evaluate(async ({ photos, film }) => {
      const canvas = document.querySelector("canvas");
      const ctx = canvas.getContext("2d");
      const images = await Promise.all(photos.map(src => new Promise((resolve, reject) => { const image = new Image(); image.onload = () => resolve(image); image.onerror = reject; image.src = src; })));
      const mimeType = "video/mp4;codecs=avc1.42001E";
      if (!MediaRecorder.isTypeSupported(mimeType)) throw new Error("This browser cannot encode H.264 MP4 sample films.");
      const stream = canvas.captureStream(24);
      const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 1800000 });
      const chunks = [];
      const result = new Promise(resolve => { recorder.ondataavailable = e => { if (e.data.size) chunks.push(e.data); }; recorder.onstop = () => resolve(new Blob(chunks, { type: "video/mp4" })); });
      const paint = elapsed => {
        const scene = Math.min(2, Math.floor(elapsed / 4000));
        const progress = (elapsed % 4000) / 4000;
        const image = images[scene === 0 ? 0 : scene === 1 ? 1 : 0];
        const scale = Math.max(960 / image.width, 640 / image.height) * (1.02 + progress * .05);
        const w = image.width * scale, h = image.height * scale;
        ctx.fillStyle = "#09122c"; ctx.fillRect(0, 0, 960, 640);
        ctx.globalAlpha = Math.min(1, progress * 8 + .12, (1 - progress) * 8 + .12);
        ctx.drawImage(image, (960 - w) / 2, (640 - h) / 2, w, h); ctx.globalAlpha = 1;
        const shade = ctx.createLinearGradient(0, 150, 0, 640); shade.addColorStop(0, "#09122c10"); shade.addColorStop(1, "#09122ce6"); ctx.fillStyle = shade; ctx.fillRect(0, 0, 960, 640);
        ctx.textAlign = "center"; ctx.fillStyle = "#fff0d4"; ctx.font = "16px Georgia"; ctx.fillText(film.label, 480, 451);
        ctx.fillStyle = "white"; ctx.font = "italic 34px Georgia"; ctx.fillText(film.lines[scene], 480, 510);
        ctx.font = "13px Arial"; ctx.fillText("LOVEVERSE  /  A FICTIONAL SAMPLE STORY", 480, 588);
      };
      paint(0); recorder.start(); const start = performance.now();
      await new Promise(resolve => { const frame = () => { const elapsed = performance.now() - start; paint(Math.min(elapsed, 11999)); if (elapsed < 12000) requestAnimationFrame(frame); else resolve(); }; requestAnimationFrame(frame); });
      recorder.stop(); const blob = await result; stream.getTracks().forEach(track => track.stop());
      return await new Promise(resolve => { const reader = new FileReader(); reader.onload = () => resolve(reader.result.split(",")[1]); reader.readAsDataURL(blob); });
    }, { photos, film });
    const output = `public/videos/surprise-examples/${film.id}.mp4`;
    await writeFile(output, Buffer.from(base64, "base64"));
    const captions = "WEBVTT\n\n" + film.lines.map((line, i) => `00:00:${String(i * 4).padStart(2, "0")}.000 --> 00:00:${String((i + 1) * 4).padStart(2, "0")}.000\n${line}\n`).join("\n");
    await writeFile(`public/videos/surprise-examples/${film.id}.vtt`, captions);
    console.log(`${output}: ${Buffer.byteLength(base64, "base64")} bytes`);
  }
} finally { await browser.close(); }
