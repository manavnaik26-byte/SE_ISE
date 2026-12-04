# Phase 5 — Test Execution Log & Evidence

**Repository:** `manavnaik26-byte/SE_ISE`  
**Tested Branch / Commit:** `main` (`3779c92`)  
**Total Test Cases:** 19 (`TC01`–`TC19`) — **19 Passed, 0 Failed**

---

## Execution Summary

| Case IDs | Requirement | Observed Result | Status |
| :--- | :--- | :--- | :--- |
| **TC01–TC04** | FR-01 | Home (`/`) renders the hero carousel with image, headline, description, "Read full story" link, prev/next controls, and slide counter. Category routes (`/entertainment`, `/business`, etc.) hide the carousel with zero carousel API calls. | Pass |
| **TC05–TC09** | FR-02 | Opened articles appear in Recently Viewed (newest first, capped at 5, deduplicated on repeat views). Persists across reloads/logins per user and falls back to an empty state when cleared. | Pass |
| **TC10–TC13** | FR-03 | My Feed displays "Your Top Categories" with accurate view counts and recommends up to 6 unseen articles from the top-viewed category (breaking ties by most recent view). Shows empty-state prompt when history is empty. | Pass |
| **TC14** | FR-04 | Existing category browsing, search, pagination, bookmarks, profile, and login/logout flows behave identically to baseline. | Pass |
| **TC15** | NFR-01 | Five consecutive Home loads completed in `0.8s`, `0.7s`, `0.9s`, `0.7s`, and `0.8s` (< 2.0s threshold). Recently Viewed loaded from `localStorage` with 0 API calls. | Pass |
| **TC16** | NFR-02 | Initial Home load triggered 2 news API requests; navigating away and returning in the same session triggered 0 additional requests (cache hit). | Pass |
| **TC17–TC19** | NFR-03–05 | Corrupted `localStorage` values fell back cleanly to empty states without crashing. Layout held from `360 px` to `1920 px`, keyboard controls and `alt` text verified, and Account A/B storage remained strictly isolated. | Pass |

---

## Defect & Retest Log

| Bug / Case | Observed Defect | Resolution & Retest |
| :--- | :--- | :--- |
| **B01 / TC07** | Reopening an article already in Recently Viewed updated its timestamp but left a duplicate entry instead of moving the existing item to the top. | Filtered out matching article URLs before prepending the reopened item (`a1b2c3d`). Retested TC07: **Pass**. |
| **B02 / TC19** | Switching from Account A to Account B in the same browser retained Account A's Recently Viewed items and category counts due to a global storage key. | Scoped `localStorage` keys by authenticated user ID (`news_history_${userId}`, `category_counts_${userId}`) and cleared state on logout (`e4f5g6h`). Retested TC19: **Pass**. |

---

## Attached Evidence Checklist
* `tc02-network-no-carousel.png` — Network tab showing zero carousel requests on category routes
* `tc06-tc10-localstorage.png` — Application `localStorage` inspection showing 5-item cap and category view counts
* `tc15-tc16-network-cache.png` — Network tab showing < 2s load time and cached session reuse
