

# David888 Executive Dossier & Portfolio

推送方法

```
git commit --allow-empty -m "Trigger deployment"
git push
```

An executive CTO & Principal Technical Advisor dossier and production systems showcase powered by React, TypeScript, and Tailwind CSS, adopting the **2md.david888.com** Saffron (`#ffb010`) & Deep Navy (`#17324d`) single-axis responsive architecture with direct **Canonical Routes** (`/executive`, `/commitments`, `/flagships`, `/social`, `/finance`, `/products`, `/agent-skills`, `/contact`, `/contact/form`; legacy aliases `/advisory`, `/promises`, `/metaphysics`, `/experiments`).

## 🚀 Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run locally:
   ```bash
   npm run dev
   ```
3. Build for production (includes `llms.txt` generation and static Canonical Route prerendering):
   ```bash
   npm run build
   ```

## 📝 How to Manage Content (調整與新增)

All content is managed in the `data/` folder. You do not need to touch the code.

### 1. Reordering & Hiding Blocks (移動與隱藏區塊)
To change the order of cards, rearrange the objects in `data/bento-links.json`. To hide a paused or retired prototype from the live UI and `llms.txt` without deleting its historical entry, set `"hidden": true` on the item. You can also add `"highlights"`, `"highlightsEn"`, and `"techStack"` arrays to render deep architectural bullet points and stack badges.

Category names, order, bilingual descriptions, and the homepage default are managed in `data/bento-categories.json`.

### 2. Adding New Blocks (新增區塊)
Add a new object to the list in `data/bento-links.json`.

**Basic Link Card:**
```json
{
  "type": "link",
  "title": "My New Project",
  "url": "https://example.com",
  "imageSource": "https://example.com/image.png",
  "tag": "products",
  "section": "Web 產品與服務 (Web Products & Services)",
  "sectionEn": "Web Products & Services"
}
```

Current category IDs in `data/bento-categories.json`:

- `social`: Latest auto-updating content and media links
- `finance`: Stock analysis, AI hedge fund, quantitative models, investment bots, and metaphysics/divination systems (route alias: `/metaphysics`)
- `products`: Web, browser, Telegram, LINE products, and research prototypes (route alias: `/experiments`)
- `agent-skills`: Skills built for LLMs and AI agents

**Special Card Types:**
You can use the following values for the `"type"` field (currently rendered directly in `BentoGrid.tsx`: `link`, `github`, `twitter`, `project`, `techstack`, `design-system`):
- `"github"`: Shows GitHub stats.
- `"project"`: Large featured project card.
- `"techstack"`: Tech stack list.
- `"twitter"`: Twitter/Social profile.
- `"design-system"`: Design system link.

### 3. Resizing Blocks (調整大小)
To make a card wider (span 2 columns), add `"colSpan": 2` to the object:
```json
{
  "type": "link",
  "title": "Wide Card",
  "colSpan": 2
}
```

### 4. Updating Profile
Edit `data/bento-profile.json` to update your name, avatar (`/bento/me.jpg`), or contact line.

### 5. Updating Profile Copy with Markdown
Edit `data/profile-content.zh.md` or `data/profile-content.en.md`. The build scripts parse these files into the JSON consumed by the profile card.

### 6. Homepage Announcement
The announcement editor is available at:

```text
https://david888.com/?admin=1
```

After Firebase Authentication login, edit the announcement in the **首頁公告** section. The public announcement document is stored at `announcements/homepage` in Firestore and appears above the homepage categories.

## 🔥 Firebase CRM

The site frontend is hosted on GitHub Pages. Firebase is used only for the backend services:

- Firebase project: `aicreate360-official-web-stg`
- Web app: `david888-crm2`
- Firestore: tickets, replies, homepage announcements, and daily ticket counters
- Authentication: Email/Password for the CRM admin
- Cloud Functions: `createContactTicket` and `replyToContactTicket` in `asia-east1`
- AWS SES SMTP & Resend API: **AWS SES SMTP (`email-smtp.ap-northeast-1.amazonaws.com:587`) is the primary mail delivery method**; Resend API is retained as fallback
- Admin recipients: `104@david888.com, tbdavid2019@gmail.com`

### Contact Form Architecture (Edge Worker + Double Opt-in + AWS SES SMTP / Resend Fallback + Firebase Fallback)

1. **Primary - Cloudflare Worker (`workers/contact-worker/`)**:
   - Deployed at Edge (`https://david888-contact-worker.raspy-salad-a4b7.workers.dev`).
   - Uses **Double Opt-in confirmation** (`status: 'pending_confirmation'`): sends a signed HMAC confirmation link to the visitor's email first; clicking the link delivers the inquiry to David (`ADMIN_EMAIL`).
   - Sends emails via **AWS SES SMTP primary**, falling back to **Resend API** (`RESEND_API_KEY`) on non-ambiguous failures.
   - Powers `/chat` Concierge Q&A (grounded in `/site-context.json` RAG + Workers AI / OpenAI-compatible `LLM_BASE_URL` gateway).
   - Completely independent from Firebase.

2. **Fallback - Firebase Cloud Functions (`functions/index.js`)**:
   - If the Edge Worker is unreachable or fails, the frontend falls back to Firebase `createContactTicket` (which generates ticket tracking number `CS-YYYYMMDD-XXXX`).
   - Cloud Functions uses **AWS SES SMTP primary** (`SMTP_USER`, `SMTP_PASS`) with **Resend API fallback**.

3. **Local Dev & Testing (`api/contact.ts`)**:
   - Vite development middleware handles `/api/contact` during `npm run dev` (thin wrapper delegating to `lib/contact-core.ts`).
   - Unit tests in `test/contact-api.test.mjs` run against the shared dispatch logic.

### Directory Structure & Files

- `workers/contact-worker/`: Cloudflare Worker source (`src/index.ts`) and configuration (`wrangler.jsonc`)
- `lib/contact-core.ts`: Shared contact validation, Double Opt-in HMAC flow, Clef-Flash advisory check, and `/chat` orchestration
- `lib/mailer.ts`: Shared AWS SES SMTP primary + Resend API fallback mailer
- `api/contact.ts`: Thin wrapper over `lib/contact-core.ts` (used by Vite dev middleware & Vercel/tests)
- `components/BottomConciergeDock.tsx`: Sticky bottom Q&A and slash-command dock (`/search`, `/rss`, `/form`, `/contact`, `/clear`)
- `components/ContactDialog.tsx`: Concierge chat & direct form modal with Double Opt-in submission receipt
- `lib/crm.ts`: Frontend CRM client (Worker primary -> Firebase fallback)
- `functions/index.js`: Firebase Cloud Functions backend with AWS SES SMTP primary & Resend fallback
- `firestore.rules`: Public announcement read access and admin-only CRM access
- `firebase.json` / `.firebaserc`: Firebase deployment configuration

---

## 🔐 環境變數與金鑰配置總覽 (Environment Variables & Secrets)

專案完整環境變數範本請參考 [.env.example](./.env.example)。以下為各服務所需變數整理：

### 1. 前端環境變數（Vite / 客戶端 `.env`）
以 `VITE_` 開頭的變數會於編譯時注入前端頁面（GitHub Actions 也需設定於 Repository Secrets）：

| 變數名稱 | 預設值 / 範例 | 說明 | 必填 |
| :--- | :--- | :--- | :--- |
| `VITE_TURNSTILE_SITE_KEY` | `your_turnstile_site_key_here` | Cloudflare Turnstile 網站金鑰（Sitekey） | 選填 |
| `VITE_FIREBASE_API_KEY` | `your_firebase_api_key_here` | Firebase Web App 公開 API 金鑰，供首頁公告與 Firebase Fallback 連線 | **是** |
| `VITE_CONTACT_API_URL` | `https://david888-contact-worker.raspy-salad-a4b7.workers.dev` | 自訂 Contact Worker 端點（選填） | 否 |

---

### 2. Cloudflare Worker 密鑰（主要發信與 Concierge 服務，設定於 Cloudflare Secrets）
在 `workers/contact-worker` 目錄下透過 `wrangler secret put` 設定：

```bash
cd workers/contact-worker
npx wrangler secret put CONFIRM_SECRET       # HMAC 確認連結簽章密鑰（必填）
npx wrangler secret put SMTP_USER            # AWS SES SMTP 使用者名稱（主發信）
npx wrangler secret put SMTP_PASS            # AWS SES SMTP 密碼（主發信）
npx wrangler secret put RESEND_API_KEY       # Resend API Key（備援發信）
npx wrangler secret put TURNSTILE_SECRET     # Cloudflare Turnstile Secret Key（選填）
npx wrangler secret put LLM_API_KEY          # OpenAI 相容 Gateway API Key（選填）
```

| 變數名稱 | 類型 | 範例 / 預設值 | 說明 |
| :--- | :--- | :--- | :--- |
| `CONFIRM_SECRET` | Secret | `your_random_confirm_secret_here` | Double Opt-in HMAC 簽章密鑰 |
| `SMTP_USER` / `SMTP_PASS` | Secret | `your_aws_ses_smtp_...` | AWS SES SMTP 認證資訊（主要發信） |
| `RESEND_API_KEY` | Secret | `your_resend_api_key_here` | Resend API 金鑰（備援發信） |
| `TURNSTILE_SECRET` | Secret | `your_turnstile_secret_key_here` | Cloudflare Turnstile 私密金鑰（設定後為 fail-closed） |
| `LLM_API_KEY` | Secret | `your_llm_api_key_here` | OpenAI 相容 LLM Gateway 金鑰（選填） |
| `ADMIN_EMAIL` | Variable | `104@david888.com, tbdavid2019@gmail.com` | 管理員通知收件信箱（於 wrangler.jsonc 設定） |
| `SMTP_HOST` / `SMTP_PORT` | Variable | `email-smtp.ap-northeast-1.amazonaws.com` / `587` | AWS SES SMTP 主機與連接埠 |
| `SMTP_FROM` / `RESEND_FROM` | Variable | `David's Concierge <contact@vip.david888.com>` | 寄件者顯示名稱與地址 |
| `CF_MODEL` / `LLM_BASE_URL` / `LLM_MODEL` | Variable | 詳見 `wrangler.jsonc` | Workers AI 與 LLM Gateway 模型設定 |
| `SITE_CONTEXT_URL` | Variable | `https://david888.com/site-context.json` | 問答檢索上下文來源 |

---

### 3. Firebase Cloud Functions 密鑰（備援寄信通道，Google Secret Manager）
若 Edge Worker 異常時，前端會自動降級走 Firebase Cloud Functions：

```bash
# 設定 AWS SES SMTP（優先）與 Resend / Turnstile
firebase functions:secrets:set SMTP_USER --project aicreate360-official-web-stg
firebase functions:secrets:set SMTP_PASS --project aicreate360-official-web-stg
firebase functions:secrets:set RESEND_API_KEY --project aicreate360-official-web-stg
firebase functions:secrets:set TURNSTILE_SECRET --project aicreate360-official-web-stg

# 部署
firebase deploy --only functions --project aicreate360-official-web-stg
```

| 變數名稱 | 預設值 / 範例 | 說明 | 必填 |
| :--- | :--- | :--- | :--- |
| `SMTP_USER` / `SMTP_PASS` | `your_aws_ses_smtp_...` | AWS SES SMTP 認證資訊（主要發信） | 建議 |
| `RESEND_API_KEY` | `your_resend_api_key_here` | Cloud Functions 備援發信密鑰 | 建議 |
| `TURNSTILE_SECRET` | `your_turnstile_secret_key_here` | Cloud Functions 人機驗證私鑰 | 選填 |
| `ADMIN_EMAIL` | `104@david888.com, tbdavid2019@gmail.com` | 管理員通知信箱（環境變數） | 否 |

---

Primary Edge Worker submissions use Double Opt-in email verification before notifying David; Firebase fallback creates a service number (`CS-YYYYMMDD-XXXX`) immediately. AWS SES SMTP (or Resend API fallback) handles all notifications.

## 🛠 Deployment

This project is ready for **Vercel** or **GitHub Pages**.

- **Vercel**: Simply import this repo and deploy.
- **GitHub Pages**: Configure `base` in `vite.config.ts` if deploying to a subpath.
