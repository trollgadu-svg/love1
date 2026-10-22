"""Audit supplied GSC ZIPs and existing Next build without extracting untrusted files.
Usage: python scripts/audit-gsc-adsense.py <directory-containing-exports>
Generated heuristics identify review candidates; they do not determine AdSense eligibility.
"""
import csv
import io
import json
import re
import sys
import html
from pathlib import Path
from urllib.parse import urlsplit
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
SOURCE = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'import'
OUTPUT = ROOT / 'docs' / 'gsc-adsense-2026-10-22.json'

def read_csv(archive, name):
    with archive.open(name) as stream:
        return list(csv.DictReader(io.TextIOWrapper(stream, encoding='utf-8-sig')))

def metrics(rows):
    if not rows:
        return None
    clicks = sum(int(r['Clicks']) for r in rows)
    impressions = sum(int(r['Impressions']) for r in rows)
    return dict(start=rows[0]['Date'], end=rows[-1]['Date'], days=len(rows), clicks=clicks,
                impressions=impressions, ctr_percent=round(100 * clicks / impressions, 3) if impressions else 0,
                impression_weighted_position=round(sum(float(r['Position']) * int(r['Impressions']) for r in rows) / impressions, 3) if impressions else None)

def visible_text(document):
    # Remove script/style before parsing text; never execute ZIP or page contents.
    document = re.sub(r'<(script|style|head|nav|footer)\b[^>]*>[\s\S]*?</\1>', '', document, flags=re.I)
    return ' '.join(html.unescape(re.sub(r'<[^>]*>', ' ', document)).split())

def numeric_rows(rows):
    result = []
    for row in rows:
        key = next(iter(row))
        result.append(dict(name=row[key], clicks=int(row['Clicks']), impressions=int(row['Impressions']),
                           ctr_percent=float(row['CTR'].rstrip('%')), position=float(row['Position'])))
    return result

report = dict(report_date='2026-10-22', limitations=[
    'Exports are historical observations, not live URL Inspection or account policy status.',
    'Last 28 and previous 28 days are derived from the daily three-month export if the separate ZIP is missing.',
    'Word counts, repeated text and SSR fallbacks are review heuristics; Google does not specify an approval word-count threshold.',
    'Local build can predate source changes; rebuild and rerun for current rendered evidence.'
], missing_files=[], performance=[], coverage=[], build_pages=[], source_checks={})
for suffix in ['', ' (1)']:
    name = f'myloveverse.com-Performance-on-Search-2026-10-22{suffix}.zip'
    path = SOURCE / name
    if not path.exists():
        report['missing_files'].append(name)
        continue
    with ZipFile(path) as archive:
        chart = sorted(read_csv(archive, 'Chart.csv'), key=lambda r: r['Date'])
        pages = numeric_rows(read_csv(archive, 'Pages.csv'))
        queries = numeric_rows(read_csv(archive, 'Queries.csv'))
        recent = metrics(chart[-28:]); previous = metrics(chart[-56:-28])
        changes = {k: round((recent[k] / previous[k] - 1) * 100, 2) if previous[k] else None for k in ['clicks', 'impressions']}
        changes['ctr_percentage_points'] = round(recent['ctr_percent'] - previous['ctr_percent'], 3)
        report['performance'].append(dict(file=name, filters=read_csv(archive, 'Filters.csv'), all=metrics(chart),
            last_28=recent, previous_28=previous, changes=changes,
            pages_by_impressions=sorted(pages, key=lambda r: r['impressions'], reverse=True),
            queries_near_page_one=sorted([q for q in queries if 5 <= q['position'] <= 20 and q['impressions'] >= 100], key=lambda r: r['impressions'], reverse=True),
            devices=read_csv(archive, 'Devices.csv'), countries=read_csv(archive, 'Countries.csv')))
for suffix in ['', ' (1)', ' (2)', ' (4)']:
    name = f'myloveverse.com-Coverage-Drilldown-2026-10-22{suffix}.zip'
    path = SOURCE / name
    if not path.exists():
        report['missing_files'].append(name)
        continue
    with ZipFile(path) as archive:
        metadata = {r['Property']: r['Value'] for r in read_csv(archive, 'Metadata.csv')}
        chart = read_csv(archive, 'Chart.csv')
        report['coverage'].append(dict(file=name, issue=metadata.get('Issue'), latest=chart[-1] if chart else None, urls=read_csv(archive, 'Table.csv')))

build = ROOT / '.next' / 'server' / 'app'
for path in sorted(build.rglob('*.html')):
    document = path.read_text(encoding='utf-8')
    # Metadata is parsed from HTML, not duplicated RSC payload strings.
    rendered = re.sub(r'<script\b[^>]*>[\s\S]*?</script>', '', document, flags=re.I)
    canonicals = re.findall(r'<link\b(?=[^>]*rel="canonical")(?=[^>]*href="([^"]+)")[^>]*>', rendered)
    headings = [visible_text(h) for h in re.findall(r'<h1\b[^>]*>([\s\S]*?)</h1>', rendered, flags=re.I)]
    robots = re.findall(r'<meta\b(?=[^>]*name="robots")(?=[^>]*content="([^"]+)")[^>]*>', rendered)
    route = '/' + path.relative_to(build).as_posix().removesuffix('.html')
    if route == '/index': route = '/'
    text = visible_text(rendered)
    report['build_pages'].append(dict(route=route, visible_words=len(re.findall(r'\b\w+\b', text)), h1=headings, canonical=canonicals, robots=robots,
        client_render_bailout='BAILOUT_TO_CLIENT_SIDE_RENDERING' in rendered,
        invalid_literal_page_url='"url":"pageUrl"' in document or '"item":"pageUrl"' in document))
checks = {'search_action_review_candidates': [], 'inflated_message_count_claims': [], 'advertising_code': [], 'expert_claim_review_candidates': []}
for path in (ROOT / 'src').rglob('*'):
    if path.suffix not in ['.ts', '.tsx']: continue
    document = path.read_text(encoding='utf-8-sig')
    name = path.relative_to(ROOT).as_posix()
    if 'search_term_string' in document: checks['search_action_review_candidates'].append(name)
    if name.startswith('src/app/messages/') and re.search(r'\b(?:500|850|1000|1200)\+', document): checks['inflated_message_count_claims'].append(name)
    if re.search(r'adsbygoogle|ca-pub-\d+|pagead2\.googlesyndication', document): checks['advertising_code'].append(name)
    if re.search(r'licensed therapist|clinically proven|relationship experts|expert relationship library', document, re.I): checks['expert_claim_review_candidates'].append(name)
report['source_checks'] = checks
report['build_summary'] = dict(pages=len(report['build_pages']), no_h1=[p['route'] for p in report['build_pages'] if not p['h1']],
    bailouts=[p['route'] for p in report['build_pages'] if p['client_render_bailout']],
    under_300_visible_words=[p['route'] for p in report['build_pages'] if p['visible_words'] < 300])
OUTPUT.parent.mkdir(exist_ok=True)
OUTPUT.write_text(json.dumps(report, indent=2, ensure_ascii=False)+'\n', encoding='utf-8')
print(json.dumps(dict(output=str(OUTPUT), missing=report['missing_files'], performance=[dict(all=p['all'],last_28=p['last_28'],previous_28=p['previous_28'],changes=p['changes']) for p in report['performance']],
    coverage=[dict(issue=c['issue'],latest=c['latest'],samples=len(c['urls'])) for c in report['coverage']], build_pages=len(report['build_pages']), bailouts=report['build_summary']['bailouts'], source_checks=checks), indent=2))
