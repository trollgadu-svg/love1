from pathlib import Path

root = Path(r'c:\Users\saiww\loveverse-frontend')

for directory in [root / 'src/app/messages', root / 'src/app/quotes']:
    for file_path in sorted(directory.glob('*/page.tsx')):
        text = file_path.read_text(encoding='utf-8')
        if 'redirect(' not in text and 'permanentRedirect(' not in text:
            continue
        route = f"/{directory.name}/{file_path.parent.name}"
        content = f'''import type {{ Metadata }} from "next";
import PageComponent, {{ generateMetadata as generateCollectionMetadata }} from "./[page]/page";

export async function generateMetadata(): Promise<Metadata> {{
  const metadata = await generateCollectionMetadata({{ params: Promise.resolve({{ page: "1" }}) }});
  const canonicalUrl = "https://myloveverse.com{route}";

  return {{
    ...metadata,
    alternates: {{
      ...(metadata.alternates ?? {{}}),
      canonical: canonicalUrl,
    }},
    openGraph: metadata.openGraph ? {{ ...metadata.openGraph, url: canonicalUrl }} : metadata.openGraph,
  }};
}}

export default function Page() {{
  return <PageComponent params={{ Promise.resolve({{ page: "1" }}) }} />;
}}
'''
        file_path.write_text(content, encoding='utf-8')

company_file = root / 'src/app/company/page.tsx'
if company_file.exists():
    company_file.write_text('export { default, metadata } from "../about/page";\n', encoding='utf-8')

submit_file = root / 'src/app/love-stories/submit/page.tsx'
if submit_file.exists():
    submit_file.write_text('export { default, metadata } from "../../share-your-story/page";\n', encoding='utf-8')
