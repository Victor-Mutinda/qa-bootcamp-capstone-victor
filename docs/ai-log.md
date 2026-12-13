# AI Usage Log – Toolshop Release 2.4 Capstone

## 1. AI Tools Used

- **ChatGPT:** Used for QA guidance, test planning discussions, understanding technical concepts, reviewing documentation and troubleshooting.
- **GitHub Copilot / Codex:** Used through VS Code to assist with implementing and updating Playwright tests and related project files.

## 2. How AI Was Used

| Area | AI assistance | My responsibility |
|---|---|---|
| Test planning | Helped review test scenarios, identify coverage gaps and refine assumptions. | Explored the application, gathered evidence and made decisions about test scope. |
| Product Owner clarifications | Helped distinguish confirmed requirements from assumptions and open questions. | Used the actual Product Owner responses to update the test plan. |
| Playwright automation | Assisted with test implementation, Page Object improvements and API/UI test structure. | Reviewed the code, ran the tests and checked whether assertions matched the expected behaviour. |
| API testing | Helped explain API requests, responses, fixtures and assertions. | Used Postman and application/API evidence to establish expected results. |
| Troubleshooting | Helped investigate test failures, including the Cloudflare challenge encountered in GitHub Actions. | Checked the failure evidence and distinguished environment-related issues from application defects. |
| Documentation | Assisted with drafting and reviewing the README, test plan, defect report, release recommendation and handover notes. | Reviewed the content and ensured that documented claims reflected actual testing evidence. |
| Git and CI | Provided guidance on Git commands, repository setup, fresh-clone verification and GitHub Actions. | Executed commands, managed repository changes and checked test results. |

## 3. Important Decisions and Limitations

- AI suggestions were treated as assistance, not as proof that a requirement or test result was correct.
- Expected results were based on application observations, API responses and Product Owner clarifications.
- No product defects were reported solely because an AI tool suggested that something might be wrong.
- The Cloudflare challenge was treated as an environment issue rather than a confirmed application defect.
- Test results and release recommendations were based on the tests actually executed and their recorded outcomes.
- Untested scenarios were documented as coverage gaps rather than being presented as passed.