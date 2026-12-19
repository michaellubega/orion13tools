# Tool Specification: [Tool name]

## User problem
What task is the visitor trying to complete?

## Search intent
What would a visitor type into a search engine?

## Inputs
- Accepted input:
- Supported formats:
- Maximum size / quantity:
- Validation:

## Outputs
- Result:
- Export/download format:
- Copy/share actions:

## Processing and privacy
- Browser or server:
- Third-party services:
- Temporary data retention:
- Data never allowed in analytics/logs:

## UX states
- Initial:
- Processing:
- Success:
- Empty:
- Invalid:
- Failure:

## Accessibility and responsive behavior
- Keyboard operation:
- Screen-reader labels:
- Focus handling:
- Mobile behavior:

## SEO content
- URL:
- Title:
- Meta description:
- H1:
- Instructions:
- FAQs:
- Related tools:

## Analytics
Allowed aggregate events: tool_view, tool_start, tool_success, tool_error, result_download, result_copy.
Never include file contents, text inputs, passwords or sensitive data.

## Acceptance tests
- [ ] Happy path works.
- [ ] Empty input handled.
- [ ] Invalid input handled.
- [ ] Large input handled.
- [ ] Mobile layout works.
- [ ] Keyboard operation works.
- [ ] Output is correct and usable.
- [ ] Privacy behavior verified.
- [ ] Metadata and internal links verified.
- [ ] No critical performance/security issue.
