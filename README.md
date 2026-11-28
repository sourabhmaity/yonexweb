# Website Architecture & Phased Build Plan
## Yonex Engineering Services Private Limited

---

## 1. Company Profile & Brand Identity
* **Legal Entity:** Yonex Engineering Services Private Limited
* **Established:** 1995 (CIN: `U51505WB1995-PTC067925`) — 30+ Years of Engineering Excellence
* **Certifications & Registrations:**
  * **ISO 9001:2015 Certified**
  * **MSME Registration No.:** `WB10A0002263`
  * **GST No.:** `19AAACY0988J1ZR` | **PAN:** `AAACY0988J`
* **Registered Office:** 4, Abinash Sashmal Lane, Beliaghata, Kolkata – 700010, West Bengal, India
* **Contact Details:**
  * **Phone / Tele Fax:** +91-(033) 23730345
  * **Mobile:** +91 9433032580 / +91 9830260945 / +91 9433024847
  * **Email:** yonex1991@gmail.com
* **Brand Color Palette (Matched to Logo):**
  * **Primary Brand Red:** `#D31118` (Action buttons, active highlights, accents)
  * **Industrial Dark Slate:** `#0F172A` (Top utility bar, hero overlays, footer)
  * **Surface Neutral:** `#F8FAFC` & `#FFFFFF` (High-readability backgrounds for technical specification tables)

---

## 2. Recommended Technology Stack
Selected for ultra-fast loading on plant-site connections, zero runtime CSS overhead, and seamless future expansion into an internal CMS and employee portal.

| Layer | Technology | Rationale |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router) + TypeScript | Static/ISR rendering for instant public pages + built-in API routes for backend logic in one codebase. |
| **Styling** | Tailwind CSS + Lucide Icons | Lightweight utility CSS; renders dense specification tables and mega-menus cleanly. |
| **Database** | MongoDB Atlas | Flexible document schema ideal for varied industrial product specifications (e.g., dial sizes vs. specific gravity). |
| **Authentication** | Auth.js (NextAuth) | Encrypted HTTP-only session cookies with strict role separation (`ADMIN` vs. `EMPLOYEE`) and no public sign-up. |
| **Asset Storage** | Cloudinary | Automatic image optimization for product photos and PDF datasheet hosting. |
| **Hosting** | Vercel | Global CDN edge delivery and zero-downtime continuous deployment. |

---

## 3. Information Architecture & Navigation Menu
* **Home**
* **Products (2-Column Mega-Menu)**
  * **Column 1: Manufacturing Items**
    1. Pressure Gauges *(Bourdon Sensing, Receiver & Pneumatic, Weather/Water Proof, Diaphragm Sensing — Standard, Sealed, Differential, Glycerin Filled)*
    2. Compound Gauges
    3. Vacuum Gauges
    4. Temperature Gauges *(Mercury Actuated & Dial Thermometers — Rigid Stem & Capillary/Distance Type)*
    5. Level Gauges *(Tubular, Reflex, Magnetic Liquid Level Gauge Model-0001LG, Float Pulley Type)*
    6. Flow Switches & Level Switches *(Models 0002HF, 0003S, 0004V, 0005F — Horizontal, Vertical, Displacement)*
    7. Control Panels *(Customized MCC, Control & Relay, AMF, Junction Box, Control Desk, DC Control, Mimic, LDB with Transformer, PDB with ACB, Instrument Panels)*
    8. Temperature Sensors *(Metal Thermocouples K/J/N/T/E, Molten Aluminum & Zinc Thermocouples, Mineral Insulated Cables & RTDs, Connection Heads)*
    9. Flow Sensors *(Orifice Plate, Venturi, Flow Nozzle, Pitot Tube)*
    10. Industrial Hardware Fittings *(SS/MS/CS Connectors, Tees, Manifolds, Needle/Ball Valves, Unions, Condensate Pots, Syphons, Anchor Fasteners, Nipples)*
  * **Column 2: Trading Items**
    1. Pressure & Temperature Switches
    2. Pressure, Temperature, Level & Flow Transmitters *(HART & FF, DP Transmitters)*
    3. Ultrasonic & Radar Level Transmitters
    4. Valves *(Blow Off, Control, Butterfly, etc.)*
    5. Actuators with Positioners
    6. Cable Glands *(SS & Brass)*
    7. Digital Recorders & Recorders
    8. Annunciators
    9. Flow Meters & Purge Rotameters
    10. PID Controllers
    11. PLC & Spare Cards
    12. Digital Indicators & Molten Metal Temp. Indicators
    13. Drives
    14. Solenoid Valves (SOV)
    15. Air Filter Regulators
    16. Detectors (CO) & Converters (FF to Modbus) *(plus Analyzers, FLP JB/Hooter/Lamp, Relays, Muffle Furnaces, Lab Items, Measuring Tools & Tackles)*
* **Services / Activities**
  1. Manufacturing
  2. Trading & Marketing
  3. Design and Detail Engineering
  4. Erection, Commissioning & Calibration
  5. Turnkey Projects *(Field Instrumentation, Automation & Electricals)*
* **Industries We Cater To**
  * Aluminum, Fertilizer, Oil, Pharmaceutical, Brewery, Foundry, Paint, Steel, Cement, Glass, Paper, Sugar, Chemical, Mining, and Power.
* **Projects & Clients**
  1. Project References
  2. Ongoing Projects
  3. Client List
* **About Us**
  1. Company Profile
  2. Our Expertise
  3. Certifications *(ISO 9001:2015, MSME, Statutory Credentials)*
* **Contact Us**

---

## 4. Hidden Employee & Admin Portal Architecture
1. **Zero Public Exposure:** No "Login", "Admin", or "Employee Portal" links anywhere in the public header, footer, or sitemap.
2. **Search Engine Exclusion:** Disallowed in `robots.txt` (`/internal-access`, `/portal`, `/admin`) with `noindex, nofollow` meta headers.
3. **404 Stealth Middleware:** Unauthenticated requests to `/portal/*` or `/admin/*` return a standard **404 Not Found** page instead of redirecting to a login screen.
4. **Admin-Only Provisioning:** No self-registration. Only `ADMIN` users can create, suspend, or reset credentials for `EMPLOYEE` accounts.

---

## 5. Phased Implementation Roadmap
* **Phase 1: Public Corporate Website & Structured Product Catalog (Frontend + Typed Data Layer)**
  * Establish Next.js + Tailwind CSS foundation with Yonex Red (`#D31118`) and Industrial Slate (`#0F172A`) theme.
  * Build responsive sticky navigation with 2-column Product Mega-Menu, Homepage, Services, 15 Industries showcase, Projects & Clients templates, About/Certifications, and Contact page.
  * Populate structured technical specification tables directly from the company profile PDF so future CMS integration requires zero UI refactoring.
* **Phase 2: Database, Authentication & Stealth Portal Foundation**
  * Integrate MongoDB Atlas and Auth.js with role-based access control (`ADMIN` / `EMPLOYEE`), stealth middleware, and the hidden `/internal-access` login screen.
* **Phase 3: Admin CMS & Quote Management**
  * Build Admin CRUD dashboards to manage products, dynamic spec tables, Cloudinary image/datasheet uploads, project updates, and client *"Request a Quote"* inquiries.
* **Phase 4: Employee Portal Workspace (Continuous Evolution)**
  * Roll out internal tools incrementally: calibration certificate logs, field commissioning checklists, SOP/drawing repository, and internal announcements.

---