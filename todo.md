# Date Ideas - Dynamic Categories & Headings

## Tasks
- [x] Update slug page template to use dynamic headings instead of hardcoded "Birthday"
  - [x] "Quick Birthday Date Ideas" → dynamic
  - [x] "People Also Ask About Birthday Dates" → dynamic
  - [x] "Birthday Date Budget Comparison" → dynamic
  - [x] Screen reader caption for comparison table → dynamic
  - [x] Quick ideas subtitle text → dynamic
- [x] Update `category` field in all data files from `"date-ideas"` to specific values
- [x] Update components referencing `category` with string manipulation (replace("-", " "))
  - [x] DateIdeasGrid.tsx
  - [x] RelatedDateIdeas.tsx
- [x] Build and verify no errors