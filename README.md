# Neuroflow

![Automated Tests](https://github.com/nourhansamir48/neuroflow/actions/workflows/tests.yml/badge.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

A cognitive science-inspired adaptive reading and learning interface.

## Overview

Neuroflow explores the intersection of cognitive science
and human-computer interaction through a personalized
and user-controlled reading experience.

The interface uses transparent rules and personal feedback
to suggest reading adaptations without requiring AI services.

## Features

- Cognitive Sanctuary visual identity
- Responsive landing page
- Interactive reading workspace
- Chapter navigation and progress tracking
- Distraction-free focus mode
- Adjustable font size
- Adjustable line spacing and reading width
- Persistent reading preferences
- Personal cognitive check-ins
- Reaction time activity
- Rule-based adaptive recommendations
- Personal insights dashboard
- Personal data export and deletion

## Adaptive Interface

| User feedback | Suggested adaptation |
| --- | --- |
| High reading difficulty | Larger text and relaxed spacing |
| High perceived distraction | Focus mode |
| Low or moderate difficulty and distraction | Keep current settings |

All recommendations require user approval.

## Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript
- LocalStorage
- Playwright
- Git and GitHub
- GitHub Actions
- GitHub Pages deployment configuration

## Run Locally

    git clone https://github.com/nourhansamir48/neuroflow.git
    cd neuroflow
    npm ci
    npx http-server . -p 8080 -c-1

Open http://localhost:8080 in your browser.

## Automated Testing

    npm ci
    npx playwright install chromium
    npx playwright test

The test suite covers navigation, reading progress,
preferences, check-ins, reaction activities,
recommendations, insights, and privacy controls.

GitHub Actions runs browser tests automatically.

## Scientific Foundation

The design draws inspiration from cognitive load theory,
working memory, attention, and human-computer interaction.

### References

- Sweller, J. (1988). Cognitive load during problem solving:
  Effects on learning. Cognitive Science, 12(2), 257-285.
  https://doi.org/10.1207/s15516709cog1202_4

- Baddeley, A. (1992). Working memory.
  Science, 255(5044), 556-559.
  https://doi.org/10.1126/science.1736359

## Scientific Limitations

Neuroflow does not measure brain activity, infer neurological
states, or diagnose cognitive conditions.

The reaction activity is not a validated attention assessment.

Reaction measurements may vary with the browser, device,
input method, and surrounding environment.

Recommendations are based on self-reported feedback,
not clinical or neurological measurements.

## Privacy

Reading activity and preferences are stored locally
in the user's browser.

Users can export or delete their Neuroflow data.

No account, external database, or AI API is required.

## Project Status

Core features implemented.
Final release depends on successful testing and deployment.
