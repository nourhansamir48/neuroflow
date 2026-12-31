# Testing Strategy

## Objective

Verify the functionality and reliability of Neuroflow
through automated browser testing.

## Test Coverage

The current suite contains 14 automated test cases.

### Landing Page

- Branding and page title
- Main heading
- Workspace navigation
- SVG artwork
- Mobile navigation
- JavaScript runtime errors

### Reading Workspace

- Chapter rendering
- Initial progress
- Chapter completion
- Previous chapter navigation
- Progress persistence
- Duplicate completion prevention
- Progress reset
- Full reading journey completion

## Continuous Integration

GitHub Actions runs the test suite on pushes
and pull requests targeting the main branch.

## Limitations

Automated tests verify application behavior.
Visual quality, usability, accessibility, and scientific
validity require additional evaluation.
