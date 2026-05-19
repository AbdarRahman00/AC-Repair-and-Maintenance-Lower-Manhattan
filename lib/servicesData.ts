export interface ServiceDetail {
  title: string;
  slug: string;
  shortDesc: string;
  longDesc: string;
  seoTitle: string;
  seoDesc: string;
  localKeyword: string;
  symptoms: string[];
  process: { step: string; title: string; desc: string }[];
  faqs: { question: string; answer: string }[];
  iconName: string;
  urgencyText: string;
  features: string[];
}

export const servicesData: Record<string, ServiceDetail> = {
  "ac-repair": {
    title: "AC Repair",
    slug: "ac-repair",
    shortDesc: "Fast, certified air conditioning repair in Lower Manhattan. Same-day emergency service to restore your cool comfort quickly.",
    longDesc: "When the Manhattan summer heat spikes, a broken air conditioner is more than an inconvenience—it's an emergency. At AC Repair and Maintenance Lower Manhattan, we provide fast, certified AC repairs for all major makes and models. Our licensed technicians are highly trained to diagnose and fix cooling failures quickly, ensuring minimal downtime for your home or business.",
    seoTitle: "AC Repair Lower Manhattan | Certified Cooling Repair NYC",
    seoDesc: "Fast & reliable AC repair in Lower Manhattan. Same-day service, 4.4 Google-rated, licensed HVAC technicians at (646) 921-4202. Book now!",
    localKeyword: "AC Repair Lower Manhattan",
    symptoms: [
      "AC blowing warm or room-temperature air",
      "Strange banging, squealing, or rattling noises",
      "Frequent cycles or unit refusing to turn on",
      "Unexplained spike in monthly utility bills",
      "Water leaking or pooling around the indoor unit"
    ],
    process: [
      { step: "1", title: "Diagnostic Call & Arrival", desc: "We arrive quickly in our fully-stocked mobile HVAC units, ready to troubleshoot your cooling system." },
      { step: "2", title: "Transparent Quote", desc: "We identify the core failure and provide a clear, upfront repair quote before starting any work." },
      { step: "3", title: "Precision Repair", desc: "Using advanced equipment and OEM parts, we resolve the issue and restore optimal coolant pressures." },
      { step: "4", title: "Systems Check", desc: "We run a comprehensive multi-point check to ensure the repair is solid and your unit operates at peak efficiency." }
    ],
    faqs: [
      { question: "How fast can you repair my AC in Lower Manhattan?", answer: "We offer same-day diagnostics and priority emergency AC repair services throughout Lower Manhattan. Most repairs are completed within hours of arrival." },
      { question: "Why is my AC running but blowing warm air?", answer: "This is typically caused by a dirty air filter, a failing compressor, refrigerant leaks, or a frozen evaporator coil. We recommend turning it off and calling us immediately to avoid motor burnout." },
      { question: "Do you repair older central AC units?", answer: "Yes. Our technicians are certified to work on older legacy systems as well as state-of-the-art modern inverter AC systems." }
    ],
    iconName: "Wind",
    urgencyText: "Need immediate AC repair? We have technicians on standby in Lower Manhattan. Call (646) 921-4202 now!",
    features: ["Same-Day Emergency Service", "Fully Licensed & Insured", "Upfront Flat-Rate Pricing", "All Brands Serviced"]
  },
  "ac-maintenance": {
    title: "AC Maintenance",
    slug: "ac-maintenance",
    shortDesc: "Extend your system's lifespan and lower energy bills with premium seasonal air conditioning maintenance and safety checks.",
    longDesc: "Preventative AC maintenance is the single best way to ensure your air conditioning runs flawlessly all summer long. Our comprehensive maintenance programs are designed to optimize efficiency, lower energy consumption, and identify minor component wear before it turns into a costly breakdown. Protect your HVAC investment with Manhattan's trusted specialists.",
    seoTitle: "AC Maintenance Lower Manhattan | Seasonal AC Tune-Up NYC",
    seoDesc: "Professional AC maintenance in Lower Manhattan. Prevent breakdowns, cut energy costs, and boost performance. Schedule your tune-up today!",
    localKeyword: "AC Maintenance Lower Manhattan",
    symptoms: [
      "Reduced airflow coming from registers",
      "Musty or dusty odors when the AC starts up",
      "System runs constantly without reaching thermostat goals",
      "Increased moisture levels in your home",
      "High energy bills during cooling seasons"
    ],
    process: [
      { step: "1", title: "Coil Cleaning", desc: "We clean both condenser and evaporator coils to ensure maximum heat transfer and cooling power." },
      { step: "2", title: "Electrical Calibration", desc: "We tighten electrical terminals, check contactors, and measure compressor and fan motor amp draws." },
      { step: "3", title: "Refrigerant Verification", desc: "We check coolant pressures to guarantee your system is fully charged and operating leak-free." },
      { step: "4", title: "Airflow Assessment", desc: "We replace dirty filters and inspect ducts to guarantee unrestricted, clean air circulation." }
    ],
    faqs: [
      { question: "How often should I maintain my AC unit in NYC?", answer: "We recommend professional maintenance at least once a year, ideally in early spring before the hot summer weather sets in." },
      { question: "Can regular maintenance reduce my electricity bills?", answer: "Absolutely. A well-maintained AC runs up to 25% more efficiently, directly translating to lower monthly utility bills in New York City." },
      { question: "What is included in your standard AC maintenance plan?", answer: "Our plan includes a detailed coil cleaning, electrical safety check, refrigerant pressure testing, blower motor lubrication, and a complete system calibration." }
    ],
    iconName: "Wrench",
    urgencyText: "Prevent summer breakdowns! Book your custom AC maintenance service in Lower Manhattan today. Call (646) 921-4202.",
    features: ["Comprehensive 20-Point Check", "Lower Utility Bills", "Manufacturer Warranty Compliance", "Extended Equipment Life"]
  },
  "ac-installation": {
    title: "AC Installation",
    slug: "ac-installation",
    shortDesc: "Upgrade to premium, high-efficiency cooling. Custom engineered AC installation for Manhattan homes, lofts, and offices.",
    longDesc: "When it's time to replace an old, inefficient cooling system or install a brand new setup, expert engineering is critical. At AC Repair and Maintenance Lower Manhattan, we accurately calculate the cooling loads of your NYC space to install the perfect premium brand system. Enjoy whisper-quiet, ice-cold performance and optimized air distribution.",
    seoTitle: "AC Installation Lower Manhattan | Premium AC Replacement NYC",
    seoDesc: "Professional AC installation and replacement in Lower Manhattan. Energy-efficient systems, seamless retrofits, and expert styling. Free estimates!",
    localKeyword: "AC Installation Lower Manhattan",
    symptoms: [
      "Your current system is more than 10-15 years old",
      "Frequent, expensive repairs are costing too much",
      "R22 refrigerant system that is obsolete and costly to fix",
      "Uneven temperatures across rooms or multi-story apartments",
      "Desire for high-efficiency modern smart systems"
    ],
    process: [
      { step: "1", title: "Expert Load Calculation", desc: "We measure your room sizes, windows, and insulation to engineer the ideal system BTU sizing." },
      { step: "2", title: "System Selection", desc: "We help you select high-SEER systems from top manufacturers that fit your budget and layout." },
      { step: "3", title: "Precision Fitting", desc: "Our technicians install the new unit, secure all line sets, and pressure-test structural seals." },
      { step: "4", title: "Owner Orientation", desc: "We configure your thermostat, test full cycles, and teach you how to maximize your new system's features." }
    ],
    faqs: [
      { question: "How long does a new AC installation take?", answer: "Most residential retrofits are completed within one business day, including removal of your old equipment and full cleanup." },
      { question: "What brands of air conditioners do you install?", answer: "We install premium energy-efficient systems from Mitsubishi, Daikin, Carrier, Trane, Lennox, and Fujitsu, ensuring maximum durability." },
      { question: "Do you offer financing for new AC units?", answer: "Yes, we offer flexible financing options and rebate assistance to make your upgrade affordable. Call us to discuss options!" }
    ],
    iconName: "Cpu",
    urgencyText: "Ready for an energy-efficient upgrade? Get a professional, customized AC installation estimate today! Call (646) 921-4202.",
    features: ["Free Estimate on System Upgrades", "Energy Star Rated Systems", "Perfect Load Sizing", "100% Satisfaction Guarantee"]
  },
  "emergency-ac-repair": {
    title: "Emergency AC Repair",
    slug: "emergency-ac-repair",
    shortDesc: "24/7 emergency AC repair in Lower Manhattan. Fast, reliable technicians dispatch immediately to restore cooling.",
    longDesc: "HVAC failures don't stick to convenient business hours. When your AC dies on a scorching NYC night or weekend, our 24/7 emergency dispatch team is ready to act. We specialize in fast, late-night, and holiday responses for homes, retail locations, and high-rise apartments across Lower Manhattan. Your comfort is our immediate priority.",
    seoTitle: "Emergency AC Repair Lower Manhattan | 24/7 HVAC Service NYC",
    seoDesc: "24/7 emergency AC repair in Lower Manhattan. Same-day emergency dispatch, reliable licensed technicians, and flat-rate pricing. Call (646) 921-4202!",
    localKeyword: "Emergency AC Repair Manhattan",
    symptoms: [
      "AC completely dead during high summer heat alerts",
      "Electrical sparking, burning smells, or smoking from your unit",
      "Server room cooling failure threatening business operations",
      "Severe indoor water flooding coming from suspended units",
      "Elderly, infants, or pets in dangerous indoor heat situations"
    ],
    process: [
      { step: "1", title: "Immediate Dispatch", desc: "Our 24-hour service coordinators answer your call and dispatch the nearest local service truck." },
      { step: "2", title: "Urgent Containment", desc: "We immediately secure any electrical hazards, leaks, or safety risks upon arrival." },
      { step: "3", title: "Rapid Recovery", desc: "We diagnose the fault and replace standard failing components (capacitors, fans, controls) on the spot." },
      { step: "4", title: "Safe Calibration", desc: "We test safety limits and verify stable pressures to make sure your space remains safely cooled." }
    ],
    faqs: [
      { question: "Do you charge extra for emergency or weekend calls?", answer: "We provide upfront, flat-rate pricing for all emergency calls so you know the exact cost before work begins. No hidden fees." },
      { question: "How long does it take for an emergency technician to arrive?", answer: "Because we are located right in Lower Manhattan, our emergency response times are usually under 60-90 minutes." },
      { question: "Can you fix commercial server room systems after hours?", answer: "Yes, we specialize in high-priority critical cooling repairs for server rooms, retail outlets, and commercial spaces 24/7." }
    ],
    iconName: "Flame",
    urgencyText: "CRITICAL COOLING EMERGENCY? Don't wait in the heat! Call our 24/7 hotlines immediately at (646) 921-4202.",
    features: ["24/7 Rapid Dispatch", "Fully Stocked Service Vehicles", "Local Manhattan Technicians", "Emergency Safety Containment"]
  },
  "hvac-repair": {
    title: "HVAC Repair",
    slug: "hvac-repair",
    shortDesc: "Complete HVAC diagnostic and repair services. Certified troubleshooting for heating, ventilation, and air conditioning systems.",
    longDesc: "Your HVAC system controls your home's entire climate. When heating, ventilation, or air conditioning subsystems fail, you need versatile technicians who understand the complex interplay between electrical circuits, air handlers, and control loops. We repair all types of complex hybrid and dual-fuel climate systems in Lower Manhattan.",
    seoTitle: "HVAC Repair NYC | Complete Climate System Repair Manhattan",
    seoDesc: "Expert HVAC repair in NYC & Lower Manhattan. Licensed troubleshooting for all heating, cooling, and ventilation systems. Same-day service!",
    localKeyword: "HVAC Repair NYC",
    symptoms: [
      "Thermostat display blank or not communicating with HVAC units",
      "Loud grinding or metallic rattling sounds from ventilation shafts",
      "Uneven airflow with hot or cold spots throughout the floor",
      "Constant cycling where the HVAC turns on and off every minute",
      "Musty carbon-like smell coming through ventilation ducts"
    ],
    process: [
      { step: "1", title: "Comprehensive Diagnosis", desc: "We run advanced system scans to analyze thermostat links, logic boards, and safety switches." },
      { step: "2", title: "Electrical Assessment", desc: "We measure compressor loads, relay switch currents, and motor capacitor values." },
      { step: "3", title: "Certified Resolution", desc: "Our techs replace worn parts, fix refrigerant circuits, or clear faulty condensation drains." },
      { step: "4", title: "Airflow Balancing", desc: "We measure duct static pressure to verify uniform air volume delivery throughout your property." }
    ],
    faqs: [
      { question: "What is the difference between AC repair and HVAC repair?", answer: "AC repair focuses strictly on the cooling subsystem. HVAC repair is a broader service addressing heating, ventilation, ducting, smart dampers, and integrated controls." },
      { question: "Can a faulty thermostat prevent my HVAC from running?", answer: "Yes, thermostat wiring failures or outdated software often prevent the system from getting signal commands. We replace and calibrate control lines." },
      { question: "Do you repair commercial air handlers in Lower Manhattan?", answer: "Yes, we service light-commercial and residential multi-zone HVAC air handlers and dual-stage systems." }
    ],
    iconName: "Thermometer",
    urgencyText: "Complete HVAC system diagnostics and repair in Lower Manhattan. Keep your indoor air perfect. Call (646) 921-4202.",
    features: ["All-in-One HVAC Experts", "Advanced System Scans", "Fast Same-Day Diagnostics", "Licensed & Insured Experts"]
  },
  "hvac-maintenance": {
    title: "HVAC Maintenance",
    slug: "hvac-maintenance",
    shortDesc: "Premium, multi-point HVAC maintenance. Keep your heating, cooling, and ventilation systems running at Peak Performance.",
    longDesc: "Integrated HVAC systems require comprehensive, multi-season maintenance to remain reliable and efficient. Our preventative services look at the whole picture—checking burner assemblies in winter and compressor coils in summer, testing smart thermostats, and ensuring perfect duct pressure. Protect your NYC real estate with professional care.",
    seoTitle: "HVAC Maintenance NYC | Year-Round HVAC Tune-Up Manhattan",
    seoDesc: "Professional HVAC maintenance plans in NYC. Certified seasonal inspections, safety checkups, and tune-ups. Protect your home and comfort!",
    localKeyword: "HVAC Maintenance NYC",
    symptoms: [
      "Slow response times when shifting from cooling to heating",
      "Visible dust coating ventilation grills and vents",
      "Slightly damp air or persistent humidity control issues",
      "Minor noises that indicate bearing wear or loose belt drives",
      "No service tag indicating professional inspection in the last 12 months"
    ],
    process: [
      { step: "1", title: "Integrated Inspection", desc: "We audit the complete thermodynamic cycle, checking safety levels and logic codes." },
      { step: "2", title: "Dual Coil & Burner Clean", desc: "We clean cooling coils and inspect heating burner manifolds to secure maximum heat transfer." },
      { step: "3", title: "Sensor & Stat Calibration", desc: "We calibrate digital sensors, registers, dampers, and thermostat inputs." },
      { step: "4", title: "Duct & Static Check", desc: "We inspect connection boots, air filters, and calculate total external static pressure." }
    ],
    faqs: [
      { question: "Does my HVAC need maintenance twice a year?", answer: "Yes, dual systems (which heat in winter and cool in summer) require a spring cooling check and an autumn heating tune-up to remain fully protected." },
      { question: "Are maintenance contracts available for landlords in Manhattan?", answer: "Yes! We provide multi-unit discount plans and recurring scheduled maintenance for building owners and property managers in NYC." },
      { question: "What components break down most without maintenance?", answer: "Dirty air filters force fan motors to overheat, and dirty coils force compressors to run too hot, leading to premature capital failures." }
    ],
    iconName: "Activity",
    urgencyText: "Keep your multi-season systems running at peak reliability. Book your HVAC maintenance now. Call (646) 921-4202.",
    features: ["Priority Scheduling", "Dual Season Inspections", "Safety Burner & Coil Audit", "Reduced Capital Replacement Risks"]
  },
  "heating-repair": {
    title: "Heating Repair",
    slug: "heating-repair",
    shortDesc: "Fast, dependable heating repair services for Lower Manhattan. Restoring your warmth when NYC temperatures drop.",
    longDesc: "A freezing winter day in New York City with a broken heating system is a serious emergency. Our experienced technicians specialize in quick, expert heating repair services, troubleshooting electrical heaters, gas lines, heat pumps, and hot water components to ensure you stay warm and cozy when you need it most.",
    seoTitle: "Heating Repair Lower Manhattan | Emergency NYC Heating Services",
    seoDesc: "Emergency heating repair in Lower Manhattan. Same-day restoration, licensed local experts, transparent flat-rate pricing. Call (646) 921-4202!",
    localKeyword: "AC Repair Lower Manhattan",
    symptoms: [
      "Heater blowing room-temperature or cold air",
      "Strange popping, squealing, or rumbling noises from boilers",
      "Burners flickering yellow instead of burning clean blue",
      "Frequent short-cycling where the heat cuts out early",
      "Thermostat registers temperature drops but heater fails to start"
    ],
    process: [
      { step: "1", title: "Safety Diagnostics", desc: "We first check for dangerous gas leaks, carbon monoxide levels, or short circuits." },
      { step: "2", title: "Ignition & Element Check", desc: "We test hot surface igniters, thermocouple sensors, or electric coils." },
      { step: "3", title: "Component Replacement", desc: "We swap out worn components (gas valves, limit switches, draft motors) with OEM parts." },
      { step: "4", title: "Combustion Test", desc: "We measure draft draw and check clean burner fires to ensure safe, toxic-free warmth." }
    ],
    faqs: [
      { question: "What is causing my heater to blow cold air?", answer: "This is usually caused by a bad flame sensor, a faulty igniter, an extinguished pilot light, or a restricted safety limit switch." },
      { question: "Do you repair electric baseboard heaters?", answer: "Yes, we diagnose and repair all electrical heating elements, line-voltage thermostats, and relay contactors." },
      { question: "How quickly can you restore my heat in Manhattan?", answer: "Because NYC winters are severe, we treat heating failures as high-priority emergencies, with dispatch times usually under 90 minutes." }
    ],
    iconName: "FlameKindling",
    urgencyText: "Freezing indoors? Get immediate emergency heating repair in Lower Manhattan! Call (646) 921-4202.",
    features: ["Emergency Same-Day Response", "Gas & Carbon Safety Checks", "Highly Experienced Heating Techs", "Clear Upfront Quotes"]
  },
  "furnace-repair": {
    title: "Furnace Repair",
    slug: "furnace-repair",
    shortDesc: "Professional gas, electric, and oil furnace repairs. Keep your forced-air heating safe and warm throughout NYC's severe winters.",
    longDesc: "Furnaces are complex, high-power combustion systems. When they fail, you need certified HVAC experts who can solve the issue safely. At AC Repair and Maintenance Lower Manhattan, we diagnose gas line safety, high-limit switches, burner igniters, and blower fans to keep your central heating working cleanly and efficiently.",
    seoTitle: "Furnace Repair Lower Manhattan | Certified Furnace Service NYC",
    seoDesc: "Fast, certified furnace repair in Lower Manhattan. Experts in gas, electric, and heat-pump forced air systems. Call (646) 921-4202 now!",
    localKeyword: "Emergency HVAC Repair NYC",
    symptoms: [
      "Yellow or orange pilot light instead of clean blue",
      "High-pitched screeching or loud metallic grinding sounds",
      "Furnace blower runs continuously but doesn't blow warm air",
      "Frequent cycling or shutting off after only a few seconds",
      "Slight smell of natural gas or carbon fuel near the furnace closet"
    ],
    process: [
      { step: "1", title: "Fuel & Power Audit", desc: "We verify electrical supply, gas valve pressures, and flame sensor voltages." },
      { step: "2", title: "Heat Exchanger Inspection", desc: "We meticulously check for dangerous cracks in the steel chamber to prevent carbon leaks." },
      { step: "3", title: "System Cleaning & Repair", desc: "We clean carbon soot off burners, replace bad igniters, and replace failing blower capacitors." },
      { step: "4", title: "Carbon Monoxide Verification", desc: "We run computerized exhaust analyzers to guarantee absolute safety for your NYC home." }
    ],
    faqs: [
      { question: "Is a cracked furnace heat exchanger dangerous?", answer: "Yes, a cracked heat exchanger is highly dangerous because it allows carbon monoxide (CO) to leak into your home's air supply. We test for this immediately on every call." },
      { question: "How long do heating furnaces typically last?", answer: "A well-maintained furnace lasts between 15 to 20 years. If your unit is older and needs frequent repairs, we can help plan a high-efficiency replacement." },
      { question: "Can a dirty filter cause my furnace to shut off?", answer: "Yes, a clogged filter blocks airflow, causing the heat exchanger to overheat. This triggers the high-limit switch, automatically shutting the furnace down to prevent fires." }
    ],
    iconName: "Zap",
    urgencyText: "Furnace acting up or blowing cold air? Call the certified safety experts today at (646) 921-4202.",
    features: ["Heat Exchanger Safety Inspections", "Carbon Monoxide Safeguards", "Gas and Electric Experts", "All Major Furnace Brands"]
  },
  "ptac-unit-repair": {
    title: "PTAC Unit Repair",
    slug: "ptac-unit-repair",
    shortDesc: "Manhattan's premier PTAC (Packaged Terminal Air Conditioner) repair specialists. Serving high-rises, hotels, and apartments.",
    longDesc: "Packaged Terminal Air Conditioners (PTAC) are the standard heating and cooling systems for thousands of NYC high-rise apartments, co-ops, condominiums, and hotel rooms. These wall-sleeve units face unique environmental wear from city dust and humidity. We specialize in fast, comprehensive, in-apartment PTAC repairs and overhauls in Lower Manhattan.",
    seoTitle: "PTAC Repair Manhattan | NYC Wall Unit AC Specialists",
    seoDesc: "Specialized PTAC unit repair in Lower Manhattan & NYC. Serving high-rises, co-ops, and hotels. Prompt, professional wall-unit experts. Call now!",
    localKeyword: "PTAC Repair Manhattan",
    symptoms: [
      "Unit turns on but only blows lukewarm air",
      "Loud vibration or rattling noises against the wall sleeve",
      "Ice or heavy frost forming on the indoor front grill",
      "Water leaking onto baseboards or carpet underneath the unit",
      "Thermostat buttons or remote control sensors unresponsive"
    ],
    process: [
      { step: "1", title: "Sleeve & Seal Audit", desc: "We pull the chassis and check the wall sleeve, structural caulking, and outdoor louvers." },
      { step: "2", title: "Compressor & Fan Analysis", desc: "We test dual-shaft motors, fans, and measure starting amp draws." },
      { step: "3", title: "Coil Deep Cleaning", desc: "We wash out clogged condenser fins that cause the compressor to trip from restricted airflow." },
      { step: "4", title: "Reinstallation & Test", desc: "We seal the unit back into its chassis to prevent NYC drafts, testing full heating/cooling cycles." }
    ],
    faqs: [
      { question: "What is causing water to leak from my PTAC unit indoors?", answer: "This is usually caused by a clogged condensate drain pan, an unlevel wall sleeve, or blocked drainage weep holes on the exterior wall." },
      { question: "Can you repair my PTAC unit in my apartment, or does it need to go to a shop?", answer: "Over 90% of our PTAC repairs are completed right inside your Manhattan apartment in under two hours. We bring all necessary parts with us." },
      { question: "What brands of PTAC units do you repair?", answer: "We service all major PTAC brands, including Amana, McQuay, Islandaire, GE, Ice Air, and Friedrich." }
    ],
    iconName: "Grid",
    urgencyText: "PTAC unit vibrating, leaking, or blowing warm? Get expert, in-home NYC wall-unit repair today. Call (646) 921-4202.",
    features: ["In-Apartment Repair Specialists", "PTAC OEM Parts In Stock", "Sleeve Seal Draft Prevention", "Co-op & Condo Compliant"]
  },
  "ductless-mini-split-services": {
    title: "Ductless Mini Split Services",
    slug: "ductless-mini-split-services",
    shortDesc: "Premium ductless mini-split repair, installation, and deep cleaning. Clean, high-efficiency zone cooling for modern NYC spaces.",
    longDesc: "Ductless mini-split heat pumps offer the ultimate in high-efficiency, zoned comfort, making them highly popular in historic Lower Manhattan townhomes, loft spaces, and apartments. Our expert service technicians specialize in repairing, maintaining, and installing these sophisticated inverter-driven systems, ensuring whisper-quiet, perfect zone temperatures.",
    seoTitle: "Ductless Mini Split Lower Manhattan | NYC Heat Pump Service",
    seoDesc: "Premium mini-split services in Lower Manhattan. Expert repairs, deep cleaning, and high-efficiency installations from certified techs. Call (646) 921-4202!",
    localKeyword: "AC Repair Lower Manhattan",
    symptoms: [
      "Water dripping down the wall from the indoor wall cassette",
      "Ice buildup on the copper refrigerant lines or outdoor unit",
      "Foul, vinegar-like odors when the wall unit starts blowing",
      "Flashing check lights or remote commands not working",
      "Uneven cooling between different wall-mounted heads"
    ],
    process: [
      { step: "1", title: "Inverter Code Check", desc: "We connect diagnostic computers to read system sensors and inverter control frequencies." },
      { step: "2", title: "Deep Hydro-Wash", desc: "We use specialized pressurized bib systems to thoroughly clean dust and mold out of the blower wheel." },
      { step: "3", title: "Refrigerant Line Audit", desc: "We check flare connections and use leak detectors to secure vital coolant paths." },
      { step: "4", title: "Zoned Calibrations", desc: "We test independent operations of all heads to confirm balanced thermal zones." }
    ],
    faqs: [
      { question: "Why does my mini-split wall unit smell musty?", answer: "Ductless cassettes extract heavy moisture which can pool in the drain pan, promoting mold growth on the tight blower wheel. We perform a specialized chemical 'hydro-clean' to sanitize the unit completely." },
      { question: "How efficient are ductless mini-splits compared to window units?", answer: "Ductless mini-splits run up to 40% more efficiently than standard window units and provide whisper-quiet cooling and heating all year round." },
      { question: "What brands of mini-splits do you service?", answer: "We are factory-trained to service and install Mitsubishi (Mr. Slim), Daikin, Fujitsu, LG, and Gree systems." }
    ],
    iconName: "Layers",
    urgencyText: "Mini-split blinking red or dripping water? Get specialized ductless service in Lower Manhattan. Call (646) 921-4202.",
    features: ["Inverter System Specialists", "Specialized Hydro-Wash Cleaning", "Multi-Zone Controls Expertise", "Whisper-Quiet System Upgrades"]
  },
  "commercial-hvac-services": {
    title: "Commercial HVAC Services",
    slug: "commercial-hvac-services",
    shortDesc: "High-priority commercial HVAC repair, preventative maintenance, and installation for Manhattan businesses, retail, and offices.",
    longDesc: "When your commercial heating or cooling system fails, it affects employee productivity, customer comfort, and business operations. At AC Repair and Maintenance Lower Manhattan, we provide high-priority, commercial HVAC services tailored to the fast-paced requirements of NYC retailers, corporate offices, restaurants, and medical centers.",
    seoTitle: "Commercial HVAC Lower Manhattan | NYC Business Cooling Experts",
    seoDesc: "Commercial HVAC repair, maintenance, and system design in Lower Manhattan. Server room cooling, rooftop units, priority dispatch. Call (646) 921-4202!",
    localKeyword: "Emergency HVAC Repair NYC",
    symptoms: [
      "Hot spots in offices leading to customer or tenant complaints",
      "Server room temperature spikes risking hardware crashes",
      "Poor ventilation or stuffy, stale indoor air in retail locations",
      "High commercial energy bills without increased usage",
      "System breakdowns during peak summer or winter operating hours"
    ],
    process: [
      { step: "1", title: "Priority Dispatch", desc: "We treat commercial cooling failures as absolute priorities, dispatching commercial experts immediately." },
      { step: "2", title: "System Diagnostic", desc: "We check rooftop packages, split chillers, smart controls, and air flow lines." },
      { step: "3", title: "Rapid Repair & Recovery", desc: "We repair critical components, recharge coolant, or fix safety control loops to minimize business downtime." },
      { step: "4", title: "Air Balance & Certify", desc: "We verify total system air balance to ensure OSHA compliance and peak operating efficiency." }
    ],
    faqs: [
      { question: "Do you offer emergency response times for NYC retail locations?", answer: "Yes, we offer priority commercial service with dispatch times under 60 minutes for shops, restaurants, and offices in Lower Manhattan." },
      { question: "Do you manage server room cooling systems?", answer: "Yes, we repair and maintain high-precision, close-tolerance server room cooling units (CRAC) and split systems 24/7." },
      { question: "Are custom commercial preventative maintenance plans available?", answer: "Yes. We offer commercial maintenance agreements designed to fit your quarterly schedules, keeping your equipment reliable and lowering energy bills." }
    ],
    iconName: "Building",
    urgencyText: "Business heating or cooling down? Get commercial priority dispatch in Lower Manhattan now. Call (646) 921-4202.",
    features: ["Commercial Priority Dispatch", "Server Room Critical Cooling", "Quarterly PM Agreements", "Tenant Comfort Solutions"]
  },
  "ac-tune-up": {
    title: "Air Conditioning Tune-Up",
    slug: "ac-tune-up",
    shortDesc: "Optimize your air conditioner for summer. Deep cleaning, performance calibration, and safety inspection for ice-cold airflow.",
    longDesc: "An AC Tune-Up is a highly effective performance upgrade for your system. We perform a specialized thermodynamic calibration, checking refrigerant weights, scrubbing dirt off critical coils, clearing drain pans, and testing safety switches. Enjoy cooler indoor air and a quieter system.",
    seoTitle: "AC Tune-Up Lower Manhattan | Air Conditioning Calibration NYC",
    seoDesc: "Affordable, comprehensive AC tune-up in Lower Manhattan. Boost efficiency, lower electricity bills, and secure ice-cold airflow. Schedule now!",
    localKeyword: "AC Repair Lower Manhattan",
    symptoms: [
      "Warm air blowing intermittently from vents",
      "Loud startup clunks or hums from the condenser",
      "AC struggling to lower the temperature during heat waves",
      "Musty or humid odors circulating in your rooms",
      "System has not been tuned or checked in over 12 months"
    ],
    process: [
      { step: "1", title: "Filter & Coil Clean", desc: "We install fresh filters and spray down cooling coils to ensure maximum heat absorption." },
      { step: "2", title: "Amp & Volts Calibration", desc: "We inspect capacitors and calibrate motor loads to protect vital winding lifespans." },
      { step: "3", title: "Drain Line Flush", desc: "We blow out biological sludge from the condensation drain to completely prevent indoor flooding." },
      { step: "4", title: "Subcool & Superheat Test", desc: "We calculate thermal values to guarantee the absolute perfect refrigerant charge level." }
    ],
    faqs: [
      { question: "What is the difference between an AC Tune-Up and Maintenance?", answer: "A tune-up is a focused performance upgrade centered on optimizing electrical efficiency and cooling speed. Maintenance is a broad preventative service addressing long-term component wear and structural safety." },
      { question: "Can a tune-up make my AC run quieter?", answer: "Yes. Cleaning fans, tightening loose casings, and lubricating blower bearings significantly reduces system vibration and operating noise." },
      { question: "How long does a professional AC tune-up take?", answer: "A standard tune-up takes about 45 to 60 minutes per unit, leaving your system clean, calibrated, and ready for summer." }
    ],
    iconName: "Gauge",
    urgencyText: "Make sure your AC is ready for the next heat wave! Get a comprehensive tune-up today. Call (646) 921-4202.",
    features: ["Fast Calibration Boost", "Thermodynamic Testing", "Flooding Prevention Flush", "Whisper-Quiet System Operations"]
  },
  "thermostat-repair": {
    title: "Thermostat Repair",
    slug: "thermostat-repair",
    shortDesc: "Smart thermostat repair, calibration, and replacement. Connect and optimize Nest, Ecobee, and classic systems.",
    longDesc: "Your thermostat is the brain of your HVAC system. A faulty thermostat can lead to erratic temperature swings, constant cycling, or a complete lack of heating or cooling. Our expert technicians diagnose communication lines, repair digital control wiring, and configure modern smart thermostats to restore perfect control over your environment.",
    seoTitle: "Thermostat Repair Lower Manhattan | Smart Thermostat Setup NYC",
    seoDesc: "Expert thermostat repair and installation in Lower Manhattan. Setup Nest, Ecobee, and smart controls. Restore temperature precision today!",
    localKeyword: "AC Repair Lower Manhattan",
    symptoms: [
      "Thermostat screen is blank, flashing, or unresponsive",
      "AC or heater ignores thermostat settings or temperature requests",
      "ERR or communication codes showing on screen",
      "Erratic room temperatures that do not match set targets",
      "Desire to upgrade to WiFi-enabled smart controls"
    ],
    process: [
      { step: "1", title: "Power Supply Check", desc: "We verify batteries, C-wire voltage, and circuit breaker power." },
      { step: "2", title: "Control Wire Audit", desc: "We test control relays, dry contacts, and communication paths." },
      { step: "3", title: "Calibration & Test", desc: "We verify thermistor sensor accuracy against digital standards." },
      { step: "4", title: "Smart Programming", desc: "We configure WiFi settings, customize schedules, and walk you through remote apps." }
    ],
    faqs: [
      { question: "Can a bad thermostat prevent my heater or AC from starting?", answer: "Yes. If the internal relay switch fails or loses power, it cannot send the signal to start your HVAC. We can repair or replace the wiring to resolve this." },
      { question: "Do you install smart thermostats like Nest and Ecobee?", answer: "Yes, we are certified to install and program all leading smart thermostats, enabling you to control your home's climate from your smartphone." },
      { question: "What causes a thermostat to read temperatures incorrectly?", answer: "This is usually caused by dust buildup inside the casing, bad sensor calibration, or placing the thermostat too close to drafty windows or heat sources." }
    ],
    iconName: "ToggleRight",
    urgencyText: "Thermostat acting up, blank, or unresponsive? Restore temperature control in Lower Manhattan today. Call (646) 921-4202.",
    features: ["Nest & Ecobee Experts", "Control Wire Troubleshooting", "Sensor Calibration Check", "Comfort Schedule Setups"]
  },
  "air-filter-replacement": {
    title: "Air Filter Replacement",
    slug: "air-filter-replacement",
    shortDesc: "Breathe clean air and optimize system airflow. Professional high-efficiency filter fitting and indoor air scrubbing.",
    longDesc: "Dirty air filters are the number one cause of unexpected HVAC breakdowns. Clogged filters restrict vital airflow, placing immense strain on blower motors and causing cooling coils to freeze over. We provide scheduled, high-efficiency media filter replacement and system airflow optimization across Lower Manhattan.",
    seoTitle: "Air Filter Replacement Lower Manhattan | Clean HVAC Airflow NYC",
    seoDesc: "Professional air filter replacement in Lower Manhattan. Boost indoor air quality, secure clean airflow, and prevent system breakdowns. Book now!",
    localKeyword: "HVAC Maintenance NYC",
    symptoms: [
      "Thick gray dust visible on return vents and grills",
      "Airflow from supply registers feels weak or restricted",
      "Allergy symptoms or asthma flare-ups worsening indoors",
      "Musty, dusty smell circulating when fan runs",
      "Filters have not been inspected or replaced in over 90 days"
    ],
    process: [
      { step: "1", title: "Airflow Evaluation", desc: "We measure return static pressure to calculate current airflow restriction." },
      { step: "2", title: "Filter Selection", desc: "We supply and install the perfect MERV-rated filters matching your system." },
      { step: "3", title: "Chamber Sealing", desc: "We clean the filter tracks and seal access doors to prevent bypass air leaks." },
      { step: "4", title: "Flow Verification", desc: "We measure airflow volume at the vents to ensure smooth, high-capacity circulation." }
    ],
    faqs: [
      { question: "How often should I change my HVAC air filters in NYC?", answer: "Standard pleated filters should be replaced every 60-90 days. If you have pets, allergies, or live in high-density city areas, we recommend checking them every 30 days." },
      { question: "What is a MERV rating, and which one do I need?", answer: "MERV (Minimum Efficiency Reporting Value) measures a filter's ability to capture particles. Most residential systems run best on MERV 8 to 11. Higher MERV ratings can restrict airflow if the system isn't engineered for it." },
      { question: "Can a clogged filter cause my AC to freeze up?", answer: "Yes, restricted airflow prevents heat from reaching the evaporator coil, causing its temperature to drop below freezing and turn moisture into solid ice." }
    ],
    iconName: "Filter",
    urgencyText: "Improve your indoor air and protect your HVAC system. Schedule your professional filter check in Lower Manhattan now. Call (646) 921-4202.",
    features: ["High-MERV Clean Filters", "All Filter Sizes In Stock", "Static Pressure Diagnostics", "Allergy and Asthma Relief"]
  },
  "indoor-air-quality-services": {
    title: "Indoor Air Quality Services",
    slug: "indoor-air-quality-services",
    shortDesc: "Eliminate allergens, dust, and pathogens. Advanced UV air purifiers, humidifiers, and whole-home filtration systems.",
    longDesc: "Indoor air in NYC can contain up to five times more pollutants than outdoor air. Our indoor air quality (IAQ) solutions are designed to remove microscopic dust, pollen, mold spores, pet dander, and airborne viruses. Keep your family breathing healthy, fresh air with advanced air scrubbers and UV purification.",
    seoTitle: "Indoor Air Quality Lower Manhattan | UV Air Purifiers NYC",
    seoDesc: "Professional indoor air quality services in Lower Manhattan. Whole-house air purifiers, UV lights, and advanced filtration. Breathe clean air!",
    localKeyword: "AC Repair Lower Manhattan",
    symptoms: [
      "Persistent sneezing, dry throats, or itchy eyes indoors",
      "Heavy accumulation of dust on tables and shelves shortly after cleaning",
      "Stale, stuffy air or cooking smells that linger for days",
      "High indoor static electricity or extremely dry nasal passages",
      "Mold growth or high humidity levels in closets or ceilings"
    ],
    process: [
      { step: "1", title: "Air Quality Audit", desc: "We test your air for fine particulate matter (PM2.5), VOCs, and humidity levels." },
      { step: "2", title: "Custom IAQ Engineering", desc: "We design a customized purification system (UV lights, HEPA filtration, humidifiers) for your layout." },
      { step: "3", title: "Precision Installation", desc: "We integrate the air purifiers directly into your HVAC ductwork or air handler." },
      { step: "4", title: "Breathe Easy Calibration", desc: "We test the systems and confirm a dramatic drop in airborne particulates." }
    ],
    faqs: [
      { question: "How do UV light air purifiers work in HVAC systems?", answer: "UV-C germicidal lights are installed inside your air handler or ducts. As air passes through, the intense light disrupts the DNA of mold spores, bacteria, and viruses, sterilizing them completely." },
      { question: "Can IAQ services help with chronic allergies and asthma?", answer: "Yes. By installing HEPA-grade filtration and air scrubbers, we remove up to 99.97% of fine dust, pollen, and pet dander, providing substantial relief." },
      { question: "What is the ideal indoor humidity level for comfort and health?", answer: "The ideal indoor humidity level is between 35% and 50%. Too dry promotes virus survival; too humid promotes mold growth. We install humidifiers and dehumidifiers to maintain this perfect balance." }
    ],
    iconName: "ShieldAlert",
    urgencyText: "Breathe clean, fresh, and healthy air in Lower Manhattan today. Learn about our UV purification systems. Call (646) 921-4202.",
    features: ["Advanced UV-C Sterilization", "HEPA Whole-Home Filtration", "Particulate and VOC Audits", "Humidity Control Solutions"]
  }
};
