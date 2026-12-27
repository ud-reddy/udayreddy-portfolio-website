# Red Bull Runner

Here’s a **single Lovable command** with **everything filled in** from both your docs (resume + info doc), with a **Red Bull–inspired palette**, **subtle F1/telemetry accents**, a **lively “ASMR-smooth” interaction feel**, and **no placeholders**. Source info pulled from your documents  

```text
Create a complete, production-ready single-page portfolio website for a Data Analyst named “Uday Kiran Reddy Mule” with a sticky top navigation bar and smooth anchor scrolling. The site must be lively, interactive, and “ASMR-smooth” (calm, satisfying micro-interactions, silky transitions), while staying professional and recruiter-focused. It must include sections: Home, About, Skills, Experience, Education, Volunteering, Projects, Contact, plus a “Download CV” button in the top nav.

IMPORTANT BRANDING RULES
- Use an abstract colour palette inspired by Red Bull Racing (deep navy/midnight base + off-white text + controlled accents of racing red + very rare energy yellow). Do not use any real team logos, trademarks, or copyrighted imagery. Avoid literal motorsport visuals (no cars, flags, helmets). Keep the vibe “high-performance engineering + telemetry”, not fan art.
- Keep red usage under ~15% of the interface; yellow should be rare and minimal (tiny indicators only).

SITE BEHAVIOUR / INTERACTION (ASMR FEEL)
- Sticky translucent nav with subtle blur; becomes slightly more opaque on scroll.
- Smooth scrolling to anchors; active section highlighted with a thin red underline.
- Micro-animations must feel fast and controlled: small hover lift on cards, subtle border glow, gentle fade/slide section reveals (short duration, low movement distance).
- Add subtle “telemetry” accents: thin line dividers, tiny animated dots, grid overlays at very low opacity, and a minimal animated waveform/telemetry line under the hero (abstract).
- Keep everything performant and accessible: good contrast, keyboard navigation, reduced motion support.

STYLE TOKENS
- Background: deep midnight navy (#0B1020-like) with subtle gradient/texture.
- Surfaces/cards: slightly lighter navy/charcoal with carbon-fiber-like subtle noise.
- Text: off-white and soft grey.
- Accent 1 (CTA/active states): racing red.
- Accent 2 (tiny highlights only): energy yellow.
- Typography: modern sans-serif with crisp headings; readable body text; generous spacing; clean grid layout; rounded corners; subtle shadows.

TOP NAV (sticky)
Left: “Uday Reddy” (text mark)
Right links (exact order): Home, About, Skills, Experience, Education, Volunteering, Projects, Contact
Rightmost: a button “Download CV” (link to the CV PDF at /assets/UdayKiranReddyMule_CV.pdf or a working download route in Lovable).

PAGE STRUCTURE (Single Page Anchors)
Create the following sections with the exact IDs:

1) HOME (#home)
- Headline: “Uday Kiran Reddy Mule”
- Role line: “Data Analyst”
- Unique tagline (must be original and fitting): “Turning messy data into calm, decisive stories — fast, precise, and human.”
- Subheadline (2 lines max): “MSc Data Science & Analytics (University of Leeds). I build dashboards, analyses, and models that help teams see what matters and act with confidence.”
- CTAs: Primary “View Projects” (scroll to #projects), Secondary “Contact” (scroll to #contact)
- Add a subtle telemetry-style animated line under the hero (abstract), and a tiny stats strip with 3 badges:
  - “Power BI + SQL”
  - “Dashboards & storytelling”
  - “ML + EDA experience”

2) ABOUT (#about)
Write a concise, confident professional bio using the resume content:
- Paragraph 1 (3–4 lines): Postgraduate Data Science and Analytics student at University of Leeds with hands-on experience across machine learning, exploratory analysis, and real-world projects through internships. Comfortable translating complex data into clear insights for both technical and non-technical audiences.
- Paragraph 2 (2–3 lines): Leadership and communication strengthened as President of an undergraduate Literary Club and through coordinating events. Known for organised execution, calm problem-solving, and a performance-minded approach to analysis.
Add a small “Personal touch” line: “Inspired by high-performance engineering and clean telemetry—subtle, precise, and purpose-driven.”

3) SKILLS (#skills)
Display grouped skill cards (not a long list). Include these categories and items (cleanly, recruiter-friendly):
- Data Analysis: SQL, Excel (PivotTables, Lookups), EDA, data cleaning, validation, feature engineering
- Visualisation & BI: Power BI, Tableau, dashboard design, KPI tracking, storytelling with data
- Programming: Python (pandas, NumPy, scikit-learn), R, Jupyter/Colab, Git
- Statistics & ML: statistical modelling, regression/classification, evaluation (error analysis), basic NLP exposure
- Collaboration: Agile teamwork, documentation, stakeholder-friendly communication
Add subtle telemetry indicators (thin bars/dots) that are decorative but not misleading (avoid fake proficiency scores; use “Core / Working / Familiar” labels instead).

4) EXPERIENCE (#experience)
Use stacked cards or a clean timeline. Include these roles with polished impact bullets, keeping metrics realistic and professional (use “up to” / “~” where appropriate):

A) Data Science Intern — CAPABL., India (Oct 2022 – May 2025)
- Conducted EDA on multi-variable datasets; improved signal quality through cleaning, transformation, and feature analysis, reducing noise by ~25%.
- Built and evaluated regression/classification models; improved predictive performance through feature engineering and hyperparameter tuning (reported gains up to ~50% vs initial baselines depending on task).
- Communicated insights with clear visualisations (matplotlib/plotly) and concise summaries for mentors to support data-driven decisions.
- Collaborated in an agile-style environment across a large cohort, contributing to validation, documentation, and iterative improvements.

B) Machine Learning Intern — Codegnan, Vijayawada, India (Jun 2023 – Aug 2023)
- Designed a stock price prediction pipeline; strengthened forecasting reliability with feature engineering and model optimisation (improvements reported up to ~40% vs early iterations).
- Deployed predictions via a Flask API to enable real-time model access and integration into an application workflow.
- Performed preprocessing and EDA to identify correlations, trends, and noise patterns that informed model changes.

C) Data Science Intern — CodTech, Hyderabad, India (Jun 2024 – Oct 2024)
- Performed EDA on the Car Features & MSRP dataset; identified key relationships to guide feature selection.
- Cleaned, transformed, and engineered features from raw data, substantially improving dataset usability (reported improvements up to ~90% consistency/quality for downstream analysis).
- Built a Housing Price Prediction regression model with systematic evaluation and error analysis; presented findings with clear visualisations.

D) Business Intelligence Intern — Excelr IT Solutions (May 2024 – Jul 2024)
- Analysed 2023 F1 race pace dataset and built a Power BI dashboard comparing teams and drivers with clear, interpretable visuals.
- Designed insights for quick scanning: pace trends, comparative benchmarks, and performance narratives for non-technical viewers.

5) EDUCATION (#education)
Create two education cards:

- MSc Data Science and Analytics — University of Leeds, UK (Sep 2025 – Sep 2026)
  Include modules as clean chips/list:
  Data Science; Statistical Theory and Methods; Programming for Data Science; Business Analytics and Decision Science; Statistical Learning; Machine Learning in Practice; Deep Learning; Learning Skills through Case Studies

- BTech Computer Science and Engineering — JNTUK University (Dec 2021 – Jun 2025)
  Add: “First Class Distinction”
  Add a concise “Relevant coursework” list typical for CSE (keep accurate and general, not over-specific):
  Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, Software Engineering, OOP, Web Technologies, Discrete Mathematics, Probability & Statistics, Computer Architecture, AI/ML fundamentals.

Also include earlier schooling in a minimal “Earlier Education” accordion:
- Delhi Public School, Vijayawada — Senior Secondary (Jun 2019 – May 2021)
- Sri Chaitanya Techno School, Vijayawada — High School (Jun 2019)

6) VOLUNTEERING (#volunteering)
Show as clean cards:
- NSS (National Service Scheme) Volunteer (2021 – 2025)
  - Participated in community outreach and social initiatives; demonstrated responsibility and teamwork.
- IntoUniversity — Academic Support Volunteer (2025)
  - Supported learners in a group academic setting; contributed to confidence-building and study support.

7) PROJECTS (#projects)
Create a “Featured Project” plus a grid of additional projects. Each card must include: short description, tech stack chips, and buttons for GitHub/demo when available.

Featured Project:
- “F1 2023 Race Pace Dashboard (Power BI)”
  Description: Built an interactive Power BI dashboard analysing 2023 race pace to compare teams and drivers, highlight trend lines, and enable clear performance narratives.
  Tech: Power BI, DAX, data modelling, visual storytelling
  Buttons: “View Case Study” (internal modal/section), “GitHub” (if no link, omit GitHub button and use “Details” only)

Other Projects (use these with the provided GitHub links):
- “Polyglot Harmony — Multilingual Chatbot”
  GitHub: https://github.com/ud-reddy/Hack4Unity-Polyglot-Harmony-AI-Bot/blob/main/README.md
  Description: Multilingual conversational chatbot with language detection and translation pipeline to support cross-language communication.
  Tech: Python, NLP, transformers (high-level), GitHub collaboration

- “CheerJP 2025 — Retro Game Boy Web Console”
  GitHub: https://github.com/ud-reddy/CheerPJ-2025
  Description: A retro-style web console experience with a playful UI and interactive controls.
  Tech: Web stack (list as: JavaScript/TypeScript if present; otherwise “Web development”); GitHub

- “Stock Price Prediction (ML + API)”
  GitHub: https://github.com/ud-reddy/Stock-price-prediction-ML/blob/main/README.md
  Description: Stock forecasting pipeline with a deployed Flask API for serving predictions.
  Tech: Python, scikit-learn, Flask, pandas

- “House Price Prediction”
  Description: Regression modelling project with evaluation and error analysis; focus on clean feature engineering and interpretability.
  Tech: Python, regression, evaluation

- “Car Features & MSRP — EDA”
  Description: Exploratory analysis to uncover relationships between vehicle features and pricing; emphasis on cleaning and clear visual storytelling.
  Tech: Python, EDA, visualisation

Add a small note below project grid:
“More projects on GitHub: https://github.com/ud-reddy”

8) CONTACT (#contact)
Add a strong CTA headline: “Let’s build something clear and useful.”
Include:
- Email: m.uday147@gmail.com
- Phone: +44 75 8687 5396
- Location: Leeds, UK
- LinkedIn: https://www.linkedin.com/in/m-uday-kiran-reddy
- GitHub: https://github.com/ud-reddy
Include a minimal contact form (Name, Email, Message) with client-side validation and a pleasant “sent” micro-interaction (no backend required; show a success toast).

LEADERSHIP / EXTRAS (integrate tastefully)
In About or a small “Highlights” strip (between About and Skills), include 3 compact highlight chips:
- President — Nimra Literary Club
- Table Tennis Coordinator — Nimra College
- Inter-university Table Tennis Participant
Also include earlier leadership:
- Vikings House Captain (High School)

FOOTER
Minimal footer with quick links to each section and social icons. Add a small line: “Built for clarity. Tuned for performance.”

FINAL REQUIREMENTS
- The website must look polished, lively, and interactive while remaining professional.
- No placeholders anywhere; everything should be filled with the provided details.
- No copyrighted motorsport imagery or official logos; keep F1 influence abstract and minimal.
- Ensure mobile layout is excellent and nav collapses into a clean hamburger menu on small screens while preserving the same section order.
```

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://udayreddy-portfolio-website.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/95dd367f-0a61-4a9f-9f8a-3a74e89835b7).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
