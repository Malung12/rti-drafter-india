# RTI Drafter India

A **privacy-first, zero-dependency** application and First Appeal drafter for filing requests under India's **Right to Information Act, 2005**.

Everything runs **100% locally in your browser** — no backend, no analytics, no account required, and drafts are saved only in your browser's `localStorage`.

---

## Features

- **3 Statutory Filing Modes**
  - **RTI Application (Section 6(1))** — standard request to a CPIO/SPIO
  - **Urgent Life & Liberty Request (Proviso to Section 7(1))** — 48-hour response deadline
  - **First Appeal (Section 19(1))** — for deemed refusal (no reply in 30 days), incomplete/misleading reply, wrongful exemption, or excess fee
- **14 Curated Templates** — civic road works, passport delay, exam answer sheet copy, scholarship/DBT delay, ration card/PDS, PF/pension, police FIR/ATR, municipal building permission, government hospital medicine stock, appeals, and blank custom templates
- **Live Drafting Quality Checker**
  - Flags `"why"` / `"explain"` / `"justify"` phrasing that often gets rejected under **Section 2(f)**
  - Highlights third-party personal info keywords that may trigger **Section 8(1)(j)**
  - Tracks remaining `[square bracket]` placeholders
  - Live **500-word guideline counter** for Central RTI Rules, 2012 (Rule 3)
- **BPL Fee Exemption Support** — automatically swaps fee clause for the **proviso to Section 7(5)** exemption note
- **Inspection of Records Toggle** — optionally add a **Section 2(j)(i)** record inspection request
- **Deadline Calculator & Filing Checklist** — computes 48-hour, 5-day transfer (Sec. 6(3)), 30-day reply (Sec. 7(1)), 40-day third-party (Sec. 11), and First Appeal windows
- **Print-Ready A4 Preview & Exports** — print/save as PDF directly from browser, copy plain text (ready for `rtionline.gov.in`), or download `.txt` / `.md`
- **Optional Zero-Dependency Python CLI** (`scripts/draft_rti.py`) for generating drafts from JSON

---

## Quick Start

### Option 1: Open directly in your browser (no build step)

Clone the repository and open `index.html` in any modern browser:

```bash
git clone https://github.com/<your-username>/rti-drafter-india.git
cd rti-drafter-india
```

Double-click `index.html` (or serve it locally with any static server).

### Option 2: Deploy on GitHub Pages

This repo includes `.github/workflows/pages.yml`. After pushing to GitHub:

1. Open **Settings → Pages** in your repository.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` — your static app will deploy automatically.

### Option 3: Use the Python CLI helper

Requires Python 3.9+ (standard library only, no `pip install` needed):

```bash
python scripts/draft_rti.py examples/sample-civic-road-rti.json
python scripts/draft_rti.py examples/sample-civic-road-rti.json -o my-rti.txt
python scripts/draft_rti.py examples/sample-civic-road-rti.json --format md -o my-rti.md
```

---

## Project Structure

```text
rti-drafter-india/
├── index.html                        # Main web app UI
├── styles.css                        # Responsive editorial UI + A4 print stylesheet
├── templates.js                      # Curated RTI & First Appeal templates
├── app.js                            # State, linter, timeline calculator, exports
├── scripts/
│   └── draft_rti.py                  # Optional zero-dependency CLI generator
├── examples/
│   └── sample-civic-road-rti.json    # Sample JSON config for the CLI
├── docs/
│   └── RTI_GUIDE.md                  # Concise RTI Act, 2005 reference guide
├── .github/workflows/
│   └── pages.yml                     # GitHub Pages auto-deploy workflow
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

---

## Legal Disclaimer

This project provides draft letter templates and general statutory references for educational and civic-assistance purposes only. It does **not** constitute legal advice. Fees, payment instruments, accepted languages, and online portals vary across Central and State governments — please verify the current rules for your target public authority before filing.

---

## License

[MIT](LICENSE)
