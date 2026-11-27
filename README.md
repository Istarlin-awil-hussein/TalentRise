# TalentBridge – Unlocking Displaced Talent

**Tagline:** *From Skills to Opportunities. From Potential to Progress.*  
**Brand Message:** *Your Skills Deserve Recognition. Your Future Deserves Opportunity.*

---

## 1. Project Overview
TalentBridge is a full-featured digital employment, credential readiness, and career development platform built for skilled refugees and displaced professionals. Designed for both immediate demonstration (via self-contained browser persistence) and hosted cloud persistence (via Supabase + Netlify Functions), it enables professionals to showcase qualifications, navigate legal/financial onboarding, match with opportunities, connect with mentors, and receive structured AI career coaching.

## 2. Problem Statement
Millions of displaced professionals hold university degrees, technical certifications, and years of specialized work experience. Yet systemic employment barriers frequently prevent them from re-entering their professions:
- Unrecognized or unmapped international academic and professional qualifications
- Limited clarity around host-country work authorization, employment contracts, invoicing, and banking
- Loss of local professional networks and host-country work references

## 3. Proposed Solution
TalentBridge addresses these structural barriers in a unified, privacy-respecting web platform—without ever requesting refugee identification numbers or sensitive identity documents—combining skills-first opportunity matching, credential readiness tracking, country-specific financial/contract guides, mentorship matching, and a server-proxied Gemini AI Career Assistant.

## 4. Target Users
- **Job Seekers:** Displaced professionals across Software, IT, Data, Finance, Healthcare Administration, Education, Humanitarian Work, and Business Operations.
- **Employers:** Inclusive hiring teams seeking skills-first evaluation and structured onboarding.
- **Mentors:** Industry specialists volunteering portfolio reviews, mock interviews, and local market insights.
- **Administrators:** Program coordinators managing listings, resources, mentorship queues, and impact analytics.

## 5. Three Hackathon Tracks
Aligned with **"Unlocking Displaced Talent: Pathways for Skilled Refugees"**:
- **Track 1 – Credential Recognition & Skills Validation:** Structured degree, certification, language, and experience inventory; explicit separation between self-declared qualifications and external official verification; interactive Credential Readiness Checklist; ENIC-NARIC / Anabin / bridging pathway guides.
- **Track 2 – Legal, Regulatory & Financial Access:** Country-specific educational guides (Germany, UK, Canada, Netherlands, Sweden, Remote / International) covering contracts, payroll/invoicing, banking access, and interactive readiness checklists.
- **Track 3 – Local Experience & Professional Networks:** Transparent skills-matched job marketplace, demonstration mentor directory, peer networking circles, and an AI Career Assistant.

## 6. Main Features
- Responsive public landing page and hackathon About presentation
- Dual-mode registration and authentication (`Job seeker`, `Employer`, `Mentor`) with form validation and password visibility toggle
- Personalized User Dashboard with profile completion progress, skill visualizations, recommended jobs, saved jobs, and application status tracker
- Skills & Credentials workspace with self-declared qualification tracking and readiness checklist
- Job Opportunities marketplace across 11 categories with multi-filter search and deterministic skills-matching algorithm
- Legal & Financial Work Readiness module with country selector and interactive checklists
- Mentorship directory, request tracking, and networking discussion circles
- Learning & Resource Centre covering 10 career development categories
- Server-proxied Google Gemini AI Career Assistant with profile-aware Demonstration Mode fallback
- Role-protected Administration Dashboard with analytics charts and full CRUD controls

## 7. SDG Alignment
- **SDG 4 – Quality Education:** Bridging-course guidance and 10-category career learning library.
- **SDG 8 – Decent Work and Economic Growth:** Skills-based job matching and fair contract readiness.
- **SDG 10 – Reduced Inequalities:** Transparent competency matching over opaque degree-title bias.
- **SDG 16 – Peace, Justice and Strong Institutions:** Regulatory literacy, banking access awareness, and privacy-by-design data handling.
- **SDG 17 – Partnerships for the Goals:** Shared ecosystem uniting employers, mentors, NGOs, and training providers.

## 8. Technology Stack
- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, React Router (`react-router-dom`), Lucide React icons
- **Backend / Serverless:** Netlify Functions (`netlify/functions/gemini.js`) using Node.js 20 built-in `fetch`
- **AI:** Google Gemini API (`gemini-4-hydrogen`) proxied strictly server-side
- **Persistence:** Self-contained `localStorage` Demo Mode + optional Supabase PostgreSQL & Auth (`@supabase/supabase-js`)
- **Hosting:** Netlify static build (`dist/`) + serverless functions

## 9. Project Architecture
```text
src/
  components/    # ResilientImage, ProtectedRoute
  context/       # AppProvider & AuthContext
  data/          # Demonstration seed datasets, country guides, resource library
  layouts/       # MainLayout (header, mobile drawer, footer)
  lib/           # Optional Supabase client initialization
  pages/         # Home, About, Opportunities, SkillsCredentials, WorkReadiness,
                 # Mentorship, Resources, AiAssistant, Dashboard, Admin, Login, Register
  services/      # Modular dataService abstracting localStorage & Supabase
  types/         # TypeScript domain interfaces
  utils/         # Skills matching algorithm, profile completion, URL sanitization
netlify/
  functions/
    gemini.js    # Server-side Gemini API proxy
supabase/
  schema.sql     # Complete PostgreSQL schema & Row Level Security policies
```

## 10. Local Installation
1. Ensure Node.js 20 or later and npm are installed.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```

## 11. npm Commands
- `npm run dev` — Starts the Vite development server on port 3000
- `npm run build` — Builds the production static bundle in `dist/`
- `npm run preview` — Previews the built `dist/` bundle locally
- `npm run lint` — Runs TypeScript type-checking (`tsc --noEmit`)

## 12. Supabase Setup
1. Create a new project in [Supabase](https://supabase.com/).
2. Open the SQL Editor and run the complete contents of `supabase/schema.sql`.
3. Copy your project **URL** and **anon public key** into `.env` (or Netlify environment variables) as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Row Level Security (RLS) policies restrict users to reading/modifying only their own profiles, skills, education, experience, saved jobs, applications, and mentorship requests.

## 13. Gemini API Setup
1. Generate a Gemini API key in Google AI Studio.
2. Set `GEMINI_API_KEY` as a **server-side environment variable** in Netlify (never prefix it with `VITE_`).
3. Requests from `/ai-assistant` are posted to `/.netlify/functions/gemini`, which reads `process.env.GEMINI_API_KEY` securely on the server.

## 14. Netlify Deployment
1. Push this repository to GitHub.
2. Import the repository in Netlify.
3. Netlify reads `netlify.toml` automatically:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Functions directory: `netlify/functions`
   - Node version: `20`
   - SPA fallback redirect (`/* -> /index.html`) for direct React Router deep links
4. Add environment variables in **Site configuration -> Environment variables**.

## 15. Environment Variables
See `.env.example`:
- `VITE_SUPABASE_URL=` (optional public Supabase URL)
- `VITE_SUPABASE_ANON_KEY=` (optional public Supabase anon key)
- `GEMINI_API_KEY=` (server-side only; never use `VITE_`)

## 16. Demo Mode
When Supabase or Gemini credentials are not configured:
- All profile, skill, credential, readiness, application, saved job, mentorship, and admin changes persist locally in your browser's `localStorage`.
- Demo Mode data is browser-local and not shared across devices; it is clearly labelled and does not claim server-side security.
- Quick-login demonstration personas (Job Seeker, Employer, Mentor, and Demo Admin) are available on the Login page.
- The AI Career Assistant switches smoothly to **AI Demonstration Mode** using your active profile context.

## 17. Future Improvements
- Multilingual UI localization (Arabic, Ukrainian, Dari, Spanish, French, German)
- Verified institutional OAuth / webhook integrations with ENIC-NARIC & UNESCO Qualifications Passport portals
- Employer applicant-review workspace with interview calendar scheduling
- Automated CV PDF export from Skills & Credentials profile data
