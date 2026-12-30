// Starting content for the Home and Services collections.
// It is written to MongoDB the first time the server starts with empty collections.

const home = {
  key: "home",
  title: "Clean power for your home and business",
  banner: {
    heading: "Cut your electricity bill with the sun",
    subheading:
      "Solar panels, batteries and smart cooling, designed, installed and looked after by one local team.",
    buttonText: "Get a free site visit",
  },
  highlights: [
    { title: "Free site survey", text: "We visit, measure your roof and usage, and give a written quote with no obligation." },
    { title: "Own installation team", text: "No sub-contractors. The people who design your system are the people who fit it." },
    { title: "25 year panel warranty", text: "Tier-1 panels with a 25 year performance warranty and 5 years of free service." },
    { title: "Help with subsidy forms", text: "We fill in the government subsidy and net-metering paperwork on your behalf." },
  ],
  stats: [
    { value: "1,200+", label: "Homes and shops powered" },
    { value: "8 MW", label: "Total capacity installed" },
    { value: "12 yrs", label: "In the business" },
    { value: "4.8 / 5", label: "Average customer rating" },
  ],
  steps: [
    { title: "Tell us about your usage", text: "Send your last electricity bill or fill in the enquiry form below." },
    { title: "We visit and plan", text: "Our engineer checks the roof, shade and wiring and prepares the quote." },
    { title: "Installation in 3 to 5 days", text: "Most homes are finished in under a week, including the meter application." },
    { title: "Start saving", text: "Track generation on your phone and call us any time for service." },
  ],
  offers: [
    {
      title: "Winter offer",
      text: "Book a rooftop solar survey before 31 January and get a free energy-saving LED audit for your home.",
      code: "WINTER26",
    },
  ],
};

const services = {
  key: "services",
  title: "What we do",
  banner: {
    heading: "Everything your building needs to run on its own power",
    subheading: "Five services, one team, one number to call.",
    buttonText: "Ask for a quote",
  },
  items: [
    {
      slug: "solar-panels",
      name: "Solar Panels",
      tagline: "Rooftop systems from 1 kW to 100 kW",
      description:
        "Mono PERC panels with string or micro inverters, sized to your actual consumption. We handle structure, wiring, earthing, net-metering and subsidy paperwork.",
      benefits: ["Bills cut by up to 90%", "Pays for itself in 3 to 4 years", "25 year panel warranty", "Free yearly cleaning visit for 5 years"],
      typicalSaving: "Up to 90%",
      warranty: "25 years",
      suitableFor: "Homes, shops, factories",
    },
    {
      slug: "solar-batteries",
      name: "Solar Batteries",
      tagline: "Keep the lights on during power cuts",
      description:
        "Lithium iron phosphate batteries that store the extra power your panels make during the day and use it at night or when the grid goes down.",
      benefits: ["Backup for lights, fans and fridge", "Works with new or existing solar", "Safe LFP chemistry, 6000+ cycles", "Monitor charge from your phone"],
      typicalSaving: "Backup + 20% extra",
      warranty: "10 years",
      suitableFor: "Homes, clinics, offices",
    },
    {
      slug: "smart-air-conditioning",
      name: "Smart Air-Conditioning",
      tagline: "Inverter AC with schedules and remote control",
      description:
        "Energy-rated inverter air conditioners paired with smart controllers, so rooms cool when people are in them and not when they are empty.",
      benefits: ["Control from anywhere", "Auto switch-off when rooms are empty", "Monthly usage report", "Runs well on a solar supply"],
      typicalSaving: "Up to 35%",
      warranty: "5 years",
      suitableFor: "Homes, hotels, offices",
    },
    {
      slug: "hot-water",
      name: "Hot Water",
      tagline: "Solar water heaters and heat pumps",
      description:
        "Evacuated tube and flat plate solar heaters for homes, and heat pump systems for hotels, hostels and hospitals that need hot water all day.",
      benefits: ["Free hot water on sunny days", "No electricity for heating", "Rust-proof tank", "Electric backup for rainy days"],
      typicalSaving: "Up to 80%",
      warranty: "7 years",
      suitableFor: "Homes, hostels, hotels",
    },
    {
      slug: "led-lighting",
      name: "LED Lighting",
      tagline: "Replace old lights, cut the lighting bill by 60%",
      description:
        "We survey your building, replace tube lights, bulbs and street lamps with quality LEDs, and take away the old fittings.",
      benefits: ["Uses 60% less power", "Lasts 5 times longer", "No flicker, better light", "Quick fitting, no rewiring"],
      typicalSaving: "Up to 60%",
      warranty: "3 years",
      suitableFor: "Everyone",
    },
  ],
};

const rebates = {
  key: "rebates",
  title: "Rebates and incentives",
  banner: {
    heading: "Make the most of available energy incentives",
    subheading:
      "Rebate programs depend on where you live and the equipment you choose. We can help you understand the options and prepare for an assessment.",
    buttonText: "Check your eligibility",
  },
  intro:
    "Government and utility incentives can change over time and vary by location. Share a few details and our team will help check which current programs may apply to your project.",
  steps: [
    { title: "Tell us where you are", text: "Programs are set by local authorities and energy providers, so your area matters." },
    { title: "Choose your upgrade", text: "Solar, batteries, efficient hot water, cooling and lighting may each have different programs." },
    { title: "Check the current rules", text: "We will help confirm approved equipment, installer requirements and application timing." },
    { title: "Prepare your documents", text: "Keep recent energy bills and property-owner approval handy for a formal assessment." },
  ],
  checklist: [
    "Your property is in an area where an active incentive is available.",
    "You own the property or have permission from its owner to make the upgrade.",
    "The selected equipment and installer meet the program's current requirements.",
    "You apply at the right time and provide the documents the program requests.",
  ],
};

module.exports = { home, services, rebates };
