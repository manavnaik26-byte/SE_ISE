# Phase 2 — SRS Peer Review Record

**Review Timing:** Week 4, before design approval  
**Status:** Completed and incorporated into the revised SRS

---

## Peer Review Log

| Direction / Reviewer | Specific Feedback | Action Taken |
| :--- | :--- | :--- |
| **Received / Saksham** | The requirements for personalized news recommendations need more clarity. | Added details explaining how recommendations are based on users' most-viewed categories. |
| **Received / Prachi** | The Recently Viewed feature should specify how many articles are stored. | Specified that the application will store the five most recently viewed articles. |
| **Given / Manav** | The project requirements were not clearly separated into functional and non-functional requirements. | Suggested organizing the requirements into separate sections. |

---

## Key Clarification Points Raised & Resolved

* **Category Tie-Breaking:** Defined that when two or more categories have the same view count, the most recently viewed category is selected as the top category for recommendations.
* **Guest vs. Authenticated Carousel Visibility:** Clarified that the hero carousel displays on the Home (`/`) route for logged-in sessions as specified in FR-01.
* **Definition of "Viewed":** Defined an article view strictly as clicking **"Read More"** / **"Read full story"** to open the article, rather than merely scrolling past an article card in the feed.
