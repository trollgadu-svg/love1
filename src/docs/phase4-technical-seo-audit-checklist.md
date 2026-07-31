# Phase 4: Technical SEO + Performance Optimization

## Todo Checklist

### Exploration
- [x] Explore project structure and key files
- [x] Review package.json for dependencies
- [ ] Review next.config.ts for configuration
- [ ] Review root layout (metadata, fonts, scripts)
- [ ] Review key pages (home, tools, games, gifts, etc.)

### SECTION 1: HTML Payload Audit
- [ ] Measure HTML size of major pages (production build)
- [ ] Identify hydration payload size
- [ ] Check for inline JSON-LD bloat
- [ ] Identify duplicated navigation/footer markup
- [ ] Recommend optimizations

### SECTION 2: Next.js Performance
- [ ] Audit "use client" usage and hydration boundaries
- [ ] Check dynamic imports / code splitting
- [ ] Review bundle size
- [ ] Check unused imports and dependencies
- [ ] Audit font loading strategy

### SECTION 3: Core Web Vitals
- [ ] Estimate LCP, CLS, INP, TTFB, FCP
- [ ] Identify largest components and images
- [ ] Check render-blocking resources
- [ ] Review font loading impact

### SECTION 4: Image Optimization
- [ ] Audit next/image usage across all pages
- [ ] Verify sizes, width, height, priority attributes
- [ ] Check for missing alt text
- [ ] Identify oversized/duplicate images
- [ ] Verify WebP/AVIF support

### SECTION 5: Font Optimization
- [ ] Audit Google Fonts strategy
- [ ] Verify next/font usage
- [ ] Check preload and font-display
- [ ] Identify duplicate families/weights

### SECTION 6: Open Graph Audit
- [ ] Check og:title, og:description, og:url, og:image
- [ ] Check twitter:card, twitter:title, twitter:descriptions
- [ ] Identify broken/missing images
- [ ] Verify absolute URLs

### SECTION 7: Title Optimization
- [ ] Check all titles for length (30-60 chars)
- [ ] Identify duplicate titles
- [ ] Check for keyword stuffing
- [ ] Suggest measurable improvements

### SECTION 8: Meta Description
- [ ] Check all descriptions (120-160 chars)
- [ ] Identify duplicates and weak CTAs
- [ ] Suggest measurable improvements

### SECTION 9: Internal Linking
- [ ] Audit navigation structure
- [ ] Check footer links
- [ ] Identify orphan pages
- [ ] Check for broken links
- [ ] Review anchor text quality

### SECTION 10: Crawl Efficiency
- [ ] Audit robots.txt
- [ ] Review sitemap structure
- [ ] Check canonical tags
- [ ] Identify crawl depth issues
- [ ] Check for soft 404s

### SECTION 11: Next.js Build
- [ ] Audit generateStaticParams()
- [ ] Review generateMetadata()
- [ ] Check metadataBase and viewport
- [ ] Review Route Segment Config

### SECTION 12: Accessibility
- [ ] Audit heading hierarchy
- [ ] Check ARIA attributes
- [ ] Verify alt text
- [ ] Review semantic HTML

### SECTION 13: Security Headers
- [ ] Verify Content-Security-Policy
- [ ] Verify other security headers

### SECTION 14: Production Quality
- [ ] Check for console errors
- [ ] Check for hydration mismatch
- [ ] Verify valid HTML

### SECTION 15: SEO Quality Score
- [ ] Score all categories

### SECTION 16: Final Report
- [ ] Generate comprehensive professional report

### Implementation (if needed)
- [ ] Implement critical fixes
- [ ] Implement medium priority fixes
- [ ] Verify build after fixes