// ─── Copy & Export Utilities ─────────────────────────────────────────

export type CopyMode =
  | "full"
  | "without-greeting"
  | "without-signature"
  | "plain-text"
  | "rich-format";

export type ExportFormat = "txt" | "pdf" | "print" | "share";

// ─── Parse full letter into components ─────────────────────────────────
function parseLetterComponents(letter: string): {
  greeting: string;
  body: string;
  signature: string;
} {
  const lines = letter.split("\n");
  
  // First non-empty line is usually the greeting
  let greetingIdx = -1;
  for (let i = 0; i < Math.min(3, lines.length); i++) {
    if (lines[i].trim()) {
      greetingIdx = i;
      break;
    }
  }
  const greeting = greetingIdx >= 0 ? lines[greetingIdx] : "";
  
  // Find signature area (last few lines)
  const closingPatterns = [
    /^with all my love/i, /^forever yours/i, /^always & forever/i,
    /^always and forever/i, /^with endless love/i, /^yours completely/i,
    /^with my whole heart/i, /^eternally yours/i, /^yours always/i,
    /^all my love/i, /^love always/i, /^with love/i,
  ];
  
  let signatureStart = -1;
  for (let i = lines.length - 1; i >= 0; i--) {
    const trimmed = lines[i].trim().toLowerCase();
    if (trimmed && closingPatterns.some(p => p.test(trimmed))) {
      signatureStart = i;
      break;
    }
  }
  
  let signature = "";
  if (signatureStart >= 0) {
    signature = lines.slice(signatureStart).filter(l => l.trim()).join("\n");
  }
  
  // Body is everything between greeting and signature
  let bodyLines: string[] = [];
  if (greetingIdx >= 0 && signatureStart >= 0) {
    bodyLines = lines.slice(greetingIdx + 1, signatureStart).filter(l => l.trim());
  } else if (greetingIdx >= 0) {
    bodyLines = lines.slice(greetingIdx + 1).filter(l => l.trim());
  } else {
    bodyLines = lines.filter(l => l.trim());
  }
  
  return {
    greeting,
    body: bodyLines.join("\n\n"),
    signature,
  };
}

// ─── Copy with different modes ─────────────────────────────────────────
export function copyLetter(letter: string, mode: CopyMode): string {
  switch (mode) {
    case "full":
      return letter;
    
    case "without-greeting": {
      const { body, signature } = parseLetterComponents(letter);
      return [body, signature].filter(Boolean).join("\n\n");
    }
    
    case "without-signature": {
      const { greeting, body } = parseLetterComponents(letter);
      return [greeting, body].filter(Boolean).join("\n\n");
    }
    
    case "plain-text": {
      // Remove special characters, emojis, keep clean text
      return letter
        .replace(/[^\x20-\x7E\n]/g, "")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
    }
    
    case "rich-format": {
      // Add extra formatting - this stays as the original with structure
      return letter;
    }
    
    default:
      return letter;
  }
}

// ─── Export handlers ───────────────────────────────────────────────────
export function downloadAsTxt(letter: string, fileName: string = "love-letter"): void {
  const blob = new Blob([letter], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${fileName.replace(/[^a-zA-Z0-9-]/g, "_")}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadAsPdf(letter: string, title: string = "A Love Letter"): void {
  // Create print-friendly HTML that can be saved as PDF
  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${title}</title>
  <style>
    @page { margin: 2cm; }
    body {
      font-family: Georgia, 'Times New Roman', serif;
      line-height: 1.8;
      color: #1a1a2e;
      max-width: 600px;
      margin: 0 auto;
      padding: 40px 20px;
      background: #fffdf8;
    }
    .letter {
      white-space: pre-line;
      font-size: 16px;
    }
    .watermark {
      text-align: center;
      color: #C9A96E;
      font-size: 10px;
      letter-spacing: 3px;
      text-transform: uppercase;
      margin-top: 40px;
      opacity: 0.5;
    }
  </style>
</head>
<body>
  <div class="letter">${letter.replace(/\n/g, "<br>")}</div>
  <div class="watermark">LoveVerse Signature</div>
  <script>
    window.onload = function() { window.print(); }
  <\/script>
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${title.replace(/[^a-zA-Z0-9-]/g, "_")}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function printLetter(letter: string, title: string = "A Love Letter"): void {
  const printWindow = window.open("", "_blank");
  if (!printWindow) return;

  printWindow.document.write(`
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${title}</title>
  <style>
    @page { margin: 2cm; }
    body {
      font-family: Georgia, 'Times New Roman', serif;
      line-height: 1.8;
      color: #1a1a2e;
      max-width: 600px;
      margin: 0 auto;
      padding: 40px 20px;
      background: #fffdf8;
    }
    .letter {
      white-space: pre-line;
      font-size: 16px;
    }
    .watermark {
      text-align: center;
      color: #C9A96E;
      font-size: 10px;
      letter-spacing: 3px;
      text-transform: uppercase;
      margin-top: 40px;
      opacity: 0.5;
    }
  </style>
</head>
<body>
  <div class="letter">${letter.replace(/\n/g, "<br>")}</div>
  <div class="watermark">LoveVerse Signature</div>
  <script>
    window.onload = function() { window.print(); window.close(); }
  <\/script>
</body>
</html>`);
  printWindow.document.close();
}

export async function shareLetter(letter: string, title: string = "A Love Letter"): Promise<void> {
  if (navigator.share) {
    try {
      await navigator.share({
        title,
        text: letter,
      });
    } catch {
      // User cancelled or error
    }
  } else {
    // Fallback to clipboard
    await navigator.clipboard.writeText(letter);
  }
}

export function generateShareLink(letter: string): string {
  // Simple approach: encode and create a data URL
  return `https://www.myloveverse.com/share?letter=${encodeURIComponent(letter.substring(0, 500))}`;
}