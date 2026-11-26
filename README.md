# Playwright Advanced Automation Framework

**A reusable UI test automation framework built with Playwright and TypeScript.**

## About the Project

This repository demonstrates a structured UI automation framework using Playwright with TypeScript and the Page Object Model (POM) design pattern.

The framework includes reusable fixtures, centralized environment configuration, external test data, cross-browser execution, automated reporting, and GitHub Actions CI/CD integration.

## Tech Stack

- **Language:** TypeScript
- **Automation Tool:** Playwright
- **Test Runner:** Playwright Test
- **Design Pattern:** Page Object Model (POM)
- **Test Data:** JSON
- **Environment Configuration:** dotenv
- **Reporting:** Playwright HTML Report
- **CI/CD:** GitHub Actions
- **Browsers:** Chromium, Firefox, WebKit

## Project Structure

```text
Playwright-Advanced-Framework/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── config/
│   └── environment.ts
│
├── fixtures/
│   └── base.fixture.ts
│
├── pages/
│   └── LoginPage.ts
│
├── test-data/
│   └── users.json
│
├── tests/
│   ├── ui/
│   ├── api/
│   └── e2e/
│
├── utils/
│   └── test-helpers.ts
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.ts
```

## Framework Features

- Page Object Model for maintainable test scripts.
- Custom Playwright fixtures for reusable page objects.
- Centralized environment configuration.
- External JSON-based test data management.
- Cross-browser testing with Chromium, Firefox and WebKit.
- Parallel test execution.
- Configurable test retries for CI environments.
- Screenshot capture on test failure.
- Video recording on test failure.
- Trace collection for debugging.
- HTML test reporting.
- GitHub Actions workflow for automated execution.

## Test Scenarios

### UI Automation – Login Module

The SauceDemo login module includes the following scenarios:

| Test ID | Scenario |
|---|---|
| TC001 | Valid login |
| TC002 | Invalid username |
| TC003 | Invalid password |
| TC004 | Empty username and password |
| TC005 | Locked user login |

## Prerequisites

- Node.js (LTS recommended)
- npm
- Visual Studio Code (recommended)
- Git

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/qa-automation-portfolio.git
```

Navigate to the project:

```bash
cd qa-automation-portfolio
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

Create your local `.env` file using `.env.example` and configure:

```env
BASE_URL=https://www.saucedemo.com
```

## Execute Tests

Run all tests:

```bash
npm test
```

Run UI tests:

```bash
npm run test:ui
```

Run tests in headed mode:

```bash
npm run test:headed
```

Run tests in debug mode:

```bash
npm run test:debug
```

View the HTML report:

```bash
npm run report
```

## Cross-Browser Testing

The framework is configured to execute tests on:

- Chromium
- Firefox
- WebKit

## Test Reporting

Playwright HTML reports are generated after test execution.

The framework also captures screenshots, videos and traces according to the configured failure and retry settings.

## CI/CD Integration

GitHub Actions is configured to execute Playwright tests automatically on:

- Push to the main or master branch.
- Pull requests targeting the main or master branch.

The workflow installs dependencies, installs Playwright browsers, executes tests and uploads the HTML report as an artifact.

## Future Enhancements

- API automation using Playwright API testing or RestAssured.
- Database testing using MySQL.
- Additional end-to-end business scenarios.
- Expanded reusable test utilities.
- Enhanced test data management.

## Author

**Sumita Gloria P**

Quality Analyst | Software QA & Automation Testing

Technical Skills: Playwright, TypeScript, Selenium, Java, API Testing, MySQL, Postman, RestAssured and Jira.

---

*This repository is continuously evolving as new automation capabilities are added.*