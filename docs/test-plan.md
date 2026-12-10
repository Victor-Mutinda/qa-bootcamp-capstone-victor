# Toolshop Release 2.4 – Test Plan

**Project:** Toolshop Release 2.4  
**Testing focus:** Product search, filtering and sorting  
**Test approach:** Manual exploratory testing and automated UI/API testing  
**Environment:** Live Toolshop application and API  
**Status:** Draft – pending product owner clarification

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

## 3. Assumptions

The following assumptions will guide test design until the product owner provides clarification.

| No. | Area | Assumption |
|---:|---|---|
| 1 | Search | Search matches product names only, not categories or brands. |
| 2 | Search | Search is case-insensitive and ignores leading and trailing spaces. |
| 3 | Search | Partial product-name matches should be returned. |
| 4 | Category filtering | Selecting a category returns only products belonging to that category. |
| 5 | Combined filters | Filters selected across different groups use AND logic. |
| 6 | Multiple selections | Multiple options within the same filter group use OR logic. |
| 7 | Price filtering | Minimum and maximum price boundaries are inclusive. |
| 8 | Price filtering | The minimum price should not exceed the maximum price. Invalid ranges should be handled clearly. |
| 9 | Sorting | Name and price sorting work in ascending and descending order. |
| 10 | Sorting | Products with identical names or prices retain a consistent order. |
| 11 | Combined operations | Search, filtering and sorting work together without incorrectly overriding one another. |
| 12 | No results | The application displays a clear message when no products match. |
| 13 | Performance | Search, filtering and sorting should complete within a response-time threshold to be confirmed by the product owner. |
| 14 | API/UI consistency | Equivalent UI and API operations return consistent products and ordering. |
| 15 | Environment | The live application and API are representative of Release 2.4. This cannot currently be independently verified. |

These assumptions will be reviewed against the product owner's answers before finalising expected results.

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

The following scenarios prioritise the highest-risk functionality. Expected results are linked to the brief, API documentation or stated assumptions.

| ID | Scenario | Steps | Expected result | Source of expected result | Type | Automate? |
|---|---|---|---|---|---|---|
| TS-001 | Search using an exact product name. | Search for an existing product name in the UI and API using the same search term. Compare the returned products. | Both return the matching product. | Brief and API documentation | UI + API | Yes |
| TS-002 | Search using partial names, different letter cases, surrounding spaces and special characters. | Search using part of a product name, uppercase/lowercase variations, special characters and leading/trailing spaces in the UI and API. Also submit an empty search and a term with no matching product. | Partial matches are returned regardless of case; surrounding spaces are ignored; special characters are treated as plain text without breaking the page; an empty search displays the full catalogue; and a search with no matches displays a clear message. | Product Owner's answers | UI + API | Yes |
| TS-003 | Filter products by category. | Select a category in the UI and apply its corresponding category ID through the API. Compare the returned products. | Every returned product belongs to the selected category, and the UI and API results agree. | Brief and API documentation | UI + API | Yes |
| TS-004 | Filter products by a price range. | Apply minimum and maximum prices in the UI and use the documented price-range parameter in the API. Include products whose prices equal the minimum and maximum boundaries. | Returned products fall within the selected price range, including both minimum and maximum boundaries. | Brief, API documentation and Product Owner's answers | UI + API | Yes |
| TS-005 | Sort products by name and price. | Test Name (A–Z), Name (Z–A), Price (Low–High) and Price (High–Low) in the UI and apply the corresponding sorting parameters through the API. Verify ordering across all results, including products on subsequent pages. | Products appear in the correct selected order across all matching results, not just the visible page. Products with equal prices follow the documented alphabetical-name assumption. | Brief, API documentation and Product Owner's answers; assumption for equal-price ordering | UI + API | Yes |
| TS-006 | Combine category and brand filters. | Select a category and brand together in the UI. Verify the category and brand of every returned product. | Every returned product belongs to the selected category and brand. | Exploration and assumption; not explicitly confirmed by the PO | UI | No – initially manual |
| TS-007 | Combine product search, category and price filters. | Enter a product-name search term, select a category and apply a minimum and maximum price in the UI. Inspect the returned products. | Every returned product matches the search term, belongs to the selected category and falls within the selected price range. All selected conditions apply together. | Product Owner's answers | UI | Yes |
| TS-008 | Combine category and price filters with sorting. | Select a category, apply a price range and sort the results by price in the UI. Check the ordering across all matching results. | All returned products satisfy the category and price conditions and appear in the selected price order across all results. | Brief and Product Owner's answers | UI | Yes |
| TS-009 | Measure search, filtering and sorting response times. | Perform representative search, filtering and sorting operations in the UI and API. Record the time taken for each operation under normal conditions. | Each operation completes within approximately 2 seconds under normal conditions. | Product Owner's answers | UI + API | No – initially manual |

**Automation priority:** Automate the repeatable functional checks first, particularly search, price filtering, category filtering and sorting. Performance observations will initially be manual because an agreed response-time threshold is not yet available.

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
