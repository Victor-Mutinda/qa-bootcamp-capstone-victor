# Toolshop Release 2.4 – Test Plan

**Project:** Toolshop Release 2.4  
**Testing focus:** Product search, filtering and sorting  
**Test approach:** Playwright UI/API automation; manual execution is not recorded
**Environment:** Live Toolshop application and API  
**Execution status:** Five automated tests implemented and passing during fresh-clone verification. Automated scenario coverage includes TS-001, TS-004 and TS-007. No hand-executed scenario results are recorded.

---

## 1. Scope

The testing will focus on the following features and behaviours:

| Feature | Scope of testing |
|---|---|
| Product search | Exact and partial name searches, case sensitivity, leading/trailing spaces and searches with no matching results. |
| Category filtering | Filtering products by category and verifying that returned products belong to the selected category. |
| Price filtering | Applying minimum and maximum price values and verifying products within and outside the selected range. |
| Sorting by name | Testing alphabetical ascending (A–Z) and descending (Z–A) order. |
| Sorting by price | Testing ascending (Low–High) and descending (High–Low) price order. |
| Combined operations | Testing search, category and price filters together with sorting. |
| API/UI consistency | Comparing equivalent search, filter and sorting results between the UI and API. |
| No-result scenarios | Verifying that the application communicates clearly when no products match. |
| Basic performance | Observing response times for search, filtering and sorting under normal usage. |

Targeted exploratory checks will also cover brand and sustainability filters because they are available in the UI and may interact with the required functionality.

## 2. Exclusions

| Excluded area | Reason |
|---|---|
| CO₂ rating sorting (A–E and E–A) | Not explicitly included in the Release 2.4 requirements. |
| Load and stress testing | The available environment and time do not support comprehensive performance testing. |
| Backend code and database implementation testing | Source code and direct database access are unavailable. Testing will focus on externally observable behaviour. |

## 3. Product Owner Clarifications and Remaining Assumptions

The initial assumptions were reviewed against the Product Owner's clarifications. Confirmed behaviours are documented as requirements, while unresolved points remain assumptions or open questions.

### 3.1 Confirmed Product Owner Clarifications

| No. | Area | Confirmed behaviour |
|---:|---|---|
| 1 | Search | Search is case-insensitive. |
| 2 | Search | Partial matches are supported anywhere within a product name. |
| 3 | Search | Leading and trailing spaces are ignored. |
| 4 | Search | Special characters are treated as plain text and must not break the page. |
| 5 | Search | An empty search displays the full product catalogue. |
| 6 | Price filtering | Minimum and maximum price boundaries are inclusive. |
| 7 | Combined filters | Filters selected across different groups use AND logic. |
| 8 | Sorting | Sorting applies to all matching results, not only the products displayed on the current page. |
| 9 | Sorting | When products have equal prices, alphabetical product name is the assumed tie-break order; this was not explicitly confirmed by the Product Owner. |
| 10 | No results | A clear message should be displayed when no products match the search or selected filters. |
| 11 | Performance | Search, filtering and sorting should take approximately 2 seconds under normal conditions. |

### 3.2 Remaining Assumptions and Open Questions

| No. | Area | Remaining assumption or clarification needed |
|---:|---|---|
| 1 | Search scope | Search is assumed to match product names only, not categories or brands. This has not been explicitly confirmed. |
| 2 | Multiple filter selections | Multiple selections within the same filter group are assumed to use OR logic. This has not been confirmed. |
| 3 | Price filtering | The application is expected to handle a minimum price greater than the maximum price clearly. The expected behaviour has not been specified. |
| 4 | Sorting | Products with identical names are expected to retain a consistent order. The tie-break behaviour has not been confirmed. |
| 5 | Environment | The live application and API are being used as a stand-in for Release 2.4. Their representation of the final release has not been independently verified. |

### 3.3 Scope Limitations

The maximum permitted search-term length, mobile-specific behaviour and accessibility expectations have not been clarified. These areas are therefore not included in the current testing scope.

## 4. Risks

Risks are ranked by their potential likelihood and impact on shoppers and the business.

| Rank | Risk | Likelihood | Impact | Why | Test idea |
|---:|---|---|---|---|---|
| 1 | Search returns incorrect products or excludes relevant products. | Medium | High | Shoppers may fail to find products, resulting in lost sales. | Test exact, partial, case variations, spaces and unmatched search terms. |
| 2 | Combined search, category and price filters return incorrect results. | Medium | High | Shoppers may see products that do not satisfy their selected conditions. |Verify that every returned product satisfies all selected conditions. |
| 3 | Price filtering returns products outside the selected range or excludes valid products. | Medium | High | Incorrect price results can mislead shoppers. | Test minimum, maximum, boundary and out-of-range prices. |
| 4 | Price sorting displays products in the wrong order. | Medium | High | Shoppers may make purchasing decisions based on incorrect price ordering. | Test both price sorting directions. |
| 5 | Name sorting produces an incorrect alphabetical order. | Medium | Medium | Shoppers may struggle to locate products. | Test A–Z and Z–A ordering. |
| 6 | Search and filters do not work correctly together. | Medium | High | Shoppers may receive unexpected or inconsistent results. | Combine a search term with category and brand filters. |
| 7 | Sustainability filtering incorrectly identifies eco-friendly products. | Medium | Medium | Shoppers may rely on inaccurate environmental information. | Compare filtered results against product eco-friendly status. |
| 8 | Search, filtering or sorting takes too long. | Medium | Medium | Slow responses may frustrate shoppers and cause abandoned sessions. | Observe response times and compare against the agreed threshold. |
| 9 | UI results do not agree with API results. | Medium | High | Inconsistent results reduce confidence in the application. | Compare equivalent UI and API operations. |

## 5. Scenarios

The execution status below reflects the automated tests currently implemented in `tests/`. A scenario marked partially automated has only some of its expected behaviours covered by automation. No scenarios are marked as manually passed because no manual execution evidence has been recorded.

| ID | Scenario | Steps | Expected result | Source of expected result | Type | Execution status | Hand-test status |
|---|---|---|---|---|---|---|---|
| TS-001 | Search using an exact product name. | Search for an existing product name in the UI and API using the same search term. | Both return the matching product. | Brief and API documentation | UI + API | Automated: separate UI and API exact-name tests pass. Cross-layer result comparison is not implemented. | Not recorded |
| TS-002 | Search using partial names, different letter cases, surrounding spaces and special characters. | Search using partial names, case variations, special characters, leading/trailing spaces, an empty search and a term with no matching product. | Partial matches are returned regardless of case; spaces are ignored; special characters do not break the page; empty search displays the full catalogue; no matches produce a clear message. | Product Owner's answers | UI + API | Skipped | Not recorded |
| TS-003 | Filter products by category. | Select a category in the UI and verify the category of returned products. | Every returned product belongs to the selected category. | Brief and API documentation | UI + API | Partially automated within TS-007. Category selection is performed in the UI and category membership is verified through individual product API responses. No standalone category test or full UI/API comparison. | Not recorded |
| TS-004 | Filter products by a price range. | Apply minimum and maximum prices and verify returned product prices. | Returned products fall within the selected price range, including both boundaries. | Brief, API documentation and Product Owner's answers | UI + API | Partially automated: API price-range test implemented and passed. UI price filtering is also exercised within TS-007, but standalone UI boundary coverage is not implemented. | Not recorded |
| TS-005 | Sort products by name and price. | Test Name (A–Z), Name (Z–A), Price (Low–High) and Price (High–Low), including subsequent pages. | Products appear in the correct order across all matching results. Equal-price ordering follows the documented assumption. | Brief, API documentation and Product Owner's answers; assumption for equal-price ordering | UI + API | Skipped | Not recorded |
| TS-006 | Combine category and brand filters. | Select a category and brand together in the UI. Verify both attributes of every returned product. | Every returned product belongs to the selected category and brand. | Exploration and assumption; not explicitly confirmed by the PO | UI | Skipped | Not recorded |
| TS-007 | Combine product search, category and price filters. | Enter a product-name search term, select a category and apply a minimum and maximum price in the UI. Verify the returned products. | Every returned product matches the search term, belongs to the selected category and falls within the selected price range. | Product Owner's answers | UI + API | Automated: UI verifies matching product names and inclusive price range. Individual product API requests verify category membership. | Not recorded |
| TS-008 | Combine category and price filters with sorting. | Select a category, apply a price range and sort the results by price. Check ordering across all matching results. | All products satisfy the category and price conditions and appear in the selected price order. | Brief and Product Owner's answers | UI | Skipped | Not recorded |
| TS-009 | Measure search, filtering and sorting response times. | Perform representative search, filtering and sorting operations and record response times. | Each operation completes within approximately 2 seconds under normal conditions. | Product Owner's answers | UI + API | Skipped | Not recorded |

**Implemented coverage:** The automated suite contains five tests: two TS-001 tests (UI and API), one TS-004 API test, one TS-007 combined UI/API test and one homepage smoke test. Five tests passed during fresh-clone verification.

**Remaining work:** TS-002, TS-005, TS-006, TS-008 and TS-009 were not implemented or recorded as manually executed. TS-003 has partial coverage through TS-007. TS-004 has API automation and is also exercised through the combined UI scenario TS-007. No manual scenario results are currently recorded.

## 6. Test data and environment

### Test environment

| Component | Environment |
|---|---|
| Application | Live Toolshop web application: `https://practicesoftwaretesting.com/` |
| API | `https://api.practicesoftwaretesting.com/` |
| API documentation | `https://api.practicesoftwaretesting.com/api/documentation` |
| UI automation | Playwright with TypeScript |
| API testing | Postman for exploration and TypeScript automated API tests |
| Browser | Chromium |
| Development environment | Local capstone repository and GitHub |

### Test data required

- Existing product names for exact and partial searches.
- A search term that returns no products.
- Product categories and their IDs.
- Brand names and their IDs for targeted combined-filter checks.
- Products with different prices.
- Products priced at or near selected minimum and maximum boundaries.
- Products with different eco-friendly statuses for exploratory checks.
- Products with different names and prices for sorting.
- Current product data obtained dynamically from the API.

**Data management:** Product IDs, category IDs, brand IDs and catalogue counts will not be hard-coded where they can be retrieved dynamically. The catalogue may change during the testing period, so tests should identify suitable products from current API responses.

**Environment limitation:** The live application is being used as a stand-in for Release 2.4. The final release recommendation will explicitly state that the recommendation assumes the live environment represents the release being assessed.

## 7. Release criteria

The final recommendation will be based on test results, defect severity, requirement coverage and unresolved risks.

### Ship

Recommend **SHIP** when:

- All critical and high-priority scenarios pass.
- Search returns accurate matching products.
- Category and price filters return correct results.
- Name and price sorting work in both directions.
- Combined search, filters and sorting produce correct results.
- UI and API results agree for equivalent operations.
- No unresolved critical or high-impact defects remain.
- Agreed performance expectations are met.
- The tested environment is confirmed to represent Release 2.4.

### Ship with known risks

Recommend **SHIP WITH KNOWN RISKS** when:

- Core search, filtering and sorting requirements pass.
- No unresolved critical defects exist.
- Remaining defects are low or accepted medium-impact issues.
- Any known limitations are documented with their impact.
- The product owner accepts the outstanding risks.
- Additional functionality outside the release scope, such as CO₂ rating sorting, has not been fully tested but does not prevent the required functionality from working.

### Hold

Recommend **HOLD** when:

- Search regularly returns incorrect products or excludes valid matches.
- Category or price filtering produces incorrect results.
- Name or price sorting displays products in the wrong order.
- Combining search, filters and sorting produces misleading results.
- UI and API inconsistencies affect required functionality.
- A critical or high-impact defect remains unresolved.
- Performance is outside the agreed acceptable threshold.
- The environment cannot be confirmed as representative of Release 2.4 and the uncertainty prevents a reliable release recommendation.

**Final recommendation:** The release decision will be based on actual test evidence and documented defects, not assumptions. Any unverified requirements, environment limitations and accepted risks will be clearly communicated in the final report.
