# NewsNerd — Personalized News Recommendation & Reading History Tracking

An enhancement of the **NewsNerd** full-stack news application built with React 18, Node.js, Express 5, and MongoDB Atlas.

## Key Enhancements
1. **Home-Only Hero Carousel (`FR-01`):** Displays up to 5 top headlines with images exclusively on the Home (`/`) route, featuring auto-advance, pause-on-hover, keyboard controls, and session caching.
2. **Recently Viewed Sidebar (`FR-02`):** Persists the 5 most recently opened articles per user in `localStorage` with deduplication and user-scoped storage isolation.
3. **Category-Based Recommendations (`FR-03`):** Tracks category view counts per user and recommends up to 6 unseen articles from the user's top-viewed category on the **My Feed** (`/myfeed`) page.

---

## Setup & Local Installation

### Prerequisites
* Node.js & npm
* MongoDB Atlas cluster URI
* Free API key from [NewsAPI](https://newsapi.org/)

### 1. Clone the Repository
```bash
git clone [https://github.com/manavnaik26-byte/SE_ISE.git](https://github.com/manavnaik26-byte/SE_ISE.git)
cd SE_ISE
