# Orbitron.ai Clone - Website Architecture & Development Plan

## 1. Core Technology Stack (Konsi Language & Libraries Use Karni Hain)
- **Framework/Library:** React.js (ya Next.js agar SEO zaroori hai). React component-based approach ke liye best hai kyunki UI mein kafi repetitive elements hain (like cards, buttons aur mockups).
- **Styling:** Tailwind CSS. Modern, sleek aur exact same design achieve karne ke liye Tailwind best aur fast hai. Iski utility classes se custom margins, colors aur responsiveness bohat easily control ho jayegi.
- **Animations:** Framer Motion. Framer Motion React ke sath bohat smooth chalta hai. Isse hum scroll animations, fade-ins, aur floating effects banayenge.
- **Icons:** React Icons (Lucide-react ya Heroicons) for checkmarks, arrows, social media icons, and dropdown carets.
- **Fonts:** 'Inter' ya 'Plus Jakarta Sans' (Google Fonts). Design bohat clean, modern aur sans-serif typography demand karta hai.

## 2. Animations & Scroll Effects (Konsi Animations Lagani Hain)
- **Initial Page Load:** Hero section ka text aur buttons niche se upar smooth fade-in honge (`fade-in-up`).
- **Floating Effect:** Hero section mein jo "Social Media", "Email", "Website", "Blog" ke badges (pills) hain, un par continuous subtle floating animation (up and down translate-y) lagegi taake wo dynamic lagen.
- **Scroll Reveal (On-Scroll Animations):** Jaise jaise user neechay scroll karega, har naya section (Features, How it works, Pricing) opacity 0 se 1 aur thora Y-axis mein translation ke sath appear hoga. Iske liye Intersection Observer ya Framer Motion ka `whileInView` use karenge.
- **Hover Effects:**
  - Buttons par hover karne se background color slightly dark hoga aur minor scale-up (scale: 1.05) effect ayega.
  - Pricing aur Features cards par hover karne se shadow enhance hogi (drop-shadow-xl) aur card slightly upar (translate-y-[-5px]) move hoga.
- **Interactive Animations:**
  - **FAQ Section:** Accordion open/close hone par smooth height transition aur plus `+` icon ka rotate ya cross `x` mein change hona.
  - **Testimonial Section:** Slider smooth slide (X-axis transition) ke sath work karega jab arrows par click hoga.

## 3. Section-by-Section Style, Text Design & Placement (Exact Same Layout)

### A. Navbar
- **Placement:** Top par sticky, white background (slight blur / glassmorphism agar zaroorat hui).
- **Layout:** Flexbox (`justify-between` and `items-center`). 
  - Left: Logo aur brand name.
  - Center: Navigation Links (How it Works, Pricing, Learn, FAQ).
  - Right: "Sign In" (text link) aur "Start for Free" (outlined blue button).
- **Text Design:** Small font size (`text-sm`), medium weight, dark gray text color (`text-gray-600`), active link black.

### B. Hero Section
- **Placement:** Centered aligned content with spacing top and bottom.
- **Layout:** 
  - Text top par, uske neeche ek subtitle, phir Call to Action (CTA) buttons.
  - Background/Sides pe floating badges ("Social Media", "Email", etc.) connecting lines ke sath hain.
- **Text Design:** Heading "The fastest way to write copy for your content" mein "content" word blue color se highlighted hai. Main heading ka font size bada (`text-5xl` to `text-6xl`), bold aur black hoga. Subtitle light gray (`text-gray-500`) aur medium size.
- **Buttons:** Main button solid blue (`bg-blue-500` or similar), secondary button plain with a play icon for "Watch Video".

### C. Logo Cloud (Trusted By)
- **Placement:** Hero section ke fauran baad simple flex container mein (`justify-center gap-8`).
- **Design:** Logos grayscale color mein honge aur inki opacity thori kam hogi (`opacity-60`).

### D. "Why Orbitron?" Section
- **Placement:** CSS Grid layout (2 columns on Desktop, 1 on Mobile, `grid-cols-2`).
- **Layout:**
  - Left column: Ek bada card with a UI mockup image aur bottom pe text "Intelligent writing assistant".
  - Right column: Ek bada "Multilingual" card upar, aur uske neeche 2 chhote cards ("70% Efficient" aur "4.8 Rating") ek row mein.
- **Design:** Cards ka background off-white / very light gray (`#F9FAFB`), deep rounded corners (`rounded-3xl`), borderless, aur soft shadow.

### E. "How it works" Section
- **Placement:** Zig-zag layout. Alternate rows (Row 1: Image Left / Text Right, Row 2: Text Left / Image Right).
- **Design:** Har row mein flexbox use hoga. Images high-quality UI mockups hain rounded boxes ke andar. Text column mein ek clear heading (e.g., "Select a writing tool") aur uske neeche light gray description. Heading bold hogi aur spacing generous hogi.

### F. "Generate copy quickly and easily" Section
- **Placement:** Flex container. Top par text left-aligned, aur uske baad ek large centered UI dashboard image.
- **Design:** Heading badi aur clean, uske neeche ek blue primary button "Install Plugin". Dashboard mockup image shadow ke sath prominent hogi aur screen ka bada hissa cover karegi.

### G. Pricing Section
- **Placement:** Flex or Grid with 3 columns (`grid-cols-3`).
- **Design:** 
  - Top par Monthly/Yearly toggle switch.
  - Teen cards: Starter, Growth, Pro. Growth card center mein hai aur usko thora highlight kiya gaya hai (blue button and extra styling).
  - Text: Large bold price font (e.g., `$15/mo`), list of features with tiny blue checkmarks.
  - Button har card ke bottom pe (`w-full` class ke sath).

### H. Testimonials ("What people are saying")
- **Placement:** 2 main sections. Left par image (professional woman holding tablet), Right par quotation box.
- **Design:** Background mein ek large light-gray rounded shape hai. Right side par blue color mein inverted commas ka icon, phir prominent quote text, aur author name (Lisa Monica). Neeche right side pe slider navigation arrows (Left/Right circular buttons, right wala blue `bg-blue-500`).

### I. FAQ Section
- **Placement:** Centered narrow container (`max-w-3xl`) ek light gray rounded background box ke andar.
- **Design:** Accordion style. Har question ke right side par ek blue `+` icon hai. Questions ka text medium weight aur dark hai. Padding aur spacing open aur clean hai.

### J. Bottom CTA & Footer
- **Bottom CTA:** Ek simple row. Badi bold heading "Brainstorm. write. deliver." left pe aur right pe "Get Started It's Free" blue button. Top aur bottom pe subtle light borders.
- **Footer Placement:** Grid with 4-5 columns.
  - Column 1: Logo aur short description, social media icons (blue square rounded background).
  - Column 2 & 3: Links (Orbitron, Info).
  - Column 4: Newsletter Subscribe section (email input with blue subscribe button).
- **Design:** Text chota (`text-sm`) aur gray hoga. Bottom row pe copyright aur legal links (Privacy Policy, Terms of Service) honge flex with `justify-between`.

## 4. Mobile & Tablet Responsiveness (Responsive Design)
Tailwind CSS ki wajah se hum completely Mobile-First approach use karenge taake har device par layout perfect rahe:

- **Grid aur Layout Adjustments:**
  - **Mobile:** Jo sections Desktop par 2 ya 3 columns mein hain (jaise *Why Orbitron?*, *Pricing*, *Footer*), wo Mobile par 1 column (`grid-cols-1` ya `flex-col`) ho jayenge.
  - **Tablet:** Tablet screen (`md:` breakpoint) par hum inko 2 columns (`md:grid-cols-2`) mein adjust kar lenge taake space ka acha use ho.
- **Navbar / Hamburger Menu:** Mobile aur Tablet view mein navigation links hide ho jayenge aur ek Hamburger icon (☰) display hoga. Is par click karne se ek smooth slide-out ya dropdown menu open hoga jismein links honge.
- **Font Sizing:** Typography completely responsive hogi. Example: Desktop par Hero heading ka size `text-5xl` ya `text-6xl` hoga, jabke Mobile par isko shrink karke `text-3xl` ya `text-4xl` kiya jayega taake screen ke bahar na nikle.
- **Spacing (Padding & Margins):** Mobile view mein side paddings ko reduce kar denge (e.g., `px-4` ya `px-6`) taake content achay se fit ho, aur Desktop pe yeh `px-12` ya us se zyada hongi.
- **Images aur Mockups:** Tamam UI mockups aur images par `w-full h-auto` ki class lagegi taake wo har screen size ke mutabiq shrink/grow karein aur unka aspect ratio kharab na ho.

---
**Next Steps (Jab Execute Karna Ho):**
1. `npx create-next-app@latest ./` (React/Next.js setup).
2. Tailwind CSS install.
3. Assets (Mockup images, logos) jama karna.
4. Colors aur Fonts ko Tailwind ki `tailwind.config.js` mein define karna (`theme.colors.primary_blue`, etc.).
5. Components banana (Navbar, Hero, FeatureCard, Footer).
6. Framer Motion add karke animations activate karna.
