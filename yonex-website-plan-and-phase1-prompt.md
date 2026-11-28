## 6. Copy-Paste Phase 1 Prompt for Antigravity IDE

```text
Act as an expert Full-Stack Web Developer and UI/UX Designer. Build Phase 1 of a lightweight, ultra-fast, high-trust corporate B2B website for "YONEX ENGINEERING SERVICES PRIVATE LIMITED", an established Electrical, Instrumentation, and Turnkey Automation contractor and manufacturer based in Kolkata, India (operating since 1995, ISO 9001:2015 Certified).

### 1. TECH STACK & ARCHITECTURE (PHASE 1)
- Framework: Next.js (App Router) with TypeScript
- Styling: Tailwind CSS + Lucide React icons
- Data Layer: Store all products, technical specifications, services, industries, and company info in clean, strongly-typed TypeScript data modules (`src/data/products.ts`, `src/data/company.ts`) structured as JSON-ready schemas so they can seamlessly migrate to MongoDB in Phase 2.
- SEO & Stealth Prep: Include a `public/robots.txt` that disallows `/internal-access`, `/admin`, and `/portal`.

### 2. BRANDING & COLOR THEME (MATCHED TO YONEX LOGO)
- Logo: Use `/public/logo.png` in the header and footer (create a clean SVG fallback component displaying the red oval emblem with "YONEX ENGINEERING" text if `/public/logo.png` is missing).
- Color Palette:
  - Primary Brand Red: `#D31118` (Primary CTAs, active tabs, borders, highlights)
  - Primary Dark Hover: `#A80D13`
  - Industrial Dark Slate: `#0F172A` (Top utility bar, hero overlays, footer)
  - Secondary Slate: `#1E293B` (Dark cards and section headers)
  - Clean Page Background: `#F8FAFC` and `#FFFFFF` (High contrast for technical spec tables)

### 3. STICKY NAVIGATION BAR & MEGA-MENU
- **Top Utility Bar (`#0F172A`):** Display `ISO 9001:2015 Certified | Since 1995`, Phone `+91 (033) 23730345`, Email `yonex1991@gmail.com`, and a red "Request a Quote" CTA button. (Do NOT include any Employee or Admin login links anywhere on the site).
- **Main Sticky Navbar:**
  - **Home**
  - **Products** (Interactive 2-column Mega-Menu):
    - *Column 1: Manufacturing Items*
      1. Pressure Gauges
      2. Compound Gauges
      3. Vacuum Gauges
      4. Temperature Gauges
      5. Level Gauges
      6. Flow Switches & Level Switches
      7. Control Panels
      8. Temperature Sensors
      9. Flow Sensors
      10. Industrial Hardware Fittings
    - *Column 2: Trading Items*
      1. Pressure & Temperature Switches
      2. Pressure, Temperature, Level & Flow Transmitters
      3. Ultrasonic & Radar Level Transmitters
      4. Valves
      5. Actuators with Positioners
      6. Cable Glands
      7. Digital Recorders
      8. Annunciators
      9. Flow Meters
      10. PID Controllers
      11. PLC & Spare Cards
      12. Digital Indicators
      13. Drives
      14. Solenoid Valves (SOV)
      15. Air Filter Regulators
      16. Detectors and Converters
  - **Services/Activities** (Dropdown):
    1. Manufacturing
    2. Trading & Marketing
    3. Design and Detail Engineering
    4. Erection, Commissioning & Calibration
    5. Turnkey Projects
  - **Industries We Cater To**
  - **Projects & Clients** (Dropdown):
    1. Project References
    2. Ongoing Projects
    3. Client List
  - **About Us** (Dropdown):
    1. Company Profile
    2. Our Expertise
    3. Certifications
  - **Contact Us**

### 4. HOMEPAGE SECTIONS (HIGH-TRUST INDUSTRIAL LAYOUT)
1. **Hero Banner / Carousel:**
   - 3 clean slides with industrial gradient overlays and crisp typography:
     - Slide 1: *"Precision Process Instrumentation & Custom Control Panels"*
     - Slide 2: *"End-to-End Erection, Commissioning & Calibration Experts Since 1995"*
     - Slide 3: *"Turnkey Field Instrumentation, Automation & Electrical Solutions"*
   - Dual CTAs: "Explore Product Catalog" (Red `#D31118`) and "Request a Quote" (Outline White).
2. **Credibility & Legacy Bar:**
   - Highlight: `30+ Years Legacy (Est. 1995)` | `ISO 9001:2015 Certified` | `26+ Product Lines` | `15+ Core Process Industries`.
3. **Who We Are & Why Yonex (Split Section):**
   - Summarize Yonex's core strength: dedicated teams for C&I and electrical erection, commissioning, maintenance, and calibration—guiding clients from hardware analysis to field installation for optimum value.
4. **Two Core Divisions Showcase (2-Column Cards):**
   - **In-House Manufacturing:** Custom gauges, thermometers, magnetic level gauges, float switches, thermocouples/RTDs, flow elements, MCC/PLC/instrument panels, and SS/MS/CS fittings.
   - **Authorized Trading & Automation:** HART/FF transmitters, ultrasonic/radar level transmitters, control/butterfly valves, actuators, PLCs, drives, PID controllers, recorders, and gas detectors.
5. **Featured Manufactured Products (With Real Spec Previews):**
   - Display cards with key technical highlights for:
     - *Bourdon & Diaphragm Pressure Gauges* (Dial: 75–300 mm, Range: up to 500 Kg/cm², Accuracy: ±1% / ±2% span)
     - *Mercury & Dial Thermometers* (Range: -18°C to 650°C, Rigid & Capillary types)
     - *Magnetic Liquid Level Gauge (Model-0001LG)* (Range: up to 3000 mm, Max Pressure: 60 kg/cm², Temp: up to 200°C)
     - *Float & Displacement Level Switches (Models 0002HF, 0003S, 0004V, 0005F)* (Reed switch, Flameproof/Weatherproof Cast Al enclosure)
     - *Metal & Molten Metal Thermocouples / MI RTDs* (Types K, J, N, T, E, R, S, B; Range: -200°C to +2300°C)
     - *Custom Control Panels* (MCC, Control & Relay, AMF, Mimic, Instrument, PLC, PDB with 1000A ACB)
     - *Primary Flow Sensors* (Orifice Plate, Venturi, Flow Nozzle, Pitot Tube)
     - *SS/MS/CS Hardware Fittings* (Manifolds, Condensate Pots, Needle/Ball Valves, Syphons, Unions)
6. **5 Core Services / Activities Grid:**
   - Manufacturing, Trading & Marketing, Design & Detail Engineering, Erection/Commissioning & Calibration, Turnkey Projects.
7. **15 Industries We Cater To (Clean Icon Grid):**
   - Aluminum, Fertilizer, Oil, Pharmaceutical, Brewery, Foundry, Paint, Steel, Cement, Glass, Paper, Sugar, Chemical, Mining, Power.
8. **Footer (`#0F172A`):**
   - Address: `4, Abinash Sashmal Lane, Beliaghata, Kolkata – 700010, West Bengal, India`
   - Phones: `+91 (033) 23730345` | Mob: `+91 9433032580, 9830260945, 9433024847`
   - Email: `yonex1991@gmail.com`
   - Statutory Badges: `ISO 9001:2015 Certified | CIN: U51505WB1995-PTC067925 | MSME: WB10A0002263`

### 5. INNER PAGES & INTERACTIVE QUOTE DRAWER
- **`/products` & `/products/[slug]`:** Filter by *Manufacturing* vs. *Trading*, live search bar, structured technical specification tables populated with the specs above, sub-variant lists (e.g., all 12+ control panel types, all 4 level switch models), and a "Request Technical Datasheet / Quote" button.
- **Interactive "Request a Quote" Modal/Drawer:** Pre-fills the selected product name when triggered from a product page, collects Company Name, Contact Person, Phone, Email, Quantity/Specs, and shows a clean confirmation state.
- **Complete Sub-Pages:** Build clean, functional pages for `/services`, `/industries`, `/projects` (filterable tabs for Ongoing Projects vs. Project References + Client List), `/about` (Company Profile, Expertise, ISO/MSME Certifications), and `/contact` (Inquiry form + Kolkata location details).

Start by configuring the Tailwind theme colors, typography, and `src/data/` files with all exact specifications, then build the sticky mega-menu layout, homepage, product catalog pages, and quote modal.
```
