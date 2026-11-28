export interface ContactPhone {
  label: string;
  number: string;
  href: string;
}

export interface CertificationRecord {
  id: string;
  name: string;
  code: string;
  issuerOrScope: string;
  description: string;
  highlight: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  capabilities: string[];
  deliverables: string[];
  iconName: string;
}

export interface IndustryItem {
  id: string;
  slug: string;
  name: string;
  shortDesc: string;
  applications: string[];
  typicalInstruments: string[];
  iconName: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  sector: string;
  clientType: string;
  location: string;
  status: "completed" | "ongoing";
  year: string;
  scope: string[];
  summary: string;
}

export interface ClientSectorItem {
  id: string;
  sector: string;
  representativeEntities: string[];
  engagementScope: string;
}

export interface HeroSlide {
  id: string;
  badge: string;
  headline: string;
  subheadline: string;
  highlightMetric: string;
  imageOverlayLabel: string;
}

export const COMPANY_INFO = {
  legalName: "YONEX ENGINEERING SERVICES PRIVATE LIMITED",
  shortName: "Yonex Engineering Services Pvt. Ltd.",
  tagline: "Precision Electrical, Instrumentation & Turnkey Automation Solutions",
  establishedYear: 1995,
  yearsOfExperience: "30+",
  isoCertification: "ISO 9001:2015 Certified",
  cin: "U51505WB1995-PTC067925",
  msme: "WB10A0002263",
  gst: "19AAACY0988J1ZR",
  pan: "AAACY0988J",
  address: {
    line1: "4, Abinash Sashmal Lane, Beliaghata",
    city: "Kolkata",
    pin: "700010",
    state: "West Bengal",
    country: "India",
    full: "4, Abinash Sashmal Lane, Beliaghata, Kolkata – 700010, West Bengal, India",
  },
  contact: {
    phone: "+91 (033) 23730345",
    phoneHref: "tel:+913323730345",
    mobiles: [
      { label: "Sales & Engineering", number: "+91 9433032580", href: "tel:+919433032580" },
      { label: "Projects & Turnkey", number: "+91 9830260945", href: "tel:+919830260945" },
      { label: "Calibration & Service", number: "+91 9433024847", href: "tel:+919433024847" },
    ] satisfies ContactPhone[],
    email: "yonex1991@gmail.com",
    emailHref: "mailto:yonex1991@gmail.com",
    businessHours: "Monday – Saturday: 9:30 AM – 6:30 PM IST",
  },
  credibilityMetrics: [
    { label: "Years Legacy (Est. 1995)", value: "30+" },
    { label: "Quality Management", value: "ISO 9001:2015" },
    { label: "Product Lines", value: "26+" },
    { label: "Core Process Industries", value: "15+" },
  ],
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    badge: "ISO 9001:2015 Certified Manufacturer • Kolkata",
    headline: "Precision Process Instrumentation & Custom Control Panels",
    subheadline:
      "In-house engineering and manufacturing of Bourdon & diaphragm pressure gauges, magnetic level gauges, thermocouples, primary flow sensors, and custom MCC/PLC panels.",
    highlightMetric: "Dial 75–300 mm • Up to 500 Kg/cm² • 1000A ACB Panels",
    imageOverlayLabel: "Manufacturing & Panel Fabrication Division",
  },
  {
    id: "slide-2",
    badge: "Serving Core Process Plants Since 1995",
    headline: "End-to-End Erection, Commissioning & Calibration Experts Since 1995",
    subheadline:
      "Dedicated Control & Instrumentation (C&I) and electrical field teams guiding clients from hardware selection and loop checking to NABL-traceable calibration.",
    highlightMetric: "30+ Years Field Experience • Dedicated C&I Engineering Teams",
    imageOverlayLabel: "Field Commissioning & Calibration",
  },
  {
    id: "slide-3",
    badge: "Single-Source Industrial Partner",
    headline: "Turnkey Field Instrumentation, Automation & Electrical Solutions",
    subheadline:
      "Complete execution combining custom manufactured sensors, authorized HART/Fieldbus transmitters, control valves, PLCs, drives, and turnkey plant automation.",
    highlightMetric: "26+ Product Lines • 15+ Process Industries Across India",
    imageOverlayLabel: "Turnkey Automation & Trading Solutions",
  },
];

export const CERTIFICATIONS: CertificationRecord[] = [
  {
    id: "cert-iso",
    name: "ISO 9001:2015 Quality Management System",
    code: "ISO 9001:2015",
    issuerOrScope: "Manufacturing, Trading, Engineering & Turnkey C&I Services",
    description:
      "Audited quality management processes governing raw material inspection, gauge & sensor calibration, control panel assembly testing, and site commissioning documentation.",
    highlight: "Certified Quality System",
  },
  {
    id: "cert-cin",
    name: "Corporate Identity Number (MCA)",
    code: "CIN: U51505WB1995-PTC067925",
    issuerOrScope: "Ministry of Corporate Affairs, Government of India",
    description:
      "Incorporated as a Private Limited engineering enterprise in West Bengal in 1995 with over three decades of uninterrupted industrial operations.",
    highlight: "Est. 1995",
  },
  {
    id: "cert-msme",
    name: "MSME / Udyog Registration",
    code: "WB10A0002263",
    issuerOrScope: "Ministry of Micro, Small & Medium Enterprises",
    description:
      "Registered domestic manufacturer and engineering contractor eligible for PSU, heavy industry, and EPC vendor empanelment.",
    highlight: "Registered MSME",
  },
  {
    id: "cert-tax",
    name: "GST & Statutory Tax Credentials",
    code: "GSTIN: 19AAACY0988J1ZR | PAN: AAACY0988J",
    issuerOrScope: "West Bengal Commercial Tax & Income Tax Compliance",
    description:
      "Full statutory compliance for inter-state supply, turnkey EPC works contracts, and industrial procurement portals.",
    highlight: "EPC Compliant",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "srv-manufacturing",
    slug: "manufacturing",
    title: "Manufacturing",
    shortTitle: "Manufacturing",
    summary:
      "In-house production of industrial gauges, temperature & flow sensors, level switches, custom control panels, and SS/MS/CS fittings.",
    description:
      "Our Kolkata manufacturing facility builds rugged, plant-grade mechanical and electronic instrumentation tailored to process operating pressures, corrosive media, and hazardous-area specifications. Every unit undergoes hydrostatic, pneumatic, or thermal verification before dispatch.",
    capabilities: [
      "Bourdon, Diaphragm, Compound, Vacuum & Differential Pressure Gauges (75–300 mm dials)",
      "Mercury Actuated & Dial Thermometers (-18°C to 650°C), Rigid & Capillary types",
      "Magnetic Liquid Level Gauges (Model-0001LG) & Level Switches (0002HF, 0003S, 0004V, 0005F)",
      "Metal & Molten Metal Thermocouples (K, J, N, T, E, R, S, B) & Mineral Insulated RTDs",
      "Primary Flow Elements (Orifice Plates, Venturis, Flow Nozzles, Pitot Tubes)",
      "Custom MCC, PLC, Control & Relay, AMF, Mimic, LDB & 1000A ACB PDB Panels",
      "Precision SS/MS/CS Manifolds, Condensate Pots, Syphons, Needle/Ball Valves & Unions",
    ],
    deliverables: [
      "Factory Test & Calibration Certificates",
      "GA & Wiring Drawings for Control Panels",
      "Material Test Certificates (MTC) for Wetted SS Parts",
      "Custom Range, Dial Branding & Tagging",
    ],
    iconName: "Factory",
  },
  {
    id: "srv-trading",
    slug: "trading-marketing",
    title: "Trading & Marketing",
    shortTitle: "Trading & Marketing",
    summary:
      "Authorized sourcing and supply of smart HART/FF transmitters, ultrasonic/radar level instruments, valves, PLCs, drives, and analyzers.",
    description:
      "Beyond in-house manufacturing, Yonex Engineering Services partners with leading automation and instrumentation principals to supply genuine field transmitters, final control elements, PLC hardware, and analytical equipment—backed by local technical selection support.",
    capabilities: [
      "Smart Pressure, Temperature, Level & DP Flow Transmitters (HART & Foundation Fieldbus)",
      "Non-Contact Ultrasonic & Radar Level Transmitters for solids and liquids",
      "Control Valves, Butterfly Valves, Blow-Off Valves, Actuators & Smart Positioners",
      "PLCs, Spare I/O Cards, VFDs/Drives, PID Controllers, Digital Recorders & Annunciators",
      "Solenoid Valves (SOV), Air Filter Regulators (AFR), SS/Brass Cable Glands",
      "CO Gas Detectors, FF-to-Modbus Converters, Lab Muffle Furnaces & Measuring Tackles",
    ],
    deliverables: [
      "Datasheet Matching & Model Sizing",
      "OEM Warranty & Spares Support",
      "Consolidated Multi-Item Plant Supply",
      "Drop-in Replacement Mapping for Legacy Plants",
    ],
    iconName: "PackageCheck",
  },
  {
    id: "srv-design",
    slug: "design-engineering",
    title: "Design and Detail Engineering",
    shortTitle: "Design & Engineering",
    summary:
      "From hardware sizing and P&ID instrumentation index to panel schematics, hook-up drawings, and loop engineering.",
    description:
      "Our engineering desk bridges the gap between process requirements and reliable field execution. We assist plant owners and EPC consultants with hardware analysis, instrument sizing, bill-of-materials optimization, and detailed electrical & instrumentation schematics.",
    capabilities: [
      "Instrument Index, I/O List & Process Datasheet Preparation",
      "Orifice & Control Valve Sizing Calculations",
      "Control Panel General Arrangement (GA), Single Line Diagrams (SLD) & Wiring Schematics",
      "Instrument Hook-Up Drawings, Impulse Piping & Cable Tray Routing Layouts",
      "PLC/SCADA Architecture Planning & Fieldbus/Modbus Network Design",
    ],
    deliverables: [
      "Approved Engineering Drawing Packages (AutoCAD / PDF)",
      "Instrument Hook-Up & Installation BOMs",
      "Panel Schematics & Terminal Schedules",
      "Technical Bid Evaluation & Cost Optimization",
    ],
    iconName: "Compass",
  },
  {
    id: "srv-erection",
    slug: "erection-commissioning",
    title: "Erection, Commissioning & Calibration",
    shortTitle: "Erection & Calibration",
    summary:
      "Dedicated field C&I and electrical teams for installation, impulse tubing, loop checking, cold/hot commissioning, and calibration.",
    description:
      "Equipment performance depends on installation discipline. Our experienced site engineers and technicians execute field mounting, SS impulse tubing, armored cabling, glanding, termination, loop testing, and periodic plant shutdown calibration across India.",
    capabilities: [
      "Field Instrument Mounting, Stanchion Fabrication & SS/Copper Impulse Tubing",
      "Cable Tray Laying, Armored Cable Gladding, Marshalling & Panel Termination",
      "Point-to-Point Continuity, Megger Testing & End-to-End Loop Checking",
      "On-Site & In-House Calibration of Pressure Gauges, Transmitters, RTDs & Control Loops",
      "Annual Maintenance Contracts (AMC) & Shutdown Overhauling Services",
    ],
    deliverables: [
      "Loop Check & Pre-Commissioning Sign-Off Protocols",
      "Traceable Calibration Reports",
      "As-Built Markups & Cable Schedules",
      "Plant Operator Handover & Troubleshooting",
    ],
    iconName: "Wrench",
  },
  {
    id: "srv-turnkey",
    slug: "turnkey-projects",
    title: "Turnkey Projects",
    shortTitle: "Turnkey Projects",
    summary:
      "Single-point responsibility for complete Field Instrumentation, Process Automation, and Industrial Electrical packages.",
    description:
      "For greenfield expansions and brownfield modernization, Yonex delivers turnkey C&I and electrical execution—integrating engineering design, manufactured panels and sensors, bought-out smart instruments, site erection, PLC programming, and final plant handover.",
    capabilities: [
      "Concept-to-Commissioning C&I & Electrical Packages",
      "Furnace, Boiler, Kiln & Process Skid Instrumentation & Automation",
      "MCC, PDB, PLC & Control Room Integration with Field Junction Boxes",
      "Legacy Relay/Pneumatic System Migration to Modern PLC/PID Controls",
      "Unified Project Scheduling, QA/QC Documentation & Site Safety Compliance",
    ],
    deliverables: [
      "Single-Vendor Accountability & Fixed Milestones",
      "Complete Engineering, Supply & Site Execution",
      "FAT (Factory Acceptance Test) & SAT (Site Acceptance Test)",
      "Comprehensive O&M Manuals & Spares Dossier",
    ],
    iconName: "Layers",
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "ind-aluminum",
    slug: "aluminum",
    name: "Aluminum",
    shortDesc: "Smelters, holding furnaces, casting lines & alumina handling instrumentation.",
    applications: ["Molten aluminum bath temperature measurement", "Furnace pressure & combustion air flow", "Potline & rectifier cooling monitoring"],
    typicalInstruments: ["Molten Aluminum Thermocouples", "Molten Metal Digital Indicators", "DP Flow Transmitters", "MCC & Control Panels"],
    iconName: "Cpu",
  },
  {
    id: "ind-fertilizer",
    slug: "fertilizer",
    name: "Fertilizer",
    shortDesc: "Ammonia, urea, acid plants & high-pressure process utility loops.",
    applications: ["Corrosive media diaphragm pressure isolation", "Reactor temperature profiling", "Storage tank magnetic level indication"],
    typicalInstruments: ["Diaphragm Sealed Pressure Gauges", "SS316 Manifolds & Fittings", "HART Transmitters", "Control Valves"],
    iconName: "FlaskConical",
  },
  {
    id: "ind-oil",
    slug: "oil",
    name: "Oil",
    shortDesc: "Refining, lube blending, tank farms & hazardous-area process skids.",
    applications: ["Flameproof tank level switching", "Pipeline pressure & differential flow", "Hazardous area junction & control boxes"],
    typicalInstruments: ["Flameproof Level Switches (Ex-d)", "Magnetic Level Gauges", "Orifice Plates", "Radar Level Transmitters"],
    iconName: "Droplets",
  },
  {
    id: "ind-pharmaceutical",
    slug: "pharmaceutical",
    name: "Pharmaceutical",
    shortDesc: "Clean utilities, reactors, autoclaves, HVAC & batch process control.",
    applications: ["Sanitary/diaphragm pressure sensing", "Cleanroom DP & temperature logging", "Batch PID & PLC automation"],
    typicalInstruments: ["Diaphragm Pressure Gauges", "MI RTD Pt100 Sensors", "Paperless Digital Recorders", "PID Controllers"],
    iconName: "Pill",
  },
  {
    id: "ind-brewery",
    slug: "brewery",
    name: "Brewery",
    shortDesc: "Mash tuns, fermentation vessels, CIP skids & steam utility loops.",
    applications: ["Vessel temperature & level monitoring", "Steam header pressure reduction & SOV control", "CIP flow switching"],
    typicalInstruments: ["Glycerin-Filled Gauges", "RTD Sensors", "Flow Switches", "Solenoid Valves & AFRs"],
    iconName: "Beaker",
  },
  {
    id: "ind-foundry",
    slug: "foundry",
    name: "Foundry",
    shortDesc: "Induction/cupola furnaces, sand plants & molten metal pouring bays.",
    applications: ["Molten metal dip & continuous thermocouples", "Furnace cooling water flow & level alarms", "Dust collector DP monitoring"],
    typicalInstruments: ["Molten Metal Thermocouples (K/R/S/B)", "Dial Thermometers", "Flow Switches", "Annunciator Panels"],
    iconName: "Flame",
  },
  {
    id: "ind-paint",
    slug: "paint",
    name: "Paint",
    shortDesc: "Resin reactors, solvent storage, dispersion mills & batching automation.",
    applications: ["Solvent tank flameproof level switches", "Reactor jacket heating control", "Flow metering & batching interlocks"],
    typicalInstruments: ["Flameproof Level Switches", "Magnetic Level Gauges", "Flameproof JB/Hooters", "VFDs & Drives"],
    iconName: "PaintBucket",
  },
  {
    id: "ind-steel",
    slug: "steel",
    name: "Steel",
    shortDesc: "Blast furnaces, rolling mills, reheating furnaces, sinter & sponge iron plants.",
    applications: ["High-temperature furnace & flue gas sensing", "Cooling water manifold monitoring", "MCC, ACB PDB & PLC automation panels"],
    typicalInstruments: ["High-Temp Thermocouples (up to 2300°C)", "Orifice & Venturi Flow Sensors", "1000A ACB PDB Panels", "CO Gas Detectors"],
    iconName: "Hammer",
  },
  {
    id: "ind-cement",
    slug: "cement",
    name: "Cement",
    shortDesc: "Rotary kilns, pre-heaters, clinker coolers, raw mills & baghouse filters.",
    applications: ["Kiln & preheater temperature profiling", "Ultrasonic/Radar silo level measurement", "Bag filter DP & pneumatic actuator loops"],
    typicalInstruments: ["Ultrasonic & Radar Transmitters", "Mineral Insulated Thermocouples", "Pneumatic Actuators", "MCC & Mimic Panels"],
    iconName: "Building2",
  },
  {
    id: "ind-glass",
    slug: "glass",
    name: "Glass",
    shortDesc: "Melting furnaces, regenerators, forehearths & annealing lehrs.",
    applications: ["Noble metal (R/S/B) crown & bath temperature control", "Combustion air/fuel ratio flow measurement", "Precision PID firing loops"],
    typicalInstruments: ["Platinum Rhodium Thermocouples (R/S/B)", "PID Controllers", "Orifice Flow Assemblies", "Digital Recorders"],
    iconName: "Sparkles",
  },
  {
    id: "ind-paper",
    slug: "paper",
    name: "Paper",
    shortDesc: "Digesters, pulp chests, bleach plants, steam dryers & ETP utilities.",
    applications: ["Pulp stock diaphragm pressure & level", "Drying cylinder steam pressure & temperature", "Variable speed drive coordination"],
    typicalInstruments: ["Diaphragm Pressure Gauges", "Level Transmitters", "Butterfly & Control Valves", "AC Drives & PLCs"],
    iconName: "ScrollText",
  },
  {
    id: "ind-sugar",
    slug: "sugar",
    name: "Sugar",
    shortDesc: "Crushing mills, juice clarification, vacuum pans, boilers & distilleries.",
    applications: ["Vacuum pan compound & vacuum gauges", "Boiler drum level & steam flow monitoring", "Automated mill & centrifuge panels"],
    typicalInstruments: ["Vacuum & Compound Gauges", "Reflex & Tubular Level Gauges", "Condensate Pots & Syphons", "AMF & MCC Panels"],
    iconName: "Sprout",
  },
  {
    id: "ind-chemical",
    slug: "chemical",
    name: "Chemical",
    shortDesc: "Specialty chemicals, chlor-alkali, acid plants & continuous reactors.",
    applications: ["Corrosive/viscous media isolation gauges", "Ex-d level & pressure interlocks", "SS316 instrumentation manifolds & fittings"],
    typicalInstruments: ["PTFE/SS Diaphragm Gauges", "Magnetic Level Gauges", "SS316 Valve Manifolds", "SOVs & Positioners"],
    iconName: "Atom",
  },
  {
    id: "ind-mining",
    slug: "mining",
    name: "Mining",
    shortDesc: "Ore beneficiation, slurry pipelines, crushing circuits & dewatering pumps.",
    applications: ["Pump discharge & slurry pressure sensing", "Sump & thickener level switches", "Heavy-duty starter & control desks"],
    typicalInstruments: ["Glycerin Diaphragm Gauges", "Float & Displacement Switches", "Control Desk & MCC Panels", "Cable Glands (SS/Brass)"],
    iconName: "Pickaxe",
  },
  {
    id: "ind-power",
    slug: "power",
    name: "Power",
    shortDesc: "Captive power plants, thermal boilers, turbines, DM plants & switchyards.",
    applications: ["High-pressure steam gauges & condensate pots", "Boiler feedwater flow & drum level", "Control & Relay, DC, AMF & PDB panels"],
    typicalInstruments: ["High-Pressure Bourdon Gauges (500 Kg/cm²)", "Venturi & Flow Nozzles", "Control & Relay Panels", "Annunciators & Recorders"],
    iconName: "Zap",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-01",
    title: "Reheating Furnace Instrumentation & PLC Automation Package",
    sector: "Steel",
    clientType: "Integrated Steel & Rolling Mill Plant",
    location: "Eastern India (Durgapur / Jamshedpur Belt)",
    status: "completed",
    year: "Reference Project",
    scope: [
      "Design & Detail Engineering",
      "Custom PLC & Mimic Control Panels",
      "Orifice Plates, High-Temp Thermocouples & PID Loops",
      "Site Erection & Loop Commissioning",
    ],
    summary:
      "Turnkey combustion air/fuel ratio instrumentation, multi-zone furnace temperature monitoring, and centralized PLC control desk commissioning.",
  },
  {
    id: "proj-02",
    title: "Molten Metal Furnace Temperature & Safety Interlock System",
    sector: "Aluminum",
    clientType: "Aluminum Smelter & Casting Facility",
    location: "Odisha & West Bengal Industrial Corridor",
    status: "completed",
    year: "Reference Project",
    scope: [
      "Molten Aluminum Thermocouples & Digital Indicators",
      "Cooling Water Flow & Level Switches",
      "Annunciator & Alarm Control Panels",
      "Periodic Calibration & Field Support",
    ],
    summary:
      "Supply and commissioning of immersion/continuous molten metal temperature sensing assemblies with dedicated furnace safety interlock panels.",
  },
  {
    id: "proj-03",
    title: "Captive Boiler & Steam Distribution Instrumentation Turnkey",
    sector: "Power",
    clientType: "Captive Thermal Power & Process Utility",
    location: "West Bengal, India",
    status: "completed",
    year: "Reference Project",
    scope: [
      "High-Pressure Bourdon Gauges, Syphons & Condensate Pots",
      "Orifice Flow Assemblies & DP Transmitters",
      "PDB (1000A ACB), MCC & Control & Relay Panels",
      "Complete SS Impulse Tubing & Cold/Hot Commissioning",
    ],
    summary:
      "End-to-end field instrumentation, steam flow measurement, and LT electrical distribution package from engineering drawings through synchronized handover.",
  },
  {
    id: "proj-04",
    title: "Chemical Tank Farm Level & Hazardous-Area Monitoring",
    sector: "Chemical",
    clientType: "Specialty Chemical & Acid Processing Unit",
    location: "Haldia Industrial Hub, West Bengal",
    status: "completed",
    year: "Reference Project",
    scope: [
      "Magnetic Liquid Level Gauges (Model-0001LG)",
      "Flameproof Level Switches (0002HF / 0004V)",
      "SS316 Valve Manifolds & Needle Valves",
      "Ex-d Junction Boxes & Field Erection",
    ],
    summary:
      "Corrosion-resistant level indication and high/low pump interlock switching across solvent and acid storage vessels.",
  },
  {
    id: "proj-05",
    title: "Silo Level Radar Integration & Kiln Instrumentation Upgrade",
    sector: "Cement",
    clientType: "Cement Grinding & Clinker Unit",
    location: "Eastern & Central India",
    status: "ongoing",
    year: "Ongoing Execution",
    scope: [
      "Radar & Ultrasonic Level Transmitters",
      "Mineral Insulated Thermocouples & RTD Assemblies",
      "Custom MCC & Instrument Panels",
      "Erection, Cable Laying & Commissioning",
    ],
    summary:
      "Modernization of raw meal and clinker silo inventory telemetry alongside field thermocouple replacement and panel termination.",
  },
  {
    id: "proj-06",
    title: "Utility & Process Automation Panel Fabrication & Field Hook-Up",
    sector: "Sugar",
    clientType: "Integrated Sugar & Distillery Complex",
    location: "Bihar & Eastern India",
    status: "ongoing",
    year: "Ongoing Execution",
    scope: [
      "Vacuum & Compound Gauges, Reflex Level Gauges",
      "AMF, LDB & VFD Drive Control Panels",
      "Control Valves, Actuators & SOV Manifolds",
      "Pre-Season Calibration & Commissioning",
    ],
    summary:
      "Supply and site integration of vacuum pan instrumentation, boiler utility sensors, and synchronized electrical/automation panels.",
  },
];

export const CLIENT_SECTORS: ClientSectorItem[] = [
  {
    id: "cs-steel-foundry",
    sector: "Steel, Iron & Foundry Plants",
    representativeEntities: [
      "Integrated Steel Plants & Sponge Iron Units",
      "Re-Rolling Mills & Alloy Steel Foundries",
      "Ferro-Alloy & Captive Blast Furnace Operators",
    ],
    engagementScope: "High-temp thermocouples, flow elements, MCC/ACB panels, turnkey C&I erection",
  },
  {
    id: "cs-aluminum-glass",
    sector: "Aluminum Smelters & Glass Works",
    representativeEntities: [
      "Primary & Secondary Aluminum Casthouses",
      "Container & Float Glass Melting Furnaces",
      "Non-Ferrous Metal Refining Units",
    ],
    engagementScope: "Molten metal thermocouples (K/R/S/B), digital indicators, PID firing control loops",
  },
  {
    id: "cs-power-cement",
    sector: "Power Generation & Cement Manufacturing",
    representativeEntities: [
      "Captive Thermal Power & Co-Generation Plants",
      "Cement Clinker & Grinding Facilities",
      "Mining & Material Handling Utilities",
    ],
    engagementScope: "Steam instrumentation, radar/ultrasonic level systems, control & relay panels, calibration",
  },
  {
    id: "cs-process-chem",
    sector: "Chemical, Fertilizer, Oil & Pharma",
    representativeEntities: [
      "Specialty Chemical & Petrochemical Plants",
      "Fertilizer & Acid Processing Complexes",
      "Pharmaceutical API & Cleanroom Utilities",
    ],
    engagementScope: "Diaphragm gauges, magnetic level gauges, Ex-d switches, HART transmitters & SS fittings",
  },
  {
    id: "cs-agro-consumer",
    sector: "Sugar, Brewery, Paper & Paint Industries",
    representativeEntities: [
      "Sugar Mills & Ethanol Distilleries",
      "Breweries & Beverage Processing Lines",
      "Pulp, Paper & Industrial Coating Plants",
    ],
    engagementScope: "Vacuum/compound gauges, RTDs, valves, drives, AMF/LDB panels & annual maintenance",
  },
];
