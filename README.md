# Orbitron.ai - AI Copywriting Platform Clone

Orbitron.ai is a modern, high-performance web application designed as a clone of the Orbitron.ai landing page. It is built as an intelligent copywriting assistant platform, featuring rich interactive components, responsive design layouts, smooth animations, and premium aesthetics.

---

## 🚀 Key Features

*   **Responsive Sticky Navigation:** A sticky navbar with clean typography, glassmorphism blur effects, and mobile-friendly hamburger menu toggle.
*   **Dynamic Hero Section:** Implements smooth scroll reveal and subtle float animations on interactive badges ("Social Media", "Email", "Website", "Blog").
*   **"Why Orbitron?" Features Grid:** Clean desktop/mobile responsive grid layout showcasing core functionalities in rounded, soft-shadowed cards.
*   **Step-by-Step Zig-Zag Showcase:** A visually engaging alternate-row display describing the process of generating content.
*   **Interactive Pricing Plan:** Toggle between monthly and yearly plans with highlighted pricing tiers and features.
*   **Smooth Accordion FAQ:** Expandable/collapsible FAQ blocks with interactive rotate buttons.
*   **Interactive Testimonials:** A carousel layout showcasing client reviews with controls.
*   **Professional Footer:** Standard footer with social links, detailed directories, and newsletter signup block.

---

## 🛠️ Technology Stack

*   **Frontend Library:** [React](https://react.dev/) (v19)
*   **Build Tool & Dev Server:** [Vite](https://vite.dev/)
*   **Styling & Layout:** [Tailwind CSS](https://tailwindcss.com/)
*   **Animations:** [Framer Motion](https://www.framer.com/motion/)
*   **Icons:** [Lucide React](https://lucide.dev/)
*   **Typography:** [Inter Font](https://fonts.google.com/specimen/Inter)

---

## 📁 Project Structure

```text
Orbitron/
├── public/                 # Static assets (favicons, icons)
├── src/
│   ├── assets/             # Images, mockups, and local assets
│   ├── components/         # Reusable React UI Components
│   │   ├── Navbar.jsx      # Header & navigation menu
│   │   ├── Hero.jsx        # Landing hero banner with float badges
│   │   ├── LogoCloud.jsx   # Client logos ticker
│   │   ├── Features.jsx    # "Why Orbitron?" grid cards
│   │   ├── HowItWorks.jsx  # Zig-zag step layout
│   │   ├── DashboardPreview.jsx # High fidelity dashboard screenshot mockup
│   │   ├── Pricing.jsx     # Pricing tiers with month/year toggle
│   │   ├── Testimonials.jsx # User testimonials slider
│   │   ├── FAQ.jsx         # Accordion style FAQ questions
│   │   ├── CTA.jsx         # Final call-to-action block before footer
│   │   └── Footer.jsx      # Navigation links and newsletter form
│   ├── App.css             # Main stylesheet
│   ├── App.jsx             # App layout entry component assembling sections
│   ├── index.css           # Global CSS & Tailwind directives
│   └── main.jsx            # React root mount script
├── .gitignore              # Git ignored files & folders
├── .oxlintrc.json          # Oxlint static analysis config
├── index.html              # Main HTML entry document
├── package.json            # Scripts and dependencies configurations
├── postcss.config.js       # PostCSS plugins config (Autoprefixer, Tailwind)
├── tailwind.config.js      # Tailwind colors, spacing, and theme configuration
├── vite.config.js          # Vite plugins and server configuration
├── website_architecture.md # Development architecture & layout guidelines
└── README.md               # Project documentation (this file)
```

---

## 💻 Local Setup & Development

Ensure you have [Node.js](https://nodejs.org/) installed on your computer.

### 1. Install Dependencies
Run the following command at the root directory of the project to download all required modules:
```bash
npm install
```

### 2. Start Local Development Server
Launch the local dev server using:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to view the application in action.

### 3. Build for Production
To generate optimized production build files in the `dist` folder:
```bash
npm run build
```

---

## 🐙 Git Deployment

### 1. Initialize Local Git Repository
If you haven't initialized Git in your project folder, do so by running:
```bash
git init
```

### 2. Add files and Commit
Add all files (excluding files ignored by `.gitignore`) and make the initial commit:
```bash
git add .
git commit -m "chore: restructure folder layout, move frontend to root, and update README"
```

### 3. Push to Remote Repository
Link this repository to your remote Git hosting service (GitHub/GitLab) and push:
```bash
git remote add origin <your-repository-url>
git branch -M main
git push -u origin main
```
