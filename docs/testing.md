# Testing Strategy

## Framework

Playwright with Chromium.

## Coverage

- Landing page: 6 tests
- Reading workspace: 8 tests
- Focus mode and reading controls: 8 tests
- Cognitive check-in: 4 tests
- Final adaptive features and privacy: 10 tests

Total planned test cases: 36.

## Continuous Integration

GitHub Actions executes the browser test suite
on pushes and pull requests targeting main.

HTML test reports are available as workflow artifacts.

## Limitations

Automated tests verify selected application behaviors.

Visual quality, accessibility, usability, cross-browser
compatibility, and scientific validity require further evaluation.
