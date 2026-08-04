#!/bin/bash

# Phase 13 Validation Script
# Verifies all 404 elimination work is complete

echo "=========================================="
echo "Phase 13 - Final 404 Elimination"
echo "Validation Report"
echo "=========================================="
echo ""

# Check for files modified
echo "1. Checking modified files..."
if grep -q "bali-for-couples" src/app/travel/best-honeymoon-destinations.tsx; then
  echo "   ✓ best-honeymoon-destinations.tsx - Fixed links detected"
else
  echo "   ✗ best-honeymoon-destinations.tsx - Links not fixed"
fi

if grep -q "/honeymoon/:slug" next.config.ts; then
  echo "   ✓ next.config.ts - Redirects configured"
else
  echo "   ✗ next.config.ts - Redirects not found"
fi

echo ""

# Check honeymoon route canonical URLs
echo "2. Checking honeymoon route canonical URLs..."
if grep -q "https://www.myloveverse.com/travel/honeymoon-destinations/" src/app/travel/honeymoon-destinations/\[slug\]/page.tsx; then
  echo "   ✓ Honeymoon canonical URLs - Using /travel/honeymoon-destinations/"
else
  echo "   ✗ Honeymoon canonical URLs - May still use /honeymoon/"
fi

echo ""

# Check romantic destination routes exist
echo "3. Checking romantic destination routes..."
ROMANTIC_SLUGS=("paris-for-couples" "santorini-romance-guide" "bali-for-couples" "udaipur-romance-guide" "kashmir-for-couples")
for slug in "${ROMANTIC_SLUGS[@]}"; do
  if grep -q "$slug" src/data/travel/romanticDestinations.ts; then
    echo "   ✓ $slug"
  else
    echo "   ✗ $slug NOT FOUND"
  fi
done

echo ""

# Check date ideas categories exist
echo "4. Checking date ideas categories..."
DATE_IDEAS=("romantic-date-ideas" "anniversary-date-ideas" "travel-date-ideas" "date-night-ideas")
for slug in "${DATE_IDEAS[@]}"; do
  if test -f "src/data/dateIdeas/${slug}.ts"; then
    echo "   ✓ /date-ideas/$slug"
  else
    echo "   ✗ /date-ideas/$slug NOT FOUND"
  fi
done

echo ""

# Summary
echo "=========================================="
echo "Validation Complete"
echo "=========================================="
echo ""
echo "Next Steps:"
echo "1. npm run build"
echo "2. npm run dev (test internal links)"
echo "3. Deploy to production"
echo "4. Monitor error logs"
