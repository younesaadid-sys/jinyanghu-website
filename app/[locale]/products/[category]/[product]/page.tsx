import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Icon } from "@iconify/react";
import QuoteModal from "@/app/components/QuoteModal";
import ProductGallery from "@/app/components/ProductGallery";
import ProductOptions from "@/app/components/ProductOptions";
import JAProductDetails from "@/app/components/JAProductDetails";
const productData = {
  // =========================================================
  // JA SERIES
  // =========================================================
  "ja-series-electric-tank-transporters": {
    purchaseLinks: {
      amazon: "",
      aliexpress: "",
      alibaba: "",
    },
   name: "JA Series Electric Tank Tugger",
shortName: "JA Series",

options: {
  defaultCapacity: "10T",

  capacities: [
    {
      value: "10T",
      label: "10T",
      description: "JA-10T model",
      tooltip: "Towing Capacity: 10T | Rated Load: 5T",
    },
    {
      value: "20T",
      label: "20T",
      description: "JA-20T model",
      tooltip: "Towing Capacity: 20T | Rated Load: 10T",
    },
    {
      value: "25T",
      label: "25T",
      description: "JA-25T model",
      tooltip: "Towing Capacity: 25T | Rated Load: 12.5T",
    },
    {
      value: "30T",
      label: "30T",
      description: "JA-30T model",
      tooltip: "Towing Capacity: 30T | Rated Load: 15T",
    },
    {
      value: "35T",
      label: "35T",
      description: "JA-35T model",
      tooltip: "Towing Capacity: 35T | Rated Load: 17.5T",
    },
    {
      value: "40T",
      label: "40T",
      description: "JA-40T model",
      tooltip: "Towing Capacity: 40T | Rated Load: 20T",
    },
    {
      value: "50T",
      label: "50T",
      description: "JA-50T model",
      tooltip: "Towing Capacity: 50T | Rated Load: 25T",
    },
    {
      value: "60T",
      label: "60T",
      description: "JA-60T model",
      tooltip: "Towing Capacity: 60T | Rated Load: 30T",
    },
    {
      value: "100T",
      label: "100T",
      description: "JA-100T model",
      tooltip: "Towing Capacity: 100T | Rated Load: 50T",
    },
  ],

  aboutItems: [
    {
      title: "Heavy-Duty Electric Transport",
      text: "Designed specifically for efficient transportation of large machinery, industrial equipment and steel structural components.",
    },
    {
      title: "Powerful Electric Drive",
      text: "Equipped with a powerful electric drive system and wireless remote control operation for easier heavy-load movement.",
    },
    {
      title: "Stable Straight-Line Movement",
      text: "One electric transport trolley together with two straight-line trolleys provides stable straight-line movement.",
    },
    {
      title: "Improved Load Distribution",
      text: "Using multiple electric transport trolleys can improve load-carrying capacity, maneuverability and load distribution for ultra-heavy equipment.",
    },
    {
      title: "Wireless Remote Control",
      text: "Remote-controlled operation improves safety and convenience when moving heavy machinery in industrial environments.",
    },
  ],
},

specTable: {
  columns: [
    "Model",
    "Towing Capacity",
    "Rated Load",
    "Motor Power",
    "Battery",
    "Drive Wheels",
    "Steel Plate",
    "Net Weight",
  ],

  rows: [
    ["JA-10T", "10T", "5T", "500W×2", "48V60A", "4pcs 135×90", "10mm", "115KG"],
    ["JA-20T", "20T", "10T", "750W×2", "48V60A", "4pcs 135×90", "10mm", "120KG"],
    ["JA-25T", "25T", "12.5T", "1000W×2", "48V60A", "4pcs 135×90", "12mm", "130KG"],
    ["JA-30T", "30T", "15T", "1000W×2", "48V60A", "4pcs 140×110", "12mm", "150KG"],
    ["JA-35T", "35T", "17.5T", "1000W×2", "48V60A", "4pcs 140×110", "12mm", "180KG"],
    ["JA-40T", "40T", "20T", "1500W×2", "48V120A", "4pcs 140×140", "16mm", "180KG"],
    ["JA-50T", "50T", "25T", "2000W×2", "48V120A", "4pcs 140×140", "16mm", "210KG"],
    ["JA-60T", "60T", "30T", "3000W×2", "72V120A", "4pcs 165×150", "18mm", "220KG"],
    ["JA-100T", "100T", "50T", "2000W×4", "48V240A", "8pcs 140×140", "20mm", "600KG"],
  ],

  commonSpecs: [
    {
      label: "Remote Control",
      value: "C6/C7 Remote Control (Industrial-Grade Remote Control)",
    },
    {
      label: "Wheel Material",
      value: "High-hardness, fully imported polyurethane material",
    },
    {
      label: "Gears",
      value: "High-Strength Titanium Alloy Gears",
    },
    {
      label: "Operating Time",
      value: "4–6 hours",
    },
    {
      label: "Charging Time",
      value: "6–8 hours",
    },
  ],
},

description:
  "Heavy-duty electric tank tugger designed for efficient transportation of large machinery, industrial equipment and steel structural components, with electric drive and wireless remote control.",

loadCapacity: "10T–100T",
driveType: "Electric",
    gallery: [
      {
        src: "/products/ja-series/ja-main.webp",
        alt: "JA Series Electric Tank Transporter",
      },
      {
        src: "/products/ja-series/ja-heavy-duty.webp",
        alt: "JA Series heavy-duty handling",
      },
      {
        src: "/products/ja-series/ja-rotation.webp",
        alt: "JA Series 360 degree rotation",
      },
      {
        src: "/products/ja-series/ja-use-cases.webp",
        alt: "JA Series industrial use cases",
      },
      {
        src: "/products/ja-series/ja-led.webp",
        alt: "JA Series LED headlights",
      },
      {
        src: "/products/ja-series/ja-motor.webp",
        alt: "JA Series copper-core motors",
      },
      {
        src: "/products/ja-series/ja-wheel.webp",
        alt: "JA Series heavy-duty wheels",
      },
    ],

    advantages: [
      "360° rotating platform",
      "Heavy-duty steel body",
      "Dual copper-core motors",
      "Built-in LED lighting",
    ],

    features: [
      {
        icon: "mdi:rotate-360",
        title: "360° Rotation",
        text: "Flexible rotating platform designed for precise positioning and maneuvering.",
      },
      {
        icon: "mdi:weight-lifter",
        title: "10T–60T Load Capacity",
        text: "Designed for moving heavy industrial machinery and large equipment.",
      },
      {
        icon: "mdi:shield-check-outline",
        title: "Heavy-Duty Structure",
        text: "Reinforced manganese steel body for demanding industrial applications.",
      },
      {
        icon: "mdi:engine-outline",
        title: "Dual Copper-Core Motors",
        text: "Powerful motor system for reliable and stable movement under heavy loads.",
      },
      {
        icon: "mdi:lightbulb-on-outline",
        title: "Built-In LED Lighting",
        text: "Integrated headlights improve visibility in low-light working environments.",
      },
      {
        icon: "mdi:car-tire-alert",
        title: "Durable Wheel System",
        text: "Heavy-duty wheel and bearing design for smooth and stable operation.",
      },
    ],

    applications: [
      "Factory machinery moving",
      "Warehouse material handling",
      "Heavy equipment relocation",
      "Industrial workshops",
      "Manufacturing plants",
      "Container and heavy-load transfer",
    ],
  },

  // =========================================================
  // JA-B SERIES
  // =========================================================
  "ja-b-series-electric-tank-transporters": {
    purchaseLinks: {
      amazon: "",
      aliexpress: "",
      alibaba: "",
    },
    name: "JA-B Series Electric Tank Transporters",
    shortName: "JA-B Series",
options: {
  defaultCapacity: "20Ton",

  capacities: [
    {
      value: "20Ton",
      label: "20Ton",
      description: "Standard configuration",
      tooltip: "Size: 20Ton",
    },
    {
      value: "20Ton + Auxiliary Wheels",
      label: "20Ton + Auxiliary Wheels",
      description: "20-ton configuration with auxiliary wheels",
      tooltip: "Size: 20Ton + Auxiliary wheels",
    },
    {
      value: "25Ton + Auxiliary Wheels",
      label: "25Ton + Auxiliary Wheels",
      description: "25-ton configuration with auxiliary wheels",
      tooltip: "Size: 25Ton + Auxiliary wheels",
    },
    {
      value: "30Ton",
      label: "30Ton",
      description: "Standard 30-ton configuration",
      tooltip: "Size: 30Ton",
    },
    {
      value: "30Ton + Auxiliary Wheels",
      label: "30Ton + Auxiliary Wheels",
      description: "30-ton configuration with auxiliary wheels",
      tooltip: "Size: 30Ton + Auxiliary wheels",
    },
    {
      value: "40Ton",
      label: "40Ton",
      description: "Standard 40-ton configuration",
      tooltip: "Size: 40Ton",
    },
    {
      value: "40Ton + Auxiliary Wheels",
      label: "40Ton + Auxiliary Wheels",
      description: "40-ton configuration with auxiliary wheels",
      tooltip: "Size: 40Ton + Auxiliary wheels",
    },
    {
      value: "50Ton",
      label: "50Ton",
      description: "Standard 50-ton configuration",
      tooltip: "Size: 50Ton",
    },
    {
      value: "50Ton + Auxiliary Wheels",
      label: "50Ton + Auxiliary Wheels",
      description: "50-ton configuration with auxiliary wheels",
      tooltip: "Size: 50Ton + Auxiliary wheels",
    },
  ],

aboutItems: [
  {
    title: "Customization Tailored to Your Needs",
    text: "Enjoy comprehensive customization options with the JIN YANG HU electric machinery skate dolly. We support customized colors, logos, punching, alarm installation and enterprise batch customization.",
  },
  {
    title: "How to Use",
    text: "The machinery skate dolly should be used together with suitable straight-line auxiliary wheels. Lift the heavy object with appropriate lifting equipment, place the transporter underneath, then lower the load securely onto the tank car.",
  },
  {
    title: "Wireless Remote Control",
    text: "Equipped with an advanced C7 wireless intelligent remote control for smooth and convenient operation within an approximate range of 6–10 meters. Industrial-specific remote control options are also available.",
  },
  {
    title: "Thoughtful Design Details",
    text: "Features an integrated 360° anti-slip turntable for enhanced stability and controlled rotation, a built-in power display for easy battery monitoring, and front lighting to improve visibility in low-light environments.",
  },
  {
    title: "Wide Range of Uses",
    text: "Suitable for factories, warehouses, workshops, docks and other industrial environments where heavy equipment needs to be transported. Custom solutions are also available for special applications and enterprise batch requirements.",
  },
],
}, // ✅ HNA KANSADDO options

specTable: {
  columns: [
    "Net Weight",
    "Rated Load",
    "Wheel Size",
    "Motor Power",
    "Battery Specification",
    "Dimensions (L × W × H)",
  ],

  rows: [
    [
      "120 kg",
      "10T",
      "90×135×4",
      "2×750W",
      "48V/60Ah",
      "720×640×170 mm",
    ],
    [
      "130 kg",
      "12.5T",
      "90×135×4",
      "2×1000W",
      "48V/60Ah",
      "720×640×170 mm",
    ],
    [
      "155 kg",
      "15T",
      "90×135×4",
      "2×1000W",
      "48V/60Ah",
      "770×640×190 mm",
    ],
    [
      "205 kg",
      "20T",
      "140×140×4",
      "2×1500W",
      "48V/120Ah",
      "810×810×190 mm",
    ],
    [
      "215 kg",
      "25T",
      "140×140×4",
      "2×2000W",
      "48V/120Ah",
      "810×800×210 mm",
    ],
  ],

  commonSpecs: [
    {
      label: "Drive Type",
      value: "Electric",
    },
    {
      label: "Application",
      value: "Heavy-duty industrial machinery transport",
    },
  ],
},
description:
  "Heavy-duty electric transporter series designed for industrial machinery handling, flexible steering and high-capacity load movement.",
    loadCapacity: "10T–100T",
    driveType: "Electric",

    gallery: [
      {
        src: "/products/ja-b-series/ja-b-main-v2.webp",
        alt: "JA-B Series Electric Tank Transporter",
      },
      {
        src: "/products/ja-b-series/ja-b-rotation.webp",
        alt: "JA-B Series 360 degree rotation",
      },
      {
        src: "/products/ja-b-series/ja-b-usage-method.webp",
        alt: "JA-B Series usage method",
      },
      {
        src: "/products/ja-b-series/ja-b-product-photos.webp",
        alt: "JA-B Series product photos",
      },
      {
        src: "/products/ja-b-series/ja-b-usage-scenarios.webp",
        alt: "JA-B Series industrial usage scenarios",
      },
      {
        src: "/products/ja-b-series/ja-b-motor.webp",
        alt: "JA-B Series brushless motor",
      },
      {
        src: "/products/ja-b-series/ja-b-load-capacity.webp",
        alt: "JA-B Series load capacity",
      },
      {
        src: "/products/ja-b-series/ja-b-heavy-duty-load.webp",
        alt: "JA-B Series heavy-duty load moving",
      },
    ],

    advantages: [
      "360° rotating turntable",
      "10T–100T load capacity",
      "High-power dual-channel brushless motor",
      "Heavy-duty industrial structure",
    ],

    features: [
      {
        icon: "mdi:rotate-360",
        title: "360° Rotating Turntable",
        text: "Rotating platform allows flexible movement and positioning in multiple directions.",
      },
      {
        icon: "mdi:weight-lifter",
        title: "10T–100T Load Capacity",
        text: "Designed for handling very heavy industrial equipment and machinery.",
      },
      {
        icon: "mdi:engine-outline",
        title: "Brushless Motor System",
        text: "High-power dual-channel brushless motor for efficient and reliable movement.",
      },
      {
        icon: "mdi:battery-charging",
        title: "Lithium Battery",
        text: "Long-lasting battery system suitable for continuous industrial operation.",
      },
      {
        icon: "mdi:remote",
        title: "Flexible Steering",
        text: "Supports controlled movement for demanding factory and warehouse environments.",
      },
      {
        icon: "mdi:shield-check-outline",
        title: "Industrial Heavy-Duty Build",
        text: "Robust structure designed for professional heavy-load applications.",
      },
    ],

    applications: [
      "Factory machinery moving",
      "Warehouse transport",
      "Heavy equipment relocation",
      "Container movement",
      "Industrial workshops",
      "Manufacturing facilities",
    ],
  },

  // =========================================================
  // JS SERIES
  // =========================================================
  "js-series-electric-tank-transporters": {
    purchaseLinks: {
      amazon: "",
      aliexpress: "",
      alibaba: "",
    },
    name: "JS Series Electric Tank Transporters",
    shortName: "JS Series",
options: {
  defaultCapacity: "20 T",

  capacities: [
    {
      value: "20 T",
      label: "20 T",
      description: "20-ton configuration",
      tooltip: "Size: 20 T",
    },
    {
      value: "30 T",
      label: "30 T",
      description: "30-ton configuration",
      tooltip: "Size: 30 T",
    },
  ],

  aboutItems: [
  {
    title: "Electric Powered Movement",
    text: "Helps reduce manual effort when transporting heavy machinery and industrial equipment.",
  },
  {
    title: "Integrated Lifting Function",
    text: "Designed to assist with lifting and positioning heavy equipment during machinery relocation.",
  },
  {
    title: "Remote Control Operation",
    text: "Allows convenient control of the mover during equipment handling and positioning.",
  },
  {
    title: "Heavy-Duty Industrial Design",
    text: "Built for demanding machinery transport tasks in warehouses, factories, workshops, and industrial facilities.",
  },
  {
    title: "Wide Application",
    text: "Suitable for moving large machinery, industrial equipment, and other heavy loads on compatible floors.",
  },
],
},

specTable: {
  columns: [
    "Rated Load",
    "Lifting Load",
    "Wheel Size",
    "Motor Power",
    "Battery Specification",
    "Dimensions (L × W × H)",
  ],

  rows: [
    [
      "5T",
      "5T",
      "4 pcs 110×100",
      "500W×2",
      "48V60A",
      "980×750×190 mm",
    ],
    [
      "10T",
      "10T",
      "4 pcs 135×90",
      "750W×2",
      "48V60A",
      "980×750×190 mm",
    ],
    [
      "12.5T",
      "12.5T",
      "4 pcs 135×90",
      "1000W×2",
      "48V60A",
      "980×750×190 mm",
    ],
    [
      "15T",
      "15T",
      "4 pcs 140×110",
      "1000W×2",
      "48V60A",
      "1220×950×200 mm",
    ],
    [
      "17.5T",
      "15T",
      "4 pcs 140×110",
      "1000W×2",
      "48V60A",
      "1220×950×200 mm",
    ],
    [
      "20T",
      "15T",
      "4 pcs 140×140",
      "1500W×2",
      "48V120A",
      "1220×950×200 mm",
    ],
    [
      "25T",
      "15T",
      "4 pcs 140×140",
      "2000W×2",
      "48V120A",
      "1220×950×200 mm",
    ],
    [
      "25T",
      "15T",
      "4 pcs 165×150",
      "3000W×2",
      "48V120A",
      "1220×950×200 mm",
    ],
  ],

  commonSpecs: [
    {
      label: "Drive Type",
      value: "Electric",
    },
    {
      label: "Control Type",
      value: "Wireless Remote Control",
    },
    {
      label: "Application",
      value: "Heavy machinery lifting and transport",
    },
  ],
},
    description:
      "Electric heavy-duty transporter designed for moving, lifting and positioning industrial machinery. The JS Series combines wireless remote control, electric lifting, flexible movement and a powerful copper-core motor for efficient heavy-equipment handling.",

    loadCapacity: "Heavy-Duty",
    driveType: "Electric",

    gallery: [
      {
        src: "/products/js-series/js-main.webp",
        alt: "JS Series electric heavy-duty transporter",
      },
      {
        src: "/products/js-series/js-remote-control.webp",
        alt: "JS Series wireless remote control",
      },
      {
        src: "/products/js-series/js-copper-core-motor.webp",
        alt: "JS Series high-performance copper core motor",
      },
      {
        src: "/products/js-series/js-transport-and-lift.webp",
        alt: "JS Series transport and lifting application",
      },
      {
        src: "/products/js-series/js-lifting-system.webp",
        alt: "JS Series electric lifting system",
      },
      {
        src: "/products/js-series/js-product-overview.webp",
        alt: "JS Series heavy-duty electric transporter overview",
      },
    ],

    advantages: [
      "Wireless remote-controlled operation",
      "Electric lifting and positioning",
      "High-performance copper-core motor",
      "Flexible heavy-load movement",
    ],

    features: [
      {
        icon: "mdi:remote",
        title: "Wireless Remote Control",
        text: "Wireless remote control enables safer long-distance operation and convenient control of transporter movement and lifting.",
      },
      {
        icon: "mdi:engine-outline",
        title: "Copper-Core Motor",
        text: "The high-performance copper-core motor provides efficient power for demanding industrial transportation tasks.",
      },
      {
        icon: "mdi:arrow-up-down-bold",
        title: "Electric Lifting",
        text: "The integrated lifting mechanism allows heavy loads to be raised and positioned with reduced manual effort.",
      },
      {
        icon: "mdi:rotate-360",
        title: "Flexible Movement",
        text: "The transporter is designed for flexible multidirectional movement and precise positioning of large machinery.",
      },
      {
        icon: "mdi:weight-lifter",
        title: "Heavy-Duty Load Handling",
        text: "The reinforced transporter structure supports stable movement of heavy industrial machinery and equipment.",
      },
      {
        icon: "mdi:arrow-collapse-down",
        title: "Low-Profile Design",
        text: "The low-profile transporter body allows easier access underneath machinery for lifting and relocation.",
      },
    ],

    applications: [
      "Factory machinery relocation",
      "Heavy mold transportation",
      "Industrial equipment installation",
      "Production line reconfiguration",
      "Heavy machinery positioning",
      "Warehouse equipment handling",
    ],
  },

  // =========================================================
  // JD SERIES
  // =========================================================
  "jd-series-electric-tank-transporters": {
    purchaseLinks: {
      amazon: "",
      aliexpress: "",
      alibaba: "",
    },
    name: "JD Series Electric Machinery Skate Dolly",
    shortName: "JD Series",
    options: {
  defaultCapacity: "JD-10T",

  capacities: [
    {
      value: "JD-10T",
      label: "JD-10T",
      description: "10T towing capacity",
      tooltip: "Rated Load: 4T | Towing Capacity: 10T",
    },
    {
      value: "JD-20T",
      label: "JD-20T",
      description: "20T towing capacity",
      tooltip: "Rated Load: 12T | Towing Capacity: 20T",
    },
    {
      value: "JD-25T",
      label: "JD-25T",
      description: "25T towing capacity",
      tooltip: "Rated Load: 12T | Towing Capacity: 25T",
    },
    {
      value: "JD-30T",
      label: "JD-30T",
      description: "30T towing capacity",
      tooltip: "Rated Load: 15T | Towing Capacity: 30T",
    },
    {
      value: "JD-35T",
      label: "JD-35T",
      description: "35T towing capacity",
      tooltip: "Rated Load: 18T | Towing Capacity: 35T",
    },
    {
      value: "JD-50T",
      label: "JD-50T",
      description: "50T towing capacity",
      tooltip: "Rated Load: 25T | Towing Capacity: 50T",
    },
    {
      value: "JD-60T",
      label: "JD-60T",
      description: "60T towing capacity",
      tooltip: "Rated Load: 25T | Towing Capacity: 60T",
    },
  ],

  aboutItems: [
    {
      title: "Wireless Remote Control",
      text: "Equipped with an intelligent industrial remote controller for convenient and safe heavy-load movement.",
    },
    {
      title: "Heavy-Duty Transport",
      text: "Designed for transporting and positioning large industrial machinery and equipment.",
    },
    {
      title: "Multiple Load Configurations",
      text: "Available in several towing capacities from 10T to 60T to meet different industrial transport requirements.",
    },
    {
      title: "Industrial Construction",
      text: "Built with Q355 manganese steel for strength, durability and demanding industrial applications.",
    },
    {
      title: "Flexible Operation",
      text: "Suitable for factories, workshops, warehouses and machinery installation environments.",
    },
  ],
},
specTable: {
  columns: [
    "Model",
    "Rated Load",
    "Towing Capacity",
    "Motor Power",
    "Transmission",
    "Controller",
    "Battery",
    "Range",
    "Drive Wheels",
    "Body Material",
    "Operating Current",
    "Charging Current",
    "Overall Dimensions",
    "Body Weight",
    "A",
    "B",
    "C",
    "D",
    "E",
    "Packaging Dimensions",
  ],

  rows: [
    [
      "JD-10T",
      "4T",
      "10T",
      "2×600W",
      "90C",
      "2T90A",
      "48V/40Ah",
      "4–6 h",
      "4 pcs 120×90",
      "12mm Q355 Manganese Steel",
      "25A",
      "8–10A",
      "603×546×143 mm",
      "115 kg",
      "546 mm",
      "603 mm",
      "143.5 mm",
      "22.5 mm",
      "208 mm",
      "970×770×350 mm",
    ],

    [
      "JD-20T",
      "12T",
      "20T",
      "2×750W",
      "104C",
      "2T90A",
      "48V/60Ah",
      "4–6 h",
      "4 pcs 135×100",
      "12mm Q355 Manganese Steel",
      "35A",
      "8–10A",
      "718×606×165 mm",
      "120 kg",
      "606 mm",
      "718 mm",
      "165 mm",
      "25 mm",
      "296 mm",
      "970×770×350 mm",
    ],

    [
      "JD-25T",
      "12T",
      "25T",
      "2×1000W",
      "104C",
      "2T90A",
      "48V/60Ah",
      "4–6 h",
      "4 pcs 135×100",
      "12mm Q355 Manganese Steel",
      "45A",
      "8–10A",
      "787×682×177 mm",
      "130 kg",
      "682 mm",
      "787 mm",
      "177 mm",
      "20 mm",
      "296 mm",
      "970×770×350 mm",
    ],

    [
      "JD-30T",
      "15T",
      "30T",
      "2×1000W",
      "104C",
      "2T90A",
      "48V/60Ah",
      "4–6 h",
      "4 pcs 145×120",
      "12mm Q355 Manganese Steel",
      "45A",
      "8–10A",
      "787×682×177 mm",
      "150 kg",
      "682 mm",
      "787 mm",
      "177 mm",
      "20 mm",
      "296 mm",
      "970×770×350 mm",
    ],

    [
      "JD-35T",
      "18T",
      "35T",
      "2×1500W",
      "120C",
      "2T90A",
      "48V/120Ah",
      "3–6 h",
      "4 pcs 145×120",
      "12mm Q355 Manganese Steel",
      "65A",
      "10–15A",
      "826×726×185 mm",
      "180 kg",
      "726 mm",
      "826 mm",
      "185 mm",
      "20 mm",
      "325 mm",
      "1050×900×400 mm",
    ],

    [
      "JD-50T",
      "25T",
      "50T",
      "2×2000W",
      "120C",
      "2T120A",
      "48V/120Ah",
      "3–6 h",
      "4 pcs 145×120",
      "14mm Q355 Manganese Steel",
      "85A",
      "10–15A",
      "826×726×185 mm",
      "210 kg",
      "726 mm",
      "826 mm",
      "185 mm",
      "20 mm",
      "325 mm",
      "1050×900×400 mm",
    ],

    [
      "JD-60T",
      "25T",
      "60T",
      "2×3000W",
      "120C",
      "2T120A",
      "48V/140Ah",
      "3–6 h",
      "4 pcs 145×150",
      "16mm Q355 Manganese Steel",
      "125A",
      "10–15A",
      "841×815×191 mm",
      "220 kg",
      "815 mm",
      "841 mm",
      "191 mm",
      "26 mm",
      "325 mm",
      "1050×900×400 mm",
    ],
  ],

  commonSpecs: [
    {
      label: "Remote Control",
      value: "Intelligent Industrial Remote Controller",
    },
    {
      label: "Travel Speed",
      value: "0–8 m/min",
    },
    {
      label: "Climbing Angle",
      value: "≤5°",
    },
    {
      label: "Drive Type",
      value: "Electric",
    },
    {
      label: "Application",
      value: "Heavy machinery transport and positioning",
    },
  ],
},
    description:
      "Electric heavy-duty machinery skate dolly designed for safe and efficient movement of industrial equipment, with wireless remote control and flexible 360° positioning.",

    loadCapacity: "10T–60T",
    driveType: "Electric",

    gallery: [
      {
        src: "/products/jd-series/jd-main.webp",
        alt: "JD Series Electric Machinery Skate Dolly",
      },
      {
        src: "/products/jd-series/jd-charging-box.webp",
        alt: "JD Series removable charging power box",
      },
      {
        src: "/products/jd-series/jd-remote-control.webp",
        alt: "JD Series wireless remote control",
      },
      {
        src: "/products/jd-series/jd-anti-slip-platform.webp",
        alt: "JD Series 360 degree anti-slip platform",
      },
      {
        src: "/products/jd-series/jd-wheels.webp",
        alt: "JD Series heavy-duty polyurethane wheels",
      },
      {
        src: "/products/jd-series/jd-specifications.webp",
        alt: "JD Series technical specifications",
      },
    ],

    advantages: [
      "Wireless remote control",
      "360° rotating platform",
      "Removable charging power box",
      "Heavy-duty polyurethane wheels",
    ],

    features: [
      {
        icon: "mdi:remote",
        title: "Wireless Remote Control",
        text: "Industrial wireless remote control provides convenient and precise material handling.",
      },
      {
        icon: "mdi:rotate-360",
        title: "360° Rotating Platform",
        text: "Anti-slip rotating platform improves maneuverability and load positioning.",
      },
      {
        icon: "mdi:battery-charging",
        title: "Convenient Charging",
        text: "Removable power distribution box makes charging and maintenance more convenient.",
      },
      {
        icon: "mdi:weight-lifter",
        title: "10T–60T Capacity",
        text: "Multiple configurations are available for different industrial load requirements.",
      },
      {
        icon: "mdi:car-tire-alert",
        title: "Heavy-Duty Wheels",
        text: "Polyurethane wheel system provides strong grip, durability and stable movement.",
      },
      {
        icon: "mdi:shield-check-outline",
        title: "Industrial Construction",
        text: "Built for demanding factory, machinery-moving and warehouse applications.",
      },
    ],

    applications: [
      "Factory machinery moving",
      "Heavy equipment relocation",
      "Warehouse material handling",
      "Industrial equipment installation",
      "Manufacturing plants",
      "Heavy-load transport",
    ],
  },

  // =========================================================
  // JX SERIES
  // =========================================================
  "jx-series-electric-machinery-skate-dolly": {
    purchaseLinks: {
      amazon: "",
      aliexpress: "",
      alibaba: "",
    },
    name: "JX Series Electric Machinery Skate Dolly",
    shortName: "JX Series",
options: {
  defaultCapacity: "JX-20T",

  capacities: [
    {
      value: "JX-20T",
      label: "JX-20T",
      description: "20T traction capacity",
      tooltip: "Rated Load: 10T | Lifting Capacity: 12T",
    },
    {
      value: "JX-35T",
      label: "JX-35T",
      description: "35T traction capacity",
      tooltip: "Rated Load: 18T | Lifting Capacity: 18T",
    },
    {
      value: "JX-60T",
      label: "JX-60T",
      description: "60T traction capacity",
      tooltip: "Rated Load: 30T | Lifting Capacity: 30T",
    },
  ],

  aboutItems: [
    {
      title: "Integrated Lifting Function",
      text: "Combines heavy-load transport and lifting functions in one machine for easier equipment relocation and positioning.",
    },
    {
      title: "Wireless Remote Control",
      text: "Remote-controlled operation improves convenience and allows safer handling of heavy industrial loads.",
    },
    {
      title: "Heavy-Duty Electric Drive",
      text: "High-power electric motors provide strong traction for demanding industrial transportation applications.",
    },
    {
      title: "High-Capacity Battery System",
      text: "Equipped with high-capacity batteries designed to support heavy-duty operation and extended working time.",
    },
    {
      title: "Industrial Applications",
      text: "Suitable for workshops, factories, production lines, machinery relocation and heavy equipment positioning.",
    },
  ],
},
specTable: {
  columns: [
    "Model",
    "Rated Load",
    "Traction",
    "Lifting Capacity",
    "Battery",
    "Motor",
    "Floor Clearance",
    "Drive Wheels",
    "A",
    "B",
    "C",
    "D",
    "E",
    "Weight",
    "Packaging Dimensions",
  ],

  rows: [
    [
      "JX-20T",
      "10T",
      "20T",
      "12T",
      "48V/60A",
      "750W×2",
      "10mm",
      "4 pcs 135×90 mm",
      "1050 mm",
      "860 mm",
      "240 mm",
      "195 mm",
      "12 mm",
      "275 kg",
      "1400×1020×380 mm",
    ],

    [
      "JX-35T",
      "18T",
      "35T",
      "18T",
      "48V/120A",
      "1500W×2",
      "12mm",
      "4 pcs 145×120 mm",
      "1145 mm",
      "860 mm",
      "240 mm",
      "195 mm",
      "10 mm",
      "310 kg",
      "1400×1020×380 mm",
    ],

    [
      "JX-60T",
      "30T",
      "60T",
      "30T",
      "48V/120A",
      "3000W×2",
      "14mm",
      "4 pcs 156×160 mm",
      "1343 mm",
      "860 mm",
      "260 mm",
      "195 mm",
      "10 mm",
      "340 kg",
      "1400×1020×380 mm",
    ],
  ],

  commonSpecs: [
    {
      label: "Drive Type",
      value: "Electric",
    },
    {
      label: "Control Type",
      value: "Wireless Remote Control",
    },
    {
      label: "Function",
      value: "Transport + Integrated Lifting",
    },
    {
      label: "Application",
      value: "Heavy machinery relocation and positioning",
    },
  ],
},
    description:
      "Remote-controlled electric machinery skate dolly engineered for heavy industrial load movement, precise positioning and safe material handling.",

    loadCapacity: "20T–60T",
    driveType: "Electric",

    gallery: [
      {
        src: "/products/jx-series/jx-main.webp",
        alt: "JX Series Electric Machinery Skate Dolly",
      },
      {
        src: "/products/jx-series/jx-product-overview.webp",
        alt: "JX Series product overview",
      },
      {
        src: "/products/jx-series/jx-load-capacity.webp",
        alt: "JX Series heavy load capacity",
      },
      {
        src: "/products/jx-series/jx-remote-range.webp",
        alt: "JX Series long range remote control",
      },
      {
        src: "/products/jx-series/jx-remote-operation.webp",
        alt: "JX Series remote control operation",
      },
      {
        src: "/products/jx-series/jx-premium-quality.webp",
        alt: "JX Series premium quality construction",
      },
      {
        src: "/products/jx-series/jx-applications.webp",
        alt: "JX Series industrial applications",
      },
    ],

    advantages: [
      "Long-range wireless remote control",
      "20T–60T heavy-load capacity",
      "High-capacity battery system",
      "Heavy-duty industrial construction",
    ],

    features: [
      {
        icon: "mdi:remote",
        title: "Long-Range Remote Control",
        text: "Wireless remote control enables safe and convenient operation from a distance.",
      },
      {
        icon: "mdi:weight-lifter",
        title: "20T–60T Load Capacity",
        text: "Designed for demanding heavy-load moving and industrial equipment handling.",
      },
      {
        icon: "mdi:battery-high",
        title: "High-Capacity Battery",
        text: "High-capacity battery system supports reliable operation during demanding industrial work.",
      },
      {
        icon: "mdi:shield-check-outline",
        title: "Heavy-Duty Construction",
        text: "Robust steel construction designed for demanding industrial environments.",
      },
      {
        icon: "mdi:car-tire-alert",
        title: "Precision Wheels",
        text: "Heavy-duty wheel system provides smooth, stable and controlled movement.",
      },
      {
        icon: "mdi:controller-classic-outline",
        title: "Easy Operation",
        text: "Intuitive controls provide accurate movement and efficient machinery positioning.",
      },
    ],

    applications: [
      "Production workshops",
      "Industrial equipment handling",
      "Ship maintenance",
      "Construction material handling",
      "Factory machinery relocation",
      "Warehouse heavy-load transport",
    ],
  },

  // =========================================================
  // JZ SERIES
  // =========================================================
  "jz-series-electric-pallet-truck": {
    purchaseLinks: {
      amazon: "",
      aliexpress: "",
      alibaba: "",
    },
    name: "JZ Series Electric Pallet Truck",
    shortName: "JZ Series",
options: {
  defaultCapacity: "8-Ton Semi-Electric",

  capacities: [
    {
      value: "8-Ton Semi-Electric",
      label: "8-Ton Semi-Electric",
      description: "8-ton semi-electric pallet truck",
      tooltip: "Battery: 48V35Ah",
    },
    {
      value: "8-Ton Fully Electric",
      label: "8-Ton Fully Electric",
      description: "8-ton fully electric pallet truck",
      tooltip: "Battery: 48V60Ah",
    },
    {
      value: "10-Ton Semi-Electric",
      label: "10-Ton Semi-Electric",
      description: "10-ton semi-electric pallet truck",
      tooltip: "Battery: 48V60Ah",
    },
    {
      value: "10-Ton Fully Electric",
      label: "10-Ton Fully Electric",
      description: "10-ton fully electric pallet truck",
      tooltip: "Battery: 48V90Ah",
    },
  ],

  aboutItems: [
    {
      title: "Heavy-Duty Pallet Handling",
      text: "Designed for transporting heavy pallets and industrial loads in warehouses, factories and logistics environments.",
    },
    {
      title: "Multiple Power Configurations",
      text: "Available in semi-electric and fully electric versions to suit different operating requirements.",
    },
    {
      title: "Multiple Fork Sizes",
      text: "Supports standard and extended fork configurations for handling different pallet sizes and load lengths.",
    },
    {
      title: "High-Capacity Battery Options",
      text: "Battery configurations range from 48V35Ah to 48V90Ah depending on model and operating configuration.",
    },
    {
      title: "Industrial Applications",
      text: "Suitable for warehouses, production facilities, logistics centers and heavy-duty material handling applications.",
    },
  ],
},
specTable: {
  columns: [
    "Configuration",
    "Load Class",
    "Power Type",
    "Fork Size",
    "Battery",
    "Fork Details",
  ],

  rows: [
    [
      "Standard forks 550×1150",
      "8 Ton",
      "Semi-Electric",
      "550×1150",
      "48V35Ah",
      "Standard fork configuration",
    ],
    [
      "Standard forks 550×1150",
      "8 Ton",
      "Fully Electric",
      "550×1150",
      "48V60Ah",
      "Standard fork configuration",
    ],
    [
      "Standard forks 550×1150",
      "10 Ton",
      "Semi-Electric",
      "550×1150",
      "48V60Ah",
      "Standard fork configuration",
    ],
    [
      "Standard forks 750×1150",
      "10 Ton",
      "Fully Electric",
      "750×1150",
      "48V90Ah",
      "Single fork width 220mm, dual-row load wheels",
    ],

    [
      "Standard forks 685×1220",
      "8 Ton",
      "Semi-Electric",
      "685×1220",
      "48V35Ah",
      "Standard fork configuration",
    ],
    [
      "Standard forks 685×1220",
      "8 Ton",
      "Fully Electric",
      "685×1220",
      "48V60Ah",
      "Standard fork configuration",
    ],
    [
      "Standard forks 685×1220",
      "10 Ton",
      "Semi-Electric",
      "685×1220",
      "48V60Ah",
      "Standard fork configuration",
    ],
    [
      "Standard forks 860×1220",
      "10 Ton",
      "Fully Electric",
      "860×1220",
      "48V90Ah",
      "Single fork width 220mm, dual-row load wheels",
    ],

    [
      "Extended forks 550/685×1500",
      "8 Ton",
      "Semi-Electric",
      "550/685×1500",
      "48V35Ah",
      "Extended fork configuration",
    ],
    [
      "Extended forks 550/685×1500",
      "8 Ton",
      "Fully Electric",
      "550/685×1500",
      "48V60Ah",
      "Extended fork configuration",
    ],
    [
      "Extended forks 550/685×1500",
      "10 Ton",
      "Semi-Electric",
      "550/685×1500",
      "48V60Ah",
      "Extended fork configuration",
    ],
    [
      "Extended forks 750/860×1500",
      "10 Ton",
      "Fully Electric",
      "750/860×1500",
      "48V90Ah",
      "Single fork width 220mm, dual-row load wheels",
    ],

    [
      "Extended forks 550/685×1600",
      "8 Ton",
      "Semi-Electric",
      "550/685×1600",
      "48V35Ah",
      "Extended fork configuration",
    ],
    [
      "Extended forks 550/685×1600",
      "8 Ton",
      "Fully Electric",
      "550/685×1600",
      "48V60Ah",
      "Extended fork configuration",
    ],
    [
      "Extended forks 550/685×1600",
      "10 Ton",
      "Semi-Electric",
      "550/685×1600",
      "48V60Ah",
      "Extended fork configuration",
    ],
    [
      "Extended forks 750/860×1600",
      "10 Ton",
      "Fully Electric",
      "750/860×1600",
      "48V90Ah",
      "Single fork width 220mm, dual-row load wheels",
    ],

    [
      "Extended forks 550/685×1800",
      "8 Ton",
      "Semi-Electric",
      "550/685×1800",
      "48V35Ah",
      "Extended fork configuration",
    ],
    [
      "Extended forks 550/685×1800",
      "8 Ton",
      "Fully Electric",
      "550/685×1800",
      "48V60Ah",
      "Extended fork configuration",
    ],
    [
      "Extended forks 550/685×1800",
      "10 Ton",
      "Semi-Electric",
      "550/685×1800",
      "48V60Ah",
      "Extended fork configuration",
    ],
    [
      "Extended forks 750/860×1800",
      "10 Ton",
      "Fully Electric",
      "750/860×1800",
      "48V90Ah",
      "Single fork width 220mm, dual-row load wheels",
    ],

    [
      "Extended forks 550/685×2000",
      "8 Ton",
      "Semi-Electric",
      "550/685×2000",
      "48V35Ah",
      "Extended fork configuration",
    ],
    [
      "Extended forks 550/685×2000",
      "8 Ton",
      "Fully Electric",
      "550/685×2000",
      "48V60Ah",
      "Extended fork configuration",
    ],
    [
      "Extended forks 550/685×2000",
      "10 Ton",
      "Semi-Electric",
      "550/685×2000",
      "48V60Ah",
      "Extended fork configuration",
    ],
    [
      "Extended forks 750/860×2000",
      "10 Ton",
      "Fully Electric",
      "750/860×2000",
      "48V90Ah",
      "Single fork width 220mm, dual-row load wheels",
    ],

    [
      "Extended forks 550/685×2200",
      "8 Ton",
      "Semi-Electric",
      "550/685×2200",
      "48V35Ah",
      "Extended fork configuration",
    ],
    [
      "Extended forks 550/685×2200",
      "8 Ton",
      "Fully Electric",
      "550/685×2200",
      "48V60Ah",
      "Extended fork configuration",
    ],
    [
      "Extended forks 550/685×2200",
      "10 Ton",
      "Semi-Electric",
      "550/685×2200",
      "48V60Ah",
      "Extended fork configuration",
    ],
    [
      "Extended forks 750/860×2200",
      "10 Ton",
      "Fully Electric",
      "750/860×2200",
      "48V90Ah",
      "Single fork width 220mm, dual-row load wheels",
    ],

    [
      "Extended forks 550/685×2500",
      "8 Ton",
      "Semi-Electric",
      "550/685×2500",
      "48V35Ah",
      "Extended fork configuration",
    ],
    [
      "Extended forks 550/685×2500",
      "8 Ton",
      "Fully Electric",
      "550/685×2500",
      "48V60Ah",
      "Extended fork configuration",
    ],
    [
      "Extended forks 550/685×2500",
      "10 Ton",
      "Semi-Electric",
      "550/685×2500",
      "48V60Ah",
      "Extended fork configuration",
    ],
    [
      "Extended forks 750/860×2500",
      "10 Ton",
      "Fully Electric",
      "750/860×2500",
      "48V90Ah",
      "Single fork width 220mm, dual-row load wheels",
    ],
  ],

  commonSpecs: [
    {
      label: "Available Load Classes",
      value: "8 Ton / 10 Ton",
    },
    {
      label: "Power Options",
      value: "Semi-Electric / Fully Electric",
    },
    {
      label: "Maximum Fork Length",
      value: "2500 mm",
    },
    {
      label: "Application",
      value: "Heavy-duty pallet transport and warehouse handling",
    },
  ],
},
    description:
      "Heavy-duty electric pallet truck designed for efficient warehouse transport, industrial material handling and high-capacity load movement.",

    loadCapacity: "8000 kg / 17,600 lbs",
    driveType: "Electric",

    gallery: [
      {
        src: "/products/jz-series/jz-main.webp",
        alt: "JZ Series Electric Pallet Truck",
      },
      {
        src: "/products/jz-series/jz-use-cases.webp",
        alt: "JZ Series warehouse use case",
      },
      {
        src: "/products/jz-series/jz-why-choose-us.webp",
        alt: "JZ Series advantages and quality",
      },
      {
        src: "/products/jz-series/jz-applications.webp",
        alt: "JZ Series industrial applications",
      },
      {
        src: "/products/jz-series/jz-craftsmanship.webp",
        alt: "JZ Series craftsmanship and component details",
      },
      {
        src: "/products/jz-series/jz-specifications.webp",
        alt: "JZ Series technical specifications",
      },
    ],

    advantages: [
      "8000 kg rated load capacity",
      "48V / 60Ah battery system",
      "Heavy-duty polyurethane wheels",
      "Electric travel and lifting system",
    ],

    features: [
      {
        icon: "mdi:weight-lifter",
        title: "8000 kg Load Capacity",
        text: "Designed for moving heavy palletized loads in demanding warehouse and industrial environments.",
      },
      {
        icon: "mdi:battery-high",
        title: "48V / 60Ah Battery",
        text: "High-capacity battery system provides reliable power for industrial material handling operations.",
      },
      {
        icon: "mdi:engine-outline",
        title: "Electric Drive System",
        text: "Powered travel and lifting functions reduce operator effort and improve handling efficiency.",
      },
      {
        icon: "mdi:car-tire-alert",
        title: "Heavy-Duty Wheels",
        text: "Durable polyurethane wheels with metal cores provide stable movement under heavy loads.",
      },
      {
        icon: "mdi:shield-check-outline",
        title: "Industrial Construction",
        text: "Robust steel construction designed for long-term operation in demanding work environments.",
      },
      {
        icon: "mdi:warehouse",
        title: "Versatile Applications",
        text: "Suitable for warehouses, logistics operations, construction sites and industrial facilities.",
      },
    ],

    applications: [
      "Warehouse material handling",
      "Logistics and distribution",
      "Construction sites",
      "Industrial workshops",
      "Factory transport",
      "Heavy pallet movement",
    ],
  },

  // =========================================================
  // CRA SERIES
  // =========================================================
  "cra-series-tank-transporters": {
    purchaseLinks: {
      amazon: "",
      aliexpress: "",
      alibaba: "",
    },
    name: "CRA Series Cargo Moving Skates",
    shortName: "CRA Series",
options: {
  defaultCapacity: "CRA-4",

  capacities: [
    {
      value: "CRA-4",
      label: "CRA-4",
      description: "4T normal load capacity",
      tooltip: "Maximum Load: 6T | Normal Load: 4T",
    },
    {
      value: "CRA-6",
      label: "CRA-6",
      description: "6T normal load capacity",
      tooltip: "Maximum Load: 8T | Normal Load: 6T",
    },
    {
      value: "CRA-8",
      label: "CRA-8",
      description: "8T normal load capacity",
      tooltip: "Maximum Load: 12T | Normal Load: 8T",
    },
    {
      value: "CRA-9",
      label: "CRA-9",
      description: "9T normal load capacity",
      tooltip: "Maximum Load: 15T | Normal Load: 9T",
    },
    {
      value: "CRA-12",
      label: "CRA-12",
      description: "12T normal load capacity",
      tooltip: "Maximum Load: 18T | Normal Load: 12T",
    },
    {
      value: "CRA-16",
      label: "CRA-16",
      description: "16T normal load capacity",
      tooltip: "Maximum Load: 24T | Normal Load: 16T",
    },
    {
      value: "CRA-20",
      label: "CRA-20",
      description: "20T normal load capacity",
      tooltip: "Maximum Load: 30T | Normal Load: 20T",
    },
    {
      value: "CRA-25",
      label: "CRA-25",
      description: "25T normal load capacity",
      tooltip: "Maximum Load: 36T | Normal Load: 25T",
    },
  ],

  aboutItems: [
    {
      title: "Heavy-Duty Manual Transport",
      text: "Designed for moving heavy machinery and industrial equipment with stable and controlled manual operation.",
    },
    {
      title: "Multiple Load Capacities",
      text: "Available in several configurations with normal load capacities ranging from 4T to 25T.",
    },
    {
      title: "PU Wheel System",
      text: "Equipped with polyurethane wheels designed for smooth movement and reduced floor damage.",
    },
    {
      title: "Compact Industrial Design",
      text: "The low-profile structure allows easier positioning underneath machinery and heavy equipment.",
    },
    {
      title: "Industrial Applications",
      text: "Suitable for factories, workshops, warehouses, machinery installation and equipment relocation.",
    },
  ],
},
specTable: {
  columns: [
    "Model",
    "Dimensions (L × W × H)",
    "Maximum Load",
    "Normal Load",
    "Number of Wheels",
    "Product Weight",
    "Wheel Material",
  ],

  rows: [
    [
      "CRA-4",
      "300×215×110 mm",
      "6T",
      "4T",
      "4",
      "13.5 kg",
      "PU wheels",
    ],
    [
      "CRA-6",
      "395×215×110 mm",
      "8T",
      "6T",
      "6",
      "20 kg",
      "PU wheels",
    ],
    [
      "CRA-8",
      "475×220×110 mm",
      "12T",
      "8T",
      "8",
      "27.5 kg",
      "PU wheels",
    ],
    [
      "CRA-9",
      "380×300×110 mm",
      "15T",
      "9T",
      "9",
      "28.5 kg",
      "PU wheels",
    ],
    [
      "CRA-12",
      "475×300×110 mm",
      "18T",
      "12T",
      "12",
      "37 kg",
      "PU wheels",
    ],
    [
      "CRA-16",
      "490×390×110 mm",
      "24T",
      "16T",
      "16",
      "52 kg",
      "PU wheels",
    ],
    [
      "CRA-20",
      "590×390×110 mm",
      "30T",
      "20T",
      "20",
      "68 kg",
      "PU wheels",
    ],
    [
      "CRA-25",
      "590×480×110 mm",
      "36T",
      "25T",
      "25",
      "82 kg",
      "PU wheels",
    ],
  ],

  commonSpecs: [
    {
      label: "Drive Type",
      value: "Manual",
    },
    {
      label: "Wheel Material",
      value: "Polyurethane (PU)",
    },
    {
      label: "Application",
      value: "Heavy machinery and industrial equipment relocation",
    },
  ],
},
    description:
      "Manual heavy-duty cargo moving skates designed for stable, smooth and controlled movement of industrial machinery and equipment.",

    loadCapacity: "6T–25T",
    driveType: "Manual",

    gallery: [
      {
        src: "/products/cra-series/cra-main.webp",
        alt: "CRA Series Cargo Moving Skates",
      },
      {
        src: "/products/cra-series/cra-load-capacity.webp",
        alt: "CRA Series model comparison and load capacity",
      },
      {
        src: "/products/cra-series/cra-construction-details.webp",
        alt: "CRA Series key construction details",
      },
      {
        src: "/products/cra-series/cra-load-moving-solution.webp",
        alt: "CRA Series industrial load moving solution",
      },
      {
        src: "/products/cra-series/cra-wheel-options.webp",
        alt: "CRA Series wheel options",
      },
      {
        src: "/products/cra-series/cra-complete-set.webp",
        alt: "CRA Series complete set for heavy load handling",
      },
    ],

    advantages: [
      "6T–25T load capacity range",
      "360° rotating top plate",
      "Heavy-duty steel frame",
      "Steel and nylon wheel options",
    ],

    features: [
      {
        icon: "mdi:rotate-360",
        title: "360° Rotating Top Plate",
        text: "Rotating top plate allows flexible positioning and controlled movement under heavy machinery.",
      },
      {
        icon: "mdi:weight-lifter",
        title: "6T–25T Load Capacity",
        text: "Multiple CRA models are available for different heavy-load handling requirements.",
      },
      {
        icon: "mdi:shield-check-outline",
        title: "Heavy-Duty Steel Frame",
        text: "Industrial-grade steel construction provides strength and stability during load movement.",
      },
      {
        icon: "mdi:car-tire-alert",
        title: "Multiple Wheel Options",
        text: "Steel and nylon wheel configurations are available for different working environments.",
      },
      {
        icon: "mdi:arrow-expand-horizontal",
        title: "Smooth Horizontal Movement",
        text: "Low-profile design supports stable load distribution and smooth horizontal transport.",
      },
      {
        icon: "mdi:tools",
        title: "Complete Manual System",
        text: "Push rod, support plate and wheel assembly provide a practical manual moving solution.",
      },
    ],

    applications: [
      "Factory machinery relocation",
      "Industrial equipment moving",
      "Warehouse heavy-load transport",
      "Machine installation",
      "Workshop equipment handling",
      "Production line relocation",
    ],
  },

  // =========================================================
  // CRD SERIES
  // =========================================================
  "crd-series-tank-transporters": {
    purchaseLinks: {
      amazon: "",
      aliexpress: "",
      alibaba: "",
    },
    name: "CRD Series Hand-Cranked Machine Skates",
    shortName: "CRD Series",
options: {
  defaultCapacity: "CRD-6",

  capacities: [
    {
      value: "CRD-6",
      label: "CRD-6",
      description: "4T normal load capacity",
      tooltip: "Maximum Load: 6T | Normal Load: 4T",
    },
    {
      value: "CRD-8",
      label: "CRD-8",
      description: "6T normal load capacity",
      tooltip: "Maximum Load: 8T | Normal Load: 6T",
    },
    {
      value: "CRD-12",
      label: "CRD-12",
      description: "8T normal load capacity",
      tooltip: "Maximum Load: 12T | Normal Load: 8T",
    },
    {
      value: "CRD-18",
      label: "CRD-18",
      description: "12T normal load capacity",
      tooltip: "Maximum Load: 18T | Normal Load: 12T",
    },
  ],

  aboutItems: [
    {
      title: "Hand-Cranked Operation",
      text: "Designed with a manual hand-cranked mechanism for controlled movement and positioning of heavy industrial machinery.",
    },
    {
      title: "Heavy-Duty Load Handling",
      text: "Available in multiple configurations with maximum load capacities ranging from 6T to 18T.",
    },
    {
      title: "Compact Low-Profile Design",
      text: "The compact structure allows easier placement underneath machinery and industrial equipment.",
    },
    {
      title: "Durable Wheel Options",
      text: "Available with nylon wheels and steel wheels depending on the model and operating requirements.",
    },
    {
      title: "Industrial Applications",
      text: "Suitable for factories, workshops, machinery installation, relocation and heavy equipment positioning.",
    },
  ],
},
specTable: {
  columns: [
    "Model",
    "Dimensions (L × W × H)",
    "Maximum Load",
    "Normal Load",
    "Number of Wheels",
    "Product Weight",
    "Wheel Material",
  ],

  rows: [
    [
      "CRD-6",
      "350×400×110 mm",
      "6T",
      "4T",
      "4",
      "22.5 kg",
      "Nylon wheels",
    ],
    [
      "CRD-8",
      "460×400×110 mm",
      "8T",
      "6T",
      "6",
      "29 kg",
      "Nylon wheels",
    ],
    [
      "CRD-12",
      "560×400×110 mm",
      "12T",
      "8T",
      "8",
      "42 kg",
      "Nylon wheels",
    ],
    [
      "CRD-18",
      "560×400×110 mm",
      "18T",
      "12T",
      "8",
      "58 kg",
      "Steel wheel",
    ],
  ],

  commonSpecs: [
    {
      label: "Drive Type",
      value: "Manual",
    },
    {
      label: "Operation Type",
      value: "Hand-Cranked",
    },
    {
      label: "Load Range",
      value: "6T–18T",
    },
    {
      label: "Application",
      value: "Heavy machinery movement and positioning",
    },
  ],
},
    description:
      "Manual hand-cranked machine skates designed for controlled movement and positioning of heavy industrial machinery, with a 360° swivel platform and optional nylon or steel wheels.",

    loadCapacity: "6T–18T",
    driveType: "Manual",

    gallery: [
      {
        src: "/products/crd-series/crd-main.webp",
        alt: "CRD Series hand-cranked machine skate",
      },
      {
        src: "/products/crd-series/crd-capacity.webp",
        alt: "CRD Series 6T to 18T capacity options",
      },
      {
        src: "/products/crd-series/crd-swivel-platform.webp",
        alt: "CRD Series hand crank and 360 degree swivel platform",
      },
      {
        src: "/products/crd-series/crd-wheel-options.webp",
        alt: "CRD Series nylon and steel wheel options",
      },
      {
        src: "/products/crd-series/crd-usage-method.webp",
        alt: "CRD Series usage method",
      },
      {
        src: "/products/crd-series/crd-real-shot.webp",
        alt: "CRD Series real product display",
      },
      {
        src: "/products/crd-series/crd-applications.webp",
        alt: "CRD Series applicable industrial scenes",
      },
    ],

    advantages: [
      "6T–18T load capacity range",
      "360° swivel platform",
      "Hand-cranked steering control",
      "Nylon or steel wheel options",
    ],

    features: [
      {
        icon: "mdi:gesture-tap-button",
        title: "Hand-Cranked Control",
        text: "Manual crank mechanism provides controlled steering and positioning during heavy equipment movement.",
      },
      {
        icon: "mdi:rotate-360",
        title: "360° Swivel Platform",
        text: "Rotating support platform improves maneuverability and allows more flexible load positioning.",
      },
      {
        icon: "mdi:weight-lifter",
        title: "6T–18T Load Capacity",
        text: "Multiple model capacities are available for different machinery and heavy-load handling requirements.",
      },
      {
        icon: "mdi:car-tire-alert",
        title: "Optional Wheel Materials",
        text: "Nylon and steel wheel configurations are available for different surfaces and industrial environments.",
      },
      {
        icon: "mdi:cog-outline",
        title: "Gear-Driven Wheel System",
        text: "Integrated gear and roller construction supports controlled movement under heavy loads.",
      },
      {
        icon: "mdi:factory",
        title: "Industrial Applications",
        text: "Suitable for factories, construction sites, industrial facilities and heavy equipment relocation.",
      },
    ],

    applications: [
      "Factory workshops",
      "Construction sites",
      "Industrial facilities",
      "Ship docks",
      "Heavy machinery relocation",
      "Equipment installation",
    ],
  },

  // =========================================================
  // CWA SERIES
  // =========================================================
  "cwa-series-tank-transporters": {
    purchaseLinks: {
      amazon: "",
      aliexpress: "",
      alibaba: "",
    },
    name: "CWA Series Tank Transporters",
    shortName: "CWA Series",
options: {
  defaultCapacity: "CWA-6T",

  capacities: [
    {
      value: "CWA-6T",
      label: "CWA-6T",
      description: "4T normal load capacity",
      tooltip: "Maximum Load: 6T | Normal Load: 4T",
    },
    {
      value: "CWA-8T",
      label: "CWA-8T",
      description: "6T normal load capacity",
      tooltip: "Maximum Load: 8T | Normal Load: 6T",
    },
    {
      value: "CWA-12T",
      label: "CWA-12T",
      description: "8T normal load capacity",
      tooltip: "Maximum Load: 12T | Normal Load: 8T",
    },
    {
      value: "CWA-18T",
      label: "CWA-18T",
      description: "12T normal load capacity",
      tooltip: "Maximum Load: 18T | Normal Load: 12T",
    },
    {
      value: "CWA-24T",
      label: "CWA-24T",
      description: "16T normal load capacity",
      tooltip: "Maximum Load: 24T | Normal Load: 16T",
    },
    {
      value: "CWA-30T",
      label: "CWA-30T",
      description: "20T normal load capacity",
      tooltip: "Maximum Load: 30T | Normal Load: 20T",
    },
  ],

  aboutItems: [
    {
      title: "Flexible Manual Steering",
      text: "Designed for controlled movement of heavy machinery with a long steering handle for easier directional adjustment.",
    },
    {
      title: "Heavy-Duty Load Handling",
      text: "Available in multiple configurations with maximum load capacities ranging from 6T to 30T.",
    },
    {
      title: "Stable Load Distribution",
      text: "Multiple polyurethane wheels help distribute heavy loads more evenly during transport.",
    },
    {
      title: "Industrial Construction",
      text: "Built for demanding machinery relocation tasks in factories, workshops and warehouses.",
    },
    {
      title: "PU Wheel System",
      text: "Equipped with polyurethane wheels designed for smooth movement and reduced floor damage.",
    },
  ],
},
specTable: {
  columns: [
    "Model",
    "Dimensions (L × W × H)",
    "Maximum Load",
    "Normal Load",
    "Number of Wheels",
    "Product Weight",
    "Wheel Material",
    "Wheel Size",
  ],

  rows: [
    [
      "CWA-6T",
      "385×265×110 mm",
      "6T",
      "4T",
      "4",
      "21 kg",
      "PU wheels",
      "80×70 mm",
    ],
    [
      "CWA-8T",
      "440×265×110 mm",
      "8T",
      "6T",
      "6",
      "27 kg",
      "PU wheels",
      "80×70 mm",
    ],
    [
      "CWA-12T",
      "550×275×110 mm",
      "12T",
      "8T",
      "8",
      "36 kg",
      "PU wheels",
      "80×70 mm",
    ],
    [
      "CWA-18T",
      "590×220×110 mm",
      "18T",
      "12T",
      "11",
      "56 kg",
      "PU wheels",
      "80×70 mm",
    ],
    [
      "CWA-24T",
      "680×410×110 mm",
      "24T",
      "16T",
      "16",
      "82 kg",
      "PU wheels",
      "80×70 mm",
    ],
    [
      "CWA-30T",
      "770×410×110 mm",
      "30T",
      "20T",
      "20",
      "100 kg",
      "PU wheels",
      "80×70 mm",
    ],
  ],

  commonSpecs: [
    {
      label: "Drive Type",
      value: "Manual",
    },
    {
      label: "Steering Type",
      value: "Manual Steering Handle",
    },
    {
      label: "Wheel Material",
      value: "Polyurethane (PU)",
    },
    {
      label: "Application",
      value: "Heavy machinery relocation and industrial transport",
    },
  ],
},
    description:
      "Manual heavy-duty tank transporters designed for controlled movement of industrial machinery, with flexible steering, stable load distribution and rugged steel construction.",

    loadCapacity: "6T–30T",
    driveType: "Manual",

    gallery: [
      {
        src: "/products/cwa-series/cwa-main.webp",
        alt: "CWA Series Tank Transporters",
      },
      {
        src: "/products/cwa-series/cwa-workshop-layout.webp",
        alt: "CWA Series workshop layout application",
      },
      {
        src: "/products/cwa-series/cwa-wheel-assembly.webp",
        alt: "CWA Series wheel assembly and load distribution",
      },
      {
        src: "/products/cwa-series/cwa-construction-details.webp",
        alt: "CWA Series key construction details",
      },
      {
        src: "/products/cwa-series/cwa-steering-operation.webp",
        alt: "CWA Series flexible steering operation",
      },
      {
        src: "/products/cwa-series/cwa-specifications.webp",
        alt: "CWA Series product specifications",
      },
    ],

    advantages: [
      "6T–30T load capacity range",
      "Flexible manual steering",
      "Stable multi-wheel load distribution",
      "Heavy-duty steel construction",
    ],

    features: [
      {
        icon: "mdi:steering",
        title: "Flexible Steering",
        text: "Manual steering design helps operators position and redirect heavy equipment with greater control.",
      },
      {
        icon: "mdi:weight-lifter",
        title: "6T–30T Load Capacity",
        text: "Multiple CWA models are available for different industrial load requirements.",
      },
      {
        icon: "mdi:car-tire-alert",
        title: "Multi-Wheel Load Distribution",
        text: "Multiple wheel configurations distribute heavy loads more evenly across contact surfaces.",
      },
      {
        icon: "mdi:shield-check-outline",
        title: "Heavy-Duty Steel Frame",
        text: "Rugged steel construction is designed for demanding factories, workshops and warehouses.",
      },
      {
        icon: "mdi:arrow-expand-horizontal",
        title: "Controlled Movement",
        text: "The low-profile transporter design supports stable and controlled machinery relocation.",
      },
      {
        icon: "mdi:factory",
        title: "Workshop Ready",
        text: "Suitable for machinery reconfiguration, production line changes and heavy equipment relocation.",
      },
    ],

    applications: [
      "Factory machinery relocation",
      "Workshop layout changes",
      "Production line reconfiguration",
      "Warehouse equipment moving",
      "Heavy machine positioning",
      "Industrial equipment installation",
    ],
  },

  // =========================================================
  // CX+Y SERIES
  // =========================================================
  "cx-y-series-tank-transporters": {
    purchaseLinks: {
      amazon: "",
      aliexpress: "",
      alibaba: "",
    },
    name: "CX+Y Series Tank Transporters",
    shortName: "CX+Y Series",
options: {
  defaultCapacity: "CX4+Y4",

  capacities: [
    {
      value: "CX4+Y4",
      label: "CX4+Y4",
      description: "4T rated load capacity",
      tooltip: "X4 + Y4 combined transporter set",
    },
    {
      value: "CX8+Y8",
      label: "CX8+Y8",
      description: "8T rated load capacity",
      tooltip: "X8 + Y8 combined transporter set",
    },
    {
      value: "CX12+Y12",
      label: "CX12+Y12",
      description: "12T rated load capacity",
      tooltip: "X12 + Y12 combined transporter set",
    },
    {
      value: "CX16+Y16",
      label: "CX16+Y16",
      description: "16T rated load capacity",
      tooltip: "X16 + Y16 combined transporter set",
    },
    {
      value: "CX18+Y18",
      label: "CX18+Y18",
      description: "18T rated load capacity",
      tooltip: "X18 + Y18 combined transporter set",
    },
    {
      value: "CX24+Y24",
      label: "CX24+Y24",
      description: "24T rated load capacity",
      tooltip: "X24 + Y24 combined transporter set",
    },
    {
      value: "CX32+Y32",
      label: "CX32+Y32",
      description: "32T rated load capacity",
      tooltip: "X32 + Y32 combined transporter set",
    },
  ],

  aboutItems: [
    {
      title: "Combined Transport System",
      text: "Combines a steering X unit with a straight-running Y unit for controlled movement of heavy industrial machinery.",
    },
    {
      title: "Adjustable Handle System",
      text: "The transporter uses adjustable handle lengths to improve control and positioning during machinery relocation.",
    },
    {
      title: "Multiple Load Capacities",
      text: "Available in configurations from 4T up to 32T rated load capacity for different industrial applications.",
    },
    {
      title: "Heavy-Duty Wheel System",
      text: "All configurations use Ø80×70 mm wheels designed for stable heavy-load movement.",
    },
    {
      title: "Industrial Applications",
      text: "Suitable for machinery relocation, factory equipment handling, workshops and warehouse transport operations.",
    },
  ],
},
specTable: {
  columns: [
    "Configuration",
    "Unit",
    "Wheel Size",
    "Number of Wheels",
    "Contact Surface Size",
    "Handle Adjustment Length",
    "Overall Dimensions",
    "Rated Load Capacity",
    "Net Weight",
  ],

  rows: [
    [
      "CX4+Y4",
      "X4",
      "Ø80×70 mm",
      "4",
      "D: Ø160",
      "F: 800",
      "230×230×110 mm",
      "4T",
      "14 kg",
    ],
    [
      "CX4+Y4",
      "Y4",
      "Ø80×70 mm",
      "4",
      "E: 180×140",
      "J: 300–1000",
      "180×140×110 mm",
      "4T",
      "16 kg",
    ],

    [
      "CX8+Y8",
      "X8",
      "Ø80×70 mm",
      "8",
      "D: Ø160",
      "F: 1400",
      "580×410×110 mm",
      "8T",
      "43 kg",
    ],
    [
      "CX8+Y8",
      "Y8",
      "Ø80×70 mm",
      "8",
      "E: 200×160",
      "J: 400–1500",
      "230×200×110 mm",
      "8T",
      "28 kg",
    ],

    [
      "CX12+Y12",
      "X12",
      "Ø80×70 mm",
      "12",
      "D: Ø160",
      "F: 1400",
      "790×420×110 mm",
      "12T",
      "64 kg",
    ],
    [
      "CX12+Y12",
      "Y12",
      "Ø80×70 mm",
      "12",
      "E: 220×180",
      "J: 400–1500",
      "300×230×110 mm",
      "12T",
      "43 kg",
    ],

    [
      "CX16+Y16",
      "X16",
      "Ø80×70 mm",
      "16",
      "D: Ø200",
      "F: 1400",
      "1020×460×120 mm",
      "16T",
      "88 kg",
    ],
    [
      "CX16+Y16",
      "Y16",
      "Ø80×70 mm",
      "16",
      "E: 240×180",
      "J: 400–1500",
      "385×240×120 mm",
      "16T",
      "66 kg",
    ],

    [
      "CX18+Y18",
      "X18",
      "Ø80×70 mm",
      "18",
      "D: Ø200",
      "F: 1400",
      "830×590×120 mm",
      "18T",
      "104 kg",
    ],
    [
      "CX18+Y18",
      "Y18",
      "Ø80×70 mm",
      "18",
      "E: 280×200",
      "J: 400–1500",
      "350×300×120 mm",
      "18T",
      "74 kg",
    ],

    [
      "CX24+Y24",
      "X24",
      "Ø80×70 mm",
      "24",
      "D: Ø200",
      "F: 1400",
      "1020×600×120 mm",
      "24T",
      "120 kg",
    ],
    [
      "CX24+Y24",
      "Y24",
      "Ø80×70 mm",
      "24",
      "E: 350×220",
      "J: 400–1500",
      "390×330×120 mm",
      "24T",
      "91 kg",
    ],

    [
      "CX32+Y32",
      "X32",
      "Ø80×70 mm",
      "32",
      "D: Ø200",
      "F: 1400",
      "1020×700×140 mm",
      "32T",
      "175 kg",
    ],
    [
      "CX32+Y32",
      "Y32",
      "Ø80×70 mm",
      "32",
      "E: 440×220",
      "J: 400–1500",
      "430×490×140 mm",
      "32T",
      "118 kg",
    ],
  ],

  commonSpecs: [
    {
      label: "Drive Type",
      value: "Manual",
    },
    {
      label: "System Type",
      value: "Combined X + Y Transporter",
    },
    {
      label: "Wheel Size",
      value: "Ø80×70 mm",
    },
    {
      label: "Load Range",
      value: "4T–32T",
    },
    {
      label: "Application",
      value: "Heavy machinery relocation and industrial transport",
    },
  ],
},
    description:
      "Manual heavy-duty transporter system combining steering and straight-running machine skates for controlled movement of industrial machinery and large equipment.",

    loadCapacity: "4T–32T",
    driveType: "Manual",

    gallery: [
      {
        src: "/products/cx-y-series/cx-y-main.webp",
        alt: "CX+Y Series Tank Transporters",
      },
      {
        src: "/products/cx-y-series/cx-y-specifications.webp",
        alt: "CX+Y Series model specifications and load capacities",
      },
      {
        src: "/products/cx-y-series/cx-y-wheel-options.webp",
        alt: "CX+Y Series alloy steel and polyurethane wheel options",
      },
      {
        src: "/products/cx-y-series/cx-y-anti-slip-platform.webp",
        alt: "CX+Y Series anti-slip threaded platform",
      },
      {
        src: "/products/cx-y-series/cx-y-steel-plate.webp",
        alt: "CX+Y Series thickened steel plate",
      },
      {
        src: "/products/cx-y-series/cx-y-load-bearing-axis.webp",
        alt: "CX+Y Series quenched load-bearing axis",
      },
      {
        src: "/products/cx-y-series/cx-y-flexible-pull-rod.webp",
        alt: "CX+Y Series flexible pull rod",
      },
    ],

    advantages: [
      "4T–32T load capacity range",
      "Steering and straight-running skate combination",
      "Alloy steel or polyurethane wheel options",
      "Heavy-duty reinforced construction",
    ],

    features: [
      {
        icon: "mdi:steering",
        title: "Flexible Steering System",
        text: "The steering unit works with the straight-running skates to provide controlled positioning during heavy machinery relocation.",
      },
      {
        icon: "mdi:weight-lifter",
        title: "4T–32T Load Capacity",
        text: "Multiple X+Y configurations are available for different industrial load requirements.",
      },
      {
        icon: "mdi:car-tire-alert",
        title: "Two Wheel Options",
        text: "Alloy steel wheels are suitable for hard outdoor surfaces, while polyurethane wheels are designed for indoor flooring.",
      },
      {
        icon: "mdi:shield-check-outline",
        title: "Anti-Slip Platform",
        text: "The textured support surface improves load stability during transport and positioning.",
      },
      {
        icon: "mdi:layers-triple-outline",
        title: "Thickened Steel Plate",
        text: "Reinforced steel plate construction provides strength and durability under heavy industrial loads.",
      },
      {
        icon: "mdi:axis-arrow",
        title: "Quenched Load-Bearing Axis",
        text: "The reinforced load-bearing axis supports stable operation during demanding heavy-load movement.",
      },
    ],

    applications: [
      "Factory machinery relocation",
      "Heavy equipment installation",
      "Industrial workshop transport",
      "Production line reconfiguration",
      "Warehouse machinery handling",
      "Large equipment positioning",
    ],
  },

  // =========================================================
  // CRP SERIES
  // =========================================================
  "crp-series-tank-transporters": {
    purchaseLinks: {
      amazon: "",
      aliexpress: "",
      alibaba: "",
    },
    name: "CRP Series Machinery Moving Skate",
    shortName: "CRP Series",
options: {
  defaultCapacity: "CRP-3",

  capacities: [
    {
      value: "CRP-3",
      label: "CRP-3",
      description: "2T normal load capacity",
      tooltip: "Maximum Load: 3T | Normal Load: 2T",
    },
    {
      value: "CRP-4",
      label: "CRP-4",
      description: "3T normal load capacity",
      tooltip: "Maximum Load: 4T | Normal Load: 3T",
    },
    {
      value: "CRP-5",
      label: "CRP-5",
      description: "4T normal load capacity",
      tooltip: "Maximum Load: 5T | Normal Load: 4T",
    },
    {
      value: "CRP-6",
      label: "CRP-6",
      description: "5T normal load capacity",
      tooltip: "Maximum Load: 6T | Normal Load: 5T",
    },
    {
      value: "CRP-10",
      label: "CRP-10",
      description: "8T normal load capacity",
      tooltip: "Maximum Load: 10T | Normal Load: 8T",
    },
    {
      value: "CRP-15",
      label: "CRP-15",
      description: "12T normal load capacity",
      tooltip: "Maximum Load: 15T | Normal Load: 12T",
    },
    {
      value: "CRP-20",
      label: "CRP-20",
      description: "16T normal load capacity",
      tooltip: "Maximum Load: 20T | Normal Load: 16T",
    },
    {
      value: "CRP-30",
      label: "CRP-30",
      description: "25T normal load capacity",
      tooltip: "Maximum Load: 30T | Normal Load: 25T",
    },
  ],

  aboutItems: [
    {
      title: "360° Rotating Movement",
      text: "Designed for flexible rotation and controlled positioning of heavy machinery in confined industrial spaces.",
    },
    {
      title: "Multiple Load Capacities",
      text: "Available in models with normal load capacities ranging from 2T to 25T.",
    },
    {
      title: "Heavy-Duty Wheel Options",
      text: "Lower-capacity models use polyurethane wheels, while higher-capacity models use alloy steel wheels.",
    },
    {
      title: "Compact Industrial Design",
      text: "The low-profile structure allows easier placement underneath machinery and heavy industrial equipment.",
    },
    {
      title: "Industrial Applications",
      text: "Suitable for equipment relocation, machinery installation, workshops, factories and heavy-load positioning.",
    },
  ],
},
specTable: {
  columns: [
    "Model",
    "Dimensions (L × W × H)",
    "Maximum Load",
    "Normal Load",
    "Number of Wheels",
    "Product Weight",
    "Wheel Material & Size",
  ],

  rows: [
    [
      "CRP-3",
      "480×400×115 mm",
      "3T",
      "2T",
      "3",
      "25 kg",
      "PU wheels 80×70 mm",
    ],
    [
      "CRP-4",
      "530×410×115 mm",
      "4T",
      "3T",
      "4",
      "33 kg",
      "PU wheels 80×70 mm",
    ],
    [
      "CRP-5",
      "580×470×115 mm",
      "5T",
      "4T",
      "5",
      "42 kg",
      "PU wheels 80×70 mm",
    ],
    [
      "CRP-6",
      "670×560×115 mm",
      "6T",
      "5T",
      "6",
      "55 kg",
      "PU wheels 80×70 mm",
    ],
    [
      "CRP-10",
      "680×550×115 mm",
      "10T",
      "8T",
      "4",
      "67 kg",
      "Alloy steel wheels",
    ],
    [
      "CRP-15",
      "750×600×115 mm",
      "15T",
      "12T",
      "5",
      "78 kg",
      "Alloy steel wheels",
    ],
    [
      "CRP-20",
      "900×780×145 mm",
      "20T",
      "16T",
      "5",
      "148 kg",
      "Alloy steel wheels",
    ],
    [
      "CRP-30",
      "950×830×165 mm",
      "30T",
      "25T",
      "5",
      "185 kg",
      "Alloy steel wheels",
    ],
  ],

  commonSpecs: [
    {
      label: "Drive Type",
      value: "Manual",
    },
    {
      label: "Movement Type",
      value: "360° Rotating",
    },
    {
      label: "Load Range",
      value: "2T–25T Normal Load",
    },
    {
      label: "Wheel Options",
      value: "Polyurethane / Alloy Steel",
    },
    {
      label: "Application",
      value: "Heavy machinery relocation and positioning",
    },
  ],
},
    description:
      "Manual heavy-duty machinery moving skate designed for controlled equipment relocation, featuring a 360° rotating platform, durable steel construction and wear-resistant caster wheels.",

    loadCapacity: "3T Rated / 4T Max",
    driveType: "Manual",

    gallery: [
      {
        src: "/products/crp-series/crp-main.webp",
        alt: "CRP Series machinery moving skate",
      },
      {
        src: "/products/crp-series/crp-specifications.webp",
        alt: "CRP Series specifications and dimensions",
      },
      
      {
        src: "/products/crp-series/crp-removable-handle.webp",
        alt: "CRP Series removable handle system",
      },
      {
        src: "/products/crp-series/crp-construction-details.webp",
        alt: "CRP Series construction details",
      },
      {
        src: "/products/crp-series/crp-detail-view.webp",
        alt: "CRP Series detailed product view",
      },
    ],

    advantages: [
      "360° free rotation",
      "4T maximum load capacity",
      "Heavy-duty steel construction",
      "Wear-resistant caster wheels",
    ],

    features: [
      {
        icon: "mdi:rotate-360",
        title: "360° Free Rotation",
        text: "The rotating platform allows flexible positioning and directional control during machinery movement.",
      },
      {
        icon: "mdi:weight-lifter",
        title: "4T Maximum Load",
        text: "CRP-4 supports a maximum load of 4 tons with a rated working load of 3 tons.",
      },
      {
        icon: "mdi:shield-check-outline",
        title: "Thickened Steel Base",
        text: "Reinforced steel construction provides strength and stability during heavy equipment relocation.",
      },
      {
        icon: "mdi:car-tire-alert",
        title: "Wear-Resistant Casters",
        text: "Durable caster wheels support smooth movement and reliable industrial operation.",
      },
      {
        icon: "mdi:circle-double",
        title: "Ball Bearing Rotation",
        text: "Integrated ball bearings support smooth and controlled platform rotation.",
      },
      {
        icon: "mdi:tools",
        title: "Removable Handle",
        text: "The detachable handle simplifies positioning, transport and storage when not in use.",
      },
    ],

    applications: [
      "Factory machinery relocation",
      "Industrial equipment positioning",
      "Workshop machine moving",
      "Warehouse equipment handling",
      "Heavy equipment installation",
      "Production line reconfiguration",
    ],
  },

  // =========================================================
  // CRQ SERIES
  // =========================================================
  "crq-series-tank-transporters": {
    purchaseLinks: {
      amazon: "",
      aliexpress: "",
      alibaba: "",
    },
    name: "CRQ Series Heavy-Duty Universal Skates",
    shortName: "CRQ Series",
options: {
  defaultCapacity: "CRQ-6",

  capacities: [
    {
      value: "CRQ-6",
      label: "CRQ-6",
      description: "8T normal load capacity",
      tooltip: "Normal Load: 8T | 6 wheels",
    },
    {
      value: "CRQ-8",
      label: "CRQ-8",
      description: "12T normal load capacity",
      tooltip: "Normal Load: 12T | 8 wheels",
    },
    {
      value: "CRQ-12",
      label: "CRQ-12",
      description: "18T normal load capacity",
      tooltip: "Normal Load: 18T | 12 wheels",
    },
    {
      value: "CRQ-16",
      label: "CRQ-16",
      description: "24T normal load capacity",
      tooltip: "Normal Load: 24T | 16 wheels",
    },
  ],

  aboutItems: [
    {
      title: "Universal Multi-Direction Movement",
      text: "Designed for flexible multi-direction movement and precise positioning of heavy industrial machinery.",
    },
    {
      title: "Heavy-Duty Load Support",
      text: "Available in multiple configurations with normal load capacities from 8T to 24T.",
    },
    {
      title: "Stable Wheel Arrangement",
      text: "Multiple polyurethane wheels provide stable support and smooth movement under heavy loads.",
    },
    {
      title: "Compact Industrial Design",
      text: "The low-profile structure helps position the skate underneath machinery and industrial equipment.",
    },
    {
      title: "Industrial Applications",
      text: "Suitable for machine relocation, industrial equipment movement and precise heavy-load positioning.",
    },
  ],
},
specTable: {
  columns: [
    "Model",
    "Dimensions (L × W × H)",
    "Normal Load Capacity",
    "Number of Wheels",
    "Product Weight",
    "Wheel Material",
  ],

  rows: [
    [
      "CRQ-6",
      "670×620×165 mm",
      "8T",
      "6",
      "70 kg",
      "PU wheels 115×60",
    ],
    [
      "CRQ-8",
      "810×620×165 mm",
      "12T",
      "8",
      "85 kg",
      "PU wheels 115×60",
    ],
    [
      "CRQ-12",
      "810×620×165 mm",
      "18T",
      "12",
      "108 kg",
      "PU wheels 115×60",
    ],
    [
      "CRQ-16",
      "930×640×165 mm",
      "24T",
      "16",
      "125 kg",
      "PU wheels 115×60",
    ],
  ],

  commonSpecs: [
    {
      label: "Drive Type",
      value: "Manual",
    },
    {
      label: "Movement Type",
      value: "Universal Multi-Direction",
    },
    {
      label: "Wheel Material",
      value: "Polyurethane (PU)",
    },
    {
      label: "Application",
      value: "Heavy machinery movement and positioning",
    },
  ],
},
    description:
      "Manual heavy-duty universal skates designed for industrial equipment moving, machine relocation and precise positioning with multi-directional movement and stable load support.",

    loadCapacity: "8T–24T",
    driveType: "Manual",

    gallery: [
      {
        src: "/products/crq-series/crq-main.webp",
        alt: "CRQ Series heavy-duty universal skates",
      },
      {
        src: "/products/crq-series/crq-application.webp",
        alt: "CRQ Series industrial equipment moving application",
      },
      {
        src: "/products/crq-series/crq-construction-details.webp",
        alt: "CRQ Series key construction details",
      },
      
      {
        src: "/products/crq-series/crq-specifications.webp",
        alt: "CRQ Series product specifications",
      },
      {
        src: "/products/crq-series/crq-size-guide.webp",
        alt: "CRQ Series size selection guide",
      },
      {
        src: "/products/crq-series/crq-load-capacity.webp",
        alt: "CRQ Series load capacity overview",
      },
    ],

    advantages: [
      "6T–16T load capacity range",
      "Universal multi-direction movement",
      "Rotating load plate",
      "Heavy-duty PU wheel system",
    ],

    features: [
      {
        icon: "mdi:rotate-360",
        title: "Universal Movement",
        text: "Multi-direction wheel assemblies provide flexible movement and precise positioning of heavy industrial equipment.",
      },
      {
        icon: "mdi:weight-lifter",
        title: "6T–16T Load Capacity",
        text: "Available in multiple sizes for different heavy-duty machinery relocation requirements.",
      },
      {
        icon: "mdi:circle-slice-8",
        title: "Rotating Load Plate",
        text: "The central rotating plate supports smoother positioning and directional adjustment under heavy loads.",
      },
      {
        icon: "mdi:car-tire-alert",
        title: "Heavy-Duty PU Wheels",
        text: "Durable polyurethane wheels provide stable movement and reduced friction during industrial transport.",
      },
      {
        icon: "mdi:shield-check-outline",
        title: "Reinforced Steel Frame",
        text: "Heavy-duty frame and reinforced support arms are designed for demanding industrial environments.",
      },
      {
        icon: "mdi:target",
        title: "Precision Positioning",
        text: "Designed for accurate final positioning of large machines and industrial equipment.",
      },
    ],

    applications: [
      "Factory machinery relocation",
      "Industrial equipment positioning",
      "Production line reconfiguration",
      "Machine installation",
      "Workshop equipment moving",
      "Heavy equipment alignment",
    ],
  },

  // =========================================================
  // CRM SERIES
  // =========================================================
  "crm-series-tank-transporters": {
    purchaseLinks: {
      amazon: "",
      aliexpress: "",
      alibaba: "",
    },
    name: "CRM Series Crawler Machinery Skates",
    shortName: "CRM Series",
options: {
  defaultCapacity: "CRM8",

  capacities: [
    {
      value: "CRM8",
      label: "CRM8",
      description: "8T maximum load",
      tooltip: "Maximum Load: 8T | Weight: 19 kg",
    },
    {
      value: "CRM10",
      label: "CRM10",
      description: "10T maximum load",
      tooltip: "Maximum Load: 10T | Weight: 21 kg",
    },
    {
      value: "CRM15",
      label: "CRM15",
      description: "15T maximum load",
      tooltip: "Maximum Load: 15T | Weight: 28 kg",
    },
    {
      value: "CRM20",
      label: "CRM20",
      description: "20T maximum load",
      tooltip: "Maximum Load: 20T | Weight: 30 kg",
    },
    {
      value: "CRM25",
      label: "CRM25",
      description: "25T maximum load",
      tooltip: "Maximum Load: 25T | Weight: 35 kg",
    },
    {
      value: "CRM30",
      label: "CRM30",
      description: "30T maximum load",
      tooltip: "Maximum Load: 30T | Weight: 60 kg",
    },
    {
      value: "CRM40",
      label: "CRM40",
      description: "40T maximum load",
      tooltip: "Maximum Load: 40T | Weight: 70 kg",
    },
    {
      value: "CRM50",
      label: "CRM50",
      description: "50T maximum load",
      tooltip: "Maximum Load: 50T | Weight: 80 kg",
    },
    {
      value: "CRM60",
      label: "CRM60",
      description: "60T maximum load",
      tooltip: "Maximum Load: 60T | Weight: 105 kg",
    },
    {
      value: "CRM80",
      label: "CRM80",
      description: "80T maximum load",
      tooltip: "Maximum Load: 80T | Weight: 120 kg",
    },
    {
      value: "CRM100",
      label: "CRM100",
      description: "100T maximum load",
      tooltip: "Maximum Load: 100T | Weight: 135 kg",
    },
    {
      value: "CRM120",
      label: "CRM120",
      description: "120T maximum load",
      tooltip: "Maximum Load: 120T | Weight: 180 kg",
    },
    {
      value: "CRM150",
      label: "CRM150",
      description: "150T maximum load",
      tooltip: "Maximum Load: 150T | Weight: 200 kg",
    },
    {
      value: "CRM200",
      label: "CRM200",
      description: "200T maximum load",
      tooltip: "Maximum Load: 200T | Weight: 230 kg",
    },
    {
      value: "CRM250",
      label: "CRM250",
      description: "250T maximum load",
      tooltip: "Maximum Load: 250T | Weight: 260 kg",
    },
    {
      value: "CRM300",
      label: "CRM300",
      description: "300T maximum load",
      tooltip: "Maximum Load: 300T | Weight: 290 kg",
    },
    {
      value: "CRM350",
      label: "CRM350",
      description: "350T maximum load",
      tooltip: "Maximum Load: 350T | Weight: 400 kg",
    },
    {
      value: "CRM400",
      label: "CRM400",
      description: "400T maximum load",
      tooltip: "Maximum Load: 400T | Weight: 440 kg",
    },
    {
      value: "CRM450",
      label: "CRM450",
      description: "450T maximum load",
      tooltip: "Maximum Load: 450T | Weight: 490 kg",
    },
    {
      value: "CRM500",
      label: "CRM500",
      description: "500T maximum load",
      tooltip: "Maximum Load: 500T | Weight: 530 kg",
    },
  ],

  aboutItems: [
    {
      title: "Crawler-Type Heavy Load Transport",
      text: "Designed for straight-line movement of extremely heavy industrial machinery and equipment.",
    },
    {
      title: "Very High Load Capacity",
      text: "Available in configurations ranging from 8T up to 500T maximum load capacity.",
    },
    {
      title: "Heavy-Duty Roller System",
      text: "Crawler-style rollers provide stable support and smooth movement under very heavy loads.",
    },
    {
      title: "Reinforced Industrial Structure",
      text: "Built for demanding industrial relocation tasks requiring high strength and load stability.",
    },
    {
      title: "Industrial Applications",
      text: "Suitable for factories, heavy machinery relocation, large equipment installation and industrial transport.",
    },
  ],
},
specTable: {
  columns: [
    "Model",
    "Maximum Load",
    "Length (A)",
    "Width (B)",
    "Height (C)",
    "Total Weight",
    "Side Panel Distance",
  ],

  rows: [
    ["CRM8", "8T", "370 mm", "230 mm", "90 mm", "19 kg", "152 mm"],
    ["CRM10", "10T", "400 mm", "230 mm", "90 mm", "21 kg", "152 mm"],
    ["CRM15", "15T", "415 mm", "240 mm", "110 mm", "28 kg", "160 mm"],
    ["CRM20", "20T", "450 mm", "240 mm", "110 mm", "30 kg", "160 mm"],
    ["CRM25", "25T", "490 mm", "240 mm", "110 mm", "35 kg", "160 mm"],
    ["CRM30", "30T", "530 mm", "300 mm", "140 mm", "60 kg", "190 mm"],
    ["CRM40", "40T", "580 mm", "300 mm", "145 mm", "70 kg", "190 mm"],
    ["CRM50", "50T", "625 mm", "300 mm", "150 mm", "80 kg", "190 mm"],
    ["CRM60", "60T", "660 mm", "340 mm", "165 mm", "105 kg", "190 mm"],
    ["CRM80", "80T", "710 mm", "340 mm", "170 mm", "120 kg", "218 mm"],
    ["CRM100", "100T", "760 mm", "340 mm", "175 mm", "135 kg", "218 mm"],
    ["CRM120", "120T", "870 mm", "365 mm", "190 mm", "180 kg", "218 mm"],
    ["CRM150", "150T", "920 mm", "365 mm", "195 mm", "200 kg", "278 mm"],
    ["CRM200", "200T", "930 mm", "393 mm", "220 mm", "230 kg", "278 mm"],
    ["CRM250", "250T", "990 mm", "393 mm", "225 mm", "260 kg", "278 mm"],
    ["CRM300", "300T", "1060 mm", "393 mm", "230 mm", "290 kg", "298 mm"],
    ["CRM350", "350T", "1190 mm", "423 mm", "255 mm", "400 kg", "318 mm"],
    ["CRM400", "400T", "1270 mm", "423 mm", "260 mm", "440 kg", "318 mm"],
    ["CRM450", "450T", "1355 mm", "423 mm", "265 mm", "490 kg", "338 mm"],
    ["CRM500", "500T", "1440 mm", "423 mm", "270 mm", "530 kg", "338 mm"],
  ],

  commonSpecs: [
    {
      label: "Drive Type",
      value: "Manual",
    },
    {
      label: "Movement Type",
      value: "Crawler / Straight-Line",
    },
    {
      label: "Load Range",
      value: "8T–500T",
    },
    {
      label: "Application",
      value: "Ultra-heavy machinery relocation and industrial transport",
    },
  ],
},
    description:
      "Manual heavy-duty crawler machinery skates designed for straight-line movement of industrial machinery and extremely heavy loads, featuring alloy steel rollers, anti-slip support pads and reinforced steel construction.",

    loadCapacity: "8T–500T",
    driveType: "Manual",

    gallery: [
      {
        src: "/products/crm-series/crm-product-view.webp",
        alt: "CRM Series crawler machinery skate",
      },
      {
        src: "/products/crm-series/crm-30t-overview.webp",
        alt: "CRM30 30 ton crawler machinery skate overview",
      },
      {
        src: "/products/crm-series/crm-specifications.webp",
        alt: "CRM Series specifications and load capacity table",
      },
      {
        src: "/products/crm-series/crm-anti-slip-pad.webp",
        alt: "CRM Series anti-slip support pad",
      },
      {
        src: "/products/crm-series/crm-alloy-steel-wheels.webp",
        alt: "CRM Series alloy steel rollers",
      },
      {
        src: "/products/crm-series/crm-thickened-steel.webp",
        alt: "CRM Series thickened steel construction",
      },
      {
        src: "/products/crm-series/crm-steel-shaft-casters.webp",
        alt: "CRM Series steel shaft rollers",
      },
      {
        src: "/products/crm-series/crm-real-shot.webp",
        alt: "CRM Series real product display",
      },
      {
        src: "/products/crm-series/crm-applications.webp",
        alt: "CRM Series application scenarios",
      },
    ],

    advantages: [
      "8T–500T load capacity range",
      "Heavy-duty alloy steel rollers",
      "Anti-slip load support surface",
      "Reinforced thickened steel structure",
    ],

    features: [
      {
        icon: "mdi:weight-lifter",
        title: "8T–500T Load Capacity",
        text: "The CRM Series is available in multiple models from CRM8 up to CRM500 for very heavy industrial load movement.",
      },
      {
        icon: "mdi:circle-multiple-outline",
        title: "Alloy Steel Rollers",
        text: "Precision-cut alloy steel rollers provide high load-bearing strength and durable straight-line movement.",
      },
      {
        icon: "mdi:shield-check-outline",
        title: "Thickened Steel Structure",
        text: "The reinforced base and central load-bearing structure are designed for demanding industrial applications.",
      },
      {
        icon: "mdi:shoe-print",
        title: "Anti-Slip Support Pad",
        text: "Textured support surfaces help improve stability while carrying heavy machinery.",
      },
      {
        icon: "mdi:axis-arrow",
        title: "Steel Shaft Rollers",
        text: "Heavy-duty roller shafts support stable operation under high industrial loads.",
      },
      {
        icon: "mdi:arrow-right-bold",
        title: "Straight-Line Transport",
        text: "Crawler roller design is optimized for controlled straight-line movement of heavy equipment.",
      },
    ],

    applications: [
      "Factory machinery relocation",
      "Heavy industrial equipment transport",
      "Production line installation",
      "Machine tool positioning",
      "Warehouse heavy-load handling",
      "Construction and industrial equipment movement",
    ],
  },

  // =========================================================
  // CRF SERIES
  // =========================================================
  "crf-series-tank-transporters": {
    purchaseLinks: {
      amazon: "",
      aliexpress: "",
      alibaba: "",
    },
    name: "CRF Series Heavy-Duty Machinery Skates",
    shortName: "CRF Series",
options: {
  defaultCapacity: "CRF-4",

  capacities: [
    {
      value: "CRF-4",
      label: "CRF-4",
      description: "4T standard load capacity",
      tooltip: "Maximum Load: 9T | Standard Load: 4T",
    },
    {
      value: "CRF-6",
      label: "CRF-6",
      description: "6T standard load capacity",
      tooltip: "Maximum Load: 8T | Standard Load: 6T",
    },
    {
      value: "CRF-8",
      label: "CRF-8",
      description: "8T standard load capacity",
      tooltip: "Maximum Load: 12T | Standard Load: 8T",
    },
    {
      value: "CRF-12",
      label: "CRF-12",
      description: "12T standard load capacity",
      tooltip: "Maximum Load: 18T | Standard Load: 12T",
    },
    {
      value: "CRF-16",
      label: "CRF-16",
      description: "16T standard load capacity",
      tooltip: "Maximum Load: 24T | Standard Load: 16T",
    },
  ],

  aboutItems: [
    {
      title: "Obstacle-Surmounting Design",
      text: "Designed to help heavy machinery move across small floor obstacles with a 20 mm obstacle clearance.",
    },
    {
      title: "Heavy-Duty Load Handling",
      text: "Available in several configurations with standard load capacities from 4T to 16T.",
    },
    {
      title: "PU Wheel System",
      text: "Equipped with 80×70 mm polyurethane wheels for smooth movement and reduced floor damage.",
    },
    {
      title: "Stable Industrial Construction",
      text: "Built for controlled movement and positioning of heavy machinery in demanding industrial environments.",
    },
    {
      title: "Industrial Applications",
      text: "Suitable for factories, workshops, equipment relocation and heavy machinery positioning.",
    },
  ],
},
specTable: {
  columns: [
    "Model",
    "Dimensions (L × W × H)",
    "Maximum Load",
    "Standard Load",
    "Obstacle Clearance",
    "Product Weight",
    "Number of Wheels",
    "Wheel Material & Size",
  ],

  rows: [
    [
      "CRF-4",
      "410×285×120 mm",
      "9T",
      "4T",
      "20 mm",
      "28 kg",
      "4",
      "PU wheel 80×70 mm",
    ],
    [
      "CRF-6",
      "410×395×120 mm",
      "8T",
      "6T",
      "20 mm",
      "35 kg",
      "6",
      "PU wheel 80×70 mm",
    ],
    [
      "CRF-8",
      "650×285×120 mm",
      "12T",
      "8T",
      "20 mm",
      "52 kg",
      "8",
      "PU wheel 80×70 mm",
    ],
    [
      "CRF-12",
      "650×410×125 mm",
      "18T",
      "12T",
      "20 mm",
      "73 kg",
      "12",
      "PU wheel 80×70 mm",
    ],
    [
      "CRF-16",
      "650×530×125 mm",
      "24T",
      "16T",
      "20 mm",
      "95 kg",
      "16",
      "PU wheel 80×70 mm",
    ],
  ],

  commonSpecs: [
    {
      label: "Drive Type",
      value: "Manual",
    },
    {
      label: "Obstacle Clearance",
      value: "20 mm",
    },
    {
      label: "Wheel Material",
      value: "Polyurethane (PU)",
    },
    {
      label: "Wheel Size",
      value: "80×70 mm",
    },
    {
      label: "Application",
      value: "Heavy machinery transport and obstacle crossing",
    },
  ],
},
    description:
      "Manual heavy-duty machinery skates designed for controlled movement and positioning of industrial equipment, featuring a 360° rotating turntable, reinforced steel construction and optional alloy steel or polyurethane wheels.",

    loadCapacity: "4T–16T",
    driveType: "Manual",

    gallery: [
      {
        src: "/products/crf-series/crf-main.webp",
        alt: "CRF Series heavy-duty machinery skates",
      },
      {
        src: "/products/crf-series/crf-360-rotation.webp",
        alt: "CRF Series 360 degree rotating turntable",
      },
      {
        src: "/products/crf-series/crf-heavy-duty-overview.webp",
        alt: "CRF Series heavy-duty machinery skate overview",
      },
      {
        src: "/products/crf-series/crf-product-details.webp",
        alt: "CRF Series product construction details",
      },
      {
        src: "/products/crf-series/crf-wheel-options.webp",
        alt: "CRF Series alloy steel and polyurethane wheel options",
      },
      {
        src: "/products/crf-series/crf-detachable-handle.webp",
        alt: "CRF Series detachable handle",
      },
    ],

    advantages: [
      "360° rotating turntable",
      "Heavy-duty reinforced construction",
      "Alloy steel or polyurethane wheel options",
      "Detachable handle for flexible operation",
    ],

    features: [
      {
        icon: "mdi:rotate-360",
        title: "360° Rotating Turntable",
        text: "The rotating central plate allows flexible steering and easier directional control when positioning heavy machinery.",
      },
      {
        icon: "mdi:weight-lifter",
        title: "Heavy-Duty Load Support",
        text: "Designed for demanding machinery moving applications requiring stable and controlled heavy-load transport.",
      },
      {
        icon: "mdi:shield-check-outline",
        title: "Reinforced Steel Construction",
        text: "The heavy-duty steel frame provides strength, durability and reliable support during industrial use.",
      },
      {
        icon: "mdi:car-tire-alert",
        title: "Multiple Wheel Options",
        text: "Available with alloy steel wheels for hard surfaces or polyurethane wheels for smoother indoor floor protection.",
      },
      {
        icon: "mdi:circle-double",
        title: "Non-Slip Turntable",
        text: "The textured rotating plate improves grip and load stability during movement and positioning.",
      },
      {
        icon: "mdi:tools",
        title: "Detachable Handle",
        text: "The removable handle provides flexible operation and makes the equipment easier to transport and store.",
      },
    ],

    applications: [
      "Factory machinery relocation",
      "Industrial equipment positioning",
      "Workshop machine moving",
      "Production line reconfiguration",
      "Warehouse equipment handling",
      "Heavy machinery installation",
    ],
  },

  // =========================================================
  // CRW SERIES
  // =========================================================
  "crw-series-tank-transporters": {
    purchaseLinks: {
      amazon: "",
      aliexpress: "",
      alibaba: "",
    },
    name: "CRW Series Hydraulic Moving Skates",
    shortName: "CRW Series",
options: {
  defaultCapacity: "CRW-3",

  capacities: [
    {
      value: "CRW-3",
      label: "CRW-3",
      description: "3T rated load capacity",
      tooltip: "Rated Load: 3T | Lifting Height: 30mm",
    },
    {
      value: "CRW-5",
      label: "CRW-5",
      description: "5T rated load capacity",
      tooltip: "Rated Load: 5T | Lifting Height: 30mm",
    },
  ],

  aboutItems: [
    {
      title: "Hydraulic Lifting Function",
      text: "Designed with a hydraulic lifting system that allows controlled raising and lowering of heavy industrial equipment.",
    },
    {
      title: "Omnidirectional Movement",
      text: "The wheel arrangement allows flexible movement and precise positioning in multiple directions.",
    },
    {
      title: "Compact Heavy-Duty Design",
      text: "A compact industrial structure designed for machinery relocation and positioning in confined work areas.",
    },
    {
      title: "PU Wheel System",
      text: "Equipped with polyurethane wheels for smooth movement and reduced floor damage.",
    },
    {
      title: "Industrial Applications",
      text: "Suitable for factories, workshops, machinery installation, relocation and heavy equipment positioning.",
    },
  ],
},
specTable: {
  columns: [
    "Model",
    "Dimensions (L × W × H)",
    "Rated Load Capacity",
    "Lifting Height",
    "Tube Length",
    "Weight",
    "Wheel Material",
  ],

  rows: [
    [
      "CRW-3",
      "480×500×125 mm",
      "3T",
      "30 mm",
      "1500 mm",
      "42 kg",
      "PU wheel",
    ],
    [
      "CRW-5",
      "580×570×125 mm",
      "5T",
      "30 mm",
      "1500 mm",
      "46 kg",
      "PU wheel",
    ],
  ],

  commonSpecs: [
    {
      label: "Drive Type",
      value: "Manual / Hydraulic",
    },
    {
      label: "Movement Type",
      value: "Omnidirectional",
    },
    {
      label: "Lifting Height",
      value: "30 mm",
    },
    {
      label: "Wheel Material",
      value: "Polyurethane (PU)",
    },
    {
      label: "Application",
      value: "Heavy machinery lifting, movement and positioning",
    },
  ],
},
    description:
      "Manual hydraulic lifting machinery skates designed for controlled movement, lifting and precise positioning of heavy industrial equipment. The omnidirectional wheel system provides flexible steering while the hydraulic unit allows controlled lifting and lowering.",

    loadCapacity: "3T–5T",
    driveType: "Manual / Hydraulic",

    gallery: [
      {
        src: "/products/crw-series/crw-main.webp",
        alt: "CRW Series hydraulic machinery moving skate",
      },
      {
        src: "/products/crw-series/crw-load-capacity.webp",
        alt: "CRW Series strong load capacity",
      },
      {
        src: "/products/crw-series/crw-dimensions.webp",
        alt: "CRW Series product dimensions",
      },
      {
        src: "/products/crw-series/crw-omnidirectional-movement.webp",
        alt: "CRW Series omnidirectional machinery moving skate",
      },
      {
        src: "/products/crw-series/crw-product-details.webp",
        alt: "CRW Series product construction details",
      },
      {
        src: "/products/crw-series/crw-hydraulic-lift.webp",
        alt: "CRW Series hydraulic lifting system",
      },
    ],

    advantages: [
      "Hydraulic lifting and lowering system",
      "Omnidirectional flexible movement",
      "360° steering capability",
      "Heavy-duty PU wheel construction",
    ],

    features: [
      {
        icon: "mdi:hydraulic-oil-level",
        title: "Hydraulic Lift System",
        text: "The hydraulic system provides controlled lifting and lowering for safer positioning of heavy industrial equipment.",
      },
      {
        icon: "mdi:rotate-360",
        title: "Omnidirectional Movement",
        text: "Multiple swivel wheel assemblies provide flexible steering and precise movement in different directions.",
      },
      {
        icon: "mdi:weight-lifter",
        title: "Strong Load Support",
        text: "The reinforced structure is designed for stable and secure transportation of heavy machinery and industrial loads.",
      },
      {
        icon: "mdi:car-tire-alert",
        title: "Heavy-Duty PU Wheels",
        text: "Durable polyurethane wheels provide smooth movement, good grip and reduced impact on industrial floors.",
      },
      {
        icon: "mdi:circle-double",
        title: "Non-Slip Turntable",
        text: "The textured central load plate improves grip and helps maintain equipment stability during transport.",
      },
      {
        icon: "mdi:tools",
        title: "Detachable Handle",
        text: "The long detachable traction handle provides easier control, steering and storage.",
      },
    ],

    applications: [
      "Factory machinery relocation",
      "Industrial equipment installation",
      "Production line reconfiguration",
      "Heavy machine positioning",
      "Warehouse equipment handling",
      "Workshop machinery transport",
    ],
  },

  // =========================================================
  // MA SERIES
  // =========================================================
  "ma-series-dual-purpose-claw-jacks": {
    purchaseLinks: {
      amazon: "",
      aliexpress: "",
      alibaba: "",
    },
    name: "MA Series Dual-Purpose Claw Jacks",
    shortName: "MA Series",
options: {
  defaultCapacity: "MA-6",

  capacities: [
    {
      value: "MA-6",
      label: "MA-6",
      description: "6T claw load",
      tooltip: "Claw Load: 6T | Max Lifting Height: 157mm",
    },
    {
      value: "MA-10",
      label: "MA-10",
      description: "10T claw load",
      tooltip: "Claw Load: 10T | Max Lifting Height: 180mm",
    },
    {
      value: "MA-15",
      label: "MA-15",
      description: "15T claw load",
      tooltip: "Claw Load: 15T | Max Lifting Height: 205mm",
    },
    {
      value: "MA-20",
      label: "MA-20",
      description: "20T claw load",
      tooltip: "Claw Load: 20T | Max Lifting Height: 225mm",
    },
  ],

  aboutItems: [
    {
      title: "Dual-Purpose Lifting",
      text: "Designed for both low-position claw lifting and top lifting of heavy industrial machinery.",
    },
    {
      title: "Multi-Stage Height Adjustment",
      text: "Adjustable claw height allows the jack to work with machinery at different lifting positions.",
    },
    {
      title: "Hydraulic Operation",
      text: "Hydraulic lifting provides controlled and efficient raising of heavy equipment.",
    },
    {
      title: "Mobile Industrial Design",
      text: "Integrated wheels and compact construction make the jack easier to position around heavy machinery.",
    },
    {
      title: "Industrial Applications",
      text: "Suitable for machinery installation, maintenance, relocation and heavy equipment positioning.",
    },
  ],
},
specTable: {
  columns: [
    "Model",
    "Claw Load",
    "Base Size",
    "Min. Claw Height",
    "Max. Claw Height",
    "Travel Distance",
    "Claw Height Adjustment",
    "Minimum Top Height",
    "Effective Claw Length",
    "Oil Storage",
    "Self Weight",
  ],

  rows: [
    [
      "MA-6",
      "6T",
      "326×233 mm",
      "12 mm",
      "157 mm",
      "140 mm",
      "6×29",
      "245 mm",
      "50 mm",
      "180 cm³",
      "23 kg",
    ],
    [
      "MA-10",
      "10T",
      "346×247 mm",
      "15 mm",
      "180 mm",
      "150 mm",
      "5×41",
      "275 mm",
      "55 mm",
      "300 cm³",
      "29 kg",
    ],
    [
      "MA-15",
      "15T",
      "415×300 mm",
      "20 mm",
      "205 mm",
      "175 mm",
      "5×46",
      "310 mm",
      "66 mm",
      "500 cm³",
      "48 kg",
    ],
    [
      "MA-20",
      "20T",
      "425×322 mm",
      "20 mm",
      "225 mm",
      "190 mm",
      "5×51",
      "340 mm",
      "66 mm",
      "730 cm³",
      "60 kg",
    ],
  ],

  commonSpecs: [
    {
      label: "Drive Type",
      value: "Hydraulic",
    },
    {
      label: "Lifting Type",
      value: "Claw Lifting + Top Lifting",
    },
    {
      label: "Load Range",
      value: "6T–20T",
    },
    {
      label: "Application",
      value: "Industrial machinery lifting, maintenance and positioning",
    },
  ],
},
    description:
      "Heavy-duty hydraulic claw jack series designed for lifting, holding and positioning industrial machinery. The MA Series combines low-position claw lifting, top lifting, adjustable working height and mobile operation in one compact unit.",

    loadCapacity: "6T–20T",
    driveType: "Hydraulic",

   gallery: [
  {
    src: "/products/ma-series/ma-main.webp",
    alt: "MA Series Dual-Purpose Claw Jack",
  },
  {
    src: "/products/ma-series/ma-specifications.webp",
    alt: "MA Series product specifications",
  },
  {
    src: "/products/ma-series/ma-advantages.webp",
    alt: "MA Series core advantages",
  },
  {
    src: "/products/ma-series/ma-height-adjustment.webp",
    alt: "MA Series multi-stage height adjustment",
  },
  {
    src: "/products/ma-series/ma-heavy-duty.webp",
    alt: "MA Series heavy-duty hydraulic claw jack",
  },
  {
    src: "/products/ma-series/ma-structure.webp",
    alt: "MA Series hydraulic claw jack structure",
  },
],
advantages: [
  "6T–20T lifting capacity range",
  "Multi-stage height adjustment",
  "Low-position claw and top lifting",
  "Mobile wheels for easy positioning",
],

features: [
  {
    icon: "mdi:hydraulic-oil-level",
    title: "Hydraulic Lifting System",
    text: "Integrated hydraulic system provides powerful and controlled lifting for heavy industrial equipment.",
  },
  {
    icon: "mdi:arrow-expand-vertical",
    title: "Multi-Stage Height Adjustment",
    text: "Multiple adjustment positions allow the claw height to match different working conditions.",
  },
  {
    icon: "mdi:arrow-up-bold",
    title: "Dual-Purpose Lifting",
    text: "Supports both low-position claw lifting and top lifting for greater flexibility.",
  },
  {
    icon: "mdi:weight-lifter",
    title: "6T–20T Load Capacity",
    text: "Available in MA-6T, MA-10T, MA-15T and MA-20T models for demanding lifting applications.",
  },
  {
    icon: "mdi:wheel-barrow",
    title: "Movable Design",
    text: "Integrated wheels and handle make the jack easier to move and position around industrial equipment.",
  },
  {
    icon: "mdi:shield-check-outline",
    title: "Heavy-Duty Construction",
    text: "Reinforced industrial structure provides stable lifting, durability and reliable operation.",
  },
  
],
    applications: [
      "Industrial machinery lifting",
      "Factory equipment installation",
      "Machine maintenance",
      "Heavy equipment positioning",
      "Production line adjustment",
      "Warehouse equipment servicing",
    ],
},
    // =========================================================
// MB SERIES
// =========================================================
"mb-series-multi-stage-claw-jacks": {
  purchaseLinks: {
    amazon: "",
    aliexpress: "",
    alibaba: "",
  },
  name: "MB Series Multi-Stage Claw Jacks",
  shortName: "MB Series",
options: {
  defaultCapacity: "MB-10S",

  capacities: [
    {
      value: "MB-10S",
      label: "MB-10S",
      description: "10T claw load capacity",
      tooltip: "Claw Load: 10T | Max Claw Height: 286mm",
    },
    {
      value: "MB-16S",
      label: "MB-16S",
      description: "16T claw load capacity",
      tooltip: "Claw Load: 16T | Max Claw Height: 314mm",
    },
    {
      value: "MB-20S",
      label: "MB-20S",
      description: "20T claw load capacity",
      tooltip: "Claw Load: 20T | Max Claw Height: 338mm",
    },
    {
      value: "MB-26S",
      label: "MB-26S",
      description: "26T claw load capacity",
      tooltip: "Claw Load: 26T | Max Claw Height: 350mm",
    },
    {
      value: "MB-35S",
      label: "MB-35S",
      description: "35T claw load capacity",
      tooltip: "Claw Load: 35T | Max Claw Height: 254mm",
    },
  ],

  aboutItems: [
    {
      title: "Multi-Stage Height Adjustment",
      text: "Designed with multiple claw adjustment positions for flexible lifting at different equipment heights.",
    },
    {
      title: "Heavy-Duty Load Support",
      text: "Available in capacities from 10T to 35T for demanding industrial machinery lifting applications.",
    },
    {
      title: "Stable Wide Base",
      text: "The reinforced base provides stable support during lifting and positioning operations.",
    },
    {
      title: "Manual Industrial Operation",
      text: "Simple manual operation provides controlled lifting and support without requiring electric power.",
    },
    {
      title: "Industrial Applications",
      text: "Suitable for machinery maintenance, installation, positioning and heavy equipment lifting.",
    },
  ],
},
specTable: {
  columns: [
    "Model",
    "Claw Load Capacity",
    "Base Size",
    "Minimum Claw Height",
    "Maximum Claw Height",
    "Stroke",
    "Claw Adjustment Height",
    "Maximum Top Height",
    "Minimum Top Height",
    "Oil Capacity",
    "Weight",
  ],

  rows: [
    [
      "MB-10S",
      "10T",
      "205×200 mm",
      "15 mm",
      "286 mm",
      "107 mm",
      "45+41×4",
      "373 mm",
      "265 mm",
      "210 cm³",
      "20.5 kg",
    ],
    [
      "MB-16S",
      "16T",
      "228×210 mm",
      "20 mm",
      "314 mm",
      "110 mm",
      "48+46×4",
      "402 mm",
      "292 mm",
      "242 cm³",
      "26.5 kg",
    ],
    [
      "MB-20S",
      "20T",
      "250×245 mm",
      "22 mm",
      "338 mm",
      "112 mm",
      "52+51×4",
      "432 mm",
      "320 mm",
      "316 cm³",
      "38.5 kg",
    ],
    [
      "MB-26S",
      "26T",
      "268×258 mm",
      "23 mm",
      "350 mm",
      "115 mm",
      "54+52×4",
      "445 mm",
      "330 mm",
      "418 cm³",
      "45.5 kg",
    ],
    [
      "MB-35S",
      "35T",
      "295×288 mm",
      "26 mm",
      "254 mm",
      "120 mm",
      "5×57",
      "362 mm",
      "482 mm",
      "",
      "",
    ],
  ],

  commonSpecs: [
    {
      label: "Drive Type",
      value: "Manual",
    },
    {
      label: "Jack Type",
      value: "Multi-Stage Claw Jack",
    },
    {
      label: "Load Range",
      value: "10T–35T",
    },
    {
      label: "Application",
      value: "Industrial machinery lifting and positioning",
    },
  ],
},
  description:
    "Heavy-duty multi-stage claw jacks designed for precise height adjustment, stable load support and industrial equipment lifting. The MB Series combines a reinforced steel body, adjustable lifting positions and a wide stable base for demanding machinery handling applications.",

  loadCapacity: "10T–35T",
  driveType: "Manual",

  gallery: [
  {
    src: "/products/mb-series/mb-main.webp",
    alt: "MB Series Multi-Stage Claw Jack",
  },
  {
    src: "/products/mb-series/mb-applications.webp",
    alt: "MB Series industrial applications",
  },
  {
    src: "/products/mb-series/mb-height-adjustment.webp",
    alt: "MB Series multi-stage adjustable top",
  },
  {
    src: "/products/mb-series/mb-details.webp",
    alt: "MB Series durable and safe design details",
  },
  {
    src: "/products/mb-series/mb-multi-stage.webp",
    alt: "MB Series heavy-duty multi-stage adjustable top",
  },
  {
  src: "/products/mb-series/mb-heavy-duty.webp",
  alt: "MB Series heavy-duty adjustable toe jack",
},
],

  advantages: [
    "Multi-stage height adjustment",
    "Wide and stable base",
    "Heavy-duty steel structure",
    "Precise lifting and support",
  ],

  features: [
    {
      icon: "mdi:arrow-expand-vertical",
      title: "Multi-Stage Height Adjustment",
      text: "Multiple adjustment holes allow the lifting height to be selected according to different working requirements.",
    },
    {
      icon: "mdi:rotate-360",
      title: "Rotating Adjustment",
      text: "The adjustable top mechanism provides flexible positioning and controlled height selection.",
    },
    {
      icon: "mdi:shield-check-outline",
      title: "Durable Steel Structure",
      text: "Reinforced steel construction provides reliable support and durability for demanding industrial applications.",
    },
    {
      icon: "mdi:weight-lifter",
      title: "Heavy-Duty Load Support",
      text: "Designed to support heavy machinery and industrial equipment during lifting, positioning and maintenance work.",
    },
    {
      icon: "mdi:arrow-expand-horizontal",
      title: "Wide Stable Base",
      text: "The wide base improves stability during lifting and helps distribute the load more securely.",
    },
    {
      icon: "mdi:cog-outline",
      title: "Easy Operation",
      text: "Simple manual adjustment and compact construction make the jack practical for industrial maintenance and equipment handling.",
    },
  ],

  applications: [
    "Heavy machinery lifting",
    "Industrial equipment support",
    "Factory maintenance",
    "Workshop equipment handling",
    "Construction equipment positioning",
    "Heavy-load installation",
],
},
// =========================================================
// MC SERIES
// =========================================================
"mc-series-single-stage-claw-jacks": {
  purchaseLinks: {
    amazon: "",
    aliexpress: "",
    alibaba: "",
  },
  name: "MC Series Single-Stage Claw Jacks",
  shortName: "MC Series",
options: {
  defaultCapacity: "HMDF-05S",

  capacities: [
    {
      value: "HMDF-05S",
      label: "HMDF-05S",
      description: "5T claw load",
      tooltip: "Claw Load: 5T | Minimum Claw Height: 13mm",
    },
    {
      value: "HMDF-10S",
      label: "HMDF-10S",
      description: "10T claw load",
      tooltip: "Claw Load: 10T | Minimum Claw Height: 20mm",
    },
    {
      value: "HMDF-16S",
      label: "HMDF-16S",
      description: "16T claw load",
      tooltip: "Claw Load: 16T | Minimum Claw Height: 25mm",
    },
  ],

  aboutItems: [
    {
      title: "Single-Stage Hydraulic Lifting",
      text: "Designed for controlled vertical lifting and positioning of industrial machinery and heavy equipment.",
    },
    {
      title: "Low Claw Starting Height",
      text: "The low claw position allows the jack to work underneath machinery with limited ground clearance.",
    },
    {
      title: "Multiple Load Capacities",
      text: "Available in 5T, 10T and 16T claw-load configurations for different industrial lifting requirements.",
    },
    {
      title: "Compact Heavy-Duty Construction",
      text: "Compact construction and a stable base provide reliable support during industrial lifting operations.",
    },
    {
      title: "Industrial Applications",
      text: "Suitable for machinery maintenance, installation, lifting and equipment positioning.",
    },
  ],
},
specTable: {
  columns: [
    "Model",
    "Claw Load",
    "Base Size",
    "Minimum Claw Height",
    "Maximum Claw Height",
    "Stroke",
    "Minimum Top Height",
    "Maximum Top Height",
    "Oil Capacity",
    "Weight",
  ],

  rows: [
    [
      "HMDF-05S",
      "5T",
      "145×145 mm",
      "13 mm",
      "245 mm",
      "245 mm",
      "350 mm",
      "595 mm",
      "60 ml",
      "11 kg",
    ],
    [
      "HMDF-10S",
      "10T",
      "200×200 mm",
      "20 mm",
      "260 mm",
      "260 mm",
      "370 mm",
      "530 mm",
      "120 ml",
      "20 kg",
    ],
    [
      "HMDF-16S",
      "16T",
      "220×218 mm",
      "25 mm",
      "200 mm",
      "200 mm",
      "328 mm",
      "528 mm",
      "250 ml",
      "27.5 kg",
    ],
  ],

  commonSpecs: [
    {
      label: "Drive Type",
      value: "Hydraulic",
    },
    {
      label: "Jack Type",
      value: "Single-Stage Claw Jack",
    },
    {
      label: "Load Range",
      value: "5T–16T",
    },
    {
      label: "Application",
      value: "Industrial machinery lifting and positioning",
    },
  ],
},
  description:
    "Single-stage high-stroke hydraulic claw jacks designed for vertical lifting, heavy equipment positioning and industrial maintenance. The MC Series combines high lifting stroke, stable load support and a compact reinforced structure for demanding industrial applications.",

  loadCapacity: "5T–16T",
  driveType: "Hydraulic",

  gallery: [
    {
      src: "/products/mc-series/mc-main.webp",
      alt: "MC Series Single-Stage Claw Jack",
    },
    {
      src: "/products/mc-series/mc-specifications.webp",
      alt: "MC Series product specifications",
    },
    {
      src: "/products/mc-series/mc-heavy-duty.webp",
      alt: "MC Series heavy-duty high-stroke hydraulic jack",
    },
    {
      src: "/products/mc-series/mc-applications.webp",
      alt: "MC Series industrial applications",
    },
    {
      src: "/products/mc-series/mc-high-stroke.webp",
      alt: "MC Series single-stage high-stroke hydraulic jack",
    },
    {
      src: "/products/mc-series/mc-details.webp",
      alt: "MC Series product details",
    },
  ],

  advantages: [
    "5T–16T load capacity range",
    "Single-stage high-stroke lifting",
    "Stable heavy-duty base",
    "Compact hydraulic construction",
  ],

  features: [
    {
      icon: "mdi:arrow-expand-vertical",
      title: "High-Stroke Lifting",
      text: "The single-stage hydraulic cylinder provides a wide lifting stroke for industrial equipment lifting and positioning.",
    },
    {
      icon: "mdi:weight-lifter",
      title: "5T–16T Load Capacity",
      text: "Available in MC-05S, MC-10S and MC-16S models for different heavy-duty lifting requirements.",
    },
    {
      icon: "mdi:shield-check-outline",
      title: "Stable and Reliable",
      text: "Heavy-duty construction and a reinforced base provide stable support during industrial lifting operations.",
    },
    {
      icon: "mdi:hydraulic-oil-level",
      title: "Hydraulic Operation",
      text: "Hydraulic lifting provides controlled vertical movement for machinery installation, maintenance and positioning.",
    },
    {
      icon: "mdi:hand-back-right-outline",
      title: "Ergonomic Handle",
      text: "Integrated handle design makes the jack easier to carry, position and operate around industrial equipment.",
    },
    {
      icon: "mdi:shoe-print",
      title: "Non-Slip Support",
      text: "Textured contact surfaces improve load stability and help provide safer operation during lifting.",
    },
  ],

  applications: [
    "Industrial machinery lifting",
    "Equipment installation",
    "Factory maintenance",
    "Workshop equipment handling",
    "Heavy-load positioning",
    "Construction and logistics equipment support",
  ],
},
// =========================================================
// MD SERIES
// =========================================================
"md-series-manual-claw-jacks": {
  purchaseLinks: {
    amazon: "",
    aliexpress: "",
    alibaba: "",
  },
  name: "MD Series Manual Claw Jacks",
  shortName: "MD Series",
options: {
  defaultCapacity: "MD-2.5RS",

  capacities: [
    {
      value: "MD-2.5RS",
      label: "MD-2.5RS",
      description: "2.5T claw load capacity",
      tooltip: "Top Load: 5T | Claw Load: 2.5T",
    },
    {
      value: "MD-5RS",
      label: "MD-5RS",
      description: "5T claw load capacity",
      tooltip: "Top Load: 10T | Claw Load: 5T",
    },
    {
      value: "MD-10RS",
      label: "MD-10RS",
      description: "10T claw load capacity",
      tooltip: "Top Load: 20T | Claw Load: 10T",
    },
    {
      value: "MD-15RS",
      label: "MD-15RS",
      description: "15T claw load capacity",
      tooltip: "Top Load: 30T | Claw Load: 15T",
    },
    {
      value: "MD-25RS",
      label: "MD-25RS",
      description: "25T claw load capacity",
      tooltip: "Top Load: 50T | Claw Load: 25T",
    },
    {
      value: "MD-50RS",
      label: "MD-50RS",
      description: "50T claw load capacity",
      tooltip: "Top Load: 100T | Claw Load: 50T",
    },
  ],

  aboutItems: [
    {
      title: "Dual Lifting Positions",
      text: "Designed for both top lifting and low-position claw lifting of heavy industrial machinery.",
    },
    {
      title: "Heavy-Duty Load Capacity",
      text: "Available in claw-load capacities from 2.5T to 50T, with top lifting capacities up to 100T.",
    },
    {
      title: "Low Claw Position",
      text: "The low claw height allows the jack to lift machinery with limited ground clearance.",
    },
    {
      title: "Manual Hydraulic Operation",
      text: "Manual hydraulic operation provides controlled lifting without requiring electrical power.",
    },
    {
      title: "Industrial Applications",
      text: "Suitable for machinery installation, maintenance, heavy equipment lifting and industrial positioning.",
    },
  ],
},
specTable: {
  columns: [
    "Model",
    "Dimensions (L × W × H)",
    "Lowest Claw Position",
    "Claw Width",
    "Claw Length",
    "Lifting Height",
    "Top Load",
    "Claw Load",
    "Weight",
  ],

  rows: [
    [
      "MD-2.5RS",
      "210×40×232 mm",
      "20 mm",
      "65 mm",
      "45 mm",
      "115 mm",
      "5T",
      "2.5T",
      "1.5 kg",
    ],
    [
      "MD-5RS",
      "260×200×283 mm",
      "20 mm",
      "100 mm",
      "50 mm",
      "148 mm",
      "10T",
      "5T",
      "24.5 kg",
    ],
    [
      "MD-10RS",
      "295×220×322 mm",
      "25 mm",
      "115 mm",
      "55 mm",
      "158 mm",
      "20T",
      "10T",
      "37 kg",
    ],
    [
      "MD-15RS",
      "305×255×350 mm",
      "35 mm",
      "130 mm",
      "60 mm",
      "158 mm",
      "30T",
      "15T",
      "56 kg",
    ],
    [
      "MD-25RS",
      "340×285×350 mm",
      "50 mm",
      "130 mm",
      "65 mm",
      "158 mm",
      "50T",
      "25T",
      "76 kg",
    ],
    [
      "MD-50RS",
      "570×440×430 mm",
      "50 mm",
      "220 mm",
      "80 mm",
      "158 mm",
      "100T",
      "50T",
      "189 kg",
    ],
  ],

  commonSpecs: [
    {
      label: "Drive Type",
      value: "Manual / Hydraulic",
    },
    {
      label: "Lifting Type",
      value: "Top Lifting + Claw Lifting",
    },
    {
      label: "Claw Load Range",
      value: "2.5T–50T",
    },
    {
      label: "Top Load Range",
      value: "5T–100T",
    },
    {
      label: "Application",
      value: "Industrial machinery lifting and positioning",
    },
  ],
},
  description:
    "Manual hydraulic claw jacks designed for heavy-duty industrial lifting, equipment positioning and maintenance. The MD Series combines a reinforced housing, stable load-bearing base, durable hydraulic reservoir and protected sealing system for reliable operation in demanding environments.",

  loadCapacity: "2.5T–50T",
  driveType: "Manual / Hydraulic",

  gallery: [
    {
      src: "/products/md-series/md-main.webp",
      alt: "MD Series Manual Claw Jack",
    },
    {
      src: "/products/md-series/md-applications.webp",
      alt: "MD Series industrial application scenarios",
    },
    {
      src: "/products/md-series/md-reservoir.webp",
      alt: "MD Series heavy-duty seamless reservoir",
    },
    {
      src: "/products/md-series/md-stable-base.webp",
      alt: "MD Series heavy-duty stable base",
    },
    {
      src: "/products/md-series/md-impact-resistant-housing.webp",
      alt: "MD Series impact-resistant housing",
    },
    {
      src: "/products/md-series/md-cylinder-sealing.webp",
      alt: "MD Series three-layer cylinder sealing system",
    },
  ],

  advantages: [
    "Heavy-duty stable base",
    "Impact-resistant protective housing",
    "Anti-corrosion hydraulic reservoir",
    "Three-layer cylinder sealing system",
  ],

  features: [
    {
      icon: "mdi:hydraulic-oil-level",
      title: "Manual Hydraulic Operation",
      text: "Manual hydraulic operation provides controlled lifting for industrial machinery, maintenance and equipment positioning.",
    },
    {
      icon: "mdi:shield-check-outline",
      title: "Impact-Resistant Housing",
      text: "Reinforced protective housing helps protect the internal structure and improves durability in demanding industrial environments.",
    },
    {
      icon: "mdi:layers-triple-outline",
      title: "Three-Layer Sealing System",
      text: "Multiple sealing components help reduce cylinder wear and support longer service life.",
    },
    {
      icon: "mdi:database-outline",
      title: "Heavy-Duty Reservoir",
      text: "The hydraulic reservoir is designed with protective surface layers for corrosion resistance and long-term use.",
    },
    {
      icon: "mdi:weight-lifter",
      title: "Stable Load Support",
      text: "The reinforced base and claw structure provide stable support during heavy-duty lifting operations.",
    },
    {
      icon: "mdi:factory",
      title: "Wide Industrial Application",
      text: "Suitable for machinery moving, equipment handling, construction work, rail maintenance and foundry applications.",
    },
  ],

  applications: [
    "Rail maintenance",
    "Construction engineering",
    "Machine moving",
    "Foundry machinery",
    "Industrial equipment handling",
    "Factory maintenance",
  ],
},
"me-series-remote-operated-claw-jacks": {
  purchaseLinks: {
    amazon: "",
    aliexpress: "",
    alibaba: "",
  },
  name: "ME Series Remote-Operated Claw Jacks",
  shortName: "ME Series",
options: {
  defaultCapacity: "ME-40RS",

  capacities: [
    {
      value: "ME-40RS",
      label: "ME-40RS",
      description: "40T claw load / 80T top load",
      tooltip: "Claw Load: 40T | Top Load: 80T",
    },
    {
      value: "ME-50RS",
      label: "ME-50RS",
      description: "50T claw load / 100T top load",
      tooltip: "Claw Load: 50T | Top Load: 100T",
    },
  ],

  aboutItems: [
    {
      title: "Remote Electric Hydraulic Operation",
      text: "Designed for efficient remote-operated hydraulic lifting of heavy industrial machinery and equipment.",
    },
    {
      title: "Dual Lifting Positions",
      text: "Supports both top lifting and claw lifting for different heavy-duty lifting requirements.",
    },
    {
      title: "Low Claw Position",
      text: "A 50 mm lowest claw position allows lifting of machinery with limited floor clearance.",
    },
    {
      title: "Heavy-Duty Load Capacity",
      text: "Available with claw lifting capacities up to 50T and top lifting capacities up to 100T.",
    },
    {
      title: "Industrial Applications",
      text: "Suitable for factories, machinery installation, maintenance, relocation and heavy equipment positioning.",
    },
  ],
},
specTable: {
  columns: [
    "Model",
    "Dimensions (L × W × H)",
    "Lowest Claw Position",
    "Claw Width",
    "Claw Length",
    "Lift",
    "Top Load",
    "Claw Load",
    "Weight",
    "Oil Pipe Length",
  ],

  rows: [
    [
      "ME-40RS",
      "260×520×400 mm",
      "50 mm",
      "180 mm",
      "80 mm",
      "150 mm",
      "80T",
      "40T",
      "165 kg",
      "380 cm",
    ],
    [
      "ME-50RS",
      "300×660×400 mm",
      "50 mm",
      "180 mm",
      "100 mm",
      "150 mm",
      "100T",
      "50T",
      "207 kg",
      "380 cm",
    ],
  ],

  commonSpecs: [
    {
      label: "Drive Type",
      value: "Electric Hydraulic",
    },
    {
      label: "Operation Type",
      value: "Remote Operated",
    },
    {
      label: "Claw Load Range",
      value: "40T–50T",
    },
    {
      label: "Top Load Range",
      value: "80T–100T",
    },
    {
      label: "Application",
      value: "Heavy machinery lifting and industrial positioning",
    },
  ],
},
  description:
    "Remote-operated hydraulic claw jack series designed for efficient heavy-duty lifting, machine moving and equipment positioning. The ME Series combines an electric hydraulic power unit with a compact claw jack structure for fast, stable and labor-saving industrial operation.",

  loadCapacity: "40T–50T Claw / 80T–100T Top",
  driveType: "Electric Hydraulic",

  gallery: [
    {
      src: "/products/me-series/me-main.webp",
      alt: "ME Series remote-operated claw jack main product",
    },
    {
      src: "/products/me-series/me-operation.webp",
      alt: "ME Series simple and efficient operation",
    },
    {
      src: "/products/me-series/me-hydraulic-system.webp",
      alt: "ME Series powerful hydraulic system",
    },
    {
      src: "/products/me-series/me-electric-claw-jack.webp",
      alt: "ME Series electric claw jack",
    },
    {
      src: "/products/me-series/me-machine-moving.webp",
      alt: "ME Series machine moving application",
    },
    {
      src: "/products/me-series/me-wide-application.webp",
      alt: "ME Series wide application scenarios",
    },
  ],

  advantages: [
    "Remote-operated electric hydraulic system",
    "Fast and efficient lifting operation",
    "Stable support for heavy equipment",
    "Compact design for narrow industrial spaces",
  ],

  features: [
    {
      icon: "mdi:remote",
      title: "Remote-Operated Control",
      text: "Equipped with an external hydraulic power unit for convenient remote operation and improved working efficiency.",
    },
    {
      icon: "mdi:hydraulic-oil-level",
      title: "Powerful Hydraulic System",
      text: "Electric hydraulic system delivers strong and stable lifting force for industrial equipment handling.",
    },
    {
      icon: "mdi:lightning-bolt-outline",
      title: "Fast Lifting",
      text: "Provides quick lifting response to reduce labor intensity and improve on-site productivity.",
    },
    {
      icon: "mdi:shield-check-outline",
      title: "Stable Support",
      text: "Heavy-duty structure ensures secure load support and stable operation during lifting and positioning.",
    },
    {
      icon: "mdi:factory",
      title: "Industrial Applications",
      text: "Suitable for equipment installation, factory relocation, machine moving and heavy load lifting.",
    },
    {
      icon: "mdi:cog-outline",
      title: "Labor-Saving Operation",
      text: "Remote hydraulic actuation reduces manual effort and makes operation easier in demanding work environments.",
    },
  ],

  applications: [
    "Machine moving",
    "Equipment installation",
    "Factory relocation",
    "Heavy machinery lifting",
    "Warehouse handling",
    "Industrial maintenance",
  ],
},
"mf-series-hydraulic-lifters": {
  purchaseLinks: {
    amazon: "",
    aliexpress: "",
    alibaba: "",
  },
  name: "MF Series Hydraulic Lifters",
  shortName: "MF Series",
options: {
  defaultCapacity: "MF-16",

  capacities: [
    {
      value: "MF-16",
      label: "MF-16",
      description: "16T lifting capacity",
      tooltip: "Tonnage: 16T | Max Lift Height: 67.5mm",
    },
    {
      value: "MF-18",
      label: "MF-18",
      description: "18T lifting capacity",
      tooltip: "Tonnage: 18T | Max Lift Height: 67.5mm",
    },
  ],

  aboutItems: [
    {
      title: "Compact Hydraulic Lifter",
      text: "Designed for heavy-duty lifting and industrial positioning in a compact portable format.",
    },
    {
      title: "High Load Capacity",
      text: "Available in 16T and 18T configurations for demanding industrial lifting applications.",
    },
    {
      title: "Low Minimum Clearance",
      text: "A 10 mm minimum clearance allows the lifter to work underneath equipment with limited floor clearance.",
    },
    {
      title: "Hydraulic Manual Operation",
      text: "Manual hydraulic operation provides controlled lifting without requiring electrical power.",
    },
    {
      title: "Industrial Applications",
      text: "Suitable for machinery lifting, maintenance, installation and heavy equipment positioning.",
    },
  ],
},
specTable: {
  columns: [
    "Model",
    "Tonnage",
    "Minimum Clearance",
    "Maximum Lift Height",
    "Hydraulic Oil Capacity",
    "Weight",
  ],

  rows: [
    [
      "MF-16",
      "16T",
      "10 mm",
      "67.5 mm",
      "78 cm³",
      "9 kg",
    ],
    [
      "MF-18",
      "18T",
      "10 mm",
      "67.5 mm",
      "/",
      "12 kg",
    ],
  ],

  commonSpecs: [
    {
      label: "Drive Type",
      value: "Hydraulic Manual",
    },
    {
      label: "Load Range",
      value: "16T–18T",
    },
    {
      label: "Minimum Clearance",
      value: "10 mm",
    },
    {
      label: "Maximum Lift Height",
      value: "67.5 mm",
    },
    {
      label: "Application",
      value: "Industrial lifting and heavy equipment positioning",
    },
  ],
},
  description:
    "Compact hydraulic lifter series designed for powerful lifting, load handling and industrial positioning tasks. The MF Series combines strong hydraulic force, portable operation and a durable structure for safe and efficient use in industrial environments.",

  loadCapacity: "16T–18T",
  driveType: "Hydraulic Manual",

  gallery: [
    {
      src: "/products/mf-series/mf-main.webp",
      alt: "MF Series hydraulic lifter main product",
    },
    {
      src: "/products/mf-series/mf-hydraulic-lifter.webp",
      alt: "MF Series hydraulic lifter overview",
    },
    {
      src: "/products/mf-series/mf-cylinder.webp",
      alt: "MF Series precision hydraulic cylinder",
    },
    {
      src: "/products/mf-series/mf-wide-application.webp",
      alt: "MF Series wide application scenarios",
    },
    {
      src: "/products/mf-series/mf-details.webp",
      alt: "MF Series product dimensions and premium details",
    },
    {
      src: "/products/mf-series/mf-powerful-lifting.webp",
      alt: "MF Series powerful lifting performance",
    },
  ],

  advantages: [
    "Powerful hydraulic lifting force",
    "Compact and portable design",
    "Durable cylinder structure",
    "Suitable for lifting and moving tasks",
  ],

  features: [
    {
      icon: "mdi:hydraulic-oil-level",
      title: "Hydraulic Lifting Power",
      text: "Delivers strong and stable hydraulic lifting performance for industrial handling and positioning tasks.",
    },
    {
      icon: "mdi:briefcase-outline",
      title: "Portable Design",
      text: "Compact body and practical structure make the lifter easy to carry, use and store.",
    },
    {
      icon: "mdi:shield-check-outline",
      title: "Safe & Reliable",
      text: "Built for dependable operation with a durable body and stable support during lifting work.",
    },
    {
      icon: "mdi:cog-outline",
      title: "Easy Operation",
      text: "User-friendly operation reduces effort and allows efficient lifting in different work situations.",
    },
    {
      icon: "mdi:tune-vertical",
      title: "Precision Hydraulic Cylinder",
      text: "High-quality hydraulic cylinder and sealing structure provide smooth movement and long service life.",
    },
    {
      icon: "mdi:factory",
      title: "Wide Application",
      text: "Suitable for machinery lifting, warehouse handling, construction work and industrial equipment support.",
    },
  ],

  applications: [
    "Machinery lifting",
    "Industrial equipment handling",
    "Warehouse operations",
    "Construction lifting tasks",
    "Heavy load positioning",
    "Workshop maintenance",
  ],
},
"mg-series-wedge-jacks": {
  purchaseLinks: {
    amazon: "",
    aliexpress: "",
    alibaba: "",
  },
  name: "MG Series Wedge Jacks",
  shortName: "MG Series",
options: {
  defaultCapacity: "MG-30",

  capacities: [
    {
      value: "MG-30",
      label: "MG-30",
      description: "30T lifting capacity",
      tooltip: "Tonnage: 30T | Min. Clearance: 6mm",
    },
    {
      value: "MG-40",
      label: "MG-40",
      description: "40T lifting capacity",
      tooltip: "Tonnage: 40T | Min. Clearance: 6mm",
    },
    {
      value: "MG-50",
      label: "MG-50",
      description: "50T lifting capacity",
      tooltip: "Tonnage: 50T | Min. Clearance: 10mm",
    },
  ],

  aboutItems: [
    {
      title: "Low-Profile Wedge Design",
      text: "Designed for lifting and positioning heavy equipment in narrow spaces with very low ground clearance.",
    },
    {
      title: "Heavy-Duty Hydraulic Lifting",
      text: "Available in 30T, 40T and 50T configurations for demanding industrial lifting applications.",
    },
    {
      title: "150 mm Shift Stroke",
      text: "All models provide a 150 mm shift stroke for controlled horizontal movement and positioning.",
    },
    {
      title: "Compact Industrial Structure",
      text: "The compact wedge structure is suitable for machinery installation, leveling and maintenance work.",
    },
    {
      title: "Industrial Applications",
      text: "Suitable for heavy equipment positioning, machine leveling, rail maintenance and industrial installation tasks.",
    },
  ],
},
specTable: {
  columns: [
    "Model",
    "Tonnage",
    "Minimum Clearance",
    "Maximum Lift Height",
    "Shift Stroke",
    "Weight",
  ],

  rows: [
    [
      "MG-30",
      "30T",
      "6 mm",
      "34 mm",
      "150 mm",
      "13 kg",
    ],
    [
      "MG-40",
      "40T",
      "6 mm",
      "34 mm",
      "150 mm",
      "16.55 kg",
    ],
    [
      "MG-50",
      "50T",
      "10 mm",
      "40 mm",
      "150 mm",
      "21.55 kg",
    ],
  ],

  commonSpecs: [
    {
      label: "Drive Type",
      value: "Hydraulic",
    },
    {
      label: "Jack Type",
      value: "Low-Profile Wedge Jack",
    },
    {
      label: "Load Range",
      value: "30T–50T",
    },
    {
      label: "Shift Stroke",
      value: "150 mm",
    },
    {
      label: "Application",
      value: "Heavy equipment lifting, leveling and positioning",
    },
  ],
},
  description:
    "Low-profile hydraulic wedge jacks designed for precise lifting, pushing and positioning of heavy equipment in narrow spaces. The MG Series is ideal for industrial installation, machine leveling, rail maintenance and heavy-duty horizontal pushing applications.",

  loadCapacity: "Heavy-Duty",
  driveType: "Hydraulic",

  gallery: [
    {
      src: "/products/mg-series/mg-main.webp",
      alt: "MG Series wedge jack main product",
    },
    {
      src: "/products/mg-series/mg-pushing-stroke.webp",
      alt: "MG Series 150mm pushing stroke",
    },
    {
      src: "/products/mg-series/mg-industrial-installation.webp",
      alt: "MG Series industrial equipment installation",
    },
    {
      src: "/products/mg-series/mg-hydraulic-wedge-jack.webp",
      alt: "MG Series hydraulic wedge jack overview",
    },
    {
      src: "/products/mg-series/mg-machine-tool-installation.webp",
      alt: "MG Series machine tool installation",
    },
    {
      src: "/products/mg-series/mg-rail-maintenance.webp",
      alt: "MG Series rail equipment maintenance",
    },
  ],

  advantages: [
    "Low-profile wedge lifting design",
    "150mm pushing stroke for horizontal movement",
    "Precise positioning and leveling",
    "Suitable for heavy industrial applications",
  ],

  features: [
    {
      icon: "mdi:arrow-expand-horizontal",
      title: "150mm Pushing Stroke",
      text: "Long pushing stroke supports horizontal movement of heavy loads with precision and control.",
    },
    {
      icon: "mdi:hydraulic-oil-level",
      title: "Hydraulic Wedge Lifting",
      text: "Hydraulic wedge structure provides efficient low-profile lifting for loads with limited ground clearance.",
    },
    {
      icon: "mdi:factory",
      title: "Industrial Installation",
      text: "Ideal for equipment installation, machine base leveling and heavy-duty industrial positioning work.",
    },
    {
      icon: "mdi:train",
      title: "Rail Maintenance",
      text: "Suitable for lifting rail-bound equipment for inspection, servicing and maintenance operations.",
    },
    {
      icon: "mdi:cog-outline",
      title: "Precision Setup",
      text: "Designed for accurate positioning, leveling work and controlled setup of heavy machinery.",
    },
    {
      icon: "mdi:shield-check-outline",
      title: "Durable Construction",
      text: "Strong body structure built for reliable performance in demanding work environments.",
    },
  ],

  applications: [
    "Machine tool installation",
    "Industrial equipment positioning",
    "Heavy machinery leveling",
    "Rail equipment maintenance",
    "Workshop setup and alignment",
    "Horizontal pushing of heavy loads",
  ],
},
"mh-series-remote-operated-jacks": {
  purchaseLinks: {
    amazon: "",
    aliexpress: "",
    alibaba: "",
  },
  name: "MH Series Remote-Operated Jacks",
  shortName: "MH Series",
options: {
  defaultCapacity: "MH-101",

  capacities: [
    { value: "MH-101", label: "MH-101", description: "10T load capacity", tooltip: "Load: 10T | Stroke: 38mm" },
    { value: "MH-201", label: "MH-201", description: "20T load capacity", tooltip: "Load: 20T | Stroke: 45mm" },
    { value: "MH-302", label: "MH-302", description: "30T load capacity", tooltip: "Load: 30T | Stroke: 62mm" },
    { value: "MH-502", label: "MH-502", description: "50T load capacity", tooltip: "Load: 50T | Stroke: 60mm" },
    { value: "MH-1002", label: "MH-1002", description: "100T load capacity", tooltip: "Load: 100T | Stroke: 57mm" },
    { value: "MH-1502", label: "MH-1502", description: "150T load capacity", tooltip: "Load: 150T | Stroke: 51mm" },

    { value: "MHS-100", label: "MHS-100", description: "10T load capacity", tooltip: "Load: 10T | Stroke: 12mm" },
    { value: "MHS-200", label: "MHS-200", description: "20T load capacity", tooltip: "Load: 20T | Stroke: 11mm" },
    { value: "MHS-300", label: "MHS-300", description: "30T load capacity", tooltip: "Load: 30T | Stroke: 13mm" },
    { value: "MHS-500", label: "MHS-500", description: "50T load capacity", tooltip: "Load: 50T | Stroke: 16mm" },
    { value: "MHS-750", label: "MHS-750", description: "75T load capacity", tooltip: "Load: 75T | Stroke: 16mm" },
    { value: "MHS-1000", label: "MHS-1000", description: "100T load capacity", tooltip: "Load: 100T | Stroke: 16mm" },
    { value: "MHS-1500", label: "MHS-1500", description: "150T load capacity", tooltip: "Load: 150T | Stroke: 16mm" },
    { value: "MHS-2000", label: "MHS-2000", description: "200T load capacity", tooltip: "Load: 200T | Stroke: 30mm" },

    { value: "MHB-300", label: "MHB-300", description: "30T load capacity", tooltip: "Load: 30T | Stroke: 53.5mm" },
    { value: "MHB-500", label: "MHB-500", description: "50T load capacity", tooltip: "Load: 50T | Stroke: 62mm" },
  ],

  aboutItems: [
    {
      title: "High-Capacity Hydraulic Lifting",
      text: "Available in multiple configurations from 10T up to 200T for demanding industrial lifting applications.",
    },
    {
      title: "Compact Low-Profile Design",
      text: "Compact hydraulic cylinder construction allows operation in restricted industrial working spaces.",
    },
    {
      title: "Multiple Series Options",
      text: "MH, MHS and MHB configurations are available for different stroke, height and installation requirements.",
    },
    {
      title: "Heavy-Duty Construction",
      text: "Designed for reliable lifting and support of industrial machinery, steel structures and heavy equipment.",
    },
    {
      title: "Industrial Applications",
      text: "Suitable for machinery installation, factory maintenance, steel structure support, shipbuilding and heavy equipment lifting.",
    },
  ],
},
specTable: {
  columns: [
    "Model",
    "Load",
    "Stroke",
    "Body Height",
    "Cylinder Outer",
    "Hydraulic Oil Capacity",
    "Piston Diameter",
    "Weight",
  ],

  rows: [
    ["MH-101", "10T", "38 mm", "88 mm", "69 mm", "55 cc", "38.1 mm", "4.1 kg"],
    ["MH-201", "20T", "45 mm", "98 mm", "92 mm", "129 cc", "50.8 mm", "5 kg"],
    ["MH-302", "30T", "62 mm", "117 mm", "101 mm", "261 cc", "66.5 mm", "6.8 kg"],
    ["MH-502", "50T", "60 mm", "122 mm", "124 mm", "373 cc", "69.8 mm", "10.9 kg"],
    ["MH-1002", "100T", "57 mm", "141 mm", "165 mm", "722 cc", "92.2 mm", "22.7 kg"],
    ["MH-1502", "150T", "51 mm", "162 mm", "205 mm", "900 cc", "114 mm", "38 kg"],

    ["MHS-100", "10T", "12 mm", "42 mm", "82×55 mm", "18 cc", "38.1 mm", "1.4 kg"],
    ["MHS-200", "20T", "11 mm", "51 mm", "107×76 mm", "32 cc", "50.8 mm", "3.1 kg"],
    ["MHS-300", "30T", "13 mm", "58 mm", "117×95 mm", "55 cc", "63.4 mm", "4.5 kg"],
    ["MHS-500", "50T", "16 mm", "66 mm", "140×114 mm", "99 cc", "69.8 mm", "6.8 kg"],
    ["MHS-750", "75T", "16 mm", "79 mm", "165×139 mm", "164 cc", "82.6 mm", "11.3 kg"],
    ["MHS-1000", "100T", "16 mm", "85 mm", "178×153 mm", "203 cc", "92.2 mm", "14.5 kg"],
    ["MHS-1500", "150T", "16 mm", "100 mm", "215×190 mm", "317 cc", "114.3 mm", "26.3 kg"],
    ["MHS-2000", "200T", "30 mm", "127 mm", "280×245 mm", "900 cc", "150.6 mm", "51.2 kg"],

    ["MHB-300", "30T", "53.5 mm", "60 mm", "117×95 mm", "58 cc", "65 mm", "4.5 kg"],
    ["MHB-500", "50T", "62 mm", "68 mm", "140×114 mm", "113 cc", "75 mm", "7 kg"],
  ],

  commonSpecs: [
    {
      label: "Drive Type",
      value: "Hydraulic",
    },
    {
      label: "Series",
      value: "MH / MHS / MHB",
    },
    {
      label: "Load Range",
      value: "10T–200T",
    },
    {
      label: "Application",
      value: "Industrial lifting, machinery installation and heavy equipment support",
    },
  ],
},
  description:
    "The MH Series remote-operated jacks are compact hydraulic lifting solutions designed for industrial lifting, machine tool installation, steel structure support, shipbuilding, and factory equipment maintenance. They offer high-capacity lifting, reliable performance, and controlled operation in confined working spaces.",

  loadCapacity: "10T–200T",
  driveType: "Remote-Operated Hydraulic",

  gallery: [
    {
      src: "/products/mh-series/mh-main.webp",
      alt: "MH Series remote-operated jacks main product",
    },
    {
      src: "/products/mh-series/mh-overview.webp",
      alt: "MH Series remote-operated jacks overview",
    },
    {
      src: "/products/mh-series/mh-details-show.webp",
      alt: "MH Series details show",
    },
    {
      src: "/products/mh-series/mh-high-capacity-lifting.webp",
      alt: "MH Series high capacity lifting",
    },
    {
      src: "/products/mh-series/mh-wide-application.webp",
      alt: "MH Series wide application",
    },
    {
      src: "/products/mh-series/mh-machine-tool-installation.webp",
      alt: "MH Series machine tool installation",
    },
  ],

  advantages: [
    "Compact low-profile structure",
    "High-capacity lifting from 10T to 100T",
    "Reliable hydraulic performance",
    "Suitable for demanding industrial applications",
  ],

  features: [
    {
      icon: "mdi:arrow-collapse",
      title: "Compact Design",
      text: "Compact and low-profile design allows operation in narrow and confined industrial spaces.",
    },
    {
      icon: "mdi:shield-check-outline",
      title: "Durable Construction",
      text: "Strong body construction ensures long service life and stable operation under heavy-duty conditions.",
    },
    {
      icon: "mdi:target",
      title: "High Precision",
      text: "Provides accurate pressure control and smooth lifting performance for industrial support tasks.",
    },
    {
      icon: "mdi:weight-lifter",
      title: "High Capacity Lifting",
      text: "Available in a wide capacity range from 10T to 100T for heavy industrial loads.",
    },
    {
      icon: "mdi:wrench-cog-outline",
      title: "Quick Connection",
      text: "Equipped with a quick connector for fast hydraulic connection and convenient field use.",
    },
    {
      icon: "mdi:factory",
      title: "Wide Industrial Use",
      text: "Suitable for machinery installation, bridge construction, shipbuilding, factory equipment, and lifting applications.",
    },
  ],

  applications: [
    "Machine tool installation",
    "Machinery installation",
    "Steel structure support",
    "Bridge construction",
    "Shipbuilding",
    "Factory equipment lifting",
  ],
},
// =========================================================
// MI SERIES
// =========================================================
"mi-series-hand-operated-toe-jacks": {
  purchaseLinks: {
    amazon: "",
    aliexpress: "",
    alibaba: "",
  },
  name: "MI Series Hand-Operated Toe Jacks",
  shortName: "MI Series",
options: {
  defaultCapacity: "MI-1.5",

  capacities: [
    {
      value: "MI-1.5",
      label: "MI-1.5",
      description: "1.5T rated capacity",
      tooltip: "Top: 1.5T | Side: 1.5T",
    },
    {
      value: "MI-3.0",
      label: "MI-3.0",
      description: "3T rated capacity",
      tooltip: "Top: 3T | Side: 3T",
    },
    {
      value: "MI-5.0",
      label: "MI-5.0",
      description: "5T rated capacity",
      tooltip: "Top: 5T | Side: 5T",
    },
    {
      value: "MI-10",
      label: "MI-10",
      description: "10T rated capacity",
      tooltip: "Top: 10T | Side: 10T",
    },
    {
      value: "MI-16",
      label: "MI-16",
      description: "16T top rated capacity",
      tooltip: "Top: 16T | Side: 10T",
    },
    {
      value: "MI-20",
      label: "MI-20",
      description: "20T top rated capacity",
      tooltip: "Top: 20T | Side: 11.2T",
    },
    {
      value: "MI-25",
      label: "MI-25",
      description: "25T rated capacity",
      tooltip: "Top: 25T | Side: 25T",
    },
  ],

  aboutItems: [
    {
      title: "Hand-Operated Mechanical Lifting",
      text: "Designed for manual lifting, positioning and supporting of industrial machinery without electrical or hydraulic power.",
    },
    {
      title: "Top and Side Lifting",
      text: "Supports both top lifting and side lifting for different machinery installation and positioning requirements.",
    },
    {
      title: "Self-Locking Ratchet Mechanism",
      text: "The self-locking ratchet mechanism helps provide controlled and secure lifting during operation.",
    },
    {
      title: "Foldable Operating Handle",
      text: "A foldable operating handle improves portability and allows easier use in industrial work areas.",
    },
    {
      title: "Industrial Applications",
      text: "Suitable for machinery installation, maintenance, equipment positioning and heavy-load support.",
    },
  ],
},
specTable: {
  columns: [
    "Model",
    "Top Rated Capacity",
    "Side Rated Capacity",
    "Top Test Load",
    "Side Test Load",
    "Handle Stroke",
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
    "G",
    "H",
    "K",
    "R",
    "S",
    "T",
    "Net Weight",
    "Measurements",
  ],

  rows: [
    [
      "MI-1.5",
      "1.5T",
      "1.5T",
      "18.4 kN",
      "18.4 kN",
      "150",
      "81 mm",
      "100 mm",
      "600–520 mm",
      "60–380 mm",
      "55 mm",
      "46 mm",
      "110 mm",
      "225 mm",
      "163 mm",
      "119 mm",
      "175 mm",
      "113 mm",
      "13.5 kg",
      "62×18×19",
    ],
    [
      "MI-3.0",
      "3T",
      "3T",
      "36.8 kN",
      "36.8 kN",
      "280",
      "83 mm",
      "130 mm",
      "730–1090 mm",
      "70–430 mm",
      "60 mm",
      "45 mm",
      "140 mm",
      "250 mm",
      "197 mm",
      "140 mm",
      "235 mm",
      "127 mm",
      "21 kg",
      "75×19×22",
    ],
    [
      "MI-5.0",
      "5T",
      "5T",
      "61.3 kN",
      "61.3 kN",
      "223",
      "108 mm",
      "140 mm",
      "730–1075 mm",
      "80–425 mm",
      "71 mm",
      "68 mm",
      "170 mm",
      "250 mm",
      "189 mm",
      "155 mm",
      "217 mm",
      "127 mm",
      "28 kg",
      "75×21×25",
    ],
    [
      "MI-10",
      "10T",
      "10T",
      "122.5 kN",
      "122.5 kN",
      "336",
      "124 mm",
      "140 mm",
      "800–1210 mm",
      "85–495 mm",
      "86 mm",
      "76 mm",
      "170 mm",
      "300 mm",
      "250 mm",
      "185 mm",
      "187 mm",
      "248 mm",
      "46.8 kg",
      "82×27×31",
    ],
    [
      "MI-16",
      "16T",
      "10T",
      "196 kN",
      "198 kN",
      "562",
      "135 mm",
      "150 mm",
      "800–1210 mm",
      "95–415 mm",
      "78 mm",
      "85 mm",
      "180 mm",
      "300 mm",
      "275 mm",
      "210 mm",
      "210 mm",
      "250 mm",
      "65 kg",
      "85×29×35",
    ],
    [
      "MI-20",
      "20T",
      "11.2T",
      "245 kN",
      "245 kN",
      "640",
      "135 mm",
      "150 mm",
      "860–1180 mm",
      "100–420 mm",
      "78 mm",
      "85 mm",
      "180 mm",
      "380 mm",
      "275 mm",
      "220 mm",
      "210 mm",
      "250 mm",
      "75 kg",
      "90×38×30",
    ],
    [
      "MI-25",
      "25T",
      "25T",
      "306 kN",
      "306 kN",
      "750",
      "153 mm",
      "198 mm",
      "950–1360 mm",
      "110–520 mm",
      "85 mm",
      "90 mm",
      "230 mm",
      "360 mm",
      "388 mm",
      "200 mm",
      "205 mm",
      "250 mm",
      "93 kg",
      "",
    ],
  ],

  commonSpecs: [
    {
      label: "Drive Type",
      value: "Manual",
    },
    {
      label: "Jack Type",
      value: "Hand-Operated Toe Jack",
    },
    {
      label: "Top Load Range",
      value: "1.5T–25T",
    },
    {
      label: "Operation",
      value: "Self-Locking Ratchet Mechanism",
    },
    {
      label: "Application",
      value: "Industrial machinery lifting, positioning and support",
    },
  ],
},
  description:
    "Heavy-duty manual toe jacks designed for lifting, positioning and supporting industrial machinery. The MI Series features a self-locking ratchet mechanism, thickened non-slip lifting hook and foldable operating handle for safe and controlled operation.",

  loadCapacity: "1.5T–25T",
  driveType: "Manual",

  gallery: [
    {
      src: "/products/mi-series/mi-main.webp",
      alt: "MI Series hand-operated toe jack",
    },
    {
      src: "/products/mi-series/mi-ratchet-jack-overview.webp",
      alt: "MI Series self-locking ratchet jack overview",
    },
    {
      src: "/products/mi-series/mi-self-locking-brake-system.webp",
      alt: "MI Series self-locking brake system",
    },
    {
      src: "/products/mi-series/mi-thickened-non-slip-hook.webp",
      alt: "MI Series thickened non-slip lifting hook",
    },
    {
      src: "/products/mi-series/mi-foldable-handle.webp",
      alt: "MI Series foldable operating handle",
    },
    {
      src: "/products/mi-series/mi-application-scope.webp",
      alt: "MI Series industrial application scope",
    },
  ],

  advantages: [
    "Self-locking ratchet mechanism",
    "Thickened non-slip lifting hook",
    "Foldable operating handle",
    "Compact heavy-duty construction",
  ],

  features: [
    {
      icon: "mdi:lock-check-outline",
      title: "Self-Locking Ratchet",
      text: "The mechanical ratchet system locks automatically during operation for safer and more controlled lifting.",
    },
    {
      icon: "mdi:shield-check-outline",
      title: "Self-Locking Brake System",
      text: "The integrated brake mechanism helps prevent accidental downward movement while supporting heavy equipment.",
    },
    {
      icon: "mdi:hook",
      title: "Non-Slip Lifting Hook",
      text: "A thickened grooved lifting hook improves grip and helps reduce load slippage during operation.",
    },
    {
      icon: "mdi:arm-flex-outline",
      title: "Heavy-Duty Construction",
      text: "Reinforced steel construction provides reliable support for demanding industrial lifting applications.",
    },
    {
      icon: "mdi:arrow-collapse",
      title: "Foldable Handle",
      text: "The foldable operating handle saves storage space and makes the jack easier to transport.",
    },
    {
      icon: "mdi:factory",
      title: "Wide Industrial Use",
      text: "Suitable for machinery installation, factories, rail maintenance, workshops and industrial equipment positioning.",
    },
  ],

  applications: [
    "Industrial machinery installation",
    "Factory equipment positioning",
    "Railway maintenance",
    "Workshop lifting",
    "Heavy equipment servicing",
    "Mechanical equipment installation",
  ],
},
// =========================================================
// MJ SERIES
// =========================================================
"mj-series-low-profile-hand-operated-toe-jacks": {
  purchaseLinks: {
    amazon: "",
    aliexpress: "",
    alibaba: "",
  },
  name: "MJ Series Low-Profile Hand-Operated Toe Jacks",
  shortName: "MJ Series",
options: {
  defaultCapacity: "MJ-1.5",

  capacities: [
    {
      value: "MJ-1.5",
      label: "MJ-1.5",
      description: "1.5T rated capacity",
      tooltip: "Rated Capacity: 1.5T | Stroke: 310mm",
    },
    {
      value: "MJ-3.0",
      label: "MJ-3.0",
      description: "3T rated capacity",
      tooltip: "Rated Capacity: 3T | Stroke: 360mm",
    },
    {
      value: "MJ-5.0",
      label: "MJ-5.0",
      description: "5T rated capacity",
      tooltip: "Rated Capacity: 5T | Stroke: 350mm",
    },
    {
      value: "MJ-10",
      label: "MJ-10",
      description: "10T rated capacity",
      tooltip: "Rated Capacity: 10T | Stroke: 410mm",
    },
  ],

  aboutItems: [
    {
      title: "Low-Profile Toe Lifting",
      text: "Designed for lifting machinery and industrial equipment from low clearance positions.",
    },
    {
      title: "Hand-Operated Mechanism",
      text: "Manual operation provides controlled lifting without requiring electric or hydraulic power units.",
    },
    {
      title: "Multiple Load Capacities",
      text: "Available in 1.5T, 3T, 5T and 10T configurations for different industrial lifting requirements.",
    },
    {
      title: "Long Lifting Stroke",
      text: "Provides substantial lifting travel for machinery installation, leveling and positioning operations.",
    },
    {
      title: "Industrial Applications",
      text: "Suitable for factories, workshops, machinery installation, maintenance and equipment positioning.",
    },
  ],
},
specTable: {
  columns: [
    "Model",
    "Rated Capacity",
    "Test Load",
    "Operating Force",
    "Stroke",
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
    "G",
    "H",
    "K",
    "R",
    "T",
    "Net Weight",
    "Measurements",
  ],

  rows: [
    [
      "MJ-1.5",
      "1.5T",
      "18.75 kN",
      "150 N",
      "310 mm",
      "90 mm",
      "160 mm",
      "600–910 mm",
      "25–325 mm",
      "60 mm",
      "55 mm",
      "140 mm",
      "225 mm",
      "163 mm",
      "130 mm",
      "120 mm",
      "15.2 kg",
      "62×18×20.5 cm",
    ],
    [
      "MJ-3.0",
      "3T",
      "37.5 kN",
      "280 N",
      "360 mm",
      "90 mm",
      "170 mm",
      "730–1090 mm",
      "30–390 mm",
      "60 mm",
      "55 mm",
      "150 mm",
      "250 mm",
      "197 mm",
      "150 mm",
      "130 mm",
      "22.5 kg",
      "76×20×24 cm",
    ],
    [
      "MJ-5.0",
      "5T",
      "62.5 kN",
      "223 N",
      "350 mm",
      "115 mm",
      "200 mm",
      "740–1090 mm",
      "30–390 mm",
      "65 mm",
      "75 mm",
      "170 mm",
      "250 mm",
      "189 mm",
      "165 mm",
      "130 mm",
      "31.7 kg",
      "79×22×28 cm",
    ],
    [
      "MJ-10",
      "10T",
      "125 kN",
      "336 N",
      "410 mm",
      "130 mm",
      "220 mm",
      "805–1215 mm",
      "40–450 mm",
      "90 mm",
      "76 mm",
      "170 mm",
      "300 mm",
      "250 mm",
      "195 mm",
      "248 mm",
      "51.5 kg",
      "85×29×34 cm",
    ],
  ],

  commonSpecs: [
    {
      label: "Drive Type",
      value: "Manual",
    },
    {
      label: "Jack Type",
      value: "Low-Profile Hand-Operated Toe Jack",
    },
    {
      label: "Load Range",
      value: "1.5T–10T",
    },
    {
      label: "Application",
      value: "Industrial machinery lifting, leveling and positioning",
    },
  ],
},
  description:
    "Heavy-duty low-profile hand-operated toe jacks designed for lifting, leveling and positioning industrial machinery in confined spaces. The MJ Series combines a compact toe lifting structure, manual operation, reinforced steel construction and easy positioning.",

  loadCapacity: "1.5T–10T",
  driveType: "Manual",

  gallery: [
    {
      src: "/products/mj-series/mj-main.webp",
      alt: "MJ Series low-profile hand-operated toe jack",
    },
    {
      src: "/products/mj-series/mj-overview.webp",
      alt: "MJ Series low-profile hand-operated toe jack overview",
    },
    {
      src: "/products/mj-series/mj-low-profile-design.webp",
      alt: "MJ Series low-profile lifting design",
    },
    {
      src: "/products/mj-series/mj-operation.webp",
      alt: "MJ Series simple manual operation",
    },
    {
      src: "/products/mj-series/mj-applications.webp",
      alt: "MJ Series wide industrial applications",
    },
    {
      src: "/products/mj-series/mj-details.webp",
      alt: "MJ Series high-quality construction details",
    },
  ],

  advantages: [
    "Low-profile lifting design",
    "Manual hand-operated mechanism",
    "Heavy-duty steel construction",
    "Easy positioning and operation",
  ],

  features: [
    {
      icon: "mdi:arrow-collapse-vertical",
      title: "Low-Profile Design",
      text: "The compact toe structure allows the jack to access low-clearance areas beneath machinery and industrial equipment.",
    },
    {
      icon: "mdi:hand-back-right-outline",
      title: "Hand-Operated Mechanism",
      text: "Manual operation provides controlled lifting without requiring external electric or hydraulic power units.",
    },
    {
      icon: "mdi:cog-outline",
      title: "Precision Gear System",
      text: "The internal gear mechanism supports smooth and controlled lifting during equipment positioning.",
    },
    {
      icon: "mdi:shield-check-outline",
      title: "Heavy-Duty Construction",
      text: "Reinforced steel components provide reliable support and durability for demanding industrial applications.",
    },
    {
      icon: "mdi:wheel-barrow",
      title: "Easy Positioning",
      text: "Integrated wheel components help move and position the jack around machinery and work areas.",
    },
    {
      icon: "mdi:factory",
      title: "Wide Industrial Use",
      text: "Suitable for machinery installation, steel structures, factory equipment, heavy lifting and industrial maintenance.",
    },
  ],

  applications: [
    "Industrial machinery installation",
    "Machine tool positioning",
    "Factory equipment lifting",
    "Steel structure adjustment",
    "Heavy equipment maintenance",
    "Low-clearance lifting applications",
  ],
},
// =========================================================
// MK SERIES
// =========================================================
"mk-series-multi-position-adjustable-toe-jacks": {
  purchaseLinks: {
    amazon: "",
    aliexpress: "",
    alibaba: "",
  },
  name: "MK Series Multi-Position Adjustable Toe Jacks",
  shortName: "MK Series",
options: {
  defaultCapacity: "MK-1.5",

  capacities: [
    {
      value: "MK-1.5",
      label: "MK-1.5",
      description: "1.5T rated capacity",
      tooltip: "Rated Capacity: 1.5T | Lifting Height: 310mm",
    },
    {
      value: "MK-3.0",
      label: "MK-3.0",
      description: "3T rated capacity",
      tooltip: "Rated Capacity: 3T | Lifting Height: 350mm",
    },
    {
      value: "MK-5.0",
      label: "MK-5.0",
      description: "5T rated capacity",
      tooltip: "Rated Capacity: 5T | Lifting Height: 350mm",
    },
  ],

  aboutItems: [
    {
      title: "Multi-Position Height Adjustment",
      text: "Designed with multiple lifting positions for flexible height adjustment during industrial machinery lifting and positioning.",
    },
    {
      title: "Manual Operation",
      text: "Hand-operated lifting provides controlled movement without requiring electric or hydraulic power units.",
    },
    {
      title: "Compact Toe Lifting Design",
      text: "The compact toe structure allows lifting and support of machinery in confined industrial working areas.",
    },
    {
      title: "Stable Heavy-Duty Construction",
      text: "Built for reliable load support during machinery installation, maintenance and positioning operations.",
    },
    {
      title: "Industrial Applications",
      text: "Suitable for factories, workshops, railway maintenance, warehouses and industrial equipment positioning.",
    },
  ],
},
specTable: {
  columns: [
    "Model",
    "Rated Capacity",
    "Test Load",
    "Side Test Load",
    "Operating Force",
    "Lifting Height",
    "A",
    "B",
    "E",
    "C",
    "D",
    "F",
    "S",
    "Net Weight",
    "Measurements",
  ],

  rows: [
    [
      "MK-1.5",
      "1.5T",
      "18.75 kN",
      "1.13 kN",
      "150 N",
      "310 mm",
      "90 mm",
      "55 mm",
      "55 mm",
      "100 mm",
      "100 mm",
      "60–370 mm",
      "400 mm",
      "23.4 kg",
      "75×9×22 cm",
    ],
    [
      "MK-3.0",
      "3T",
      "37.5 kN",
      "2.25 kN",
      "280 N",
      "350 mm",
      "90 mm",
      "55 mm",
      "65 mm",
      "130 mm",
      "130 mm",
      "70–430 mm",
      "500 mm",
      "35.6 kg",
      "75×21×25 cm",
    ],
    [
      "MK-5.0",
      "5T",
      "62.5 kN",
      "3.75 kN",
      "223 N",
      "350 mm",
      "115 mm",
      "75 mm",
      "71 mm",
      "140 mm",
      "170 mm",
      "70–420 mm",
      "500 mm",
      "61 kg",
      "82×27×31 cm",
    ],
  ],

  commonSpecs: [
    {
      label: "Drive Type",
      value: "Manual",
    },
    {
      label: "Jack Type",
      value: "Multi-Position Adjustable Toe Jack",
    },
    {
      label: "Load Range",
      value: "1.5T–5T",
    },
    {
      label: "Application",
      value: "Industrial machinery lifting, support and positioning",
    },
  ],
},
  description:
    "Heavy-duty multi-position adjustable manual toe jacks designed for flexible height lifting, stable support and equipment positioning. The MK Series features a multi-level column structure, manual operation, secure locking and durable construction for industrial, railway, warehouse and port applications.",

  loadCapacity: "1.5T–5T",
  driveType: "Manual",

  gallery: [
    {
      src: "/products/mk-series/mk-main.webp",
      alt: "MK Series multi-position adjustable toe jack",
    },
    {
      src: "/products/mk-series/mk-overview.webp",
      alt: "MK Series adjustable manual toe jack overview",
    },
    {
      src: "/products/mk-series/mk-applications.webp",
      alt: "MK Series wide application",
    },
    {
      src: "/products/mk-series/mk-operation.webp",
      alt: "MK Series simple operation and stable support",
    },
    {
      src: "/products/mk-series/mk-details.webp",
      alt: "MK Series premium details",
    },
    {
      src: "/products/mk-series/mk-port-handling.webp",
      alt: "MK Series port and equipment handling",
    },
  ],

  advantages: [
    "Multi-position adjustable height",
    "Manual operation with stable support",
    "Heavy-duty steel structure",
    "Secure locking and durable construction",
  ],

  features: [
    {
      icon: "mdi:arrow-expand-vertical",
      title: "Adjustable Height",
      text: "The multi-section column with multiple positioning holes allows flexible height adjustment for different lifting and support needs.",
    },
    {
      icon: "mdi:lock-check-outline",
      title: "Multi-Position Locking",
      text: "Secure locking points help keep the jack stable during lifting, positioning and support operations.",
    },
    {
      icon: "mdi:hand-back-right-outline",
      title: "Manual Operation",
      text: "The hand-operated mechanism makes lifting and positioning straightforward without requiring external power.",
    },
    {
      icon: "mdi:shield-check-outline",
      title: "Heavy-Duty Structure",
      text: "Built with a reinforced column and solid support base to handle industrial environments and repeated use.",
    },
    {
      icon: "mdi:tools",
      title: "Stable Support",
      text: "The wide foot base and strong connection points improve stability during equipment support and adjustment.",
    },
    {
      icon: "mdi:warehouse",
      title: "Wide Application",
      text: "Suitable for factories, railways, steel structures, warehouses, ports and equipment handling tasks.",
    },
  ],

  applications: [
    "Industrial lifting",
    "Track and railway maintenance",
    "Equipment positioning",
    "Warehouse operations",
    "Steel structure support",
    "Port and heavy equipment handling",
  ],
},
// =========================================================
// JCA SERIES
// =========================================================
"jca-series-tracked-stair-climbing-robot": {
  purchaseLinks: {
    amazon: "",
    aliexpress: "",
    alibaba: "",
  },
  name: "JCA Series Tracked Stair-Climbing Robot",
  shortName: "JCA Series",

  description:
    "The JCA Series Tracked Stair-Climbing Robot is a powered stair-climbing cart designed for transporting heavy goods, furniture, appliances and other bulky items across stairs with less effort and greater safety. Its tracked structure, strong motor output, low-noise operation and easy handling make it suitable for logistics, delivery, moving services and industrial applications.",

  loadCapacity: "Heavy-Duty",
  driveType: "Electric Tracked Drive",

  gallery: [
    {
      src: "/products/jca-series/jca-main.webp",
      alt: "JCA Series tracked stair-climbing robot",
    },
    {
      src: "/products/jca-series/jca-overview.webp",
      alt: "JCA Series crawler stair climbing machine overview",
    },
    {
      src: "/products/jca-series/jca-why-buy.webp",
      alt: "JCA Series stair-climbing robot use cases",
    },
    {
      src: "/products/jca-series/jca-upgrade.webp",
      alt: "JCA Series upgraded efficient handling",
    },
    {
      src: "/products/jca-series/jca-low-noise.webp",
      alt: "JCA Series low-noise operation",
    },
    {
      src: "/products/jca-series/jca-motor.webp",
      alt: "JCA Series high-power motor output",
    },
  ],

  advantages: [
    "Tracked stair-climbing design",
    "Easy operation and high maneuverability",
    "Low-noise performance under 60 dB",
    "Strong motor output for heavy-duty transport",
  ],

  features: [
    {
      icon: "mdi:robot-outline",
      title: "Tracked Climbing System",
      text: "The crawler-type track system helps the machine climb stairs smoothly and maintain stability during transportation.",
    },
    {
      icon: "mdi:arrow-up-bold-outline",
      title: "Efficient Stair Handling",
      text: "Designed to reduce physical effort when moving heavy goods upstairs or downstairs in residential or commercial environments.",
    },
    {
      icon: "mdi:shield-check-outline",
      title: "Safe and Easy to Control",
      text: "The machine offers strong controllability and secure handling, making transportation safer in narrow stairways and confined spaces.",
    },
    {
      icon: "mdi:volume-low",
      title: "Low-Noise Operation",
      text: "Operating noise is controlled to less than 60 dB, helping provide quieter performance during use.",
    },
    {
      icon: "mdi:cog-outline",
      title: "High-Power Motor",
      text: "The powerful motor delivers stable output for reliable stair-climbing performance without sacrificing efficiency.",
    },
    {
      icon: "mdi:dolly",
      title: "Wide Application",
      text: "Suitable for moving furniture, home appliances, large goods and other heavy items in delivery, logistics and relocation work.",
    },
  ],

  applications: [
    "Furniture moving",
    "Home appliance transportation",
    "Delivery and logistics",
    "Warehouse handling",
    "Building stair transport",
    "Heavy goods relocation",
  ],
},
// =========================================================
// JCL SERIES
// =========================================================
"jcl-series-tracked-stair-climber": {
  purchaseLinks: {
    amazon: "",
    aliexpress: "",
    alibaba: "",
  },
  name: "JCL Series Tracked Stair-Climber",
  shortName: "JCL Series",

  description:
    "Electric tracked stair-climber designed for transporting heavy goods, cartons, appliances and industrial loads safely across different stair types. The JCL Series combines a 500W motor, 660 lbs load capacity, lithium battery power and reinforced crawler tracks for reliable stair-climbing performance.",

  loadCapacity: "660 lbs / 300 kg",
  driveType: "Electric Tracked Drive",

  gallery: [
    {
      src: "/products/jcl-series/jcl-main.webp",
      alt: "JCL Series tracked stair-climber",
    },
    {
      src: "/products/jcl-series/jcl-660lbs-motor.webp",
      alt: "JCL Series 660 lbs load capacity and 500W motor",
    },
    {
      src: "/products/jcl-series/jcl-stair-types.webp",
      alt: "JCL Series suitable for different stair types",
    },
    {
      src: "/products/jcl-series/jcl-applications.webp",
      alt: "JCL Series product usage scenarios",
    },
    {
      src: "/products/jcl-series/jcl-product-details.webp",
      alt: "JCL Series reinforced crawler track and motor details",
    },
    {
      src: "/products/jcl-series/jcl-lithium-battery.webp",
      alt: "JCL Series lithium battery system",
    },
  ],

  advantages: [
    "660 lbs / 300 kg load capacity",
    "500W powerful electric motor",
    "Lithium battery powered",
    "Reinforced tracked stair-climbing system",
  ],

  features: [
    {
      icon: "mdi:weight-lifter",
      title: "660 lbs Load Capacity",
      text: "Designed to transport loads up to approximately 660 lbs or 300 kg for delivery, warehouse and material handling applications.",
    },
    {
      icon: "mdi:engine-outline",
      title: "500W Powerful Motor",
      text: "The 500W motor provides strong and stable power for climbing and descending stairs while carrying heavy loads.",
    },
    {
      icon: "mdi:stairs",
      title: "Tracked Stair-Climbing System",
      text: "Reinforced crawler tracks provide strong grip and stable movement across different stair configurations.",
    },
    {
      icon: "mdi:battery-high",
      title: "Lithium Battery",
      text: "The rechargeable lithium battery provides convenient cordless operation and efficient working time.",
    },
    {
      icon: "mdi:gesture-tap-button",
      title: "One-Click Start",
      text: "Simple controls allow convenient starting and operation for easier handling during transport work.",
    },
    {
      icon: "mdi:shield-check-outline",
      title: "Durable Construction",
      text: "Paint-coated panels and reinforced track components improve abrasion resistance, corrosion resistance and overall durability.",
    },
  ],

  applications: [
    "Cargo delivery",
    "Warehouse material handling",
    "Furniture and appliance transport",
    "Moving services",
    "Port and logistics operations",
    "Stair transport of heavy goods",
  ],
},
// =========================================================
// JCD SERIES
// =========================================================
"jcd-series-wheeled-stair-climber": {
  purchaseLinks: {
    amazon: "",
    aliexpress: "",
    alibaba: "",
  },
  name: "JCD Series Wheeled Stair-Climber",
  shortName: "JCD Series",

  description:
    "Electric wheeled stair-climber designed to assist operators in transporting heavy goods safely and efficiently up and down stairs. Its powered climbing mechanism, durable frame and lithium battery system make it suitable for delivery, warehouse, household appliance and industrial handling applications.",

  loadCapacity: "Heavy-Duty",
  driveType: "Electric",

 gallery: [
  {
    src: "/products/jcd-series/jcd-main.webp",
    alt: "JCD Series Wheeled Stair-Climber",
  },
  {
    src: "/products/jcd-series/jcd-overview.webp",
    alt: "JCD Series electric stair climbing machine overview",
  },
  {
    src: "/products/jcd-series/jcd-core-configurations.webp",
    alt: "JCD Series six major core configurations",
  },
  {
    src: "/products/jcd-series/jcd-advantages.webp",
    alt: "JCD Series stair climber advantages",
  },
  {
    src: "/products/jcd-series/jcd-applications.webp",
    alt: "JCD Series application scenarios",
  },
  {
    src: "/products/jcd-series/jcd-lithium-battery.webp",
    alt: "JCD Series industrial lithium battery",
  },
],

  advantages: [
    "Electric powered stair-climbing system",
    "Wheeled design for easy ground movement",
    "Industrial lithium battery",
    "Suitable for climbing stairs up to approximately 45°",
  ],

  features: [
    {
      icon: "mdi:stairs",
      title: "Powered Stair Climbing",
      text: "The powered climbing mechanism assists the operator when transporting heavy goods up and down stairs.",
    },
    {
      icon: "mdi:wheelchair-accessibility",
      title: "Wheeled Ground Transport",
      text: "Integrated wheels allow the unit to move conveniently on flat floors before and after stair transport.",
    },
    {
      icon: "mdi:battery-high",
      title: "Lithium Battery",
      text: "A large-capacity industrial lithium battery provides reliable power for repeated stair-climbing operations.",
    },
    {
      icon: "mdi:engine-outline",
      title: "Brushless Motor",
      text: "The dedicated motor provides stable power output for demanding climbing and transport applications.",
    },
    {
      icon: "mdi:shield-check-outline",
      title: "Durable Frame",
      text: "A reinforced structural frame improves stability and durability while carrying heavy goods.",
    },
    {
      icon: "mdi:gesture-tap-button",
      title: "Simple Control",
      text: "Operator-friendly controls make climbing, descending and positioning easier to manage.",
    },
  ],

  applications: [
    "Household appliance delivery",
    "Office equipment transportation",
    "Gas cylinder delivery",
    "Bottled water delivery",
    "Warehouse cargo handling",
    "Moving and relocation services",
    "Building material transportation",
    "Industrial equipment handling",
  ],
},
// =========================================================
// JCE SERIES
// =========================================================
"jce-series-stand-on-tracked-stair-climber": {
  purchaseLinks: {
    amazon: "",
    aliexpress: "",
    alibaba: "",
  },
  name: "JCE Series Stand-on Tracked Stair-Climber",
  shortName: "JCE Series",

  description:
    "Electric tracked stair-climber designed for controlled transportation of heavy goods on stairs. Its tracked climbing system, reinforced structure, foldable frame and anti-slip descent control provide stable and convenient operation across different stair environments.",

  loadCapacity: "Heavy-Duty",
  driveType: "Electric",

  gallery: [
    {
      src: "/products/jce-series/jce-main.webp",
      alt: "JCE Series stand-on tracked stair-climber",
    },
    {
      src: "/products/jce-series/jce-foldable-body.webp",
      alt: "JCE Series foldable body and portable design",
    },
    {
      src: "/products/jce-series/jce-stair-compatibility.webp",
      alt: "JCE Series compatibility with different stair types",
    },
    {
      src: "/products/jce-series/jce-anti-slip-descent-control.webp",
      alt: "JCE Series intelligent anti-slip descent control",
    },
    {
      src: "/products/jce-series/jce-applications.webp",
      alt: "JCE Series stair-climber application scenarios",
    },
    {
      src: "/products/jce-series/jce-ultra-quiet-electric.webp",
      alt: "JCE Series ultra-quiet electric stair climber",
    },
  ],

  advantages: [
    "Tracked stair-climbing system",
    "Intelligent anti-slip descent control",
    "Foldable and transport-friendly body",
    "Suitable for different stair configurations",
  ],

  features: [
    {
      icon: "mdi:stairs",
      title: "Tracked Stair-Climbing System",
      text: "The tracked drive provides stable contact with stair surfaces for controlled climbing and descending.",
    },
    {
      icon: "mdi:shield-check-outline",
      title: "Anti-Slip Descent Control",
      text: "Controlled descent helps improve stability and reduces the risk of slipping while moving loads downstairs.",
    },
    {
      icon: "mdi:folder-outline",
      title: "Foldable Body",
      text: "The foldable structure reduces storage space and makes transportation in vehicles more convenient.",
    },
    {
      icon: "mdi:stairs-up",
      title: "Wide Stair Compatibility",
      text: "Designed for use on different staircase layouts and surfaces in residential, commercial and industrial environments.",
    },
    {
      icon: "mdi:volume-low",
      title: "Quiet Electric Operation",
      text: "Electric operation provides smooth stair climbing while helping keep operating noise low.",
    },
    {
      icon: "mdi:shield-outline",
      title: "Reinforced Construction",
      text: "A reinforced steel structure provides reliable support for demanding transport applications.",
    },
  ],

  applications: [
    "Household appliance transportation",
    "Furniture and moving services",
    "Warehouse material handling",
    "Commercial building deliveries",
    "Industrial equipment transportation",
    "Office equipment relocation",
    "Residential stair transport",
    "General heavy-load handling",
  ],
},
"jcs-series-wheeled-stair-climber": {
  purchaseLinks: {
    amazon: "",
    aliexpress: "",
    alibaba: "",
  },
  name: "JCS Series Wheeled Stair-Climber",
  shortName: "JCS Series",

  description:
    "Electric wheeled stair-climber designed for transporting heavy goods safely and efficiently on stairs. It features a brushless motor, lithium battery system, foldable loading plate, adjustable handle height and durable wheeled structure for warehouse, delivery and industrial handling tasks.",

  loadCapacity: "400 kg",
  driveType: "Electric",

  gallery: [
    {
      src: "/products/jcs-series/jcs-main.webp",
      alt: "JCS Series wheeled stair-climber main view",
    },
    {
      src: "/products/jcs-series/jcs-product-analysis.webp",
      alt: "JCS Series product detail analysis",
    },
    {
      src: "/products/jcs-series/jcs-core-features.webp",
      alt: "JCS Series core feature details",
    },
    {
      src: "/products/jcs-series/jcs-overview.webp",
      alt: "JCS Series electric stair climbing machine overview",
    },
    {
      src: "/products/jcs-series/jcs-adjustable-foldable.webp",
      alt: "JCS Series adjustable height and foldable design",
    },
    {
      src: "/products/jcs-series/jcs-collapsible-carry.webp",
      alt: "JCS Series collapsible and easy-to-carry design",
    },
  ],

  advantages: [
    "400 kg heavy load capacity",
    "Brushless motor for stable performance",
    "Foldable and space-saving structure",
    "Lithium battery powered stair-climbing assistance",
  ],

  features: [
    {
      icon: "mdi:engine-outline",
      title: "Brushless Motor",
      text: "The upgraded brushless motor delivers stable power output for efficient stair-climbing and heavy-load transport.",
    },
    {
      icon: "mdi:battery-high",
      title: "Lithium Battery",
      text: "The large-capacity lithium battery provides reliable power and supports efficient long-duration operation.",
    },
    {
      icon: "mdi:arrow-collapse",
      title: "Foldable Design",
      text: "Its collapsible structure and foldable loading plate save storage space and make transportation easier.",
    },
    {
      icon: "mdi:arrow-up-down",
      title: "Adjustable Height",
      text: "The handle height can be adjusted for better comfort, easier control and more convenient use.",
    },
    {
      icon: "mdi:wheel",
      title: "Aluminum Alloy Wheels",
      text: "Durable wheels improve mobility, support heavy loads and contribute to long service life.",
    },
    {
      icon: "mdi:shield-check-outline",
      title: "Durable Frame",
      text: "The reinforced body and swing-arm structure improve toughness and help support demanding applications.",
    },
  ],

  applications: [
    "Warehouse cargo transport",
    "Household appliance delivery",
    "Industrial equipment handling",
    "Building material transportation",
    "Commercial deliveries",
    "General stair transport tasks",
    "Moving and logistics services",
    "Heavy goods handling",
  ],
},
"jcq-series-electric-flatbed-cart": {
  purchaseLinks: {
    amazon: "",
    aliexpress: "",
    alibaba: "",
  },
  name: "JCQ Series Electric Flatbed Cart",
  shortName: "JCQ Series",

  description:
    "Electric flatbed cart designed for efficient material handling in warehouses, workshops, factories and home-use environments. It features a 350W geared motor, pure copper motor construction, planetary gear system and stable platform design, making it suitable for transporting goods safely and efficiently, including on slopes up to approximately 35°.",

  loadCapacity: "Heavy-Duty",
  driveType: "Electric",

 gallery: [
  {
    src: "/products/jcq-series/jcq-main.webp",
    alt: "JCQ Series electric flatbed cart",
  },
  {
    src: "/products/jcq-series/jcq-overview.webp",
    alt: "JCQ Series electric dolly overview",
  },
  {
    src: "/products/jcq-series/jcq-climbing-capability.webp",
    alt: "JCQ Series 35 degree climbing capability",
  },
  {
  
  src: "/products/jcq-series/jcq-motor-components.webp",
  alt: "JCQ Series motor and planetary gear components",
  },
  {
    src: "/products/jcq-series/jcq-350w-moto.webp",
    alt: "JCQ Series 350W high power motor",
  },
  {
    src: "/products/jcq-series/jcq-applications.webp",
    alt: "JCQ Series application scenarios",
  },
],

  advantages: [
    "Efficient electric material handling",
    "35° climbing capability",
    "350W high-power geared motor",
    "Wide application across industrial and commercial scenarios",
  ],

  features: [
    {
      icon: "mdi:engine-outline",
      title: "350W High-Power Motor",
      text: "The geared 350W motor provides strong horsepower and reliable power for efficient transport performance.",
    },
    {
      icon: "mdi:cog-outline",
      title: "Planetary Gear Set",
      text: "The upgraded planetary gear structure delivers high torque output and improved transmission efficiency.",
    },
    {
      icon: "mdi:copper-coin",
      title: "Pure Copper Motor",
      text: "The pure copper motor design improves stability, durability and consistent power delivery.",
    },
    {
      icon: "mdi:chart-line",
      title: "35° Climbing Capability",
      text: "The flatbed cart is designed to maintain stable material handling performance on slopes up to around 35 degrees.",
    },
    {
      icon: "mdi:package-variant-closed",
      title: "Flatbed Cargo Platform",
      text: "The wide platform allows convenient transport of cartons, goods and materials in industrial or logistics settings.",
    },
    {
      icon: "mdi:warehouse",
      title: "Wide Application",
      text: "Suitable for warehouses, workshops, factories, logistics operations and home-use transport scenarios.",
    },
  ],

  applications: [
    "Warehouse transport",
    "Workshop material handling",
    "Factory goods movement",
    "Logistics operations",
    "Cargo transport",
    "Home-use handling",
    "Commercial storage facilities",
    "Industrial material movement",
  ],
},
"jcv-series-follow-me-electric-flatbed-cart": {
  purchaseLinks: {
    amazon: "",
    aliexpress: "",
    alibaba: "",
  },
  name: "JCV Series Follow-Me Electric Flatbed Cart",
  shortName: "JCV Series",

  description:
    "JCV Series Follow-Me Electric Flatbed Cart is a heavy-duty electric transport solution designed for efficient cargo handling in warehouses, workshops, logistics spaces and home-use environments. It features a follow-me towing design, large-capacity battery, foldable handle and dual braking system for safer, smoother and more convenient transport of heavy loads.",

  loadCapacity: "1100 LBS",
  driveType: "Electric",

  gallery: [
    {
      src: "/products/jcv-series/jcv-main.webp",
      alt: "JCV Series follow-me electric flatbed cart",
    },
    {
      src: "/products/jcv-series/jcv-size.webp",
      alt: "JCV Series product size",
    },
    {
      src: "/products/jcv-series/jcv-battery.webp",
      alt: "JCV Series 36V 8Ah battery",
    },
    {
      src: "/products/jcv-series/jcv-overview.webp",
      alt: "JCV Series heavy-duty electric flatbed trolley",
    },
    {
      src: "/products/jcv-series/jcv-dual-braking.webp",
      alt: "JCV Series dual braking system",
    },
    {
      src: "/products/jcv-series/jcv-applications.webp",
      alt: "JCV Series application scenarios",
    },
    {
      src: "/products/jcv-series/jcv-hauling.webp",
      alt: "JCV Series heavy-duty hauling",
    },
  ],

  advantages: [
    "1100 lbs heavy-duty load capacity",
    "Follow-me towing design for easy transport",
    "Dual electronic and physical braking system",
    "Large-capacity battery for longer operation",
  ],

  features: [
    {
      icon: "mdi:cart-outline",
      title: "Heavy-Duty Platform",
      text: "Large flatbed platform designed for transporting cartons, crates and industrial cargo.",
    },
    {
      icon: "mdi:battery-high",
      title: "36V 8Ah Battery",
      text: "Large-capacity battery provides reliable power for repeated material-handling operations.",
    },
    {
      icon: "mdi:car-brake-alert",
      title: "Dual Braking System",
      text: "Electronic and physical brakes provide better stopping control and help prevent unwanted rolling.",
    },
    {
      icon: "mdi:weight",
      title: "1100 LBS Capacity",
      text: "Heavy-duty construction supports loads of up to approximately 1100 lbs.",
    },
    {
      icon: "mdi:gesture-tap-button",
      title: "Easy Electric Assistance",
      text: "Electric drive assistance reduces operator effort during warehouse and logistics transport.",
    },
    {
      icon: "mdi:warehouse",
      title: "Wide Application",
      text: "Suitable for warehouses, factories, workshops, logistics operations and general cargo handling.",
    },
  ],

  applications: [
    "Warehouse cargo transport",
    "Workshop material handling",
    "Factory internal logistics",
    "Home-use heavy load moving",
    "Carton and package delivery",
    "General industrial transport",
  ],
},
"jdd10-12-5": {
  name: "JDD10-12.5",
  shortName: "JDD10-12.5",

  description:
  "Electric automated pallet handling vehicle designed for material transport, pallet movement and intralogistics applications in warehouses and industrial facilities.",

loadCapacity: "Model Specific",
driveType: "Electric / AGV",
gallery: [
  {
    src: "/products/agv-series/jdd10-12-5.webp",
    alt: "JDD10-12.5 Automated Guided Vehicle",
  },
  {
    src: "/products/agv-series/jdd10-12-5-side.webp",
    alt: "JDD10-12.5 Automated Guided Vehicle side view",
  },
  {
    src: "/products/agv-series/jdd10-12-5-front-angle.webp",
    alt: "JDD10-12.5 Automated Guided Vehicle front angle view",
  },
  {
    src: "/products/agv-series/jdd10-12-5-front.webp",
    alt: "JDD10-12.5 Automated Guided Vehicle front view",
  },
],
advantages: [
  "Automated pallet handling",
  "Electric drive and lifting system",
  "Designed for warehouse intralogistics",
  "Industrial pallet transport",
],

  features: [
  {
    icon: "mdi:robot-industrial",
    title: "Automated Material Handling",
    text: "Designed to support automated pallet movement and repetitive material transport operations.",
  },
  {
    icon: "mdi:pallet",
    title: "Pallet Handling",
    text: "Fork-style handling system designed for pallet pickup, transport and positioning.",
  },
  {
    icon: "mdi:battery-charging",
    title: "Electric Operation",
    text: "Electric drive and lifting functions provide efficient operation for indoor industrial material handling.",
  },
  {
    icon: "mdi:warehouse",
    title: "Warehouse Applications",
    text: "Suitable for warehouse logistics, production material flow and industrial intralogistics applications.",
  },
],

  applications: [
  "Warehouse pallet handling",
  "Factory material transport",
  "Production line logistics",
  "Intralogistics operations",
  "Pallet pickup and positioning",
],
},
"jqd20-25": {
  name: "JQD20-25",
  shortName: "JQD20-25",

  description:
    "Electric automated guided forklift designed for pallet handling, warehouse transport and industrial material movement.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jqd20-25.webp",
      alt: "JQD20-25 Automated Guided Forklift",
    },
  ],

  advantages: [
    "Automated pallet handling",
    "Electric drive and lifting system",
    "Designed for warehouse logistics",
    "Industrial forklift-style construction",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Forklift-Style Handling",
      text: "Designed with a forklift-style mast and fork system for pallet lifting and positioning.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for automated warehouse transport and repetitive material movement operations.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric drive and lifting functions support efficient indoor material handling.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics operations.",
    },
  ],

  applications: [
    "Warehouse pallet handling",
    "Factory material transport",
    "Production line logistics",
    "Automated material movement",
    "Pallet lifting and positioning",
  ],
},
"jqd05-06": {
  name: "JQD05-06",
  shortName: "JQD05-06",

  description:
    "Compact electric automated guided forklift designed for pallet handling, warehouse transport and indoor material movement.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jqd05-06.webp",
      alt: "JQD05-06 Automated Guided Forklift",
    },
  ],

  advantages: [
    "Compact AGV forklift design",
    "Automated pallet handling",
    "Electric drive and lifting system",
    "Designed for indoor warehouse logistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Compact Forklift Design",
      text: "Compact forklift-style structure designed for pallet lifting and handling in indoor industrial environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for automated pallet movement and repetitive warehouse transport operations.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric drive and lifting functions support efficient material handling and positioning.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Designed for warehouses, factories, production areas and intralogistics applications.",
    },
  ],

  applications: [
    "Warehouse pallet handling",
    "Factory material transport",
    "Production line logistics",
    "Indoor automated transport",
    "Pallet lifting and positioning",
  ],
},
"jdd25-50": {
  name: "JDD25-50",
  shortName: "JDD25-50",

  description:
    "Heavy-duty automated guided pallet transporter designed for industrial material movement, pallet handling and warehouse logistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd25-50.webp",
      alt: "JDD25-50 Automated Guided Pallet Transporter",
    },
  ],

  advantages: [
    "Heavy-duty AGV construction",
    "Automated pallet transport",
    "Electric drive system",
    "Designed for industrial logistics",
  ],

  features: [
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Transport",
      text: "Designed for automated movement of pallets and heavy industrial materials in warehouse and factory environments.",
    },
    {
      icon: "mdi:pallet",
      title: "Pallet Handling",
      text: "Fork-style pallet handling system supports transport and positioning of palletized loads.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Drive",
      text: "Electric-powered operation supports efficient and repeatable material transport.",
    },
    {
      icon: "mdi:warehouse",
      title: "Industrial Logistics",
      text: "Suitable for warehouses, production facilities and intralogistics applications.",
    },
  ],

  applications: [
    "Warehouse pallet transport",
    "Factory material handling",
    "Production logistics",
    "Industrial intralogistics",
    "Pallet movement and positioning",
  ],
},
"jdd02b-20": {
  name: "JDD02B-20",
  shortName: "JDD02B-20",

  description:
    "Compact electric automated guided pallet stacker designed for pallet transport, lifting and indoor warehouse material handling.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd02b-20.webp",
      alt: "JDD02B-20 Automated Guided Pallet Stacker",
    },
  ],

  advantages: [
    "Compact AGV stacker design",
    "Automated pallet handling",
    "Electric drive and lifting system",
    "Suitable for indoor logistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Pallet Lifting System",
      text: "Fork-style lifting system designed for pallet pickup, transport and positioning.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Designed to support automated pallet movement and repetitive material transport operations.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric drive and lifting functions support efficient indoor warehouse operation.",
    },
    {
      icon: "mdi:warehouse",
      title: "Compact Warehouse Design",
      text: "Compact structure suitable for warehouses, production areas and intralogistics applications.",
    },
  ],

  applications: [
    "Warehouse pallet handling",
    "Factory material transport",
    "Production line logistics",
    "Indoor automated transport",
    "Pallet lifting and positioning",
  ],
},
"jbd": {
  name: "JBD",
  shortName: "JBD",

  description:
    "Compact electric automated guided pallet transporter designed for low-level pallet movement, warehouse logistics and indoor material handling.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jbd.webp",
      alt: "JBD Automated Guided Pallet Transporter",
    },
  ],

  advantages: [
    "Compact low-profile AGV design",
    "Automated pallet transport",
    "Electric drive system",
    "Designed for indoor warehouse logistics",
  ],

  features: [
    {
      icon: "mdi:pallet",
      title: "Low-Level Pallet Handling",
      text: "Designed for transporting palletized loads at low lifting heights in warehouse and factory environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Transport",
      text: "Suitable for repetitive automated pallet movement and intralogistics operations.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered movement supports efficient indoor material handling.",
    },
    {
      icon: "mdi:warehouse",
      title: "Compact Warehouse Design",
      text: "Compact structure suitable for warehouses, production areas and narrow indoor logistics routes.",
    },
  ],

  applications: [
    "Warehouse pallet transport",
    "Factory material movement",
    "Production line logistics",
    "Indoor automated transport",
    "Pallet positioning",
  ],
},
"jdd-a": {
  name: "JDD-A",
  shortName: "JDD-A",

  description:
    "Electric automated guided pallet stacker designed for pallet lifting, transport and warehouse material handling.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd.webp",
      alt: "JDD Automated Guided Pallet Stacker",
    },
  ],

  advantages: [
    "Automated pallet stacking",
    "Electric drive and lifting system",
    "Compact industrial design",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Pallet Stacking",
      text: "Mast and fork system designed for pallet lifting, stacking and positioning.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated pallet transport and warehouse material movement.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric drive and lifting functions support efficient indoor industrial operation.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Designed for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet stacking",
    "Factory material transport",
    "Production line logistics",
    "Automated pallet movement",
    "Pallet lifting and positioning",
  ],
},
"jdd-b": {
  name: "JDD-B",
  shortName: "JDD-B",

  description:
    "Electric automated guided pallet stacker designed for pallet lifting, transport and warehouse material handling.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd-b.webp",
      alt: "JDD-B Automated Guided Pallet Stacker",
    },
  ],

  advantages: [
    "Automated pallet stacking",
    "Electric drive and lifting system",
    "Compact AGV stacker design",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Pallet Stacking",
      text: "Mast and fork system designed for pallet lifting, stacking and positioning.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for automated pallet transport and repetitive warehouse material movement.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric drive and lifting functions support efficient indoor industrial operation.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Designed for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet stacking",
    "Factory material transport",
    "Production line logistics",
    "Automated pallet movement",
    "Pallet lifting and positioning",
  ],
},
"jdd-c": {
  name: "JDD-C",
  shortName: "JDD-C",

  description:
    "Electric automated guided pallet stacker designed for pallet lifting, warehouse transport and intelligent material handling.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd-c.webp",
      alt: "JDD-C Automated Guided Pallet Stacker",
    },
  ],

  advantages: [
    "Automated pallet stacking",
    "Electric drive and lifting system",
    "Compact AGV design",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Pallet Stacking",
      text: "Fork and mast system designed for pallet lifting, stacking and positioning.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for automated pallet movement and repetitive warehouse transport operations.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric drive and lifting functions support efficient indoor industrial operation.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Designed for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet stacking",
    "Factory material transport",
    "Production line logistics",
    "Automated pallet movement",
    "Pallet lifting and positioning",
  ],
},
"jdd-d": {
  name: "JDD-D",
  shortName: "JDD-D",

  description:
    "Heavy-duty electric automated guided vehicle designed for industrial material transport and warehouse intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd-d.webp",
      alt: "JDD-D Automated Guided Vehicle",
    },
  ],

  advantages: [
    "Heavy-duty AGV construction",
    "Automated material transport",
    "Electric drive system",
    "Designed for industrial intralogistics",
  ],

  features: [
    {
      icon: "mdi:robot-industrial",
      title: "Automated Transport",
      text: "Designed for automated movement of industrial materials in warehouse and factory environments.",
    },
    {
      icon: "mdi:warehouse",
      title: "Industrial Intralogistics",
      text: "Suitable for warehouse logistics, production areas and automated material flow operations.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient and repeatable indoor transport.",
    },
    {
      icon: "mdi:weight-lifter",
      title: "Heavy-Duty Structure",
      text: "Robust industrial construction designed for demanding material handling applications.",
    },
  ],

  applications: [
    "Warehouse material transport",
    "Factory intralogistics",
    "Production line logistics",
    "Automated material movement",
    "Industrial load transport",
  ],
},
"jdd-e": {
  name: "JDD-E",
  shortName: "JDD-E",

  description:
    "Electric automated guided pallet stacker designed for pallet lifting, warehouse transport and industrial material handling.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd-e.webp",
      alt: "JDD-E Automated Guided Pallet Stacker",
    },
  ],

  advantages: [
    "Automated pallet handling",
    "Electric drive and lifting system",
    "Industrial AGV stacker design",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Pallet Lifting System",
      text: "Mast and fork system designed for pallet lifting, transport and positioning.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for automated pallet transport and repetitive warehouse material movement.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric drive and lifting functions support efficient indoor industrial operation.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Designed for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet handling",
    "Factory material transport",
    "Production line logistics",
    "Automated pallet movement",
    "Pallet lifting and positioning",
  ],
},
"jdd-f": {
  name: "JDD-F",
  shortName: "JDD-F",

  description:
    "Compact electric automated guided pallet truck designed for pallet transport, warehouse logistics and indoor material handling.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd-f.webp",
      alt: "JDD-F Automated Guided Pallet Truck",
    },
  ],

  advantages: [
    "Compact AGV pallet truck design",
    "Automated pallet transport",
    "Electric drive system",
    "Designed for indoor warehouse logistics",
  ],

  features: [
    {
      icon: "mdi:pallet",
      title: "Pallet Transport",
      text: "Low-level fork system designed for pallet pickup, transport and positioning.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for automated pallet movement and repetitive warehouse transport operations.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient indoor material handling.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Designed for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet transport",
    "Factory material movement",
    "Production line logistics",
    "Indoor automated transport",
    "Pallet positioning",
  ],
},
"jqd-a": {
  name: "JQD-A",
  shortName: "JQD-A",

  description:
    "Electric automated guided pallet stacker designed for pallet lifting, warehouse transport and intelligent material handling.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jqd-a.webp",
      alt: "JQD-A Automated Guided Pallet Stacker",
    },
  ],

  advantages: [
    "Automated pallet handling",
    "Electric drive and lifting system",
    "Industrial AGV stacker design",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Pallet Lifting System",
      text: "Mast and fork system designed for pallet lifting, transport and positioning.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for automated pallet transport and repetitive warehouse material movement.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric drive and lifting functions support efficient indoor industrial operation.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Designed for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet handling",
    "Factory material transport",
    "Production line logistics",
    "Automated pallet movement",
    "Pallet lifting and positioning",
  ],
},
"jqd-b": {
  name: "JQD-B",
  shortName: "JQD-B",

  description:
    "Electric automated guided pallet stacker designed for pallet lifting, warehouse transport and intelligent material handling.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jqd-b.webp",
      alt: "JQD-B Automated Guided Pallet Stacker",
    },
  ],

  advantages: [
    "Automated pallet handling",
    "Electric drive and lifting system",
    "Compact AGV stacker design",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Pallet Lifting System",
      text: "Mast and fork system designed for pallet lifting, transport and positioning.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for automated pallet movement and repetitive warehouse transport operations.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric drive and lifting functions support efficient indoor industrial operation.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Designed for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet handling",
    "Factory material transport",
    "Production line logistics",
    "Automated pallet movement",
    "Pallet lifting and positioning",
  ],
},
"jqd-c": {
  name: "JQD-C",
  shortName: "JQD-C",

  description:
    "Electric automated guided pallet stacker designed for pallet lifting, warehouse transport and intelligent material handling.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jqd-c.webp",
      alt: "JQD-C Automated Guided Pallet Stacker",
    },
  ],

  advantages: [
    "Automated pallet handling",
    "Electric drive and lifting system",
    "Industrial AGV stacker design",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Pallet Lifting System",
      text: "Mast and fork system designed for pallet lifting, transport and positioning.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for automated pallet movement and repetitive warehouse transport operations.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric drive and lifting functions support efficient indoor industrial operation.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Designed for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet handling",
    "Factory material transport",
    "Production line logistics",
    "Automated pallet movement",
    "Pallet lifting and positioning",
  ],
},
"jdd": {
  name: "JDD",
  shortName: "JDD",

  description:
    "Electric automated guided pallet handling vehicle designed for warehouse transport and industrial intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd.webp",
      alt: "JDD Automated Guided Vehicle",
    },
  ],

  advantages: [
    "Automated pallet handling",
    "Electric drive system",
    "Industrial AGV design",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Designed for automated pallet movement and repetitive warehouse transport operations.",
    },
    {
      icon: "mdi:pallet",
      title: "Pallet Handling",
      text: "Suitable for pallet pickup, transport and positioning in industrial environments.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient indoor material handling.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Designed for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet handling",
    "Factory material transport",
    "Production line logistics",
    "Automated material movement",
    "Industrial intralogistics",
  ],
},
"jdd10-16": {
  name: "JDD10-16",
  shortName: "JDD10-16",

  description:
    "Compact electric automated guided vehicle designed for industrial material handling, load transport and warehouse intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd10-16.webp",
      alt: "JDD10-16 Automated Guided Vehicle",
    },
  ],

  advantages: [
    "Compact AGV design",
    "Electric drive system",
    "Automated material handling",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Designed for repetitive automated transport and industrial material movement.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, production areas and intralogistics operations.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient indoor industrial use.",
    },
    {
      icon: "mdi:factory",
      title: "Industrial Design",
      text: "Compact heavy-duty construction designed for demanding material handling environments.",
    },
  ],

  applications: [
    "Warehouse material transport",
    "Factory intralogistics",
    "Production line logistics",
    "Automated material movement",
    "Industrial load handling",
  ],
},
"jdd1": {
  name: "JDD1",
  shortName: "JDD1",

  description:
    "Compact electric automated guided pallet truck designed for pallet transport, warehouse logistics and industrial material handling.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd1.webp",
      alt: "JDD1 Automated Guided Pallet Truck",
    },
  ],

  advantages: [
    "Compact AGV design",
    "Automated pallet transport",
    "Electric drive system",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:pallet",
      title: "Pallet Handling",
      text: "Designed for pallet pickup, transport and positioning in industrial environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated material movement and warehouse transport operations.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient indoor material handling.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics operations.",
    },
  ],

  applications: [
    "Warehouse pallet transport",
    "Factory material handling",
    "Production line logistics",
    "Automated material movement",
    "Industrial intralogistics",
  ],
},
"jdd2": {
  name: "JDD2",
  shortName: "JDD2",

  description:
    "Electric automated guided pallet handling vehicle designed for warehouse transport, load positioning and industrial intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd2.webp",
      alt: "JDD2 Automated Guided Pallet Handling Vehicle",
    },
  ],

  advantages: [
    "Automated pallet handling",
    "Electric drive system",
    "Compact industrial AGV design",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:pallet",
      title: "Pallet Handling",
      text: "Designed for pallet pickup, movement and positioning in warehouse and factory environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated transport and industrial material movement.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient indoor material handling.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, production areas and intralogistics operations.",
    },
  ],

  applications: [
    "Warehouse pallet handling",
    "Factory material transport",
    "Production line logistics",
    "Automated material movement",
    "Industrial intralogistics",
  ],
},
"agv": {
  name: "AGV",
  shortName: "AGV",

  description:
    "Heavy-duty automated guided vehicle designed for industrial material transport, warehouse automation and intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/agv.webp",
      alt: "Automated Guided Vehicle",
    },
  ],

  advantages: [
    "Heavy-duty automated transport",
    "Electric drive system",
    "Industrial AGV construction",
    "Designed for warehouse automation",
  ],

  features: [
    {
      icon: "mdi:robot-industrial",
      title: "Automated Transport",
      text: "Designed for repetitive automated movement of industrial materials and loads.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Automation",
      text: "Suitable for warehouse logistics, production areas and automated material flow.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient indoor industrial transport.",
    },
    {
      icon: "mdi:factory",
      title: "Industrial Applications",
      text: "Designed for demanding factory and intralogistics environments.",
    },
  ],

  applications: [
    "Warehouse material transport",
    "Factory intralogistics",
    "Production line logistics",
    "Automated material movement",
    "Industrial load transport",
  ],
},
"jdd3": {
  name: "JDD3",
  shortName: "JDD3",

  description:
    "Electric automated guided pallet handling vehicle designed for warehouse transport, pallet movement and industrial intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd3.webp",
      alt: "JDD3 Automated Guided Pallet Handling Vehicle",
    },
  ],

  advantages: [
    "Automated pallet handling",
    "Electric drive system",
    "Industrial AGV construction",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:pallet",
      title: "Pallet Handling",
      text: "Designed for pallet pickup, transport and positioning in industrial environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Transport",
      text: "Suitable for repetitive automated material movement and warehouse logistics.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient indoor material handling.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet transport",
    "Factory material handling",
    "Production line logistics",
    "Automated material movement",
    "Industrial intralogistics",
  ],
},
"jdd18b-12": {
  name: "JDD18B-12",
  shortName: "JDD18B-12",

  description:
    "Electric automated guided pallet handling vehicle designed for warehouse transport, pallet movement and industrial intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
  {
    src: "/products/agv-series/jdd18b-12.webp",
    alt: "JDD18B-12 Automated Guided Pallet Vehicle",
  },
],

  advantages: [
    "Automated pallet handling",
    "Electric drive system",
    "Industrial AGV construction",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:pallet",
      title: "Pallet Handling",
      text: "Designed for pallet pickup, transport and positioning in industrial environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Transport",
      text: "Suitable for repetitive automated material movement and warehouse logistics.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient indoor material handling.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet transport",
    "Factory material handling",
    "Production line logistics",
    "Automated material movement",
    "Industrial intralogistics",
  ],
},
"agv1": {
  name: "AGV1",
  shortName: "AGV1",

  description:
    "Compact electric automated guided pallet vehicle designed for warehouse transport, pallet handling and industrial intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/agv1.webp",
      alt: "AGV1 Automated Guided Pallet Vehicle",
    },
  ],

  advantages: [
    "Compact automated vehicle design",
    "Electric drive system",
    "Automated pallet handling",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:pallet",
      title: "Pallet Handling",
      text: "Designed for pallet pickup, transport and positioning in industrial environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Transport",
      text: "Suitable for repetitive automated warehouse and factory material movement.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient indoor material handling.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet transport",
    "Factory material handling",
    "Production line logistics",
    "Automated material movement",
    "Industrial intralogistics",
  ],
},
"jdd10-15": {
  name: "JDD10-15",
  shortName: "JDD10-15",

  description:
    "Compact electric automated guided pallet truck designed for warehouse transport, pallet handling and industrial intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd10-15.webp",
      alt: "JDD10-15 Automated Guided Pallet Truck",
    },
  ],

  advantages: [
    "Compact automated pallet truck design",
    "Electric drive system",
    "Automated pallet handling",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:pallet",
      title: "Pallet Handling",
      text: "Designed for pallet pickup, transport and positioning in warehouse and factory environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Transport",
      text: "Suitable for repetitive automated pallet movement and indoor logistics operations.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient indoor material handling.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet transport",
    "Factory material handling",
    "Production line logistics",
    "Automated material movement",
    "Industrial intralogistics",
  ],
},
"jdd10b-18": {
  name: "JDD10B-18",
  shortName: "JDD10B-18",

  description:
    "Electric automated guided pallet stacker designed for pallet transport, lifting and industrial warehouse logistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd10b-18.webp",
      alt: "JDD10B-18 Automated Guided Pallet Stacker",
    },
  ],

  advantages: [
    "Automated pallet handling",
    "Electric drive and lifting system",
    "Compact industrial construction",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Pallet Lifting",
      text: "Mast and fork system designed for pallet pickup, lifting, transport and positioning.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Designed for repetitive automated material movement in warehouse and factory environments.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered drive and lifting functions support efficient indoor operation.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, production areas and industrial intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet handling",
    "Factory material transport",
    "Production line logistics",
    "Automated pallet movement",
    "Pallet lifting and positioning",
  ],
},
"jdd14-16": {
  name: "JDD14-16",
  shortName: "JDD14-16",

  description:
    "Compact electric automated guided pallet truck designed for warehouse transport, pallet handling and industrial intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd14-16.webp",
      alt: "JDD14-16 Automated Guided Pallet Truck",
    },
  ],

  advantages: [
    "Compact AGV pallet truck design",
    "Automated pallet handling",
    "Electric drive system",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:pallet",
      title: "Pallet Handling",
      text: "Designed for pallet pickup, transport and positioning in warehouse and factory environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Transport",
      text: "Suitable for repetitive automated pallet movement and indoor logistics operations.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient indoor material handling.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet transport",
    "Factory material handling",
    "Production line logistics",
    "Automated material movement",
    "Industrial intralogistics",
  ],
},
"jdd30b-15": {
  name: "JDD30B-15",
  shortName: "JDD30B-15",

  description:
    "Heavy-duty electric automated guided pallet vehicle designed for industrial transport, pallet handling and warehouse intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd30b-15.webp",
      alt: "JDD30B-15 Automated Guided Pallet Vehicle",
    },
  ],

  advantages: [
    "Heavy-duty AGV construction",
    "Automated pallet handling",
    "Electric drive system",
    "Designed for industrial intralogistics",
  ],

  features: [
    {
      icon: "mdi:pallet",
      title: "Pallet Handling",
      text: "Designed for pallet pickup, transport and positioning in industrial environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Transport",
      text: "Suitable for repetitive automated load movement and warehouse logistics.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient indoor material handling.",
    },
    {
      icon: "mdi:factory",
      title: "Industrial Applications",
      text: "Designed for factories, warehouses and demanding intralogistics operations.",
    },
  ],

  applications: [
    "Warehouse pallet transport",
    "Factory material handling",
    "Production line logistics",
    "Automated material movement",
    "Industrial intralogistics",
  ],
},
"jdd15-45": {
  name: "JDD15-45",
  shortName: "JDD15-45",

  description:
    "Electric automated guided vehicle designed for industrial material handling, warehouse transport and intralogistics applications.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd15-45.webp",
      alt: "JDD15-45 Automated Guided Vehicle",
    },
  ],

  advantages: [
    "Automated material handling",
    "Electric drive system",
    "Industrial AGV construction",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Designed for repetitive automated movement of materials in warehouse and factory environments.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, production areas and industrial intralogistics operations.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient indoor material transport.",
    },
    {
      icon: "mdi:factory",
      title: "Industrial Design",
      text: "Built for demanding factory and material handling applications.",
    },
  ],

  applications: [
    "Warehouse material transport",
    "Factory intralogistics",
    "Production line logistics",
    "Automated material movement",
    "Industrial load handling",
  ],
},
"jdd15j-14": {
  name: "JDD15J-14",
  shortName: "JDD15J-14",

  description:
    "Compact electric automated guided pallet truck designed for pallet transport, warehouse logistics and industrial material handling.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd15j-14.webp",
      alt: "JDD15J-14 Automated Guided Pallet Truck",
    },
  ],

  advantages: [
    "Compact automated pallet truck design",
    "Electric drive system",
    "Automated pallet handling",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:pallet",
      title: "Pallet Handling",
      text: "Designed for pallet pickup, transport and positioning in warehouse and factory environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Transport",
      text: "Suitable for repetitive automated pallet movement and indoor logistics operations.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient indoor material handling.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet transport",
    "Factory material handling",
    "Production line logistics",
    "Automated material movement",
    "Industrial intralogistics",
  ],
},
"jdd20-16": {
  name: "JDD20-16",
  shortName: "JDD20-16",

  description:
    "Heavy-duty electric automated guided pallet transporter designed for industrial pallet movement, warehouse logistics and intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd20-16.webp",
      alt: "JDD20-16 Automated Guided Pallet Transporter",
    },
  ],

  advantages: [
    "Heavy-duty pallet transport",
    "Automated material handling",
    "Electric drive system",
    "Designed for industrial intralogistics",
  ],

  features: [
    {
      icon: "mdi:pallet",
      title: "Pallet Transport",
      text: "Designed for transporting and positioning palletized loads in industrial environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated material movement and warehouse logistics operations.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient indoor material transport.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet transport",
    "Factory material handling",
    "Production line logistics",
    "Automated pallet movement",
    "Industrial intralogistics",
  ],
},
"jdd15-46": {
  name: "JDD15-46",
  shortName: "JDD15-46",

  description:
    "Electric automated guided pallet stacker designed for pallet lifting, warehouse transport and industrial intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd15-46.webp",
      alt: "JDD15-46 Automated Guided Pallet Stacker",
    },
  ],

  advantages: [
    "Automated pallet handling",
    "Electric drive and lifting system",
    "Heavy-duty mast construction",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Pallet Lifting",
      text: "Mast and fork system designed for pallet lifting, transport and positioning.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated pallet movement and warehouse logistics.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered drive and lifting functions support efficient indoor operation.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet handling",
    "Factory material transport",
    "Production line logistics",
    "Automated pallet movement",
    "Pallet lifting and positioning",
  ],
},
"jdd30-28": {
  name: "JDD30-28",
  shortName: "JDD30-28",

  description:
    "Heavy-duty electric automated guided pallet stacker designed for industrial pallet handling, warehouse transport and intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd30-28.webp",
      alt: "JDD30-28 Automated Guided Pallet Stacker",
    },
  ],

  advantages: [
    "Heavy-duty automated pallet handling",
    "Electric drive and lifting system",
    "Industrial mast construction",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Pallet Lifting",
      text: "Mast and fork system designed for pallet lifting, transport and positioning.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated pallet movement and industrial logistics operations.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered drive and lifting functions support efficient indoor operation.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet handling",
    "Factory material transport",
    "Production line logistics",
    "Automated pallet movement",
    "Industrial intralogistics",
  ],
},
"jdd30b-16": {
  name: "JDD30B-16",
  shortName: "JDD30B-16",

  description:
    "Heavy-duty electric automated guided pallet stacker designed for industrial pallet handling, warehouse transport and intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd30b-16.webp",
      alt: "JDD30B-16 Automated Guided Pallet Stacker",
    },
  ],

  advantages: [
    "Heavy-duty automated pallet handling",
    "Electric drive and lifting system",
    "Industrial mast construction",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Pallet Lifting",
      text: "Mast and fork system designed for pallet lifting, transport and positioning.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated pallet movement and industrial logistics operations.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered drive and lifting functions support efficient indoor operation.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet handling",
    "Factory material transport",
    "Production line logistics",
    "Automated pallet movement",
    "Industrial intralogistics",
  ],
},
"jqd30-60": {
  name: "JQD30-60",
  shortName: "JQD30-60",

  description:
    "Heavy-duty electric automated guided vehicle designed for industrial material handling, warehouse transport and intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jqd30-60.webp",
      alt: "JQD30-60 Automated Guided Vehicle",
    },
  ],

  advantages: [
    "Heavy-duty automated material handling",
    "Electric drive system",
    "Industrial AGV construction",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Designed for repetitive automated transport and industrial material movement.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, factories and intralogistics operations.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient indoor industrial transport.",
    },
    {
      icon: "mdi:factory",
      title: "Industrial Design",
      text: "Built for demanding material handling and factory environments.",
    },
  ],

  applications: [
    "Warehouse material transport",
    "Factory intralogistics",
    "Production line logistics",
    "Automated material movement",
    "Industrial load handling",
  ],
},
"jdd13b-05": {
  name: "JDD13B-05",
  shortName: "JDD13B-05",

  description:
    "Compact electric automated guided pallet stacker designed for pallet handling, warehouse transport and industrial intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd13b-05.webp",
      alt: "JDD13B-05 Automated Guided Pallet Stacker",
    },
  ],

  advantages: [
    "Automated pallet handling",
    "Electric drive and lifting system",
    "Compact industrial construction",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Pallet Handling",
      text: "Fork and mast system designed for pallet pickup, transport and positioning.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated material movement in warehouse and factory environments.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered drive and lifting functions support efficient indoor operation.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, production areas and industrial intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet handling",
    "Factory material transport",
    "Production line logistics",
    "Automated pallet movement",
    "Industrial intralogistics",
  ],
},
"jdd13b-23": {
  name: "JDD13B-23",
  shortName: "JDD13B-23",

  description:
    "Compact electric automated guided pallet stacker designed for pallet handling, warehouse transport and industrial intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd13b-23.webp",
      alt: "JDD13B-23 Automated Guided Pallet Stacker",
    },
  ],

  advantages: [
    "Automated pallet handling",
    "Electric drive and lifting system",
    "Compact industrial construction",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Pallet Handling",
      text: "Fork and mast system designed for pallet pickup, transport and positioning.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated material movement in warehouse and factory environments.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered drive and lifting functions support efficient indoor operation.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, production areas and industrial intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet handling",
    "Factory material transport",
    "Production line logistics",
    "Automated pallet movement",
    "Industrial intralogistics",
  ],
},
"jdd20-30": {
  name: "JDD20-30",
  shortName: "JDD20-30",

  description:
    "Electric automated guided pallet stacker designed for pallet handling, warehouse transport and industrial intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd20-30.webp",
      alt: "JDD20-30 Automated Guided Pallet Stacker",
    },
  ],

  advantages: [
    "Automated pallet handling",
    "Electric drive and lifting system",
    "Industrial mast construction",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Pallet Handling",
      text: "Fork and mast system designed for pallet pickup, transport and positioning.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated material movement in warehouse and factory environments.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered drive and lifting functions support efficient indoor operation.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, production areas and industrial intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet handling",
    "Factory material transport",
    "Production line logistics",
    "Automated pallet movement",
    "Industrial intralogistics",
  ],
},
"jdd03b20": {
  name: "JDD03B20",
  shortName: "JDD03B20",

  description:
    "Heavy-duty electric automated guided pallet transporter designed for industrial pallet movement, warehouse logistics and intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd03b20.webp",
      alt: "JDD03B20 Automated Guided Pallet Transporter",
    },
  ],

  advantages: [
    "Heavy-duty pallet transport",
    "Automated material handling",
    "Electric drive system",
    "Designed for industrial intralogistics",
  ],

  features: [
    {
      icon: "mdi:pallet",
      title: "Pallet Transport",
      text: "Designed for pallet pickup, transport and positioning in industrial environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated pallet movement and warehouse logistics operations.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient indoor material transport.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet transport",
    "Factory material handling",
    "Production line logistics",
    "Automated pallet movement",
    "Industrial intralogistics",
  ],
},
"jdd03b-30": {
  name: "JDD03B-30",
  shortName: "JDD03B-30",

  description:
    "Heavy-duty electric automated guided pallet transporter designed for industrial load handling, warehouse logistics and intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd03b-30.webp",
      alt: "JDD03B-30 Automated Guided Pallet Transporter",
    },
  ],

  advantages: [
    "Heavy-duty load transport",
    "Automated material handling",
    "Electric drive system",
    "Designed for industrial intralogistics",
  ],

  features: [
    {
      icon: "mdi:pallet",
      title: "Heavy-Duty Transport",
      text: "Designed for industrial pallet and material transport in demanding working environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated load movement and warehouse logistics.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient indoor industrial transport.",
    },
    {
      icon: "mdi:warehouse",
      title: "Industrial Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Heavy-duty pallet transport",
    "Factory material handling",
    "Production line logistics",
    "Automated load movement",
    "Industrial intralogistics",
  ],
},
"jdd04b-12": {
  name: "JDD04B-12",
  shortName: "JDD04B-12",

  description:
    "Electric automated guided pallet stacker designed for pallet lifting, material transport and warehouse intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd04b-12.webp",
      alt: "JDD04B-12 Automated Guided Pallet Stacker",
    },
  ],

  advantages: [
    "Automated pallet handling",
    "Electric drive and lifting system",
    "Compact industrial construction",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Pallet Lifting",
      text: "Mast and fork system designed for pallet lifting, transport and positioning.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated pallet movement and warehouse logistics operations.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered drive and lifting functions support efficient indoor operation.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet handling",
    "Factory material transport",
    "Production line logistics",
    "Automated pallet movement",
    "Pallet lifting and positioning",
  ],
},
"jdd15-12": {
  name: "JDD15-12",
  shortName: "JDD15-12",

  description:
    "Electric automated guided pallet handling vehicle designed for industrial transport, load positioning and warehouse intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd15-12.webp",
      alt: "JDD15-12 Automated Guided Pallet Handling Vehicle",
    },
  ],

  advantages: [
    "Automated material handling",
    "Electric drive system",
    "Compact industrial construction",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Designed for automated transport and positioning of industrial loads.",
    },
    {
      icon: "mdi:forklift",
      title: "Load Positioning",
      text: "Integrated lifting and positioning mechanism supports industrial load handling operations.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient indoor material transport.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse material handling",
    "Factory material transport",
    "Production line logistics",
    "Automated load positioning",
    "Industrial intralogistics",
  ],
},
"jdd30b-161": {
  name: "JDD30-161",
  shortName: "JDD30-161",

  description:
    "Heavy-duty electric automated guided load handling vehicle designed for industrial transport, positioning and warehouse intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd30b-161.webp",
      alt: "JDD30-161 Automated Guided Load Handling Vehicle",
    },
  ],

  advantages: [
    "Heavy-duty automated load handling",
    "Electric drive system",
    "Integrated load positioning mechanism",
    "Suitable for industrial intralogistics",
  ],

  features: [
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Designed for automated transport and positioning of industrial loads.",
    },
    {
      icon: "mdi:forklift",
      title: "Load Positioning",
      text: "Integrated load handling mechanism supports precise movement of heavy loads.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient and stable indoor transport.",
    },
    {
      icon: "mdi:warehouse",
      title: "Industrial Applications",
      text: "Suitable for factories, warehouses and automated intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse material handling",
    "Factory load transport",
    "Automated load positioning",
    "Production line logistics",
    "Industrial intralogistics",
  ],
},
"jbd20": {
  name: "JBD20",
  shortName: "JBD20",

  description:
    "Compact electric automated guided pallet truck designed for pallet transport, warehouse logistics and industrial material handling.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jbd20.webp",
      alt: "JBD20 Automated Guided Pallet Truck",
    },
  ],

  advantages: [
    "Automated pallet transport",
    "Compact industrial design",
    "Electric drive system",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:pallet",
      title: "Pallet Transport",
      text: "Designed for pallet pickup, transport and positioning in industrial environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated pallet movement and warehouse logistics.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient indoor material transport.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, factories and production logistics environments.",
    },
  ],

  applications: [
    "Warehouse pallet transport",
    "Factory material handling",
    "Production line logistics",
    "Automated pallet movement",
    "Industrial intralogistics",
  ],
},
"jdd15j-22": {
  name: "JDD15J-22",
  shortName: "JDD15J-22",

  description:
    "Compact electric automated guided pallet truck designed for pallet transport, warehouse logistics and industrial material handling.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd15j-22.webp",
      alt: "JDD15J-22 Automated Guided Pallet Truck",
    },
  ],

  advantages: [
    "Automated pallet transport",
    "Compact industrial design",
    "Electric drive system",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:pallet",
      title: "Pallet Transport",
      text: "Designed for pallet pickup, transport and positioning in industrial environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated pallet movement and warehouse logistics.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient indoor material transport.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet transport",
    "Factory material handling",
    "Production line logistics",
    "Automated pallet movement",
    "Industrial intralogistics",
  ],
},
"jdd02-25": {
  name: "JDD02-25",
  shortName: "JDD02-25",

  description:
    "Electric automated guided load handling vehicle designed for industrial transport, load positioning and warehouse intralogistics.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd02-25.webp",
      alt: "JDD02-25 Automated Guided Load Handling Vehicle",
    },
  ],

  advantages: [
    "Automated load handling",
    "Electric drive and lifting system",
    "Specialized load attachment",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Load Handling",
      text: "Integrated handling attachment designed for load pickup, transport and positioning.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated material movement in industrial environments.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered drive and handling functions support efficient indoor operation.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse material handling",
    "Factory load transport",
    "Production line logistics",
    "Automated load positioning",
    "Industrial intralogistics",
  ],
},
"jdd20b-16": {
  name: "JDD20B-16",
  shortName: "JDD20B-16",

  description:
    "Heavy-duty electric automated guided pallet truck designed for pallet transport, warehouse logistics and industrial material handling.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd20b-16.webp",
      alt: "JDD20B-16 Automated Guided Pallet Truck",
    },
  ],

  advantages: [
    "Automated pallet transport",
    "Heavy-duty industrial design",
    "Electric drive system",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:pallet",
      title: "Pallet Transport",
      text: "Designed for pallet pickup, transport and positioning in industrial environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated pallet movement and industrial logistics.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient and reliable indoor material transport.",
    },
    {
      icon: "mdi:warehouse",
      title: "Industrial Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet transport",
    "Factory material handling",
    "Production line logistics",
    "Automated pallet movement",
    "Industrial intralogistics",
  ],
},
"jdd10-35": {
  name: "JDD10-35",
  shortName: "JDD10-35",

  description:
    "Electric automated guided stacker designed for pallet lifting, stacking, warehouse logistics and industrial material handling.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd10-35.webp",
      alt: "JDD10-35 Automated Guided Stacker",
    },
  ],

  advantages: [
    "Automated pallet lifting and stacking",
    "High mast lifting design",
    "Electric drive system",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Pallet Lifting",
      text: "Designed for pallet lifting, stacking and positioning in industrial environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated pallet movement and warehouse logistics.",
    },
    {
      icon: "mdi:arrow-up-bold",
      title: "High Lift Capability",
      text: "Equipped with a vertical mast system for lifting pallets to elevated storage positions.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet stacking",
    "Factory material handling",
    "Production line logistics",
    "Automated pallet lifting",
    "Industrial intralogistics",
  ],
},
"jbd26": {
  name: "JBD26",
  shortName: "JBD26",

  description:
    "Compact electric automated guided pallet truck designed for pallet transport, warehouse logistics and industrial material handling.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jbd26.webp",
      alt: "JBD26 Automated Guided Pallet Truck",
    },
  ],

  advantages: [
    "Automated pallet transport",
    "Compact industrial design",
    "Electric drive system",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:pallet",
      title: "Pallet Transport",
      text: "Designed for pallet pickup, transport and positioning in industrial environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated pallet movement and warehouse logistics.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient indoor material transport.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet transport",
    "Factory material handling",
    "Production line logistics",
    "Automated pallet movement",
    "Industrial intralogistics",
  ],
},
"jdd20-15": {
  name: "JDD20-15",
  shortName: "JDD20-15",

  description:
    "Electric automated guided stacker designed for pallet lifting, stacking, warehouse logistics and industrial material handling.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd20-15.webp",
      alt: "JDD20-15 Automated Guided Stacker",
    },
  ],

  advantages: [
    "Automated pallet lifting and stacking",
    "Heavy-duty industrial design",
    "Electric drive system",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Pallet Lifting",
      text: "Designed for pallet lifting, stacking and positioning in industrial environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated pallet movement and warehouse logistics.",
    },
    {
      icon: "mdi:arrow-up-bold",
      title: "High Lift Capability",
      text: "Equipped with a vertical mast system for lifting pallets to elevated storage positions.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet stacking",
    "Factory material handling",
    "Production line logistics",
    "Automated pallet lifting",
    "Industrial intralogistics",
  ],
},
"jdd20-13": {
  name: "JDD20-13",
  shortName: "JDD20-13",

  description:
    "Electric automated guided stacker designed for pallet lifting, positioning, warehouse logistics and industrial material handling.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd20-13.webp",
      alt: "JDD20-13 Automated Guided Stacker",
    },
  ],

  advantages: [
    "Automated pallet lifting and positioning",
    "Heavy-duty industrial structure",
    "Electric drive system",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Pallet Handling",
      text: "Designed for pallet lifting, positioning and transport in industrial environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated pallet movement and warehouse logistics.",
    },
    {
      icon: "mdi:battery-charging",
      title: "Electric Operation",
      text: "Electric-powered operation supports efficient and reliable indoor material transport.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet handling",
    "Factory material transport",
    "Production line logistics",
    "Automated pallet positioning",
    "Industrial intralogistics",
  ],
},
"jdd10-30": {
  name: "JDD10-30",
  shortName: "JDD10-30",

  description:
    "Electric automated guided stacker designed for pallet lifting, stacking, warehouse logistics and industrial material handling.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd10-30.webp",
      alt: "JDD10-30 Automated Guided Stacker",
    },
  ],

  advantages: [
    "Automated pallet lifting and stacking",
    "Compact industrial design",
    "Electric drive system",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Pallet Lifting",
      text: "Designed for pallet lifting, stacking and positioning in industrial environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated pallet movement and warehouse logistics.",
    },
    {
      icon: "mdi:arrow-up-bold",
      title: "High Lift Capability",
      text: "Equipped with a vertical mast system for lifting pallets to elevated storage positions.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet stacking",
    "Factory material handling",
    "Production line logistics",
    "Automated pallet lifting",
    "Industrial intralogistics",
  ],
},
"jdd20-301": {
  name: "JDD20-301",
  shortName: "JDD20-301",

  description:
    "Electric automated guided stacker designed for pallet lifting, stacking, warehouse logistics and industrial material handling.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jdd20-301.webp",
      alt: "JDD20-301 Automated Guided Stacker",
    },
  ],

  advantages: [
    "Automated pallet lifting and stacking",
    "Heavy-duty industrial design",
    "Electric drive system",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Pallet Lifting",
      text: "Designed for pallet lifting, stacking and positioning in industrial environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated pallet movement and warehouse logistics.",
    },
    {
      icon: "mdi:arrow-up-bold",
      title: "High Lift Capability",
      text: "Equipped with a vertical mast system for lifting pallets to elevated storage positions.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet stacking",
    "Factory material handling",
    "Production line logistics",
    "Automated pallet lifting",
    "Industrial intralogistics",
  ],
},
"jbd03j": {
  name: "JBD03J",
  shortName: "JBD03J",

  description:
    "Compact electric automated guided pallet truck designed for pallet transport, positioning and industrial material handling in narrow warehouse environments.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jbd03j.webp",
      alt: "JBD03J Automated Guided Pallet Truck",
    },
  ],

  advantages: [
    "Compact automated pallet transport",
    "Slim industrial design",
    "Electric drive system",
    "Designed for narrow warehouse spaces",
  ],

  features: [
    {
      icon: "mdi:pallet",
      title: "Pallet Transport",
      text: "Designed for pallet pickup, transport and positioning in industrial environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated pallet movement and warehouse logistics.",
    },
    {
      icon: "mdi:arrow-collapse-horizontal",
      title: "Compact Design",
      text: "Compact structure supports material handling in narrow aisles and limited working spaces.",
    },
    {
      icon: "mdi:warehouse",
      title: "Warehouse Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet transport",
    "Narrow aisle material handling",
    "Production line logistics",
    "Automated pallet movement",
    "Industrial intralogistics",
  ],
},
"jqd30-30": {
  name: "JQD30-30",
  shortName: "JQD30-30",

  description:
    "Heavy-duty electric automated guided stacker designed for pallet lifting, stacking, positioning and industrial material handling.",

  loadCapacity: "Model Specific",
  driveType: "Electric / AGV",

  gallery: [
    {
      src: "/products/agv-series/jqd30-30.webp",
      alt: "JQD30-30 Automated Guided Stacker",
    },
  ],

  advantages: [
    "Heavy-duty pallet lifting and stacking",
    "Automated industrial material handling",
    "Electric drive system",
    "Designed for warehouse intralogistics",
  ],

  features: [
    {
      icon: "mdi:forklift",
      title: "Heavy-Duty Pallet Handling",
      text: "Designed for pallet lifting, stacking and positioning in demanding industrial environments.",
    },
    {
      icon: "mdi:robot-industrial",
      title: "Automated Material Handling",
      text: "Suitable for repetitive automated pallet movement and industrial logistics operations.",
    },
    {
      icon: "mdi:arrow-up-bold",
      title: "Stacking Capability",
      text: "Equipped with a vertical mast system for lifting and stacking pallets in warehouse operations.",
    },
    {
      icon: "mdi:warehouse",
      title: "Industrial Applications",
      text: "Suitable for warehouses, factories, production areas and intralogistics systems.",
    },
  ],

  applications: [
    "Warehouse pallet stacking",
    "Factory material handling",
    "Production line logistics",
    "Automated pallet positioning",
    "Industrial intralogistics",
  ],
},
"jcd": {
  name: "JCD Electric Stair-Climbing Machine",
  shortName: "JCD",

  description:
    "Electric stair-climbing machine available in 300KG and 400KG load capacities, designed for safe and efficient material transport on stairs.",

  loadCapacity: "300KG / 400KG",
  driveType: "Electric",

  options: {
    defaultCapacity: "300KG",
    capacities: [
      {
        value: "300KG",
        label: "JCD-300",
        description: "JCD-300 model",
        tooltip:
          "Load Capacity: 300KG | Motor: 500W | Battery: 48V12Ah | Working Time: 4–6 Hours | Platform: 40×30cm",
      },
      {
        value: "400KG",
        label: "JCD-400",
        description: "JCD-400 model",
        tooltip:
          "Load Capacity: 400KG | Motor: 500W | Battery: 60V13Ah | Working Time: 4–6 Hours | Platform: 40×30cm",
      },
    ],
  },
  aboutItems: [
  {
    title: "300KG / 400KG Load Capacity",
    text: "Available as JCD-300 with 300KG capacity and JCD-400 with 400KG capacity.",
  },
  {
    title: "500W Electric Motor",
    text: "Both models use a reliable 500W electric motor for stair-climbing operations.",
  },
  {
    title: "4–6 Hours Working Time",
    text: "Designed for extended material handling and delivery operations.",
  },
  {
    title: "Compact Loading Platform",
    text: "40×30cm platform suitable for boxes, equipment and commercial goods.",
  },
],
specifications: [
  { label: "Models", value: "JCD-300 / JCD-400" },
  { label: "Motor Power", value: "500W / 500W" },
  { label: "Battery", value: "48V12Ah / 60V13Ah" },
  { label: "Working Time", value: "4–6 hours" },
  { label: "Load Capacity", value: "300KG / 400KG" },
  { label: "Packing Size", value: "110×68×40cm / 112×61×53cm" },
  { label: "G.W / N.W", value: "65KG / 52KG" },
  { label: "Platform Size", value: "40×30cm" },
  { label: "Speed", value: "4–7m/min" },
],
  gallery: [
    {
      src: "/products/stair-climbing-machines/jcd.webp",
      alt: "JCD Electric Stair-Climbing Machine",
    },
  ],

  advantages: [
    "300KG and 400KG models available",
    "500W electric motor",
    "4–6 hours working time",
    "Compact 40×30cm loading platform",
  ],

  features: [
    {
      icon: "mdi:engine",
      title: "500W Motor",
      text: "Both JCD-300 and JCD-400 use a 500W electric motor.",
    },
    {
      icon: "mdi:battery",
      title: "Battery Options",
      text: "JCD-300 uses a 48V12Ah battery while JCD-400 uses a 60V13Ah battery.",
    },
    {
      icon: "mdi:weight-kilogram",
      title: "300–400KG Capacity",
      text: "Available with 300KG or 400KG maximum load capacity.",
    },
    {
      icon: "mdi:speedometer",
      title: "4–7 m/min",
      text: "Designed for controlled stair climbing at a speed of 4–7 meters per minute.",
    },
  ],

  applications: [
    "Stairway material transport",
    "Warehouse handling",
    "Commercial deliveries",
    "Equipment moving",
    "Building logistics",
  ],
},

"jce": {
  name: "JCE Electric Stair-Climbing Machine",
  shortName: "JCE",

  description:
    "Heavy-duty electric stair-climbing machine with a 250KG load capacity, 850W motor and tracked transport system.",

  loadCapacity: "250KG",
  driveType: "Electric / Tracked",

  options: {
    defaultCapacity: "250KG",
    capacities: [
      {
        value: "250KG",
        label: "JCE-250",
        description: "JCE-250 model",
        tooltip:
          "Load Capacity: 250KG | Motor: 850W | Battery: 48V16Ah | Working Time: 4–5 Hours | Platform: 53×40cm",
      },
    ],
  },
  aboutItems: [
  {
    title: "250KG Load Capacity",
    text: "Designed to transport loads up to 250KG.",
  },
  {
    title: "850W Motor",
    text: "Powerful electric drive for reliable stair-climbing performance.",
  },
  {
    title: "48V16Ah Battery",
    text: "Provides approximately 4–5 hours of working time.",
  },
  {
    title: "Tracked Stair-Climbing System",
    text: "Provides stable traction while moving loads on stairs.",
  },
],
  specifications: [
  { label: "Model", value: "JCE-250" },
  { label: "Motor Power", value: "850W" },
  { label: "Battery", value: "48V16Ah" },
  { label: "Working Time", value: "4–5 hours" },
  { label: "Load Capacity", value: "250KG" },
  { label: "Packing Size", value: "92×65×55cm" },
  { label: "G.W / N.W", value: "85KG / 60KG" },
  { label: "Platform Size", value: "53×40cm" },
  { label: "Speed", value: "4–7m/min" },
],
  gallery: [
    {
      src: "/products/stair-climbing-machines/jce.webp",
      alt: "JCE-250 Electric Stair-Climbing Machine",
    },
  ],

  advantages: [
    "250KG load capacity",
    "Powerful 850W motor",
    "48V16Ah battery",
    "Tracked stair-climbing system",
  ],

  features: [
    {
      icon: "mdi:engine",
      title: "850W Motor",
      text: "Powerful 850W electric motor provides reliable stair-climbing performance.",
    },
    {
      icon: "mdi:battery",
      title: "48V16Ah Battery",
      text: "Equipped with a 48V16Ah battery for approximately 4–5 hours of operation.",
    },
    {
      icon: "mdi:weight-kilogram",
      title: "250KG Capacity",
      text: "Designed to transport loads up to 250KG.",
    },
    {
      icon: "mdi:speedometer",
      title: "4–7 m/min",
      text: "Operating stair-climbing speed of approximately 4–7 meters per minute.",
    },
  ],

  applications: [
    "Heavy equipment transport",
    "Stairway logistics",
    "Warehouse handling",
    "Commercial deliveries",
    "Building material transport",
  ],
},

"jca": {
  name: "JCA Electric Stair-Climbing Machine",
  shortName: "JCA",

  description:
    "High-capacity electric stair-climbing machine available in 400KG and 500KG versions with a powerful 1500W motor and hydraulic support rod.",

  loadCapacity: "400KG / 500KG",
  driveType: "Electric",

  options: {
    defaultCapacity: "400KG",
    capacities: [
      {
        value: "400KG",
        label: "JCA-400",
        description: "JCA-400 model",
        tooltip:
          "Load Capacity: 400KG | Motor: 1500W | Battery: 48V12Ah | Working Time: 4–5 Hours | Platform: 74×60cm",
      },
      {
        value: "500KG",
        label: "JCA-500",
        description: "JCA-500 model",
        tooltip:
          "Load Capacity: 500KG | Motor: 1500W | Battery: 60V13Ah | Working Time: 4–5 Hours | Platform: 74×60cm",
      },
    ],
  },
  aboutItems: [
  {
    title: "400KG / 500KG Capacity",
    text: "Available as JCA-400 and JCA-500.",
  },
  {
    title: "1500W Motor",
    text: "High-power motor designed for heavy-load stair transportation.",
  },
  {
    title: "Hydraulic Support Rod",
    text: "Improves stability and loading support.",
  },
  {
    title: "Large 74×60cm Platform",
    text: "Suitable for larger cargo and industrial equipment.",
  },
],
  specifications: [
  { label: "Models", value: "JCA-400 / JCA-500" },
  { label: "Motor Power", value: "1500W" },
  { label: "Battery", value: "48V12Ah / 60V13Ah" },
  { label: "Working Time", value: "4–5 hours" },
  { label: "Load Capacity", value: "400KG / 500KG" },
  { label: "Packing Size", value: "110×65×52cm" },
  { label: "G.W / N.W", value: "88KG / 75KG" },
  { label: "Configuration", value: "Hydraulic support rod" },
  { label: "Platform Size", value: "74×60cm" },
  { label: "Speed", value: "4–7m/min" },
],
  gallery: [
    {
      src: "/products/stair-climbing-machines/jca.webp",
      alt: "JCA Electric Stair-Climbing Machine",
    },
  ],

  advantages: [
    "Up to 500KG load capacity",
    "Powerful 1500W motor",
    "Hydraulic support rod",
    "Large 74×60cm loading platform",
  ],

  features: [
    {
      icon: "mdi:engine",
      title: "1500W Motor",
      text: "Both JCA-400 and JCA-500 are equipped with a powerful 1500W motor.",
    },
    {
      icon: "mdi:hydraulic-oil-level",
      title: "Hydraulic Support",
      text: "Equipped with a hydraulic support rod for improved loading stability.",
    },
    {
      icon: "mdi:weight-kilogram",
      title: "400–500KG Capacity",
      text: "Choose between 400KG and 500KG load capacity versions.",
    },
    {
      icon: "mdi:speedometer",
      title: "4–7 m/min",
      text: "Controlled stair-climbing speed of approximately 4–7 meters per minute.",
    },
  ],

  applications: [
    "Heavy cargo transport",
    "Industrial equipment moving",
    "Stairway logistics",
    "Warehouse handling",
    "Commercial deliveries",
  ],
},

"jcs": {
  name: "JCS Electric Stair-Climbing Machine",
  shortName: "JCS",

  description:
    "Compact electric stair-climbing machine available in 300KG and 400KG versions for professional cargo and equipment transport.",

  loadCapacity: "300KG / 400KG",
  driveType: "Electric",

  options: {
    defaultCapacity: "300KG",
    capacities: [
      {
        value: "300KG",
        label: "JCS-300",
        description: "JCS-300 model",
        tooltip:
          "Load Capacity: 300KG | Motor: 850W | Battery: 48V12Ah | Working Time: 4–6 Hours | Platform: 40×30cm",
      },
      {
        value: "400KG",
        label: "JCS-400",
        description: "JCS-400 model",
        tooltip:
          "Load Capacity: 400KG | Motor: 1000W | Battery: 60V13Ah | Working Time: 4–6 Hours | Platform: 40×30cm",
      },
    ],
  },
  aboutItems: [
  {
    title: "300KG / 400KG Capacity",
    text: "Available in two load capacity configurations.",
  },
  {
    title: "850W / 1000W Motor",
    text: "Motor power depends on the selected model.",
  },
  {
    title: "4–6 Hours Working Time",
    text: "Suitable for extended daily handling operations.",
  },
  {
    title: "Compact 40×30cm Platform",
    text: "Designed for convenient cargo and equipment transport.",
  },
],
  specifications: [
  { label: "Models", value: "JCS-300 / JCS-400" },
  { label: "Motor Power", value: "850W / 1000W" },
  { label: "Battery", value: "48V12Ah / 60V13Ah" },
  { label: "Working Time", value: "4–6 hours" },
  { label: "Load Capacity", value: "300KG / 400KG" },
  { label: "Packing Size", value: "110×60×40cm" },
  { label: "G.W / N.W", value: "60KG / 52KG" },
  { label: "Platform Size", value: "40×30cm" },
  { label: "Speed", value: "4–7m/min" },
],
  gallery: [
    {
      src: "/products/stair-climbing-machines/jcs.webp",
      alt: "JCS Electric Stair-Climbing Machine",
    },
  ],

  advantages: [
    "300KG and 400KG versions",
    "850W or 1000W motor",
    "4–6 hours working time",
    "Compact 40×30cm platform",
  ],

  features: [
    {
      icon: "mdi:engine",
      title: "Powerful Electric Drive",
      text: "JCS-300 uses an 850W motor while JCS-400 uses a 1000W motor.",
    },
    {
      icon: "mdi:battery",
      title: "Long Working Time",
      text: "Designed for approximately 4–6 hours of operation.",
    },
    {
      icon: "mdi:weight-kilogram",
      title: "300–400KG Capacity",
      text: "Available with 300KG or 400KG maximum load capacity.",
    },
    {
      icon: "mdi:speedometer",
      title: "4–7 m/min",
      text: "Provides controlled stair-climbing movement at 4–7 meters per minute.",
    },
  ],

  applications: [
    "Cargo transport",
    "Indoor deliveries",
    "Warehouse logistics",
    "Building transport",
    "Equipment moving",
  ],
},

"jcb": {
  name: "JCB Electric Platform Transport Cart",
  shortName: "JCB",

  description:
    "Electric platform transport cart with a 500KG maximum load capacity, 250W gearless motor and detachable lithium-ion battery.",

  loadCapacity: "500KG",
  driveType: "Electric",

  options: {
    defaultCapacity: "500KG",
    capacities: [
      {
        value: "500KG",
        label: "JCB 90×60",
        description: "500KG electric platform transport cart",
        tooltip:
          "Load Capacity: 500KG | Motor: Gearless 250W | Battery: 36V8Ah | Speed: 0–5 km/h | Range: up to 30km",
      },
    ],
  },

  aboutItems: [
    {
      title: "500KG Load Capacity",
      text: "Designed for transporting loads up to 500KG in warehouses, factories and commercial environments.",
    },
    {
      title: "250W Gearless Motor",
      text: "Uses an efficient 250W gearless electric motor for smooth and reliable platform transport.",
    },
    {
      title: "Up to 30KM Driving Range",
      text: "Provides a theoretical driving range of up to 30 kilometers depending on the transported load.",
    },
    {
      title: "Detachable Lithium Battery",
      text: "Equipped with a removable 36V8Ah lithium-ion battery for convenient charging and replacement.",
    },
    {
      title: "Dual Braking System",
      text: "Electronic point braking is combined with a physical brake for safer operation.",
    },
  ],

  specifications: [
    { label: "Model", value: "JCB 90×60" },
    { label: "Actual Dimensions", value: "90×60×3cm" },
    { label: "Motor Power", value: "Gearless 250W" },
    { label: "Maximum Load Capacity", value: "500KG" },
    { label: "Speed", value: "0–5 km/h" },
    { label: "Charger", value: "42V 2A" },
    { label: "Charging Duration", value: "4–5 hours" },
    { label: "Driving Range", value: "0–30 km theoretical range" },
    {
      label: "Battery Type",
      value: "Detachable ternary lithium-ion battery",
    },
    { label: "Battery Power", value: "36V8Ah" },
    {
      label: "Tire Size",
      value: "6.5-inch aluminum alloy wheel hub with solid rubber tires",
    },
    {
      label: "Brake Type",
      value: "Electronic point brake + physical brake",
    },
    { label: "Handrail Height", value: "100cm" },
    { label: "Empty Weight", value: "30KG" },
    { label: "Platform Ground Clearance", value: "22cm" },
    { label: "Battery Box Ground Clearance", value: "9cm" },
    { label: "Dimensions Within Fence", value: "86×56cm" },
    { label: "Net Loading Platform Size", value: "81×60cm" },
    { label: "Cart Board to Handrail Height", value: "78cm" },
    { label: "Cart Board Thickness", value: "3cm" },
    { label: "Fence Height", value: "7cm" },
    { label: "Baffle Dimensions", value: "50×14cm" },
  ],

  gallery: [
    {
      src: "/products/stair-climbing-machines/jcb.webp",
      alt: "JCB Electric Platform Transport Cart",
    },
  ],

  advantages: [
    "500KG maximum load capacity",
    "Up to 30km theoretical driving range",
    "Detachable lithium-ion battery",
    "Electronic and physical braking system",
  ],

  features: [
    {
      icon: "mdi:engine",
      title: "250W Gearless Motor",
      text: "Equipped with an efficient 250W gearless electric motor.",
    },
    {
      icon: "mdi:battery",
      title: "36V8Ah Lithium Battery",
      text: "Detachable lithium-ion battery with approximately 4–5 hours charging time.",
    },
    {
      icon: "mdi:speedometer",
      title: "0–5 km/h",
      text: "Maximum transport speed of approximately 5 kilometers per hour.",
    },
    {
      icon: "mdi:car-brake-alert",
      title: "Dual Braking System",
      text: "Uses electronic point braking together with a physical brake.",
    },
  ],

  applications: [
    "Warehouse transport",
    "Factory material movement",
    "Commercial deliveries",
    "Large cargo transport",
    "Industrial logistics",
  ],
},

"jcq-f": {
  name: "JCQ-F Electric Platform Transport Cart",
  shortName: "JCQ-F",

  description:
    "Electric platform transport cart available in 500KG and 1000KG versions, designed for efficient heavy-load transportation in factories, warehouses and commercial environments.",

  loadCapacity: "500KG / 1000KG",
  driveType: "Electric",

  options: {
    defaultCapacity: "500KG",
    capacities: [
      {
        value: "500KG",
        label: "JCQ-F 90×60",
        description: "500KG electric platform transport cart",
        tooltip:
          "Load Capacity: 500KG | Motor: Gearless 250W | Battery: 36V8Ah | Speed: 0–5 km/h | Range: up to 30km",

        specifications: [
          { label: "Model", value: "JCQ-F 90×60" },
          { label: "Actual Dimensions", value: "90×60×3cm" },
          { label: "Motor Power", value: "Gearless 250W" },
          { label: "Maximum Load Capacity", value: "500KG" },
          { label: "Speed", value: "0–5 km/h" },
          { label: "Charger", value: "42V 2A" },
          { label: "Charging Duration", value: "4–5 hours" },
          { label: "Driving Range", value: "0–30 km theoretical range" },
          {
            label: "Battery Type",
            value: "Detachable ternary lithium-ion battery",
          },
          { label: "Battery Power", value: "36V8Ah" },
          {
            label: "Tire Size",
            value:
              "6.5-inch aluminum alloy wheel hub with solid rubber tires",
          },
          {
            label: "Brake Type",
            value: "Electronic point brake + physical brake",
          },
          { label: "Handrail Height", value: "100cm" },
          { label: "Empty Weight", value: "30KG" },
          { label: "Platform Ground Clearance", value: "22cm" },
          { label: "Battery Box Ground Clearance", value: "9cm" },
          { label: "Dimensions Within Fence", value: "86×56cm" },
          { label: "Net Loading Platform Size", value: "81×60cm" },
          { label: "Cart Board to Handrail Height", value: "78cm" },
          { label: "Cart Board Thickness", value: "3cm" },
          { label: "Fence Height", value: "7cm" },
          { label: "Baffle Dimensions", value: "50×14cm" },
        ],
      },
      {
        value: "1000KG",
        label: "JCQ-F 110×70",
        description: "1000KG electric platform transport cart",
        tooltip:
          "Load Capacity: 1000KG | Motor: 350W reducer motor | Battery: 36V8Ah | Speed: 0–7 km/h | Range: up to 30km",

        specifications: [
          { label: "Model", value: "JCQ-F 110×70" },
          { label: "Actual Dimensions", value: "110×70×3cm" },
          { label: "Motor Power", value: "350W Reducer Motor" },
          { label: "Maximum Load Capacity", value: "1000KG" },
          { label: "Speed", value: "0–7 km/h" },
          { label: "Charger", value: "42V 2A" },
          { label: "Charging Duration", value: "4–5 hours" },
          { label: "Driving Range", value: "0–30 km theoretical range" },
          {
            label: "Battery Type",
            value: "Detachable ternary lithium-ion battery",
          },
          { label: "Battery Power", value: "36V8Ah" },
          {
            label: "Tire Size",
            value:
              "6.5-inch aluminum alloy wheel hub with solid rubber tires",
          },
          {
            label: "Brake Type",
            value: "Electronic point brake + physical brake",
          },
          { label: "Handrail Height", value: "100cm" },
          { label: "Empty Weight", value: "37.3KG" },
          { label: "Platform Ground Clearance", value: "22cm" },
          { label: "Battery Box Ground Clearance", value: "9cm" },
          { label: "Dimensions Within Fence", value: "106×65.5cm" },
          { label: "Net Loading Platform Size", value: "99×70cm" },
          { label: "Cart Board to Handrail Height", value: "78cm" },
          { label: "Cart Board Thickness", value: "3cm" },
          { label: "Fence Height", value: "7cm" },
          { label: "Baffle Dimensions", value: "60×14cm" },
        ],
      },
    ],
  },

  aboutItems: [
    {
      title: "500KG / 1000KG Load Capacity",
      text: "Available in two configurations for different heavy-load transport requirements.",
    },
    {
      title: "Two Platform Sizes",
      text: "Available as 90×60cm and 110×70cm versions to suit different cargo sizes.",
    },
    {
      title: "Up to 30KM Driving Range",
      text: "Provides a theoretical driving range of up to 30 kilometers depending on the transported load.",
    },
    {
      title: "Detachable Lithium Battery",
      text: "Equipped with a removable 36V8Ah lithium-ion battery with approximately 4–5 hours charging time.",
    },
    {
      title: "Optional Trailer",
      text: "Compatible with a standalone foot-pedal trailer for additional transport capacity.",
    },
  ],

  specifications: [
    { label: "Models", value: "JCQ-F 90×60 / JCQ-F 110×70" },
    { label: "Actual Dimensions", value: "90×60×3cm / 110×70×3cm" },
    { label: "Motor Power", value: "Gearless 250W / 350W reducer motor" },
    { label: "Maximum Load Capacity", value: "500KG / 1000KG" },
    { label: "Speed", value: "0–5 km/h / 0–7 km/h" },
    { label: "Charger", value: "42V 2A" },
    { label: "Charging Duration", value: "4–5 hours" },
    { label: "Driving Range", value: "0–30 km theoretical range" },
    {
      label: "Battery Type",
      value: "Detachable ternary lithium-ion battery",
    },
    { label: "Battery Power", value: "36V8Ah" },
    {
      label: "Tire Size",
      value: "6.5-inch aluminum alloy wheel hub with solid rubber tires",
    },
    {
      label: "Brake Type",
      value: "Electronic point brake + physical brake",
    },
    { label: "Handrail Height", value: "100cm" },
    { label: "Empty Weight", value: "30KG / 37.3KG" },
    { label: "Platform Ground Clearance", value: "22cm" },
    { label: "Battery Box Ground Clearance", value: "9cm" },
    { label: "Dimensions Within Fence", value: "86×56cm / 106×65.5cm" },
    { label: "Net Loading Platform Size", value: "81×60cm / 99×70cm" },
    { label: "Cart Board to Handrail Height", value: "78cm" },
    { label: "Cart Board Thickness", value: "3cm" },
    { label: "Fence Height", value: "7cm" },
    { label: "Baffle Dimensions", value: "50×14cm / 60×14cm" },
    { label: "Trailer Foot Pedal Size", value: "59.5×28cm" },
    { label: "Trailer Wheels", value: "10-inch solid wheels" },
    { label: "Standalone Trailer Weight", value: "13KG" },
  ],

  gallery: [
    {
      src: "/products/stair-climbing-machines/jcq-f.webp",
      alt: "JCQ-F Electric Platform Transport Cart",
    },
  ],

  advantages: [
    "500KG or 1000KG load capacity",
    "Up to 30km theoretical driving range",
    "Detachable lithium-ion battery",
    "Optional standalone trailer",
  ],

  features: [
    {
      icon: "mdi:weight-kilogram",
      title: "Up to 1000KG Capacity",
      text: "Available in 500KG and 1000KG load capacity configurations.",
    },
    {
      icon: "mdi:battery",
      title: "36V8Ah Battery",
      text: "Detachable lithium-ion battery with approximately 4–5 hours charging duration.",
    },
    {
      icon: "mdi:speedometer",
      title: "Up to 7 km/h",
      text: "The 110×70 version provides a maximum speed of approximately 7 km/h.",
    },
    {
      icon: "mdi:truck-trailer",
      title: "Trailer Compatible",
      text: "Can be equipped with a 59.5×28cm foot-pedal trailer using 10-inch solid wheels.",
    },
  ],

  applications: [
    "Heavy cargo transport",
    "Warehouse logistics",
    "Factory transport",
    "Commercial deliveries",
    "Industrial material handling",
  ],
},

"jcq-l": {
  name: "JCQ-L Electric Platform Transport Cart",
  shortName: "JCQ-L",

  description:
    "Electric platform transport cart with protective side rails, available in 500KG and 1000KG configurations for secure heavy-load handling.",

  loadCapacity: "500KG / 1000KG",
  driveType: "Electric",

  options: {
    defaultCapacity: "500KG",
    capacities: [
      {
        value: "500KG",
        label: "JCQ-L 90×60",
        description:
          "500KG electric platform transport cart with protective side rails",
        tooltip:
          "Load Capacity: 500KG | Motor: Gearless 250W | Battery: 36V8Ah | Speed: 0–5 km/h | Range: up to 30km",

        specifications: [
          { label: "Model", value: "JCQ-L 90×60" },
          { label: "Actual Dimensions", value: "90×60×3cm" },
          { label: "Motor Power", value: "Gearless 250W" },
          { label: "Maximum Load Capacity", value: "500KG" },
          { label: "Speed", value: "0–5 km/h" },
          { label: "Charger", value: "42V 2A" },
          { label: "Charging Duration", value: "4–5 hours" },
          { label: "Driving Range", value: "0–30 km theoretical range" },
          {
            label: "Battery Type",
            value: "Detachable ternary lithium-ion battery",
          },
          { label: "Battery Power", value: "36V8Ah" },
          {
            label: "Tire Size",
            value: "6.5-inch aluminum alloy wheel hub with solid rubber tires",
          },
          {
            label: "Brake Type",
            value: "Electronic point brake + physical brake",
          },
          { label: "Handrail Height", value: "100cm" },
          { label: "Empty Weight", value: "30KG" },
          { label: "Platform Ground Clearance", value: "22cm" },
          { label: "Battery Box Ground Clearance", value: "9cm" },
          { label: "Dimensions Within Fence", value: "86×56cm" },
          { label: "Net Loading Platform Size", value: "81×60cm" },
          { label: "Cart Board to Handrail Height", value: "78cm" },
          { label: "Cart Board Thickness", value: "3cm" },
          { label: "Fence Height", value: "7cm" },
          { label: "Baffle Dimensions", value: "50×14cm" },
        ],
      },
      {
        value: "1000KG",
        label: "JCQ-L 110×70",
        description:
          "1000KG electric platform transport cart with protective side rails",
        tooltip:
          "Load Capacity: 1000KG | Motor: 350W reducer motor | Battery: 36V8Ah | Speed: 0–7 km/h | Range: up to 30km",

        specifications: [
          { label: "Model", value: "JCQ-L 110×70" },
          { label: "Actual Dimensions", value: "110×70×3cm" },
          { label: "Motor Power", value: "350W Reducer Motor" },
          { label: "Maximum Load Capacity", value: "1000KG" },
          { label: "Speed", value: "0–7 km/h" },
          { label: "Charger", value: "42V 2A" },
          { label: "Charging Duration", value: "4–5 hours" },
          { label: "Driving Range", value: "0–30 km theoretical range" },
          {
            label: "Battery Type",
            value: "Detachable ternary lithium-ion battery",
          },
          { label: "Battery Power", value: "36V8Ah" },
          {
            label: "Tire Size",
            value: "6.5-inch aluminum alloy wheel hub with solid rubber tires",
          },
          {
            label: "Brake Type",
            value: "Electronic point brake + physical brake",
          },
          { label: "Handrail Height", value: "100cm" },
          { label: "Empty Weight", value: "37.3KG" },
          { label: "Platform Ground Clearance", value: "22cm" },
          { label: "Battery Box Ground Clearance", value: "9cm" },
          { label: "Dimensions Within Fence", value: "106×65.5cm" },
          { label: "Net Loading Platform Size", value: "99×70cm" },
          { label: "Cart Board to Handrail Height", value: "78cm" },
          { label: "Cart Board Thickness", value: "3cm" },
          { label: "Fence Height", value: "7cm" },
          { label: "Baffle Dimensions", value: "60×14cm" },
        ],
      },
    ],
  },

  aboutItems: [
    {
      title: "500KG / 1000KG Load Capacity",
      text: "Available in two configurations to match different heavy-load transport requirements.",
    },
    {
      title: "Protective Side Rails",
      text: "Raised side rails help keep transported cargo securely positioned during movement.",
    },
    {
      title: "Two Platform Sizes",
      text: "Available as 90×60cm and 110×70cm versions for different cargo dimensions.",
    },
    {
      title: "Up to 30KM Driving Range",
      text: "Provides a theoretical driving range of up to 30 kilometers depending on the transported load.",
    },
    {
      title: "Detachable Lithium Battery",
      text: "Equipped with a removable 36V8Ah lithium-ion battery with approximately 4–5 hours charging time.",
    },
  ],

  specifications: [
    { label: "Models", value: "JCQ-L 90×60 / JCQ-L 110×70" },
    { label: "Actual Dimensions", value: "90×60×3cm / 110×70×3cm" },
    { label: "Motor Power", value: "Gearless 250W / 350W reducer motor" },
    { label: "Maximum Load Capacity", value: "500KG / 1000KG" },
    { label: "Speed", value: "0–5 km/h / 0–7 km/h" },
    { label: "Charger", value: "42V 2A" },
    { label: "Charging Duration", value: "4–5 hours" },
    { label: "Driving Range", value: "0–30 km theoretical range" },
    {
      label: "Battery Type",
      value: "Detachable ternary lithium-ion battery",
    },
    { label: "Battery Power", value: "36V8Ah" },
    {
      label: "Tire Size",
      value: "6.5-inch aluminum alloy wheel hub with solid rubber tires",
    },
    {
      label: "Brake Type",
      value: "Electronic point brake + physical brake",
    },
    { label: "Handrail Height", value: "100cm" },
    { label: "Empty Weight", value: "30KG / 37.3KG" },
    { label: "Platform Ground Clearance", value: "22cm" },
    { label: "Battery Box Ground Clearance", value: "9cm" },
    { label: "Dimensions Within Fence", value: "86×56cm / 106×65.5cm" },
    { label: "Net Loading Platform Size", value: "81×60cm / 99×70cm" },
    { label: "Cart Board to Handrail Height", value: "78cm" },
    { label: "Cart Board Thickness", value: "3cm" },
    { label: "Fence Height", value: "7cm" },
    { label: "Baffle Dimensions", value: "50×14cm / 60×14cm" },
    { label: "Trailer Foot Pedal Size", value: "59.5×28cm" },
    { label: "Trailer Wheels", value: "10-inch solid wheels" },
    { label: "Standalone Trailer Weight", value: "13KG" },
  ],

  gallery: [
    {
      src: "/products/stair-climbing-machines/jcq-l.webp",
      alt: "JCQ-L Electric Platform Transport Cart",
    },
  ],

  advantages: [
    "Protective side rail design",
    "500KG and 1000KG versions",
    "Up to 30km theoretical driving range",
    "Detachable lithium-ion battery",
  ],

  features: [
    {
      icon: "mdi:shield-outline",
      title: "Protective Side Rails",
      text: "Raised platform rails help keep transported cargo securely positioned.",
    },
    {
      icon: "mdi:weight-kilogram",
      title: "Up to 1000KG Capacity",
      text: "Available with maximum load capacities of 500KG or 1000KG.",
    },
    {
      icon: "mdi:battery",
      title: "36V8Ah Battery",
      text: "Detachable lithium-ion battery designed for convenient charging and replacement.",
    },
    {
      icon: "mdi:speedometer",
      title: "Up to 7 km/h",
      text: "Maximum speed ranges from 5 km/h to 7 km/h depending on the selected model.",
    },
  ],

  applications: [
    "Warehouse material transport",
    "Factory logistics",
    "Heavy cargo handling",
    "Commercial transport",
    "Industrial material movement",
  ],
},

"jcl": {
  name: "JCL Electric Stair-Climbing Machine",
  shortName: "JCL",

  description:
    "Electric stair-climbing machine available in 300KG and 400KG load capacities with a 500W motor and larger 50×41cm loading platform.",

  loadCapacity: "300KG / 400KG",
  driveType: "Electric",

  options: {
    defaultCapacity: "300KG",
    capacities: [
      {
        value: "300KG",
        label: "JCL-300",
        description: "JCL-300 model",
        tooltip:
          "Load Capacity: 300KG | Motor: 500W | Battery: 48V12Ah | Working Time: 4–6 Hours | Platform: 50×41cm",
      },
      {
        value: "400KG",
        label: "JCL-400",
        description: "JCL-400 model",
        tooltip:
          "Load Capacity: 400KG | Motor: 500W | Battery: 60V13Ah | Working Time: 4–6 Hours | Platform: 50×41cm",
      },
    ],
  },
  aboutItems: [
  {
    title: "300KG / 400KG Capacity",
    text: "Available as JCL-300 and JCL-400.",
  },
  {
    title: "500W Motor",
    text: "Reliable electric motor for professional stair transportation.",
  },
  {
    title: "50×41cm Platform",
    text: "Larger platform provides improved load support.",
  },
  {
    title: "4–6 Hours Working Time",
    text: "Suitable for regular commercial and professional operations.",
  },
],
  specifications: [
  { label: "Models", value: "JCL-300 / JCL-400" },
  { label: "Motor Power", value: "500W" },
  { label: "Battery", value: "48V12Ah / 60V13Ah" },
  { label: "Working Time", value: "4–6 hours" },
  { label: "Load Capacity", value: "300KG / 400KG" },
  { label: "Packing Size", value: "112×61×53cm" },
  { label: "G.W / N.W", value: "65KG / 52KG" },
  { label: "Platform Size", value: "50×41cm" },
  { label: "Speed", value: "4–7m/min" },
],
  gallery: [
    {
      src: "/products/stair-climbing-machines/jcl.webp",
      alt: "JCL Electric Stair-Climbing Machine",
    },
  ],

  advantages: [
    "300KG and 400KG versions",
    "500W electric motor",
    "Large 50×41cm platform",
    "4–6 hours working time",
  ],

  features: [
    {
      icon: "mdi:engine",
      title: "500W Motor",
      text: "Both JCL-300 and JCL-400 are equipped with a 500W electric motor.",
    },
    {
      icon: "mdi:battery",
      title: "Battery Options",
      text: "JCL-300 uses 48V12Ah while JCL-400 uses a 60V13Ah battery.",
    },
    {
      icon: "mdi:weight-kilogram",
      title: "300–400KG Capacity",
      text: "Available in 300KG and 400KG load capacity configurations.",
    },
    {
      icon: "mdi:speedometer",
      title: "4–7 m/min",
      text: "Designed for controlled stair transport at approximately 4–7 meters per minute.",
    },
  ],

  applications: [
    "Heavy equipment transport",
    "Stairway logistics",
    "Warehouse material handling",
    "Commercial deliveries",
    "Professional moving operations",
  ],
},
};


const purchaseLinks: Record<string, {
  amazon?: string;
  aliexpress?: string;
  alibaba?: string;
  taobao?: string;
}> = {
  "ja-series-electric-tank-transporters": {
    amazon: "https://www.amazon.com/dp/B0G3WY4GQZ",
    aliexpress: "https://es.aliexpress.com/item/1005009383246418.html?gatewayAdapt=glo2esp",
    alibaba: "https://www.alibaba.com/product-detail/Heavy-Duty-Electric-Track-Tank-Vehicle_1601681053613.html?spm=a2700.shop_pl.41413.19.2f7d23aeE8vZ8W",
    taobao: "https://detail.tmall.com/item.htm?abbucket=0&id=1019672290504&mi_id=0000F2uTZ6UPP2ovsJoRGtfr5xpwHCTAzdYcqDt0aNZPJsk&ns=1&skuId=6030163440725&spm=a21xtw.29978516.product_shelf.110.18351f34tsKIWS&xxc=taobaoSearch",
  },
  "ja-b-series-electric-tank-transporters": {
  amazon: "https://www.amazon.com/gp/product/B0FWRJQQCW?th=1",
  aliexpress: "https://ko.aliexpress.com/item/1005009077667743.html?gatewayAdapt=glo2kor",
  alibaba: "https://www.alibaba.com/product-detail/30T-50T-Heavy-Duty-Electric-Roller_1601430510771.html?spm=a2700.micro_product_manager.0.0.5d083e5f050og1",
  taobao: "https://detail.tmall.com/item.htm?abbucket=0&id=972406463364&mi_id=0000q8H4lgb3EqK1FSyCHGxBC8mCKHk0h0W4tcG4ScljCWc&ns=1&skuId=5925771589743&spm=a21xtw.29978516.product_shelf.105.18351f34tsKIWS&xxc=taobaoSearch",
},
"js-series-electric-tank-transporters": {
  amazon: "https://www.amazon.com/dp/B0HNMSZ3M8",
  alibaba: "https://www.alibaba.com/product-detail/CE-Battery-Powered-Moving-Trolley-Electric_1601986288524.html?spm=a2700.micro_product_manager.0.0.1db43e5f1jOIKF",
  aliexpress: "https://www.aliexpress.com/item/1005013463668030.html",
  taobao: "https://detail.tmall.com/item.htm?abbucket=5&id=1064539961704&mi_id=0000tzZY_JPovFMaZ5dooh8qXfjVPBuGzWk08OMRGJgMnWY&ns=1&priceTId=213e071117925476845252541e1936&skuId=6110720680975&spm=a21n57.1.hoverItem.1&utparam=%7B%22aplus_abtest%22%3A%228c5c15a93def838e34a1899c5bacb417%22%7D&xxc=taobaoSearch",
},
"jd-series-electric-tank-transporters": {
  amazon: "https://www.amazon.com/dp/B0F9L9P873?th=1",
  aliexpress: "https://es.aliexpress.com/item/1005012970386896.html?gatewayAdapt=glo2esp",
  alibaba: "https://www.alibaba.com/product-detail/20t-30t-40t-Cargo-Rigger-Moving_1601741105198.html?spm=a2700.micro_product_manager.0.0.5d083e5fWzshut",
  taobao: "https://item.jd.com/10229506310611.html?sdx=ehi-lLxFuZiE6JnKY4pZjMAjsTCXCQorsmpKuadAYZH7cJjZKZlU5H3hokjiVg&purchasetab=dpgm",
},
"jx-series-electric-machinery-skate-dolly": {
  amazon: "https://www.amazon.com/dp/B0H6SBPFQ2?th=1",
  aliexpress: "https://www.aliexpress.com/item/1005012641922853.html",
  alibaba: "https://www.alibaba.com/product-detail/JYH-20T-35T-60T-Center-Lift_1601851291042.html?spm=a2700.shop_pl.41413.20.a6c423aeLJ7o3x",
  taobao: "https://detail.tmall.com/item.htm?abbucket=0&id=1065763812469&mi_id=0000SUOWEPrAGu_W51i02h7e0ZLNKqSaHZcsatwCl_0Uuv8&ns=1&skuId=6276023822960&spm=a21xtw.29978516.product_shelf.131.a6851f34gKgQlC&xxc=taobaoSearch",
},
"jz-series-electric-pallet-truck": {
  amazon: "YOUR_AMAZON_LINK",
  aliexpress: "YOUR_ALIEXPRESS_LINK",
  alibaba: "YOUR_ALIBABA_LINK",
  taobao: "YOUR_TAOBAO_LINK",
},
"cra-series-tank-transporters": {
  amazon: "https://www.amazon.com/dp/B0HNWCM1YX",
  aliexpress: "https://it.aliexpress.com/item/1005012497545256.html?gatewayAdapt=glo2ita",
  alibaba: "https://www.alibaba.com/product-detail/CRA-Type-Mechanical-Movers-4T-6T_1601873441132.html?spm=a2700.shop_plser.41413.2.c7804c0bauqfDw",
  taobao: "https://detail.tmall.com/item.htm?id=1027007496325&spm=a21dvs.23580594.0.0.4fee2c1bHVVzJ9",
},
"cwa-series-tank-transporters": {
  amazon: "https://www.amazon.com/dp/B0F29DCKLC",
  alibaba: "https://www.alibaba.com/product-detail/CRA-Type-Mechanical-Movers-4T-6T_1601873441132.html?spm=a2700.shop_plser.41413.2.c7804c0bauqfDw",
  taobao: "https://detail.tmall.com/item.htm?abbucket=0&id=1027007496325&mi_id=0000VUgjqUINs3WLLHHjj42U84-9pxl_5BtS4Nj3woMTmxk&ns=1&skuId=6201135802515&spm=a21xtw.29978516.product_shelf.114.a6851f34r8zNgC&xxc=taobaoSearch",
},
"crd-series-tank-transporters": {
  amazon: "https://www.amazon.com/dp/B0G8CTZZX5/ref=mweb_up_am_fl_st_na_un_up_sm_sxts_snpl_1_0_d26e24db-d6a0-41ff-bb8a-bf1969aea086",
  alibaba: "https://www.alibaba.com/product-detail/CRA-Type-Mechanical-Movers-4T-6T_1601873441132.html?spm=a2700.shop_plser.41413.2.c7804c0bauqfDw",
  taobao: "https://detail.tmall.com/item.htm?abbucket=0&id=1027007496325&mi_id=0000VUgjqUINs3WLLHHjj42U8xcOYDgQ77EpwnP-ivtDpqI&ns=1&skuId=6201135802513&spm=a21xtw.29178619.product_shelf.113.17a41f34mxjMKi&xxc=taobaoSearch",
},
"cx-y-series-tank-transporters": {
  amazon: "https://www.amazon.com/dp/B0DGGKQPNY",
  alibaba: "https://www.alibaba.com/product-detail/New-JYH-Stainless-Steel-3-Ton_1601975312010.html?spm=a2700.shop_pl.41413.14.a7fa23aeqM2Q2r",
},
"crp-series-tank-transporters": {
  amazon: "https://www.amazon.com/dp/B0F211PG7X",
  alibaba: "https://www.alibaba.com/product-detail/JIN-YANG-HU-Steel-New-CRP_1601686004188.html?spm=a2700.shop_plser.41413.2.13c44c0bx8O5nf",
  taobao: "https://detail.tmall.com/item.htm?abbucket=0&id=1049340233029&mi_id=0000kn3iMa02zD1EVlA769kggwIE3npxs9GbkVPIrQAnkbU&ns=1&skuId=6242779686889&spm=a21xtw.29978516.product_shelf.116.39571f34wrDNVk&xxc=taobaoSearch",
},
"crq-series-tank-transporters": {
  amazon: "https://www.amazon.com/dp/B0HNZQDMHH",
  alibaba: "https://www.alibaba.com/product-detail/360-Degree-5T-Universal-Tank-Heavy_1601656419820.html?spm=a2700.shop_plser.41413.8.13c44c0b5un84t",
  taobao: "https://detail.tmall.com/item.htm?id=1049340233029&spm=a21dvs.23580594.0.0.4fee2c1bjJQzBA",
},
"crm-series-tank-transporters": {
  amazon: "https://www.amazon.com/dp/B0F21SZLCJ",
  aliexpress: "https://it.aliexpress.com/item/1005012204582390.html?gatewayAdapt=glo2ita",
  alibaba: "https://www.alibaba.com/product-detail/CRA-Type-Mechanical-Movers-4T-6T_1601873441132.html?spm=a2700.shop_plser.41413.1.c7804c0bpu2yGJ",
  taobao: "https://detail.tmall.com/item.htm?abbucket=0&id=853285512178&mi_id=00003M3aJ2x60M-sT2Gj2JJPJ31nBEwlcJ5M7flahTfl9hw&ns=1&skuId=5650989856920&spm=a21xtw.29178619.product_shelf.91.7ce91f347zN4PX&xxc=taobaoSearch",
},
"crf-series-tank-transporters": {
  amazon: "https://www.amazon.com/dp/B0HP8VMDJ7",
  alibaba: "https://www.alibaba.com/product-detail/CRA-Type-Mechanical-Movers-4T-6T_1601873441132.html?spm=a2700.shop_plser.41413.1.c7804c0bkwoGxm",
  taobao: "https://detail.tmall.com/item.htm?id=1027007496325&spm=a21dvs.23580594.0.0.4fee2c1bHVVzJ9",
},
};

const productOrder: Record<string, string[]> = {
  "electric-heavy-duty-load-skates": [
    "ja-series-electric-tank-transporters",
    "ja-b-series-electric-tank-transporters",
    "js-series-electric-tank-transporters",
    "jd-series-electric-tank-transporters",
    "jx-series-electric-machinery-skate-dolly",
    "jz-series-electric-pallet-truck",
    "jq-series-low-profile-tank-transporters",
  ],

  "manual-load-skates": [
    "cra-series-tank-transporters",
    "cwa-series-tank-transporters",
    "crd-series-tank-transporters",
    "cx-y-series-tank-transporters",
    "crp-series-tank-transporters",
    "crq-series-tank-transporters",
    "crm-series-tank-transporters",
    "crf-series-tank-transporters",
    "crw-series-tank-transporters",
  ],

  "equipment-jacks": [
    "ma-series-dual-purpose-claw-jacks",
    "mb-series-multi-stage-claw-jacks",
    "mc-series-single-stage-claw-jacks",
    "md-series-manual-claw-jacks",
    "me-series-remote-operated-claw-jacks",
    "mf-series-hydraulic-lifters",
    "mg-series-wedge-jacks",
    "mh-series-remote-operated-jacks",
    "mi-series-hand-operated-toe-jacks",
    "mj-series-low-profile-hand-operated-toe-jacks",
    "mk-series-multi-position-adjustable-toe-jacks",
  ],
    "agv-automated-guided-vehicle": [
    "jdd2",
    "agv",
    "jdd3",
    "jdd18b-12",
    "agv1",
    "jdd10-15",
    "jdd10b-18",
    "jdd14-16",
    "jdd30b-15",
    "jdd10-12-5",
  ],
  "heavy-duty-load-skates": [
  "jcd",
  "jce",
  "jca",
  "jcs",
  "jcb",
  "jcq-f",
  "jcq-l",
  "jcl",
],
};
export default async function ProductPage({
  params,
}: {
  params: Promise<{
    category: string;
    product: string;
  }>;
}) {
  const { category, product } = await params;

  const categoryLabel =
  category === "jacks"
    ? "Jacks"
    : category === "stair-climbing-carts"
      ? "Stair-Climbing Carts"
      : category === "manual-heavy-duty-movers"
        ? "Manual Heavy-Duty Movers"
        : category === "electric-heavy-duty-movers"
          ? "Electric Heavy-Duty Movers"
          : "Industrial Equipment";

  const currentProduct =
  productData[product as keyof typeof productData];

const currentOptions =
  currentProduct &&
  "options" in currentProduct
    ? (currentProduct.options as {
        defaultCapacity?: string;
        capacities: {
          value: string;
          label: string;
          description: string;
          tooltip?: string;
        }[];
        aboutItems: {
          title: string;
          text: string;
        }[];
      })
    : null;

const currentProductInfo =
  currentProduct &&
  "productInfo" in currentProduct
    ? (currentProduct.productInfo as {
        features: {
          label: string;
          value: string;
        }[];
        additionalDetails: {
          label: string;
          value: string;
        }[];
        style: {
          label: string;
          value: string;
        }[];
      })
    : null;
const currentSpecTable =
  currentProduct && "specTable" in currentProduct
    ? (currentProduct.specTable as {
        columns: string[];
        rows: string[][];
        commonSpecs: {
          label: string;
          value: string;
        }[];
      })
    : currentProduct && "specifications" in currentProduct
      ? {
          columns: ["Specification", "Value"],
          rows: (
            currentProduct.specifications as {
              label: string;
              value: string;
            }[]
          ).map((spec) => [spec.label, spec.value]),
          commonSpecs: [],
        }
      : null;
const categoryProducts = productOrder[category] || [];

const currentIndex = categoryProducts.indexOf(product);

const previousProduct =
  currentIndex >= 0
    ? categoryProducts[
        (currentIndex - 1 + categoryProducts.length) %
          categoryProducts.length
      ]
    : null;

const nextProduct =
  currentIndex >= 0
    ? categoryProducts[(currentIndex + 1) % categoryProducts.length]
    : null;

const currentPurchaseLinks = purchaseLinks[product] || {};
const t = await getTranslations("home");
  if (!currentProduct) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-zinc-950 text-white">
        <div className="text-center">
          <h1 className="text-4xl font-black">
            Product not found
          </h1>

          <p className="mt-3 text-zinc-400">
            This product page is not available yet.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white text-zinc-900">
      {/* PRODUCT HERO */}
      <section className="bg-zinc-950 text-white">
  <div className="mx-auto max-w-7xl px-6 pt-8">
  <div className="flex items-center justify-between gap-4">
    {previousProduct ? (
      <a
        href={`/products/${category}/${previousProduct}`}
        className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-3 text-sm font-bold text-white transition hover:border-orange-500 hover:text-orange-500"
      >
        <span>←</span>
        Previous Product
      </a>
    ) : (
      <div />
    )}

    {nextProduct && (
      <a
        href={`/products/${category}/${nextProduct}`}
        className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-3 text-sm font-bold text-white transition hover:border-orange-500 hover:text-orange-500"
      >
        Next Product
        <span>→</span>
      </a>
    )}
  </div>
</div>

  <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-16 pt-6 lg:grid-cols-2 lg:items-start">
          <ProductGallery
  images={currentProduct.gallery}
  hideThumbnails={category === "agv-automated-guided-vehicle"}
/>
          

          {/* RIGHT */}
          <div className="lg:pt-4">
            <div className="inline-flex rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm font-semibold text-orange-400">
              {categoryLabel}
            </div>

            <h1 className="mt-5 text-4xl font-black leading-tight md:text-5xl">
              {currentProduct.name}
            </h1>

            <p className="mt-5 text-lg leading-8 text-zinc-300">
              {currentProduct.description}
            </p>

            {/* PRODUCT MAIN SPECS */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
                <div className="text-sm text-zinc-400">
                  Load Capacity
                </div>

                <div className="mt-2 text-3xl font-black text-orange-500">
                  {currentProduct.loadCapacity}
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
                <div className="text-sm text-zinc-400">
                  Drive Type
                </div>

                <div className="mt-2 text-2xl font-black text-white">
                  {currentProduct.driveType}
                </div>
              </div>
            </div>
{/* PURCHASE LINKS */}
{(currentPurchaseLinks.amazon ||
  currentPurchaseLinks.aliexpress ||
  currentPurchaseLinks.alibaba ||
  currentPurchaseLinks.taobao) && (
  <div className="mb-8 mt-8">
    <p className="mb-4 text-sm font-bold uppercase tracking-wider text-orange-500">
      Purchase Online
    </p>

    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

      {currentPurchaseLinks.amazon && (
        <a
          href={currentPurchaseLinks.amazon}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-4 font-bold text-white transition hover:border-orange-500 hover:bg-zinc-800"
        >
          Amazon
        </a>
      )}

      {currentPurchaseLinks.aliexpress && (
        <a
          href={currentPurchaseLinks.aliexpress}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-4 font-bold text-white transition hover:border-orange-500 hover:bg-zinc-800"
        >
          AliExpress
        </a>
      )}

      {currentPurchaseLinks.alibaba && (
        <a
          href={currentPurchaseLinks.alibaba}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-4 font-bold text-white transition hover:border-orange-500 hover:bg-zinc-800"
        >
          Alibaba
        </a>
      )}

      {currentPurchaseLinks.taobao && (
        <a
          href={currentPurchaseLinks.taobao}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-4 font-bold text-white transition hover:border-orange-500 hover:bg-zinc-800"
        >
          Taobao
        </a>
      )}

    </div>
  </div>
)}

{/* KEY ADVANTAGES */}
            <div className="mt-8">
              <h2 className="text-lg font-bold">
                Key Advantages
              </h2>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {currentProduct.advantages.map((advantage) => (
                  <div
                    key={advantage}
                    className="flex items-center gap-3 text-zinc-300"
                  >
                    <Icon
                      icon="mdi:check-circle"
                      className="shrink-0 text-xl text-orange-500"
                    />

                    <span>{advantage}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <QuoteModal />
            </div>
          </div>
        </div>
      </section>

{currentOptions && (
  <ProductOptions
    productName={currentProduct.name}
    capacities={currentOptions.capacities}
    aboutItems={
  "aboutItems" in currentProduct
    ? currentProduct.aboutItems
    : []
}
    defaultCapacity={currentOptions.defaultCapacity}
    specifications={
  "specifications" in currentProduct
    ? currentProduct.specifications
    : []
}
  />
)}

      {/* KEY FEATURES */}
      {/* PRODUCT SPECIFICATIONS TABLE */}
{currentSpecTable && (
  <section className="bg-zinc-100">
    <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-500">
          Technical Data
        </p>

        <h2 className="mt-3 text-3xl font-black text-zinc-900 md:text-4xl">
          Product Specifications
        </h2>

        <p className="mt-3 max-w-2xl text-zinc-600">
          Compare available models and technical specifications.
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-[1100px] w-full border-collapse text-sm">
            <thead>
              <tr className="bg-orange-500 text-white">
                {currentSpecTable.columns.map((column) => (
                  <th
                    key={column}
                    className="whitespace-nowrap border-r border-orange-400 px-5 py-4 text-left font-black last:border-r-0"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {currentSpecTable.rows.map((row, rowIndex) => (
                <tr
                  key={row[0]}
                  className={
                    rowIndex % 2 === 0
                      ? "bg-white"
                      : "bg-zinc-50"
                  }
                >
                  {row.map((cell, cellIndex) => (
                    <td
                      key={`${row[0]}-${cellIndex}`}
                      className={`whitespace-nowrap border-b border-r border-zinc-200 px-5 py-4 last:border-r-0 ${
                        cellIndex === 0
                          ? "font-black text-orange-600"
                          : "text-zinc-700"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid border-t border-zinc-200 md:grid-cols-2 lg:grid-cols-5">
          {currentSpecTable.commonSpecs.map((item) => (
            <div
              key={item.label}
              className="border-b border-r border-zinc-200 p-5 last:border-r-0 md:border-b-0"
            >
              <p className="text-xs font-black uppercase tracking-wider text-zinc-500">
                {item.label}
              </p>

              <p className="mt-2 font-bold leading-relaxed text-zinc-900">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
)}
      {/* PRODUCT INFORMATION */}
{/* PRODUCT INFORMATION */}
{currentProductInfo && (
  <section className="bg-zinc-100">
    <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-500">
          Product Details
        </p>

        <h2 className="mt-3 text-3xl font-black text-zinc-900 md:text-4xl">
          Product Information
        </h2>
      </div>

      <div className="grid overflow-hidden rounded-3xl border border-zinc-200 bg-white lg:grid-cols-3">

        {/* FEATURES & SPECS */}
        <div>
          <div className="border-b border-orange-600 bg-orange-500 px-6 py-4">
            <h3 className="text-xl font-black text-white">
              Features & Specs
            </h3>
          </div>

          {currentProductInfo.features.map((item) => (
            <div
              key={item.label}
              className="grid grid-cols-[140px_1fr] border-b border-zinc-200 px-6 py-4 last:border-b-0"
            >
              <span className="font-bold text-zinc-600">
                {item.label}
              </span>

              <span className="text-zinc-900">
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* ADDITIONAL DETAILS */}
        <div>
          <div className="border-b border-orange-600 bg-orange-500 px-6 py-4">
            <h3 className="text-xl font-black text-white">
              Additional Details
            </h3>
          </div>

          {currentProductInfo.additionalDetails.map((item) => (
            <div
              key={item.label}
              className="grid grid-cols-[140px_1fr] border-b border-zinc-200 px-6 py-4 last:border-b-0"
            >
              <span className="font-bold text-zinc-600">
                {item.label}
              </span>

              <span className="text-zinc-900">
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* STYLE */}
        <div>
          <div className="border-b border-orange-600 bg-orange-500 px-6 py-4">
            <h3 className="text-xl font-black text-white">
              Style
            </h3>
          </div>

          {currentProductInfo.style.map((item) => (
            <div
              key={item.label}
              className="grid grid-cols-[140px_1fr] border-b border-zinc-200 px-6 py-4 last:border-b-0"
            >
              <span className="font-bold text-zinc-600">
                {item.label}
              </span>

              <span className="text-zinc-900">
                {item.value}
              </span>
            </div>
          ))}
        </div>

      </div>
    </div>
  </section>
)}
      {/* FOOTER */}
            <footer className="bg-zinc-950 text-zinc-400">
              <div className="mx-auto max-w-7xl px-6 py-14">
                <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
                  {/* COMPANY */}
                  <div>
                    <a href="/">
                      <Image
                        src="/jin-yang-hu-logo.png"
                        alt="JIN YANG HU"
                        width={180}
                        height={70}
                        className="h-auto w-[170px] brightness-0 invert"
                      />
                    </a>
      
                    <p className="mt-4 max-w-sm text-sm leading-6 text-zinc-400">
                      {t("footer.companyDescription")}
                    </p>
                  </div>
      
                  {/* QUICK LINKS */}
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {t("footer.quickLinks")}
                    </h3>
      
                    <div className="mt-4 flex flex-col gap-3 text-sm">
                      <a
                        href="/"
                        className="transition hover:text-orange-500"
                      >
                        {t("footer.home")}
                      </a>
      
                      <a
                        href="/#about"
                        className="transition hover:text-orange-500"
                      >
                        {t("footer.aboutUs")}
                      </a>
      
                      <a
                        href="/#contact"
                        className="transition hover:text-orange-500"
                      >
                        {t("footer.contact")}
                      </a>
                    </div>
                  </div>
      
                  {/* FEATURED PRODUCT */}
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {t("footer.featuredProducts")}
                    </h3>
      
                    <div className="mt-4 flex flex-col gap-3 text-sm">
                      <a
                        href="/products/electric-heavy-duty-movers/ja-series-electric-tank-transporters"
                        className="transition hover:text-orange-500"
                      >
                        {t("footer.jaSeries")}
                      </a>
      
                      <a
                        href="/products/electric-heavy-duty-movers/ja-b-series-electric-tank-transporters"
                        className="transition hover:text-orange-500"
                      >
                        {t("footer.jaBSeries")}
                      </a>
      
                      <a
                        href="/products/electric-heavy-duty-movers/js-series-electric-tank-transporters"
                        className="transition hover:text-orange-500"
                      >
                        {t("footer.jsSeries")}
                      </a>
                    </div>
                  </div>
      
                  {/* CONTACT */}
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {t("footer.contact")}
                    </h3>
      
                    <div className="mt-4 space-y-4 text-sm">
                      <div className="flex items-center gap-3">
                        <Icon
                          icon="mdi:email-outline"
                          className="text-xl text-orange-500"
                        />
      
                        <span>sales@jinyanghu.com</span>
                      </div>
      
                      <div className="flex items-center gap-3">
                        <Icon
                          icon="mdi:phone-outline"
                          className="text-xl text-orange-500"
                        />
      
                        <span>+86 XXX XXXX XXXX</span>
                      </div>
      
                      <div className="flex items-start gap-3">
                        <Icon
                          icon="mdi:map-marker-outline"
                          className="mt-0.5 text-xl text-orange-500"
                        />
      
                        <span>China</span>
                      </div>
                    </div>
                  </div>
                </div>
      
                <div className="mt-10 border-t border-zinc-800 pt-6">
                  <div className="flex flex-col gap-3 text-sm md:flex-row md:items-center md:justify-between">
                    <div>
                      © {t("footer.copyright")}
                    </div>
      
                    <div className="flex gap-5">
                      <a
                        href="#"
                        className="transition hover:text-orange-500"
                      >
                        {t("footer.privacyPolicy")}
                      </a>
      
                      <a
                        href="#"
                        className="transition hover:text-orange-500"
                      >
                        {t("footer.terms")}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </footer>
          </main>
        );
      }
