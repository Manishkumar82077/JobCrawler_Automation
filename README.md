# 🚀 JobCrawler_Automation: AI-Powered Job Discovery & Matching Agent

JobIntel is an automated job search agent built with **TypeScript** and **Playwright** that scrapes high-growth job boards (YC, RemoteOK, Lever, Greenhouse) and uses **Groq AI (Llama-3.3)** to intelligently match opportunities against a candidate's profile.

Matches are automatically scored, summarized, and saved to a **Google Sheet** for easy tracking.

---

## ✨ Key Features

- 🕵️ **Automated Scraping** — Periodically monitors YC, RemoteOK, and custom Greenhouse / Lever career pages.
- 🧠 **AI Intelligence** — Analyzes job descriptions using Llama-3.3 to calculate a “Match Score” (0–100%).
- 📊 **Google Sheets Integration** — Automatically appends strong matches to a spreadsheet with AI-generated summaries and tech-stack highlights.
- 🚫 **Deduplication** — Remembers previously seen jobs to avoid processing the same posting twice.
- ⚡ **Performance Optimized** — Uses headless Playwright for fast data extraction and Groq for sub-second AI inference.

---

## 🛠️ Tech Stack

- **Language:** TypeScript  
- **Automation:** Playwright (Headless Browser)  
- **AI Engine:** Groq SDK (`llama-3.3-70b-versatile`)  
- **Storage:** JSON-based deduplication store  
- **Export:** Google Sheets API (`google-spreadsheet`)  
- **Runtime:** Node.js / ts-node  

---

## 🚀 Getting Started

### 1️⃣ Prerequisites

- Node.js (v18+)
- Groq Cloud API Key
- Google Cloud Service Account (Sheets API enabled)

---

### 2️⃣ Installation

```bash
# Clone the repository
git clone https://github.com/your-username/job-intel-agent.git
cd job-intel-agent

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install chromium
```
###  3️⃣ Configuration

Create a `.env` file in the project root:

```env
GROQ_API_KEY=your_groq_key
GOOGLE_SERVICE_ACCOUNT_EMAIL=your_service_account_email
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEET_ID=your_spreadsheet_id
```
Update:

src/profile.json → your skills, roles, tech stack

src/sources.json → target career-page URLs

### 4️⃣ Run the Agent
bash
Copy code
### 4️⃣ Run the Agent

```bash
# Run a single discovery pass
npm run start
 
 ```
 Copy code
## 📂 Project Structure

```bash
├── src/
│ ├── ai/ # Groq AI prompt logic & scoring
│ ├── scrapers/ # Playwright-based web scrapers
│ ├── lib/ # Sheets & dedupe utilities
│ ├── profile.json # Candidate identity & tech stack
│ ├── sources.json # Target job source URLs
│ └── runAgent.ts # Main orchestration logic
├── .env # Environment variables (private)
└── processed_jobs.json # Local history to prevent duplicates
```


## 🎯 Scoring Logic

The agent uses a weighted relevance system (configured in `profile.json`):

- **Tech Stack Match:** 40%  
- **Industry Relevance:** 30%  
- **Problem-Solving / DSA:** 20%  
- **Location Match:** 10%

## 🛡️ License
Distributed under the MIT License.
See LICENSE for details.

## 👤 Author
Developed by Manish Kumar
 
