export type ProductCategory = "manufacturing" | "trading";

export interface ProductSpecRow {
  parameter: string;
  value: string;
}

export interface ProductVariant {
  name: string;
  modelCode?: string;
  details: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  order: number;
  featured: boolean;
  keyHighlight: string;
  badgeText: string;
  shortDescription: string;
  description: string;
  specifications: ProductSpecRow[];
  variants: ProductVariant[];
  applications: string[];
  standards: string[];
}

export const PRODUCTS: ProductItem[] = [
  // =========================================================================
  // MANUFACTURING ITEMS (1 - 10)
  // =========================================================================
  {
    id: "mfg-01",
    slug: "pressure-gauges",
    name: "Pressure Gauges",
    shortName: "Pressure Gauges",
    category: "manufacturing",
    order: 1,
    featured: true,
    keyHighlight: "Dial: 75–300 mm | Range: up to 500 Kg/cm² | Accuracy: ±1% / ±2% span",
    badgeText: "Bourdon & Diaphragm Sensing",
    shortDescription:
      "Bourdon sensing, diaphragm sensing, receiver & pneumatic, glycerin-filled, and weather/waterproof industrial pressure gauges.",
    description:
      "Engineered and calibrated in-house at our Kolkata facility, Yonex Pressure Gauges cover routine utility monitoring as well as viscous, corrosive, and high-pulsation process lines. Available with Bourdon tube or Schaffer/capsule diaphragm elements, dry or glycerin-filled cases, and SS316/Brass wetted parts.",
    specifications: [
      { parameter: "Dial Size (Nominal)", value: "75 mm, 100 mm, 150 mm, 250 mm, 300 mm" },
      { parameter: "Measuring Range", value: "0–1 Kg/cm² up to 500 Kg/cm² (Custom bar / psi / kPa dual scales)" },
      { parameter: "Accuracy Class", value: "±1.0% of FSD (100–300 mm) / ±2.0% of span (75 mm & Diaphragm)" },
      { parameter: "Sensing Elements", value: "Bourdon Tube (C-Type / Helical) & Diaphragm (Standard / Sealed / Differential)" },
      { parameter: "Case & Protection", value: "SS304 / SS316 / Die-Cast Aluminum; Weatherproof / Waterproof (IP65 / IP68)" },
      { parameter: "Damping Fluid Option", value: "Dry or Glycerin-Filled (for high vibration & pulsating service)" },
      { parameter: "Process Connection", value: "1/4\", 3/8\", 1/2\" BSP / NPT (Bottom, Back, or Panel Flush Mounting)" },
      { parameter: "Over-Range Protection", value: "125% to 130% of Full Scale Deflection" },
    ],
    variants: [
      {
        name: "Bourdon Sensing Pressure Gauge",
        details: "Standard process gauge with Phosphor Bronze or SS316 Bourdon tube for air, steam, water, oil, and gas lines.",
      },
      {
        name: "Diaphragm Sensing Pressure Gauge (Standard & Sealed)",
        details: "Flanged or threaded chemical-seal diaphragm design for corrosive, slurry, viscous, or crystallizing media.",
      },
      {
        name: "Differential Pressure Gauge",
        details: "Diaphragm/Bellows DP gauge for filter clogging, pump differential, and cleanroom monitoring.",
      },
      {
        name: "Receiver & Pneumatic Pressure Gauge",
        details: "3–15 PSI / 0.2–1.0 Kg/cm² pneumatic signal receiver gauges for control rooms and field panels.",
      },
      {
        name: "Glycerin-Filled & Weather/Waterproof Gauge",
        details: "Hermetically sealed glycerin-filled housing engineered to eliminate pointer flutter on compressors and hydraulic skids.",
      },
    ],
    applications: [
      "Boilers, steam headers & turbine lubrication",
      "Chemical & fertilizer corrosive pipelines",
      "Hydraulic presses, pumps & compressors",
      "Pneumatic control panels (3–15 PSI receivers)",
    ],
    standards: ["IS 3624", "EN 837-1 / EN 837-3", "ISO 9001:2015 Calibrated"],
  },
  {
    id: "mfg-02",
    slug: "compound-gauges",
    name: "Compound Gauges",
    shortName: "Compound Gauges",
    category: "manufacturing",
    order: 2,
    featured: false,
    keyHighlight: "Vacuum to Positive Pressure | Dial: 75–250 mm | ±1% / ±2% FSD",
    badgeText: "Dual Vacuum & Pressure",
    shortDescription:
      "Dual-scale gauges measuring both sub-atmospheric vacuum and positive pressure in a single instrument.",
    description:
      "Yonex Compound Gauges combine vacuum (-760 mmHg) and positive pressure ranges on a single high-contrast dial, ideal for pump suction/discharge lines, evaporators, vacuum pans, and chiller circuits.",
    specifications: [
      { parameter: "Dial Size", value: "75 mm, 100 mm, 150 mm, 250 mm" },
      { parameter: "Standard Ranges", value: "-760 mmHg to +1, +2, +4, +7, +10, +15, +25 Kg/cm²" },
      { parameter: "Accuracy", value: "±1.0% / ±2.0% of span" },
      { parameter: "Wetted Parts", value: "SS316 / Brass / Monel (Optional Diaphragm Seal)" },
      { parameter: "Case Execution", value: "Weatherproof IP65, Dry or Glycerin-Filled" },
      { parameter: "Process Connection", value: "1/4\", 3/8\", 1/2\" BSP / NPT (Bottom / Back)" },
    ],
    variants: [
      {
        name: "Bourdon Compound Gauge",
        details: "Continuous dual-zone dial for suction headers, condensers, and refrigeration compressors.",
      },
      {
        name: "Glycerin-Filled Compound Gauge",
        details: "Vibration-damped compound gauge for reciprocating pumps and dynamic suction manifolds.",
      },
      {
        name: "Diaphragm Compound Gauge",
        details: "Protected diaphragm construction for viscous or chemically aggressive vacuum-to-pressure vessels.",
      },
    ],
    applications: [
      "Sugar mill vacuum pans & evaporators",
      "Centrifugal & vacuum pump suction headers",
      "HVAC chillers & refrigeration plants",
      "Chemical distillation columns",
    ],
    standards: ["IS 3624", "EN 837-1"],
  },
  {
    id: "mfg-03",
    slug: "vacuum-gauges",
    name: "Vacuum Gauges",
    shortName: "Vacuum Gauges",
    category: "manufacturing",
    order: 3,
    featured: false,
    keyHighlight: "Range: -760 to 0 mmHg (-1 to 0 Kg/cm²) | Dial: 75–250 mm",
    badgeText: "Sub-Atmospheric Measurement",
    shortDescription:
      "Precision Bourdon and diaphragm vacuum gauges for condensers, vacuum pumps, evaporators, and process vessels.",
    description:
      "Built for reliable sub-atmospheric monitoring, Yonex Vacuum Gauges feature sensitive Bourdon or capsule/diaphragm sensing elements calibrated in mmHg, mbar, or negative Kg/cm² with zero-stop protection.",
    specifications: [
      { parameter: "Dial Size", value: "75 mm, 100 mm, 150 mm, 250 mm" },
      { parameter: "Measuring Range", value: "-760 to 0 mmHg / -1 to 0 Kg/cm² / -1000 to 0 mbar" },
      { parameter: "Accuracy", value: "±1.0% / ±2.0% of span" },
      { parameter: "Sensing Element", value: "Bourdon Tube / Capsule / Diaphragm" },
      { parameter: "Wetted Parts", value: "SS316 / Brass" },
      { parameter: "Mounting & Connection", value: "Direct Bottom, Direct Back, Panel Surface / Flush; 1/4\"–1/2\" BSP/NPT" },
    ],
    variants: [
      {
        name: "Standard Bourdon Vacuum Gauge",
        details: "General utility vacuum indication for condensers, ejectors, and suction lines.",
      },
      {
        name: "Capsule / Low-Vacuum Gauge",
        details: "High-sensitivity capsule element for fine vacuum readings in mbar / mmWC.",
      },
      {
        name: "Glycerin-Filled Vacuum Gauge",
        details: "Sealed fluid-filled case preventing condensation ingress and pointer oscillation.",
      },
    ],
    applications: [
      "Turbine condensers & steam ejectors",
      "Vacuum filtration & drying ovens",
      "Pharmaceutical lyophilizers & reactors",
      "Sugar pan boiling & distillery columns",
    ],
    standards: ["IS 3624", "EN 837-1 / EN 837-3"],
  },
  {
    id: "mfg-04",
    slug: "temperature-gauges",
    name: "Temperature Gauges",
    shortName: "Temperature Gauges",
    category: "manufacturing",
    order: 4,
    featured: true,
    keyHighlight: "Range: -18°C to 650°C | Rigid Stem & Capillary / Distance Types",
    badgeText: "Mercury & Dial Thermometers",
    shortDescription:
      "Mercury-actuated, inert-gas, and bimetal dial thermometers in rigid stem and flexible capillary/distance configurations.",
    description:
      "Yonex manufactures heavy-duty Mercury Actuated and Dial Thermometers engineered for continuous plant readability without external power. Available in direct rigid-stem (every-angle, bottom, or back entry) and armored capillary distance-reading versions.",
    specifications: [
      { parameter: "Measuring Range", value: "-18°C to +650°C (Standard spans across cryogenic to flue-gas ranges)" },
      { parameter: "Actuation Principle", value: "Mercury Actuated / Inert Gas Filled / Bimetal" },
      { parameter: "Dial Size", value: "100 mm, 150 mm, 250 mm" },
      { parameter: "Stem & Capillary Type", value: "Rigid Stem (Bottom / Back / Every-Angle) & Capillary / Distance Type (up to 15 m)" },
      { parameter: "Accuracy", value: "±1.0% of FSD" },
      { parameter: "Bulb & Stem Material", value: "SS304 / SS316 with Brass or SS Thermowell compatibility" },
      { parameter: "Casing", value: "Weatherproof Cast Aluminum / SS304 (IP65)" },
    ],
    variants: [
      {
        name: "Rigid Stem Dial Thermometer",
        details: "Direct-mounted local temperature gauge with adjustable every-angle, bottom, or rear stem.",
      },
      {
        name: "Capillary / Distance Type Mercury Thermometer",
        details: "Panel- or wall-mounted dial connected via SS-armored capillary tubing for remote or high-vibration points.",
      },
      {
        name: "Electric Contact Temperature Gauge",
        details: "Integrated micro-switch/magnetic contacts for local high/low temperature alarm or trip.",
      },
    ],
    applications: [
      "Boiler flue gas, economizers & hot water headers",
      "Transformer oil & winding temperature monitoring",
      "Chemical reactors, heat exchangers & kilns",
      "Foundry & heavy machinery bearing oil loops",
    ],
    standards: ["EN 13190", "IS Calibration Traceability"],
  },
  {
    id: "mfg-05",
    slug: "level-gauges",
    name: "Level Gauges",
    shortName: "Level Gauges",
    category: "manufacturing",
    order: 5,
    featured: true,
    keyHighlight: "Magnetic Model-0001LG | Range: up to 3000 mm | Max 60 Kg/cm² & 200°C",
    badgeText: "Magnetic, Reflex & Tubular",
    shortDescription:
      "Magnetic liquid level gauge (Model-0001LG), reflex, transparent, tubular, and float-pulley tank level gauges.",
    description:
      "Designed for safe, crystal-clear visual liquid level indication on pressurized vessels, boilers, and chemical storage tanks. Our flagship Magnetic Liquid Level Gauge (Model-0001LG) isolates process fluid inside a sealed metallic chamber while rotating bi-color magnetic flaps externally.",
    specifications: [
      { parameter: "Flagship Magnetic Model", value: "Model-0001LG (Side / Top Mounted Magnetic Flap Indicator)" },
      { parameter: "Measuring Span (C-to-C)", value: "Up to 3000 mm (Single / Multi-section extended spans)" },
      { parameter: "Max Operating Pressure", value: "Up to 60 Kg/cm² (Model-0001LG)" },
      { parameter: "Max Operating Temperature", value: "Up to 200°C (High-temp options available)" },
      { parameter: "Chamber & Float Material", value: "SS304 / SS316 / PP / PVDF" },
      { parameter: "Process Connections", value: "Flanged ANSI / DIN / BS, Screwed, with Isolation & Drain Valves" },
      { parameter: "Optional Add-ons", value: "Adjustable Reed Level Switches & 4–20 mA Reed-Chain Transmitter" },
    ],
    variants: [
      {
        name: "Magnetic Liquid Level Gauge",
        modelCode: "Model-0001LG",
        details: "Leak-proof metallic chamber up to 3000 mm, 60 kg/cm², 200°C with high-visibility red/white magnetic rollers.",
      },
      {
        name: "Reflex & Transparent Glass Level Gauge",
        details: "Heavy-duty toughened borosilicate glass in forged CS/SS body for boiler drums and pressurized vessels.",
      },
      {
        name: "Tubular Sight Glass Level Gauge",
        details: "Economical borosilicate tube with SS/Brass isolation cocks and tie-rod protection for atmospheric tanks.",
      },
      {
        name: "Float & Pulley Tank Level Gauge",
        details: "Mechanical counterweight and graduated scale board indicator for large overhead or underground storage tanks.",
      },
    ],
    applications: [
      "Boiler steam drums & feedwater deaerators",
      "Acid, solvent & hazardous chemical tanks",
      "Oil, lube & fuel storage vessels",
      "Brewery, pharma & water treatment tanks",
    ],
    standards: ["ASME / DIN Flange Standards", "Hydrostatic Pressure Tested"],
  },
  {
    id: "mfg-06",
    slug: "flow-level-switches",
    name: "Flow Switches & Level Switches",
    shortName: "Flow & Level Switches",
    category: "manufacturing",
    order: 6,
    featured: true,
    keyHighlight: "Models 0002HF, 0003S, 0004V, 0005F | Reed Switch | FLP / WP Cast Al",
    badgeText: "Float, Displacement & Flow",
    shortDescription:
      "Horizontal, side-mounted, vertical, and displacement level switches (0002HF, 0003S, 0004V, 0005F) plus pipeline flow switches.",
    description:
      "Yonex manufactures rugged magnetic float, displacement, and flow switches built for reliable pump interlocks, dry-run protection, and high/low tank alarms in harsh industrial plants. Enclosures are offered in Weatherproof (IP65) and Flameproof (Ex-d) Cast Aluminum.",
    specifications: [
      { parameter: "Level Switch Models", value: "0002HF (Horizontal), 0003S (Side-Mounted), 0004V (Vertical), 0005F (Float/Displacement)" },
      { parameter: "Switching Element", value: "Hermetically Sealed Reed Switch / Snap-Acting Micro Switch (1NO+1NC / SPDT)" },
      { parameter: "Enclosure Housing", value: "Weatherproof (IP65) & Flameproof (Ex-d IIA/IIB) Die-Cast Aluminum" },
      { parameter: "Wetted Parts", value: "SS304 / SS316 / PP (Custom float sizes for Specific Gravity down to 0.5)" },
      { parameter: "Contact Rating", value: "5A @ 230V AC / 1A @ 24V DC (Model dependent)" },
      { parameter: "Process Mounting", value: "Flanged (1.5\"–4\" ANSI/DIN) or Screwed (1\" / 1.5\" / 2\" BSP/NPT)" },
      { parameter: "Flow Switch Types", value: "Paddle / Piston / Thermal Dispersion Flow Switches (Line size 1\" to 12\")" },
    ],
    variants: [
      {
        name: "Horizontal Float Level Switch",
        modelCode: "Model-0002HF",
        details: "Compact horizontal side-entry magnetic float switch for tank wall high/low alarm.",
      },
      {
        name: "Side-Mounted Level Switch",
        modelCode: "Model-0003S",
        details: "External cage or flange-mounted side level switch for pressurized vessels and sumps.",
      },
      {
        name: "Vertical Multi-Point Level Switch",
        modelCode: "Model-0004V",
        details: "Top-mounted vertical stem switch supporting 1 to 4 independent switching levels.",
      },
      {
        name: "Float / Displacement Level Switch",
        modelCode: "Model-0005F",
        details: "Heavy-duty displacement / cable-suspended switch for deep sumps, turbulence, and viscous liquids.",
      },
      {
        name: "Pipeline Flow Switch",
        details: "SS paddle / bellows flow switch detecting pump flow loss in cooling water, lube oil, and chiller headers.",
      },
    ],
    applications: [
      "Furnace & compressor cooling water interlocks",
      "Boiler low-water cut-off & condensate tanks",
      "Chemical & solvent tank high/low pump control",
      "Mining sumps & ETP dewatering stations",
    ],
    standards: ["IP65 Weatherproof", "IS/IEC Flameproof Enclosure Options"],
  },
  {
    id: "mfg-07",
    slug: "control-panels",
    name: "Control Panels",
    shortName: "Control Panels",
    category: "manufacturing",
    order: 7,
    featured: true,
    keyHighlight: "12+ Panel Types | MCC, PLC, AMF, Mimic, Relay & PDB up to 1000A ACB",
    badgeText: "Custom Electrical & Automation",
    shortDescription:
      "Custom-engineered MCC, Control & Relay, AMF, Mimic, Instrument, PLC, LDB, and PDB (up to 1000A ACB) industrial panels.",
    description:
      "Our panel fabrication shop designs, wires, and factory-tests complete LT electrical, instrumentation, and automation control panels. Built with CRCA sheet steel (14/16 SWG), seven-tank powder coating, copper/aluminum busbars, and clean ferrule-tagged wiring.",
    specifications: [
      { parameter: "Panel Categories", value: "12+ Customized Configurations (Electrical, Relay, Instrumentation & PLC)" },
      { parameter: "Incomer Capacity (PDB)", value: "Up to 1000A ACB (Air Circuit Breaker) & MCCB Distribution" },
      { parameter: "Enclosure Construction", value: "CRCA Sheet Steel (1.6–2.0 mm), Dust & Vermin Proof IP54 / IP55" },
      { parameter: "Busbar System", value: "Electrolytic Grade Copper / Aluminum Busbars with Heat-Shrink Sleeving" },
      { parameter: "Internal Wiring", value: "FRLS Copper Conductors with Printed Ferrules & Slotted PVC Channels" },
      { parameter: "Testing & Inspection", value: "High-Voltage Megger, Continuity, Functional Simulation & FAT" },
    ],
    variants: [
      { name: "Customized MCC (Motor Control Center) Panels", details: "Compartmentalized / non-compartmentalized DOL, Star-Delta, and Soft-Starter feeders." },
      { name: "Control & Relay Panels", details: "Substation and switchgear protection panels with numerical/electromechanical relays." },
      { name: "AMF (Auto Mains Failure) Panels", details: "Automatic DG synchronization and mains changeover logic panels." },
      { name: "PDB (Power Distribution Board) with 1000A ACB", details: "Main LT incomer panels featuring draw-out 1000A ACBs, metering, and outgoing MCCBs." },
      { name: "LDB (Lighting Distribution Board) with Transformer", details: "Step-down transformer integrated industrial plant lighting panels." },
      { name: "PLC Automation Panels", details: "Turnkey PLC/HMI/SCADA cabinets with SMPS, I/O marshalling, surge protection, and cooling fans." },
      { name: "Instrument Control Panels", details: "Centralized enclosures housing PID controllers, recorders, indicators, and annunciators." },
      { name: "Mimic Panels", details: "Illuminated plant process flow mimic diagrams with integrated status LEDs and pushbuttons." },
      { name: "Control Desk Panels", details: "Ergonomic operator console desks for furnaces, rolling mills, and crusher control rooms." },
      { name: "DC Control Panels", details: "24V / 110V / 220V DC battery charger and DC distribution panels." },
      { name: "VFD / Drive Panels", details: "Thermal-managed AC drive panels with line chokes, EMI filters, and bypass contactors." },
      { name: "Field Junction Box Panels", details: "Weatherproof / Flameproof SS & FRP marshalling junction boxes with DIN terminals." },
    ],
    applications: [
      "Steel rolling mills & induction furnaces",
      "Captive power plants & LT switchrooms",
      "Process automation control rooms",
      "Material handling, mining & utility skids",
    ],
    standards: ["IS 8623 / IEC 61439", "IP54 / IP55 Enclosure Protection"],
  },
  {
    id: "mfg-08",
    slug: "temperature-sensors",
    name: "Temperature Sensors",
    shortName: "Temperature Sensors",
    category: "manufacturing",
    order: 8,
    featured: true,
    keyHighlight: "Types K, J, N, T, E, R, S, B | Range: -200°C to +2300°C | MI & Molten Metal",
    badgeText: "Thermocouples & MI RTDs",
    shortDescription:
      "Metal & molten metal thermocouples (K, J, N, T, E, R, S, B), Mineral Insulated (MI) cables & RTDs, and connection heads.",
    description:
      "Yonex manufactures precision temperature sensing assemblies from cryogenic -200°C RTDs up to +2300°C high-temperature noble-metal and refractory thermocouples—including specialized molten aluminum and molten zinc bath probes.",
    specifications: [
      { parameter: "Thermocouple Calibrations", value: "Type K, J, N, T, E (Base Metal) & Type R, S, B (Noble Metal)" },
      { parameter: "RTD Element Types", value: "Pt100, Pt1000 (Class A / Class B, Simplex & Duplex, 2/3/4 Wire)" },
      { parameter: "Temperature Coverage", value: "-200°C to +2300°C (Application & sheath dependent)" },
      { parameter: "Sheath & Protection Tubes", value: "SS316, SS310, Inconel 600, Silicon Carbide, Recrystallized Alumina (Ker 710)" },
      { parameter: "Mineral Insulated (MI) Cable", value: "MgO insulated SS316 / Inconel 600 flexible probes (OD 1.5 mm to 8.0 mm)" },
      { parameter: "Connection Heads", value: "Weatherproof IP65 & Flameproof Ex-d Die-Cast Aluminum / SS Heads (Head-mount 4–20mA optional)" },
    ],
    variants: [
      {
        name: "Base & Noble Metal Thermocouples (K, J, N, T, E, R, S, B)",
        details: "Industrial straight, angular, and ceramic-sheathed furnace thermocouples up to +2300°C.",
      },
      {
        name: "Molten Aluminum & Molten Zinc Thermocouples",
        details: "Heavy-walled Silicon Carbide / Cast Iron / Special Alloy protective sheaths engineered against molten non-ferrous attack.",
      },
      {
        name: "Mineral Insulated (MI) Cables & RTDs",
        details: "Bendable vibration-resistant MgO-packed RTD and thermocouple assemblies for fast thermal response.",
      },
      {
        name: "Thermocouple & RTD Connection Heads",
        details: "KNE, KSE, Weatherproof, and Flameproof terminal heads with ceramic blocks and transmitters.",
      },
    ],
    applications: [
      "Aluminum & zinc melting / holding furnaces",
      "Steel reheating furnaces & glass melting kilns",
      "Boilers, turbines & bearing temperature monitoring",
      "Chemical reactors, pharma autoclaves & HVAC",
    ],
    standards: ["IEC 60584 (Thermocouples)", "IEC 60751 (RTDs)", "ASTM E230"],
  },
  {
    id: "mfg-09",
    slug: "flow-sensors",
    name: "Flow Sensors",
    shortName: "Flow Sensors",
    category: "manufacturing",
    order: 9,
    featured: true,
    keyHighlight: "Orifice Plate, Venturi Tube, Flow Nozzle & Pitot Tube (15 mm–1500 mm)",
    badgeText: "Primary Flow Elements",
    shortDescription:
      "Differential-pressure primary flow elements: Orifice Plates, Venturi Tubes, Flow Nozzles, and Pitot Tubes.",
    description:
      "Engineered to ISO 5167 guidelines, Yonex Primary Flow Sensors provide reliable differential-pressure flow measurement for steam, compressed air, flue gas, process water, and hydrocarbons—supplied complete with carrier rings, weld-neck flanges, and root valves.",
    specifications: [
      { parameter: "Primary Element Types", value: "Orifice Plate, Venturi Tube, Flow Nozzle, Averaging / Standard Pitot Tube" },
      { parameter: "Orifice Geometries", value: "Concentric Square-Edge, Quadrant-Edge, Eccentric, Segmental, Restriction Orifice" },
      { parameter: "Pipe Line Sizes", value: "NB 15 mm (1/2\") up to NB 1500 mm (60\")" },
      { parameter: "Tapping Arrangements", value: "Flange Taps, Corner Taps, D & D/2 Radius Taps, Vena Contracta Taps" },
      { parameter: "Material of Construction", value: "SS304, SS316, SS316L, Hastelloy, Carbon Steel (A105 Flanges)" },
      { parameter: "Pressure Rating", value: "ANSI Class 150# to 1500# / DIN PN10 to PN100" },
    ],
    variants: [
      {
        name: "Orifice Plate Assembly (With Flanges & Carrier Ring)",
        details: "Precision-bored paddle or carrier-ring orifice plates with sizing calculation sheet.",
      },
      {
        name: "Classical & Fabricated Venturi Tubes",
        details: "Low permanent pressure loss flow elements ideal for large water mains, slurries, and combustion air.",
      },
      {
        name: "ISA 1932 / ASME Long-Radius Flow Nozzles",
        details: "High-velocity, erosion-resistant primary elements for high-pressure superheated steam.",
      },
      {
        name: "Pitot Tube (Standard & Averaging)",
        details: "Multi-port averaging or single-point insertion probes for large ducts and air/flue gas headers.",
      },
    ],
    applications: [
      "Boiler steam & feedwater flow metering",
      "Furnace combustion air & fuel gas ratioing",
      "Cooling tower & process water headers",
      "Flue gas & blower air duct velocity profiling",
    ],
    standards: ["ISO 5167", "ASME MFC-3M", "Hydrostatic & Dimensional QC"],
  },
  {
    id: "mfg-10",
    slug: "industrial-hardware-fittings",
    name: "Industrial Hardware Fittings",
    shortName: "Industrial Fittings",
    category: "manufacturing",
    order: 10,
    featured: true,
    keyHighlight: "SS / MS / CS Manifolds, Condensate Pots, Needle/Ball Valves, Syphons & Unions",
    badgeText: "SS / MS / CS Hook-Up Hardware",
    shortDescription:
      "Precision instrumentation connectors, tees, 2/3/5-way manifolds, needle & ball valves, condensate pots, syphons, unions, and fasteners.",
    description:
      "Complete instrument hook-up hardware manufactured in SS316, SS304, Carbon Steel, and Mild Steel. Designed for leak-free high-pressure impulse piping, steam isolation, and field mounting across demanding plant environments.",
    specifications: [
      { parameter: "Materials of Construction", value: "SS316, SS316L, SS304, Carbon Steel (CS), Mild Steel (MS), Brass" },
      { parameter: "Working Pressure", value: "Up to 400 Bar (6000 PSI) for SS Forged Fittings & Valve Manifolds" },
      { parameter: "Thread & Tube Standards", value: "NPT, BSP, BSPT; Double-Ferrule Compression (1/4\", 3/8\", 1/2\", 6–12 mm OD)" },
      { parameter: "Valve Manifolds", value: "2-Way, 3-Way, and 5-Way Block & Bleed Manifolds (Direct & Remote Mount)" },
      { parameter: "Steam Protection Accessories", value: "Condensate Pots (CS/SS316), Pigtail & U-Type Syphons, Snubbers" },
      { parameter: "Hardware Range", value: "Connectors, Tees, Elbows, Unions, Hex Nipples, Needle/Ball Valves, Anchor Fasteners" },
    ],
    variants: [
      {
        name: "2-Way, 3-Way & 5-Way Instrument Valve Manifolds",
        details: "Compact forged SS316 isolation, equalizing, and vent manifolds for DP & pressure transmitters.",
      },
      {
        name: "Needle Valves & Instrumentation Ball Valves",
        details: "Bar-stock and forged shut-off / throttling valves up to 6000 PSI with PTFE / Grafoil packing.",
      },
      {
        name: "Condensate Pots & Gauge Syphons",
        details: "Seal chambers and pigtail/U-type syphons protecting gauges and transmitters from live steam.",
      },
      {
        name: "Double-Ferrule Tube Fittings, Unions, Tees & Nipples",
        details: "Precision CNC-machined connectors, bulkhead unions, reducer bushings, and anchor fasteners.",
      },
    ],
    applications: [
      "DP transmitter & pressure gauge impulse hook-ups",
      "High-pressure steam root isolation & condensate sealing",
      "Hydraulic & pneumatic tubing distribution",
      "Panel & field stanchion mounting",
    ],
    standards: ["ASME B16.11", "MSS SP-99", "Hydrostatic Seat & Shell Tested"],
  },

  // =========================================================================
  // TRADING ITEMS (1 - 16)
  // =========================================================================
  {
    id: "trd-01",
    slug: "pressure-temperature-switches",
    name: "Pressure & Temperature Switches",
    shortName: "Pressure & Temp Switches",
    category: "trading",
    order: 1,
    featured: false,
    keyHighlight: "Blind & Indicating | Weatherproof IP65 & Flameproof Ex-d",
    badgeText: "Authorized Trading Line",
    shortDescription:
      "Industrial pressure, differential pressure, vacuum, and temperature switches for process alarms and safety interlocks.",
    description:
      "Heavy-duty electromechanical and electronic pressure & temperature switches sourced from leading OEMs for boiler interlocks, compressor trip protection, hydraulic skids, and hazardous-area alarms.",
    specifications: [
      { parameter: "Pressure Switch Range", value: "-1 to 400 Bar (Bourdon / Diaphragm / Bellows / Piston)" },
      { parameter: "Temperature Switch Range", value: "-50°C to +600°C (Rigid Stem & Capillary)" },
      { parameter: "Switch Output", value: "1 SPDT / 2 SPDT Snap-Acting Microswitches (5A–15A @ 230V AC)" },
      { parameter: "Repeatability", value: "±0.5% to ±1.0% of FSR" },
      { parameter: "Enclosure", value: "Weatherproof IP66 & Flameproof Ex-d IIC" },
    ],
    variants: [
      { name: "Industrial Pressure & DP Switches", details: "Adjustable deadband switches for pump cut-off, filter DP, and header alarms." },
      { name: "Capillary & Rigid Temperature Switches", details: "Local trip switches for transformer oil, lube oil, and heater banks." },
    ],
    applications: ["Pump & compressor safety trips", "Boiler pressure & temperature interlocks", "Lube oil & hydraulic skids"],
    standards: ["IP66 / Ex-d", "CE / ATEX Options"],
  },
  {
    id: "trd-02",
    slug: "process-transmitters",
    name: "Pressure, Temperature, Level & Flow Transmitters",
    shortName: "HART / FF Transmitters",
    category: "trading",
    order: 2,
    featured: false,
    keyHighlight: "4–20 mA HART & Foundation Fieldbus | Gauge, Absolute & DP",
    badgeText: "Smart Field Transmitters",
    shortDescription:
      "Smart micro-processor HART & Foundation Fieldbus transmitters for pressure, differential pressure (DP), level, flow, and temperature.",
    description:
      "Authorized supply of precision 2-wire 4–20 mA HART and Foundation Fieldbus transmitters with local LCD displays, stainless/Hastelloy wetted diaphragms, and remote seal assemblies.",
    specifications: [
      { parameter: "Measured Variables", value: "Gauge Pressure, Absolute Pressure, Differential Pressure (DP), Level, Flow & Temperature" },
      { parameter: "Output & Protocols", value: "4–20 mA DC with HART 7 / Foundation Fieldbus (FF) / Profibus PA" },
      { parameter: "Reference Accuracy", value: "Up to ±0.065% to ±0.075% of calibrated span" },
      { parameter: "Turndown Ratio", value: "Up to 100:1" },
      { parameter: "Hazardous Area Approval", value: "Intrinsic Safety (Ex-ia) & Flameproof (Ex-d)" },
    ],
    variants: [
      { name: "Smart DP Flow & Level Transmitters", details: "High static pressure DP transmitters with integral square-root extraction for orifice/venturi loops." },
      { name: "Gauge & Diaphragm-Seal Pressure Transmitters", details: "Direct or remote-capillary transmitters for high-temp and corrosive media." },
      { name: "Head & DIN-Rail Temperature Transmitters", details: "Universal RTD/Thermocouple to 4–20 mA HART isolated converters." },
    ],
    applications: ["DCS / PLC closed-loop process control", "Orifice & venturi steam flow metering", "Pressurized vessel level telemetry"],
    standards: ["HART / Foundation Fieldbus", "SIL 2 / Ex-d / Ex-ia"],
  },
  {
    id: "trd-03",
    slug: "ultrasonic-radar-level-transmitters",
    name: "Ultrasonic & Radar Level Transmitters",
    shortName: "Ultrasonic & Radar Level",
    category: "trading",
    order: 3,
    featured: false,
    keyHighlight: "Non-Contact & Guided Wave Radar | Liquids, Slurries & Bulk Solids",
    badgeText: "Non-Contact Level Telemetry",
    shortDescription:
      "Continuous non-contact ultrasonic, 26/80 GHz pulse/FMCW radar, and guided wave radar level transmitters.",
    description:
      "Ideal for dusty silos, corrosive chemical tanks, open channels, and high-temperature vessels where mechanical floats cannot operate. Supplied with echo-mapping setup and local keypad diagnostics.",
    specifications: [
      { parameter: "Measuring Range", value: "Ultrasonic: up to 15–30 m | Radar: up to 35–100 m" },
      { parameter: "Radar Frequency", value: "26 GHz / 80 GHz Free-Space Radar & Guided Wave Radar (GWR)" },
      { parameter: "Output", value: "2-Wire / 4-Wire 4–20 mA HART + Relay Alarms" },
      { parameter: "Antenna / Sensor Material", value: "PP, PVDF, PTFE Encapsulated, SS316 Horn" },
      { parameter: "Ingress Protection", value: "IP67 / IP68; Ex-d / Ex-ia options" },
    ],
    variants: [
      { name: "80 GHz Non-Contact Radar Level Transmitter", details: "Narrow beam angle ideal for tall cement silos, agitated reactors, and narrow nozzles." },
      { name: "Ultrasonic Level Transmitter", details: "Cost-effective non-contact level and open-channel flow monitoring for water/ETP sumps." },
      { name: "Guided Wave Radar (TDR) Transmitter", details: "Unaffected by vapor, foam, or changing dielectric constants in steam/solvent tanks." },
    ],
    applications: ["Cement & fly-ash silos", "ETP/STP open-channel & sump level", "Corrosive acid & solvent storage tanks"],
    standards: ["HART 7", "IP67 / IP68", "ATEX / IECEx"],
  },
  {
    id: "trd-04",
    slug: "valves",
    name: "Valves",
    shortName: "Control & Process Valves",
    category: "trading",
    order: 4,
    featured: false,
    keyHighlight: "Control Valves, Butterfly Valves, Blow-Off Valves & Industrial Isolation",
    badgeText: "Final Control Elements",
    shortDescription:
      "Globe control valves, wafer/lug butterfly valves, boiler blow-off valves, and industrial process valves.",
    description:
      "Precision final control and shut-off valves sized for steam, gas, slurry, and liquid throttling services, supplied with full Cv sizing support and compatible pneumatic/electric actuation.",
    specifications: [
      { parameter: "Valve Types", value: "Pneumatic/Motorized Globe Control, Butterfly, Ball, Gate, Globe & Blow-Off Valves" },
      { parameter: "Size Range", value: "DN15 (1/2\") up to DN600 (24\")+" },
      { parameter: "Body Materials", value: "WCB (Cast Steel), CF8 (SS304), CF8M (SS316), Cast Iron, Ductile Iron" },
      { parameter: "Trim & Characteristics", value: "Equal Percentage, Linear, Quick Opening; Soft & Metal-to-Metal Seating" },
      { parameter: "Pressure Class", value: "ANSI 150#, 300#, 600# / PN10–PN40" },
    ],
    variants: [
      { name: "Pneumatic Globe Control Valves", details: "Precision modulating valves for steam pressure, temperature, and flow loops." },
      { name: "Butterfly Valves (Wafer / Lug / Double-Offset)", details: "Tight shut-off and throttling valves for cooling water, air, and process headers." },
      { name: "Boiler Blow-Off & Safety Valves", details: "High-pressure IBR/non-IBR boiler continuous and intermittent blow-down valves." },
    ],
    applications: ["Steam pressure & temperature control", "Cooling water & air damper loops", "Boiler blow-down & chemical dosing"],
    standards: ["ANSI / ASME B16.34", "API 598 Seat Leakage Tested"],
  },
  {
    id: "trd-05",
    slug: "actuators-with-positioners",
    name: "Actuators with Positioners",
    shortName: "Actuators & Positioners",
    category: "trading",
    order: 5,
    featured: false,
    keyHighlight: "Pneumatic & Electric Actuators + Smart HART / Electro-Pneumatic Positioners",
    badgeText: "Modulating & On/Off Actuation",
    shortDescription:
      "Rack-and-pinion / diaphragm pneumatic actuators, quarter-turn & multi-turn electric actuators, and smart valve positioners.",
    description:
      "Complete valve automation packages pairing spring-return or double-acting pneumatic actuators and motorized electric actuators with 4–20 mA smart HART or electro-pneumatic (E/P) positioners and limit switch boxes.",
    specifications: [
      { parameter: "Actuator Types", value: "Pneumatic Rack & Pinion, Diaphragm Multi-Spring, Electric Quarter/Multi-Turn" },
      { parameter: "Air Supply (Pneumatic)", value: "3 to 7 Bar (Spring Return Fail-Open / Fail-Close or Double Acting)" },
      { parameter: "Positioner Input", value: "4–20 mA DC (Electro-Pneumatic / Smart HART) or 3–15 PSI Pneumatic" },
      { parameter: "Mounting Standard", value: "NAMUR / ISO 5211 Direct Valve Interface" },
      { parameter: "Accessories", value: "Limit Switch Boxes (APL), Position Feedback (4–20 mA), Handwheel Override" },
    ],
    variants: [
      { name: "Pneumatic Actuator + Smart HART Positioner", details: "Auto-calibrating digital positioner with diagnostic valve travel feedback." },
      { name: "Motorized Electric Actuator", details: "230V/415V AC modulating or on-off actuators for dampers, sluice gates, and remote valves." },
    ],
    applications: ["Furnace air/fuel damper control", "Automated butterfly & ball valve skids", "Modulating steam control loops"],
    standards: ["ISO 5211", "NAMUR VDI/VDE 3845", "IP67 / Ex-d"],
  },
  {
    id: "trd-06",
    slug: "cable-glands",
    name: "Cable Glands",
    shortName: "SS & Brass Cable Glands",
    category: "trading",
    order: 6,
    featured: false,
    keyHighlight: "SS316 & Brass | Single / Double Compression | Weatherproof & Flameproof",
    badgeText: "Armored Cable Termination",
    shortDescription:
      "SS and Brass single-compression, double-compression, and flameproof Ex-d cable glands with shrouds and earthing tags.",
    description:
      "Industrial cable glands providing mechanical retention, earth continuity for steel-wire armored (SWA) instrumentation/power cables, and IP66/Ex-d sealing at panels and field junction boxes.",
    specifications: [
      { parameter: "Materials", value: "Nickel-Plated Brass, Natural Brass, SS304, SS316" },
      { parameter: "Compression Types", value: "Single Compression, Double Compression (Weatherproof & Flameproof)" },
      { parameter: "Thread Sizes", value: "M16 to M75 Metric, 1/2\" to 3\" NPT / BSP, PG Threads" },
      { parameter: "Protection Class", value: "IP66 / IP68 Weatherproof; Ex-d IIC Flameproof" },
      { parameter: "Accessories", value: "PVC Shrouds, Earth Tags, Locknuts, Reducers & Stopping Plugs" },
    ],
    variants: [
      { name: "Double Compression Flameproof Cable Gland", details: "Dual seal on inner and outer cable sheath for Zone 1/2 hazardous installations." },
      { name: "SS316 / Brass Weatherproof Gland", details: "Corrosion-resistant armored and unarmored cable entry for outdoor panels." },
    ],
    applications: ["MCC, PDB & PLC panel cable glanding", "Field junction boxes & instrumentation trays", "Oil, chemical & mining plants"],
    standards: ["BS 6121", "IEC 60079-1", "IP66 / IP68"],
  },
  {
    id: "trd-07",
    slug: "digital-recorders",
    name: "Digital Recorders",
    shortName: "Digital Recorders",
    category: "trading",
    order: 7,
    featured: false,
    keyHighlight: "Paperless Multi-Channel Touch Recorders | USB/Ethernet/RS485 Modbus",
    badgeText: "Process Data Logging",
    shortDescription:
      "Multi-channel paperless digital recorders and chart recorders for continuous temperature, pressure, and flow audit logging.",
    description:
      "High-visibility TFT paperless recorders accepting universal thermocouple, RTD, mA, and voltage inputs with tamper-evident internal flash storage, USB export, and Ethernet/Modbus connectivity.",
    specifications: [
      { parameter: "Channel Capacity", value: "3, 6, 12, 18, 24, up to 48 Universal Channels" },
      { parameter: "Input Signals", value: "Thermocouples (K, J, R, S, B, N, T, E), Pt100, 4–20 mA, 0–10V DC" },
      { parameter: "Display", value: "5.6\" / 7\" / 10.4\" Color TFT LCD (Trend, Bargraph, Digital & Historical Views)" },
      { parameter: "Data Export & Comms", value: "USB Host, SD Card, Ethernet (TCP/IP), RS485 Modbus RTU" },
      { parameter: "Compliance", value: "Password-protected audit trail (21 CFR Part 11 options for Pharma)" },
    ],
    variants: [
      { name: "Paperless Graphic Recorder", details: "Multi-channel panel-mounted recorder with trend zoom and alarm event logs." },
      { name: "Circular / Strip Chart Recorder", details: "Direct drop-in replacement chart recorders for legacy furnace and autoclave panels." },
    ],
    applications: ["Heat-treatment & annealing furnaces", "Pharma autoclaves & stability chambers", "Boiler & ETP regulatory logging"],
    standards: ["CE", "Modbus RTU/TCP", "21 CFR Part 11 Options"],
  },
  {
    id: "trd-08",
    slug: "annunciators",
    name: "Annunciators",
    shortName: "Alarm Annunciators",
    category: "trading",
    order: 8,
    featured: false,
    keyHighlight: "4 to 48+ LED Windows | ISA Sequences | Built-in Hooter & Relay Outputs",
    badgeText: "Fault & Alarm Indication",
    shortDescription:
      "Microprocessor-based multi-window LED alarm annunciators with ISA sequences, first-out fault capture, and hooter outputs.",
    description:
      "Panel-mounted alarm annunciators engineered for rapid operator fault identification in MCCs, substations, boilers, and furnace control rooms. Features super-bright replaceable LED windows and field-selectable NO/NC inputs.",
    specifications: [
      { parameter: "Window Configurations", value: "4, 6, 8, 12, 16, 24, 32, up to 48 Windows (Red/Amber/Green/White)" },
      { parameter: "Alarm Sequences", value: "ISA-18.1 Standard (Manual Reset, Auto Reset, Ring-Back, First-Out)" },
      { parameter: "Auxiliary Supply", value: "Universal 90–270V AC/DC or 24V / 110V DC" },
      { parameter: "Fault Input", value: "Potential-free NO/NC contacts (Site selectable)" },
      { parameter: "Outputs & Controls", value: "Trip/Non-Trip Hooter Relays, Pushbuttons (Test, Mute, Ack, Reset) & RS485" },
    ],
    variants: [
      { name: "Standard Microprocessor Window Annunciator", details: "Flush-panel alarm unit for boiler, transformer, and compressor trip monitoring." },
      { name: "First-Out Sequence Annunciator", details: "Flashes the root-cause first-trip window distinctly during cascading plant shutdowns." },
    ],
    applications: ["Control & relay panels", "Boiler & turbine alarm consoles", "Furnace & substation fault panels"],
    standards: ["ISA-18.1", "IS 8686", "EMI/EMC Industrial Grade"],
  },
  {
    id: "trd-09",
    slug: "flow-meters",
    name: "Flow Meters",
    shortName: "Flow Meters & Rotameters",
    category: "trading",
    order: 9,
    featured: false,
    keyHighlight: "Electromagnetic, Vortex, Mass, Turbine & Purge Rotameters",
    badgeText: "Inline & Insertion Metering",
    shortDescription:
      "Electromagnetic, vortex, turbine, mass flow meters, and glass/metal-tube variable-area purge rotameters.",
    description:
      "Comprehensive range of industrial flow meters for conductive liquids, slurries, saturated/superheated steam, compressed air, and low-flow purge streams—available with local totalizers and 4–20 mA / pulse / Modbus outputs.",
    specifications: [
      { parameter: "Flow Technologies", value: "Electromagnetic (Magflow), Vortex, Turbine, Thermal Mass, Oval Gear, Rotameter" },
      { parameter: "Line Size Coverage", value: "DN6 (Purge) up to DN1000+ (Magflow)" },
      { parameter: "Accuracy", value: "±0.5% of rate (Magflow) | ±1.0% (Vortex/Turbine) | ±2.0% FSD (Rotameters)" },
      { parameter: "Liner & Electrode Options", value: "PTFE, PFA, Neoprene, Rubber; SS316L, Hastelloy C, Titanium" },
      { parameter: "Outputs", value: "Local LCD Flow/Totalizer, 4–20 mA, Pulse, HART, RS485 Modbus" },
    ],
    variants: [
      { name: "Electromagnetic Flow Meter (Magflow)", details: "Obstruction-less volumetric meter for water, effluent, pulp, and chemical slurries." },
      { name: "Vortex Shedding Flow Meter", details: "Temperature/pressure compensated mass flow metering for steam and gases." },
      { name: "Glass & Metal-Tube Purge Rotameters", details: "Variable-area direct-reading flow indicators with optional needle valves and alarm switches." },
    ],
    applications: ["ETP/STP & water utility billing", "Steam boiler & compressed air auditing", "Seal-water & analyzer purge monitoring"],
    standards: ["ISO 4064 / OIML", "Wet-Calibrated Test Certificates"],
  },
  {
    id: "trd-10",
    slug: "pid-controllers",
    name: "PID Controllers",
    shortName: "PID Controllers",
    category: "trading",
    order: 10,
    featured: false,
    keyHighlight: "Auto-Tuning Universal Input | Relay / SSR / 4–20 mA Control & Ramp-Soak",
    badgeText: "Closed-Loop Process Control",
    shortDescription:
      "DIN panel-mounted auto-tuning PID process controllers, temperature controllers, and programmable ramp-soak profile controllers.",
    description:
      "High-precision digital PID controllers featuring fast auto-tuning, universal thermocouple/RTD/analog inputs, dual display PV/SV readouts, and versatile control outputs (Relay, SSR drive, 4–20 mA, Triac) for heating, cooling, and pressure loops.",
    specifications: [
      { parameter: "Panel Cutout Sizes", value: "48×48 mm (1/16 DIN), 48×96 mm, 72×72 mm, 96×96 mm (1/4 DIN)" },
      { parameter: "Universal Inputs", value: "K, J, R, S, B, N, T, E Thermocouples, Pt100 RTD, 4–20 mA, 0–10V DC" },
      { parameter: "Control Modes", value: "Auto-Tune PID, On/Off, Heat-Cool Dual Output, Motorized Valve Control" },
      { parameter: "Control Outputs", value: "Relay, SSR Pulse, Linear 4–20 mA / 0–10V, Retransmission & Alarm Relays" },
      { parameter: "Advanced Functions", value: "Multi-segment Ramp/Soak Profiling, RS485 Modbus RTU" },
    ],
    variants: [
      { name: "Universal Auto-Tuning PID Controller", details: "Precision single-loop temperature/pressure controller with dual 4-digit LED display." },
      { name: "Programmable Ramp-Soak Profile Controller", details: "Multi-step heating/cooling profile execution for annealing furnaces, kilns, and ovens." },
    ],
    applications: ["Heat-treatment & glass annealing ovens", "Extruder & injection molding zones", "Process steam/heat-exchanger loops"],
    standards: ["CE / UL", "Modbus RTU RS485"],
  },
  {
    id: "trd-11",
    slug: "plc-spare-cards",
    name: "PLC & Spare Cards",
    shortName: "PLC & Spare Cards",
    category: "trading",
    order: 11,
    featured: false,
    keyHighlight: "CPUs, DI/DO/AI/AO Modules, Power Supplies, HMIs & Legacy Spare Cards",
    badgeText: "Industrial Automation Hardware",
    shortDescription:
      "Programmable Logic Controllers (PLCs), expansion I/O modules, communication cards, HMIs, and hard-to-source plant spare cards.",
    description:
      "Supply and replacement sourcing for modular and compact PLC platforms—including CPUs, digital/analog I/O cards, thermocouple/RTD input modules, power supplies, backplanes, and operator HMIs for ongoing plant maintenance and upgrades.",
    specifications: [
      { parameter: "Hardware Scope", value: "Compact & Modular PLCs, CPUs, DI/DO, AI/AO, TC/RTD Cards, Comms Modules" },
      { parameter: "I/O Signal Standards", value: "24V DC Sink/Source, Relay DO, 4–20 mA, 0–10V, Pt100 / Thermocouple" },
      { parameter: "Protocols Supported", value: "Modbus RTU/TCP, Profibus DP, Profinet, Ethernet/IP, OPC UA" },
      { parameter: "HMI Sizes", value: "4.3\", 7\", 10.1\", 15\" Industrial Color Touch HMIs" },
      { parameter: "Lifecycle Support", value: "New panel integration + legacy replacement spare card sourcing" },
    ],
    variants: [
      { name: "Modular PLC Systems & Expansion I/O", details: "High-speed rack PLCs for multi-zone furnaces, batch plants, and conveyors." },
      { name: "Replacement Spare I/O & CPU Cards", details: "Tested replacement modules minimizing unplanned downtime in running plants." },
    ],
    applications: ["Automated batching & furnace sequencing", "Material handling & conveyor interlocks", "Plant PLC spares & retrofits"],
    standards: ["IEC 61131-3 Compatible", "Industrial EMC Rated"],
  },
  {
    id: "trd-12",
    slug: "digital-indicators",
    name: "Digital Indicators",
    shortName: "Digital Indicators",
    category: "trading",
    order: 12,
    featured: false,
    keyHighlight: "Universal Process Indicators & Molten Metal Temperature Indicators",
    badgeText: "Process & Foundry Readouts",
    shortDescription:
      "Panel-mount universal process indicators, multi-channel scanners, jumbo displays, and molten metal temperature indicators.",
    description:
      "Bright, factory-floor readable digital indicators accepting mA, V, RTD, and thermocouple signals—including specialized peak-hold Molten Metal Temperature Indicators engineered for foundry and aluminum/steel pouring floors.",
    specifications: [
      { parameter: "Display Types", value: "4-Digit / 5-Digit High-Brightness LED (Panel & 4\"/6\" Jumbo Wall Mount)" },
      { parameter: "Inputs", value: "4–20 mA, 0–10V, Pt100, Types K, J, R, S, B (Dip Thermocouple)" },
      { parameter: "Special Foundry Mode", value: "Molten Metal Peak-Hold, Plateau Detection & Ready/Measure/Complete Lamps" },
      { parameter: "Transmitter Power", value: "Built-in 24V DC Loop Power Supply (for 2-wire transmitters)" },
      { parameter: "Options", value: "2 Alarm Relays, Isolated 4–20 mA Retransmission, RS485 Modbus" },
    ],
    variants: [
      { name: "Molten Metal Temperature Indicator", details: "Dedicated peak-hold dip pyrometer display with status hooter/lamp for foundries & steel melting." },
      { name: "Universal Process & Multi-Channel Scanner", details: "8- or 16-channel panel scanner monitoring bearing, winding, and zone temperatures." },
    ],
    applications: ["Aluminum, brass & steel foundry pouring bays", "Motor winding & bearing scanning", "Local/control-room transmitter readouts"],
    standards: ["CE", "Modbus RTU RS485"],
  },
  {
    id: "trd-13",
    slug: "drives",
    name: "Drives",
    shortName: "AC / DC Drives (VFDs)",
    category: "trading",
    order: 13,
    featured: false,
    keyHighlight: "0.37 kW to 500+ kW | Vector Control AC VFDs, Soft Starters & DC Drives",
    badgeText: "Motor Speed & Torque Control",
    shortDescription:
      "Industrial AC Variable Frequency Drives (VFDs), soft starters, and DC drives for pumps, fans, conveyors, and rolling mills.",
    description:
      "Energy-saving and precision speed-control drives engineered for heavy-duty industrial torques and continuous operation. Supplied standalone or integrated inside Yonex custom VFD panels with harmonic chokes and bypass switchgear.",
    specifications: [
      { parameter: "Power Rating", value: "0.37 kW up to 500+ kW (Single-Phase 230V & Three-Phase 415V / 690V)" },
      { parameter: "Control Methods", value: "V/f, Sensorless Vector Control (SVC), Closed-Loop Flux Vector" },
      { parameter: "Overload Capacity", value: "150% for 60s (Heavy Duty) / 120% for 60s (Normal Duty)" },
      { parameter: "Built-in Features", value: "PID Pump/Fan Macro, Braking Chopper, RS485 Modbus, Safety Torque Off (STO)" },
      { parameter: "Protection", value: "IP20 Panel Mount & IP55/IP65 Wall Mount" },
    ],
    variants: [
      { name: "Heavy-Duty Vector AC VFD", details: "High starting torque drives for crushers, extruders, hoists, and mixers." },
      { name: "Pump / HVAC Variable Torque VFD & Soft Starter", details: "Energy-optimized drives and smooth voltage-ramp soft starters for ID/FD fans and pumps." },
    ],
    applications: ["ID/FD furnace fans & blowers", "Centrifugal pumps & cooling towers", "Conveyors, mixers & rolling mills"],
    standards: ["IEC 61800", "CE / RoHS"],
  },
  {
    id: "trd-14",
    slug: "solenoid-valves",
    name: "Solenoid Valves (SOV)",
    shortName: "Solenoid Valves (SOV)",
    category: "trading",
    order: 14,
    featured: false,
    keyHighlight: "2/2, 3/2 & 5/2 Way | NAMUR & Inline | Weatherproof & Flameproof Ex-d",
    badgeText: "Pneumatic & Fluid Switching",
    shortDescription:
      "2/2-way, 3/2-way, and 5/2-way brass and SS316 solenoid valves in inline and NAMUR actuator-mount configurations.",
    description:
      "Fast-acting solenoid valves for pneumatic actuator piloting, steam/gas shut-off, and water/oil automation skids. Offered with 24V DC, 110V AC, and 230V AC low-power coils in Weatherproof IP67 and Flameproof Ex-d enclosures.",
    specifications: [
      { parameter: "Port Configurations", value: "2/2-Way (NC/NO), 3/2-Way, 5/2-Way & 5/3-Way" },
      { parameter: "Port Sizes", value: "1/8\", 1/4\", 3/8\", 1/2\", 3/4\", 1\", 2\" BSP / NPT & NAMUR Flange" },
      { parameter: "Body Materials", value: "Forged Brass, SS316, Anodized Aluminum" },
      { parameter: "Coil Voltages", value: "24V DC, 110V AC, 230V AC (Class H insulation, Continuous Duty)" },
      { parameter: "Enclosure", value: "DIN 43650 Plug IP65/IP67 & Flameproof Ex-d IIC" },
    ],
    variants: [
      { name: "NAMUR 3/2 & 5/2 Pneumatic Pilot SOV", details: "Direct-mount solenoid valves for quarter-turn rack-and-pinion valve actuators." },
      { name: "SS316 / Brass Inline Process SOV", details: "Direct-acting and pilot-operated valves for air, water, steam, and light oil." },
    ],
    applications: ["Pneumatic control & on-off valve piloting", "Baghouse pulse-jet dust collectors", "Burner fuel/air safety shut-off"],
    standards: ["NAMUR Interface", "IP67 / Ex-d IIC"],
  },
  {
    id: "trd-15",
    slug: "air-filter-regulators",
    name: "Air Filter Regulators",
    shortName: "Air Filter Regulators",
    category: "trading",
    order: 15,
    featured: false,
    keyHighlight: "5–40 Micron Filtration | SS316 & Die-Cast Al | With Pressure Gauge",
    badgeText: "Instrument Air Conditioning",
    shortDescription:
      "Instrument-grade air filter regulators (AFR) and FRL units delivering clean, dry, pressure-regulated air to positioners and actuators.",
    description:
      "Precision diaphragm-operated Air Filter Regulators removing moisture, oil mist, and particulates from plant instrument air headers before feeding control valve positioners, I/P converters, and pneumatic transmitters.",
    specifications: [
      { parameter: "Port Sizes", value: "1/4\", 3/8\", 1/2\" NPT / BSP" },
      { parameter: "Filtration Rating", value: "5 Micron / 25 Micron / 40 Micron Sintered Bronze or SS Element" },
      { parameter: "Max Supply Pressure", value: "Up to 17 Bar (250 PSI); Regulated Output: 0–2, 0–4, 0–7, 0–10 Bar" },
      { parameter: "Body Material", value: "Die-Cast Aluminum (Epoxy Coated) or SS316 (NACE Compliant)" },
      { parameter: "Included Accessories", value: "50 mm Pressure Gauge, Manual/Auto Condensate Drain & Mounting Bracket" },
    ],
    variants: [
      { name: "Die-Cast Aluminum Instrument AFR", details: "Compact, high-flow air set for pneumatic control valves and actuators." },
      { name: "SS316 Corrosion-Resistant AFR", details: "All-stainless construction for coastal, chemical, and refinery environments." },
    ],
    applications: ["Control valve positioner air supply", "I/P & P/I converter headers", "Pneumatic actuator & cylinder manifolds"],
    standards: ["NACE MR0175 (SS316 option)", "ISO 8573 Instrument Air Prep"],
  },
  {
    id: "trd-16",
    slug: "detectors-and-converters",
    name: "Detectors and Converters",
    shortName: "Detectors & Converters",
    category: "trading",
    order: 16,
    featured: false,
    keyHighlight: "CO Gas Detectors, FF-to-Modbus Converters, Analyzers, FLP Accessories & Lab Tools",
    badgeText: "Safety, Protocol & Plant Auxiliaries",
    shortDescription:
      "CO & toxic/combustible gas detectors, FF-to-Modbus converters, process analyzers, FLP JB/hooters/lamps, relays, muffle furnaces, and measuring tools.",
    description:
      "Specialized safety detection, industrial protocol conversion, analytical instrumentation, flameproof field auxiliaries, and calibration/lab equipment rounding out Yonex's single-source plant supply capability.",
    specifications: [
      { parameter: "Gas Detectors", value: "CO (Carbon Monoxide), O2, H2S, LEL Combustible Gas (4–20 mA / Relay / Ex-d)" },
      { parameter: "Protocol Converters", value: "Foundation Fieldbus (FF) to Modbus, HART-to-Modbus, RS485/Ethernet Isolators" },
      { parameter: "Process Analyzers", value: "pH, Conductivity, Dissolved Oxygen, Turbidity & Flue Gas Analyzers" },
      { parameter: "FLP Field Auxiliaries", value: "Flameproof Junction Boxes (JB), FLP Hooters, FLP Warning Lamps & Pushbutton Stations" },
      { parameter: "Lab & Maintenance Tools", value: "Muffle Furnaces, Dry-Block Calibrators, Dead-Weight Testers & Measuring Tackles" },
    ],
    variants: [
      { name: "CO & Combustible Gas Detectors", details: "Fixed wall-mount and duct transmitters protecting steel plants, blast furnaces, and boiler houses." },
      { name: "FF-to-Modbus & Signal Converters", details: "DIN-rail industrial gateways and galvanic signal isolators / splitters." },
      { name: "Process Analyzers & Lab Muffle Furnaces", details: "Online water/gas quality analyzers plus laboratory muffle furnaces and calibration tackles." },
      { name: "FLP Junction Boxes, Hooters, Lamps & Relays", details: "Ex-d certified field signaling hardware and industrial auxiliary relays." },
    ],
    applications: ["Blast furnace & boiler house CO safety monitoring", "Legacy PLC / Fieldbus network integration", "Hazardous zone signaling & plant lab QA"],
    standards: ["Ex-d IIA/IIB/IIC", "Modbus / HART / FF", "ISO Traceable"],
  },
];

export const MANUFACTURING_PRODUCTS = PRODUCTS.filter((p) => p.category === "manufacturing").sort(
  (a, b) => a.order - b.order
);

export const TRADING_PRODUCTS = PRODUCTS.filter((p) => p.category === "trading").sort(
  (a, b) => a.order - b.order
);

export const FEATURED_MANUFACTURED_SLUGS = [
  "pressure-gauges",
  "temperature-gauges",
  "level-gauges",
  "flow-level-switches",
  "temperature-sensors",
  "control-panels",
  "flow-sensors",
  "industrial-hardware-fittings",
];

export const FEATURED_MANUFACTURED_PRODUCTS = FEATURED_MANUFACTURED_SLUGS.map(
  (slug) => PRODUCTS.find((p) => p.slug === slug)!
).filter(Boolean);

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
