# Reddit Data Toolkit 🔍

> Extract Reddit posts, comments, scores, and sentiment — no API key required.

## The Problem

Reddit is the world's largest public forum with 1.7B+ monthly visits. But extracting data from it is painful:

- **Official API** requires OAuth, has rate limits, and now charges for access
- **HTML scraping** breaks every time Reddit updates their UI
- **Manual copy-paste** doesn't scale past 10 posts

## The Solution

This toolkit uses Reddit's **native JSON endpoints** (`/r/subreddit.json`) — the same stable interface Reddit's own mobile apps use. No API key. No login. No breakage.

## Quick Start

### Option 1: Use on Apify (No Setup)

👉 **[Run Reddit Scraper Pro on Apify](https://apify.com/spinov001/reddit-scraper-pro)** — enter a subreddit URL, get data in seconds.

Free tier includes $5 credit (thousands of posts).

### Option 2: Run Locally

```bash
git clone https://github.com/spinov001-art/reddit-data-toolkit.git
cd reddit-data-toolkit
npm install
node scraper.js --subreddit technology --sort hot --limit 100
```

### Option 3: Use the API

```bash
curl "https://www.reddit.com/r/programming/hot.json?limit=10" \
  -H "User-Agent: RedditDataToolkit/1.0"
```

## What You Get

| Field | Example |
|-------|---------|
| `title` | "Why I switched from Chrome to Firefox" |
| `score` | 2,341 |
| `num_comments` | 567 |
| `author` | "u/techuser42" |
| `selftext` | Full post body |
| `created_utc` | 1711234567 |
| `url` | Full permalink |
| `subreddit` | "programming" |
| `upvote_ratio` | 0.94 |
| `link_flair_text` | "Discussion" |

Plus 15+ more fields per post.

## Use Cases

### 📊 Market Research
Scrape r/SaaS, r/startups, r/Entrepreneur to understand what problems people are trying to solve. Better than surveys — these are unfiltered opinions.

### 🏢 Competitor Intelligence  
Monitor r/projectmanagement for complaints about Asana, Trello, Monday.com. Find the gaps your product can fill.

### 📈 Sentiment Analysis
Collect thousands of opinions, feed into your NLP pipeline. Track brand sentiment over time.

### 📰 Content Research
Find the most upvoted questions in your niche → write content that answers them → guaranteed engagement.

### 🎓 Academic Research
Collect social media data for papers without API quota headaches.

## Example: Market Research Pipeline

```python
import json
import requests

# Step 1: Collect data
subreddits = ['SaaS', 'startups', 'Entrepreneur']
all_posts = []

for sub in subreddits:
    url = f"https://www.reddit.com/r/{sub}/top.json?t=week&limit=100"
    resp = requests.get(url, headers={"User-Agent": "MarketResearch/1.0"})
    posts = resp.json()['data']['children']
    all_posts.extend([p['data'] for p in posts])

# Step 2: Filter for pain points
pain_keywords = ['frustrated', 'hate', 'wish', 'problem', 'struggle', 'expensive']
pain_posts = [p for p in all_posts if any(k in p['title'].lower() for k in pain_keywords)]

# Step 3: Export
with open('pain_points.json', 'w') as f:
    json.dump(pain_posts, f, indent=2)

print(f"Found {len(pain_posts)} pain point posts from {len(all_posts)} total")
```

## Sort Options

| Sort | Best For |
|------|----------|
| `hot` | Current trends |
| `new` | Real-time monitoring |
| `top` | All-time best content |
| `rising` | Early trend detection |

Time filters for `top`: `hour`, `day`, `week`, `month`, `year`, `all`

## Related Projects

- **[Reddit Scraper Pro](https://apify.com/spinov001/reddit-scraper-pro)** — Production-ready scraper on Apify Store
- **[Awesome Free APIs 2026](https://github.com/spinov001-art/awesome-free-apis-2026)** — 300+ free APIs for developers
- **[Awesome Web Scraping](https://github.com/spinov001-art/awesome-web-scraping-2026)** — Web scraping tools, libraries, and resources
- **[More scrapers and tools](https://dev.to/0012303)** — 300+ tutorials on Dev.to

## FAQ

**Does this need a Reddit API key?** No. Uses public JSON endpoints.

**Can I scrape multiple subreddits?** Yes. Loop through them or use the Apify version for parallel execution.

**Is this legal?** This accesses only publicly available data. Use responsibly.

**How many posts can I get?** Reddit returns up to 1000 posts per listing. Use pagination for more.

## License

MIT — use for anything.

---

Built by [spinov001-art](https://github.com/spinov001-art) • [Dev.to](https://dev.to/0012303) • [Apify Store](https://apify.com/spinov001)
