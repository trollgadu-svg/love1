const fs = require('fs');
const path = require('path');

const root = 'c:/Users/saiww/loveverse-frontend';

function writeWrapper(filePath, routePath) {
  const content = `import type { Metadata } from "next";
import PageComponent, { generateMetadata as generateCollectionMetadata } from "./[page]/page";

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await generateCollectionMetadata({ params: Promise.resolve({ page: "1" }) });
  const canonicalUrl = "https://myloveverse.com${routePath}";

  return {
    ...metadata,
    alternates: {
      ...(metadata.alternates ?? {}),
      canonical: canonicalUrl,
    },
    openGraph: metadata.openGraph ? { ...metadata.openGraph, url: canonicalUrl } : metadata.openGraph,
  };
}

export default function Page() {
  return <PageComponent params={Promise.resolve({ page: "1" })} />;
}
`;
  fs.writeFileSync(filePath, content, 'utf8');
}

for (const directory of [path.join(root, 'src/app/messages'), path.join(root, 'src/app/quotes')]) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const filePath = path.join(directory, entry.name, 'page.tsx');
    if (!fs.existsSync(filePath)) continue;
    const text = fs.readFileSync(filePath, 'utf8');
    if (!text.includes('redirect(') && !text.includes('permanentRedirect(')) continue;
    const routePath = directory.endsWith('/messages') ? `/messages/${entry.name}` : `/quotes/${entry.name}`;
    writeWrapper(filePath, routePath);
  }
}

const companyFile = path.join(root, 'src/app/company/page.tsx');
if (fs.existsSync(companyFile)) {
  fs.writeFileSync(companyFile, 'export { default, metadata } from "../about/page";\n', 'utf8');
}

const submitFile = path.join(root, 'src/app/love-stories/submit/page.tsx');
if (fs.existsSync(submitFile)) {
  fs.writeFileSync(submitFile, 'export { default, metadata } from "../../share-your-story/page";\n', 'utf8');
}
