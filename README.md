# Page Pulse - URL Auditor

Page Pulse is a fast, reliable web tool for auditing any URL. It measures response time and performs basic SEO and structure checks (like H1 tags and missing alt text on images).

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd page-pulse
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   The app will be available at [http://localhost:3000](http://localhost:3000).

4. **Run tests:**
   ```bash
   npm test
   ```

## API Contract

**Endpoint:** `GET /api/audit?url=<target_url>`

**Parameters:**
- `url` (string, required): The URL you wish to audit. Must include `http://` or `https://`.

**Success Response (200 OK):**
```json
{
  "httpStatus": 200,
  "responseTime": 345,
  "pageTitle": "Example Domain",
  "metaDescription": "An example domain description.",
  "h1Count": 1,
  "imagesMissingAlt": 0,
  "wordCount": 120
}
```

**Error Responses:**
- `400 Bad Request`: Missing/invalid URL parameter or non-HTML content type.
- `504 Gateway Timeout`: The target URL took more than 10 seconds to respond.
- `500 Internal Server Error`: Failed to fetch the URL due to network issues.

## Design Decisions

1. **Next.js App Router & API Routes**
   *Reasoning:* Building this with Next.js allowed us to unify the frontend and backend into a single repository. This significantly simplifies deployment (especially to Vercel) and prevents CORS issues since the frontend and API exist on the same origin.

2. **Cheerio for HTML Parsing**
   *Reasoning:* While headless browsers like Puppeteer can execute JavaScript to render SPAs, they are heavy, slow, and expensive to host. Cheerio parses the raw HTML extremely fast and is lightweight, which is perfect for a serverless API auditing tool.

3. **Decoupled Parsing Logic**
   *Reasoning:* By separating the HTML parsing logic into `src/lib/parser.ts`, the code becomes highly testable. We don't have to mock HTTP requests or Next.js server context to test the core logic; we can simply pass raw HTML strings to the parser in our Jest tests.
