"use client";

import { useState } from "react";
import Image from "next/image";
import { Link, usePathname, useRouter } from "../../i18n/navigation";
import QuoteModal from "./QuoteModal";
import { useLocale, useTranslations } from "next-intl";

const categories = [
  {
    name: "Electric Heavy-Load Skates",
    slug: "electric-heavy-duty-load-skates",
  },
  {
    name: "Manual Load Skates",
    slug: "manual-load-skates",
  },
  {
    name: "Equipment Jacks",
    slug: "equipment-jacks",
  },
  {
    name: "Electric Stair-Climbing Machine",
    slug: "heavy-duty-load-skates",
  },
  {
    name: "AGV (Automated Guided Vehicle)",
    slug: "agv-automated-guided-vehicle",
  },
];

const products: Record<
  string,
  {
    name: string;
    slug: string;
    description: string;
    image?: string;
  }[]
> = {
  "agv-automated-guided-vehicle": [
  {
  name: "JDD10-12.5",
  slug: "jdd10-12-5",
  description:
    "Automated guided vehicle designed for pallet transport, material handling and warehouse automation.",
  image: "/products/agv-series/jdd10-12-5.webp",
},
{
  name: "JQD20-25",
  slug: "jqd20-25",
  description:
    "Electric automated guided forklift designed for pallet handling, warehouse transport and industrial material movement.",
  image: "/products/agv-series/jqd20-25.webp",
},
{
  name: "JQD05-06",
  slug: "jqd05-06",
  description:
    "Compact electric automated guided forklift designed for pallet handling, warehouse transport and indoor material movement.",
  image: "/products/agv-series/jqd05-06.webp",
},
{
  name: "JDD25-50",
  slug: "jdd25-50",
  description:
    "Heavy-duty automated guided pallet transporter designed for industrial material movement, pallet handling and warehouse logistics.",
  image: "/products/agv-series/jdd25-50.webp",
},
{
  name: "JDD02B-20",
  slug: "jdd02b-20",
  description:
    "Compact electric automated guided pallet stacker designed for pallet transport, lifting and indoor warehouse material handling.",
  image: "/products/agv-series/jdd02b-20.webp",
},
{
  name: "JBD",
  slug: "jbd",
  description:
    "Compact electric automated guided pallet transporter designed for low-level pallet movement, warehouse logistics and indoor material handling.",
  image: "/products/agv-series/jbd.webp",
},
{
  name: "JDD-A",
  slug: "jdd-a",
  description:
    "Electric automated guided pallet stacker designed for pallet lifting, transport and warehouse material handling.",
  image: "/products/agv-series/jdd.webp",
},
{
  name: "JDD-B",
  slug: "jdd-b",
  description:
    "Electric automated guided pallet stacker designed for pallet lifting, transport and warehouse material handling.",
  image: "/products/agv-series/jdd-b.webp",
},
{
  name: "JDD-C",
  slug: "jdd-c",
  description:
    "Electric automated guided pallet stacker designed for pallet lifting, warehouse transport and intelligent material handling.",
  image: "/products/agv-series/jdd-c.webp",
},
{
  name: "JDD-D",
  slug: "jdd-d",
  description:
    "Heavy-duty electric automated guided vehicle designed for industrial material transport and warehouse intralogistics.",
  image: "/products/agv-series/jdd-d.webp",
},
{
  name: "JDD-E",
  slug: "jdd-e",
  description:
    "Electric automated guided pallet stacker designed for pallet lifting, warehouse transport and industrial material handling.",
  image: "/products/agv-series/jdd-e.webp",
},
{
  name: "JDD-F",
  slug: "jdd-f",
  description:
    "Compact electric automated guided pallet truck designed for pallet transport, warehouse logistics and indoor material handling.",
  image: "/products/agv-series/jdd-f.webp",
},
{
  name: "JQD-A",
  slug: "jqd-a",
  description:
    "Electric automated guided pallet stacker designed for pallet lifting, warehouse transport and intelligent material handling.",
  image: "/products/agv-series/jqd-a.webp",
},
{
  name: "JQD-B",
  slug: "jqd-b",
  description:
    "Electric automated guided pallet stacker designed for pallet lifting, warehouse transport and intelligent material handling.",
  image: "/products/agv-series/jqd-b.webp",
},
{
  name: "JQD-C",
  slug: "jqd-c",
  description:
    "Electric automated guided pallet stacker designed for pallet lifting, warehouse transport and intelligent material handling.",
  image: "/products/agv-series/jqd-c.webp",
},
{
  name: "JDD",
  slug: "jdd",
  description:
    "Electric automated guided pallet handling vehicle designed for warehouse transport and industrial intralogistics.",
  image: "/products/agv-series/jdd.webp",
},
{
  name: "JDD10-16",
  slug: "jdd10-16",
  description:
    "Compact electric automated guided vehicle designed for industrial material handling, load transport and warehouse intralogistics.",
  image: "/products/agv-series/jdd10-16.webp",
},
{
  name: "JDD1",
  slug: "jdd1",
  description:
    "Compact electric automated guided pallet truck designed for pallet transport, warehouse logistics and industrial material handling.",
  image: "/products/agv-series/jdd1.webp",
},
{
  name: "JDD2",
  slug: "jdd2",
  description:
    "Electric automated guided pallet handling vehicle designed for warehouse transport, load positioning and industrial intralogistics.",
  image: "/products/agv-series/jdd2.webp",
},
{
  name: "AGV",
  slug: "agv",
  description:
    "Heavy-duty automated guided vehicle designed for industrial material transport, warehouse automation and intralogistics.",
  image: "/products/agv-series/agv.webp",
},
{
  name: "JDD3",
  slug: "jdd3",
  description:
    "Electric automated guided pallet handling vehicle designed for warehouse transport, pallet movement and industrial intralogistics.",
  image: "/products/agv-series/jdd3.webp",
},
{
  name: "JDD18B-12",
  slug: "jdd18b-12",
  description:
    "Electric automated guided pallet handling vehicle designed for warehouse transport, pallet movement and industrial intralogistics.",
  image: "/products/agv-series/jdd18b-12.webp",
},
{
  name: "AGV1",
  slug: "agv1",
  description:
    "Compact electric automated guided pallet vehicle designed for warehouse transport, pallet handling and industrial intralogistics.",
  image: "/products/agv-series/agv1.webp",
},
{
  name: "JDD10-15",
  slug: "jdd10-15",
  description:
    "Compact electric automated guided pallet truck designed for warehouse transport, pallet handling and industrial intralogistics.",
  image: "/products/agv-series/jdd10-15.webp",
},
{
  name: "JDD10B-18",
  slug: "jdd10b-18",
  description:
    "Electric automated guided pallet stacker designed for pallet transport, lifting and industrial warehouse logistics.",
  image: "/products/agv-series/jdd10b-18.webp",
},
{
  name: "JDD14-16",
  slug: "jdd14-16",
  description:
    "Compact electric automated guided pallet truck designed for warehouse transport, pallet handling and industrial intralogistics.",
  image: "/products/agv-series/jdd14-16.webp",
},
{
  name: "JDD30B-15",
  slug: "jdd30b-15",
  description:
    "Heavy-duty electric automated guided pallet vehicle designed for industrial transport, pallet handling and warehouse intralogistics.",
  image: "/products/agv-series/jdd30b-15.webp",
},
{
  name: "JDD15-45",
  slug: "jdd15-45",
  description:
    "Electric automated guided vehicle designed for industrial material handling, warehouse transport and intralogistics applications.",
  image: "/products/agv-series/jdd15-45.webp",
},
{
  name: "JDD15J-14",
  slug: "jdd15j-14",
  description:
    "Compact electric automated guided pallet truck designed for pallet transport, warehouse logistics and industrial material handling.",
  image: "/products/agv-series/jdd15j-14.webp",
},
{
  name: "JDD20-16",
  slug: "jdd20-16",
  description:
    "Heavy-duty electric automated guided pallet transporter designed for industrial pallet movement, warehouse logistics and intralogistics.",
  image: "/products/agv-series/jdd20-16.webp",
},
{
  name: "JDD15-46",
  slug: "jdd15-46",
  description:
    "Electric automated guided pallet stacker designed for pallet lifting, warehouse transport and industrial intralogistics.",
  image: "/products/agv-series/jdd15-46.webp",
},
{
  name: "JDD30-28",
  slug: "jdd30-28",
  description:
    "Heavy-duty electric automated guided pallet stacker designed for industrial pallet handling, warehouse transport and intralogistics.",
  image: "/products/agv-series/jdd30-28.webp",
},
{
  name: "JDD30B-16",
  slug: "jdd30b-16",
  description:
    "Heavy-duty electric automated guided pallet stacker designed for industrial pallet handling, warehouse transport and intralogistics.",
  image: "/products/agv-series/jdd30b-16.webp",
},
{
  name: "JQD30-60",
  slug: "jqd30-60",
  description:
    "Heavy-duty electric automated guided vehicle designed for industrial material handling, warehouse transport and intralogistics.",
  image: "/products/agv-series/jqd30-60.webp",
},
{
  name: "JDD13B-05",
  slug: "jdd13b-05",
  description:
    "Compact electric automated guided pallet stacker designed for pallet handling, warehouse transport and industrial intralogistics.",
  image: "/products/agv-series/jdd13b-05.webp",
},
{
  name: "JDD13B-23",
  slug: "jdd13b-23",
  description:
    "Compact electric automated guided pallet stacker designed for pallet handling, warehouse transport and industrial intralogistics.",
  image: "/products/agv-series/jdd13b-23.webp",
},
{
  name: "JDD20-30",
  slug: "jdd20-30",
  description:
    "Electric automated guided pallet stacker designed for pallet handling, warehouse transport and industrial intralogistics.",
  image: "/products/agv-series/jdd20-30.webp",
},
{
  name: "JDD03B20",
  slug: "jdd03b20",
  description:
    "Heavy-duty electric automated guided pallet transporter designed for industrial pallet movement, warehouse logistics and intralogistics.",
  image: "/products/agv-series/jdd03b20.webp",
},
{
  name: "JDD03B-30",
  slug: "jdd03b-30",
  description:
    "Heavy-duty electric automated guided pallet transporter designed for industrial load handling, warehouse logistics and intralogistics.",
  image: "/products/agv-series/jdd03b-30.webp",
},
{
  name: "JDD04B-12",
  slug: "jdd04b-12",
  description:
    "Electric automated guided pallet stacker designed for pallet lifting, material transport and warehouse intralogistics.",
  image: "/products/agv-series/jdd04b-12.webp",
},
{
  name: "JDD15-12",
  slug: "jdd15-12",
  description:
    "Electric automated guided pallet handling vehicle designed for industrial transport, load positioning and warehouse intralogistics.",
  image: "/products/agv-series/jdd15-12.webp",
},
{
  name: "JDD30B-161",
  slug: "jdd30b-161",
  description:
    "Heavy-duty electric automated guided load handling vehicle for industrial transport and positioning.",
  image: "/products/agv-series/jdd30b-161.webp",
},
{
  name: "JBD20",
  slug: "jbd20",
  description:
    "Compact electric automated guided pallet truck designed for pallet transport, warehouse logistics and industrial material handling.",
  image: "/products/agv-series/jbd20.webp",
},
{
  name: "JDD15J-22",
  slug: "jdd15j-22",
  description:
    "Compact electric automated guided pallet truck designed for pallet transport, warehouse logistics and industrial material handling.",
  image: "/products/agv-series/jdd15j-22.webp",
},
{
  name: "JDD02-25",
  slug: "jdd02-25",
  description:
    "Electric automated guided load handling vehicle designed for industrial transport, load positioning and warehouse intralogistics.",
  image: "/products/agv-series/jdd02-25.webp",
},
{
  name: "JDD20B-16",
  slug: "jdd20b-16",
  description: "Electric Heavy-Duty AGV Transport Vehicle",
  image: "/products/agv-series/jdd20b-16.webp",
},
{
  name: "JDD10-35",
  slug: "jdd10-35",
  description:
    "Electric automated guided stacker designed for pallet lifting, stacking, warehouse logistics and industrial material handling.",
  image: "/products/agv-series/jdd10-35.webp",
},
{
  name: "JBD26",
  slug: "jbd26",
  description:
    "Compact electric automated guided pallet truck designed for pallet transport, warehouse logistics and industrial material handling.",
  image: "/products/agv-series/jbd26.webp",
},
{
  name: "JDD20-15",
  slug: "jdd20-15",
  description:
    "Electric automated guided stacker designed for pallet lifting, stacking, warehouse logistics and industrial material handling.",
  image: "/products/agv-series/jdd20-15.webp",
},
{
  name: "JDD20-13",
  slug: "jdd20-13",
  description:
    "Electric automated guided stacker designed for pallet lifting, positioning, warehouse logistics and industrial material handling.",
  image: "/products/agv-series/jdd20-13.webp",
},
{
  name: "JDD10-30",
  slug: "jdd10-30",
  description:
    "Electric automated guided stacker designed for pallet lifting, stacking, warehouse logistics and industrial material handling.",
  image: "/products/agv-series/jdd10-30.webp",
},
{
  name: "JDD20-301",
  slug: "jdd20-301",
  description:
    "Electric automated guided stacker designed for pallet lifting, stacking, warehouse logistics and industrial material handling.",
  image: "/products/agv-series/jdd20-301.webp",
},
{
  name: "JBD03J",
  slug: "jbd03j",
  description:
    "Compact electric automated guided pallet truck designed for pallet transport, positioning and industrial material handling in narrow warehouse environments.",
  image: "/products/agv-series/jbd03j.webp",
},
{
  name: "JQD30-30",
  slug: "jqd30-30",
  description:
    "Heavy-duty electric automated guided stacker designed for pallet lifting, stacking, positioning and industrial material handling.",
  image: "/products/agv-series/jqd30-30.webp",
},
],
  // =========================================================
  // ELECTRIC HEAVY-DUTY MOVERS
  // =========================================================
  "electric-heavy-duty-load-skates": [
    {
      name: "JA Series",
      slug: "ja-series-electric-tank-transporters",
      description: "10T–60T electric tank transporters",
      image: "/products/ja-series/ja-main.webp",
    },
    {
      name: "JA-B Series",
      slug: "ja-b-series-electric-tank-transporters",
      description: "Heavy-duty electric transporter series",
      image: "/products/ja-b-series/ja-b-main-v2.webp",
    },
    {
      name: "JS Series",
      slug: "js-series-electric-tank-transporters",
      description:
        "Electric lifting transporter with wireless remote control and flexible heavy-load movement",
      image: "/products/js-series/js-main.webp",
    },
    {
      name: "JD Series",
      slug: "jd-series-electric-tank-transporters",
      description: "Industrial heavy-load moving equipment",
      image: "/products/jd-series/jd-main.webp",
    },
    {
      name: "JX Series",
      slug: "jx-series-electric-machinery-skate-dolly",
      description:
        "Remote-controlled heavy-duty machinery transporter",
      image: "/products/jx-series/jx-main.webp",
    },
    {
      name: "JZ Series",
      slug: "jz-series-electric-pallet-truck",
      description:
        "Heavy-duty electric pallet truck for industrial transport",
      image: "/products/jz-series/jz-main.webp",
    },
    {
      name: "JQ Series",
      slug: "jq-series-low-profile-tank-transporters",
      description: "Low-profile heavy-duty electric transporters",
    },
  ],

  // =========================================================
  // MANUAL HEAVY-DUTY MOVERS
  // =========================================================
    "manual-load-skates": [
    {
      name: "CRA Series",
      slug: "cra-series-tank-transporters",
      description: "Manual heavy-duty cargo moving skates",
      image: "/products/cra-series/cra-main.webp",
    },
    {
      name: "CWA Series",
      slug: "cwa-series-tank-transporters",
      description:
        "Heavy-duty manual tank transporters for controlled movement of industrial equipment and heavy loads.",
      image: "/products/cwa-series/cwa-main.webp",
    },
    {
      name: "CRD Series",
      slug: "crd-series-tank-transporters",
      description: "Hand-cranked heavy-duty machine skates",
      image: "/products/crd-series/crd-main.webp",
    },
    {
      name: "CX+Y Series",
      slug: "cx-y-series-tank-transporters",
      description:
        "Manual heavy-duty transporter system with steering and straight-running skates",
      image: "/products/cx-y-series/cx-y-main.webp",
    },
    {
      name: "CRP Series",
      slug: "crp-series-tank-transporters",
      description: "360° rotating manual machinery moving skate",
      image: "/products/crp-series/crp-main.webp",
    },
    {
      name: "CRQ Series",
      slug: "crq-series-tank-transporters",
      description:
        "Heavy-duty universal machinery moving skates for precise positioning",
      image: "/products/crq-series/crq-main.webp",
    },
    {
      name: "CRM Series",
      slug: "crm-series-tank-transporters",
      description:
        "Heavy-duty crawler machinery skates for straight-line transport of industrial loads",
      image: "/products/crm-series/crm-product-view.webp",
    },
    {
      name: "CRF Series",
      slug: "crf-series-tank-transporters",
      description:
        "Heavy-duty machinery skates with 360° rotating turntable and flexible wheel options",
      image: "/products/crf-series/crf-main.webp",
    },
    {
      name: "CRW Series",
      slug: "crw-series-tank-transporters",
      description:
        "Hydraulic lift omnidirectional machinery skates for heavy equipment moving",
      image: "/products/crw-series/crw-main.webp",
    },
  ],

  // =========================================================
  // JACKS
  // =========================================================
  "equipment-jacks": [
    {
      name: "MA Series",
      slug: "ma-series-dual-purpose-claw-jacks",
      description:
        "Dual-purpose hydraulic claw jacks for heavy equipment lifting",
      image: "/products/ma-series/ma-main.webp",
    },
    {
      name: "MB Series",
      slug: "mb-series-multi-stage-claw-jacks",
      description:
        "Multi-stage adjustable claw jacks for heavy-duty industrial lifting",
      image: "/products/mb-series/mb-main.webp",
    },
    {
      name: "MC Series",
      slug: "mc-series-single-stage-claw-jacks",
      description:
        "Single-stage high-stroke hydraulic claw jacks for industrial lifting",
      image: "/products/mc-series/mc-main.webp",
    },
    {
      name: "MD Series",
      slug: "md-series-manual-claw-jacks",
      description:
        "Manual hydraulic claw jacks for heavy-duty industrial lifting and equipment handling",
      image: "/products/md-series/md-main.webp",
    },
    {
      name: "ME Series",
      slug: "me-series-remote-operated-claw-jacks",
      description:
        "Remote-operated hydraulic claw jacks for efficient industrial lifting",
      image: "/products/me-series/me-main.webp",
    },
    {
      name: "MF Series",
      slug: "mf-series-hydraulic-lifters",
      description:
        "Compact hydraulic lifters for lifting and moving industrial loads",
      image: "/products/mf-series/mf-main.webp",
    },
    {
      name: "MG Series",
      slug: "mg-series-wedge-jacks",
      description:
        "Low-profile hydraulic wedge jacks for lifting, pushing and precision positioning",
      image: "/products/mg-series/mg-main.webp",
    },
    {
      name: "MH Series",
      slug: "mh-series-remote-operated-jacks",
      description:
        "Compact remote-operated hydraulic jacks for industrial lifting and support",
      image: "/products/mh-series/mh-main.webp",
    },
    {
      name: "MI Series",
      slug: "mi-series-hand-operated-toe-jacks",
      description:
        "Manual self-locking toe jacks for industrial lifting, positioning and equipment installation",
      image: "/products/mi-series/mi-main.webp",
    },
    {
      name: "MJ Series",
      slug: "mj-series-low-profile-hand-operated-toe-jacks",
      description:
        "Low-profile hand-operated toe jacks for lifting and positioning heavy industrial equipment",
      image: "/products/mj-series/mj-main.webp",
    },
    {
      name: "MK Series",
      slug: "mk-series-multi-position-adjustable-toe-jacks",
      description:
        "Multi-position adjustable manual toe jacks for lifting, positioning and track or equipment support",
      image: "/products/mk-series/mk-main.webp",
    },
  ],
  "heavy-duty-load-skates": [
  {
  name: "JCD",
  slug: "jcd",
  description:
    "Electric stair-climbing machine designed for safe and efficient transport on stairs.",
  image: "/products/stair-climbing-machines/jcd.webp",
},
{
  name: "JCE",
  slug: "jce",
  description:
    "Electric stair-climbing machine designed for material handling and stair transport.",
  image: "/products/stair-climbing-machines/jce.webp",
},
{
  name: "JCA",
  slug: "jca",
  description:
    "Electric stair-climbing transport machine for efficient movement of goods on stairs.",
  image: "/products/stair-climbing-machines/jca.webp",
},
{
  name: "JCS",
  slug: "jcs",
  description:
    "Electric stair-climbing machine designed for stable and convenient cargo transport.",
  image: "/products/stair-climbing-machines/jcs.webp",
},
{
  name: "JCB",
  slug: "jcb",
  description:
    "Electric stair-climbing machine for industrial and commercial material handling.",
  image: "/products/stair-climbing-machines/jcb.webp",
},
{
  name: "JCQ-F",
  slug: "jcq-f",
  description:
    "Electric stair-climbing platform machine designed for transporting loads safely on stairs.",
  image: "/products/stair-climbing-machines/jcq-f.webp",
},
{
  name: "JCQ-L",
  slug: "jcq-l",
  description:
    "Electric stair-climbing platform machine with a large loading area for cargo transport.",
  image: "/products/stair-climbing-machines/jcq-l.webp",
},
{
  name: "JCL",
  slug: "jcl",
  description:
    "Heavy-duty electric stair-climbing machine designed for professional material transport.",
  image: "/products/stair-climbing-machines/jcl.webp",
},
],
};

export default function Header() {
  const t = useTranslations("nav");
const locale = useLocale();
const pathname = usePathname();
const router = useRouter();

const changeLanguage = (newLocale: "en" | "fr" | "ar") => {
  router.replace(pathname, { locale: newLocale });
};
  const [menuOpen, setMenuOpen] = useState(false);

  const [activeCategory, setActiveCategory] = useState(categories[0].slug);

  const activeCategoryInfo = categories.find(
    (category) => category.slug === activeCategory
  );

  const activeProducts = products[activeCategory] || [];
const [searchQuery, setSearchQuery] = useState("");
const [searchOpen, setSearchOpen] = useState(false);

const searchableProducts = categories.flatMap((category) =>
  (products[category.slug] || []).map((product) => ({
    ...product,
    categoryName: category.name,
    categorySlug: category.slug,
  }))
);

const normalizedSearch = searchQuery.trim().toLowerCase();

const searchResults = normalizedSearch
  ? searchableProducts
      .filter((product) => {
        const text =
          `${product.name} ${product.description} ${product.categoryName}`.toLowerCase();

        return text.includes(normalizedSearch);
      })
      .slice(0, 8)
  : [];
  return (
    <header className="sticky top-0 z-50 hidden border-b border-zinc-200 bg-white md:block">
      <div className="relative mx-auto flex max-w-[1450px] items-center justify-between gap-5 px-10 py-5">
        {/* LOGO */}
 <div className="flex shrink-0 items-center gap-4">
  <a href="/" className="shrink-0">
    <Image
      src="/jin-yang-hu-logo.png"
      alt="JIN YANG HU"
      width={145}
      height={45}
      className="h-auto w-[145px]"
      priority
    />
  </a>

  <span className="hidden whitespace-nowrap text-sm text-zinc-500 2xl:inline">
  Industrial Lifting and Transport Solutions
</span>
</div>

        {/* NAVIGATION */}
        <nav className="ml-10 flex items-center gap-6 whitespace-nowrap text-base font-medium text-zinc-900">
          <Link
            href="/"
            className="text-sm font-semibold text-zinc-900"
          >
            {t("home")}
          </Link>

          {/* PRODUCTS */}
          <div
  className="relative"
  onMouseEnter={() => {
  setMenuOpen(true);
activeCategory
  if (!activeCategory) {
    setActiveCategory(categories[0].slug);
  }
}}
  onMouseLeave={() => setMenuOpen(false)}
>
            <button
  type="button"
  onMouseEnter={() => setMenuOpen(true)}
  onFocus={() => {
    setMenuOpen(true);

    if (!activeCategory) {
      setActiveCategory(categories[0].slug);
    }
  }}
  className="flex items-center gap-1 text-sm font-semibold text-zinc-900"
>
  {t("products")}
  <span className="text-[10px]">▼</span>
</button>

            {menuOpen && (
              <div className="absolute left-1/2 top-full z-[9999] w-[960px] -translate-x-1/2 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl">
                <div className="grid grid-cols-[320px_1fr]">
                  {/* LEFT CATEGORIES */}
                  <div className="border-r border-zinc-200 bg-zinc-50 p-4">
                    <p className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-zinc-400">
                      Product Categories
                    </p>

                    <div>
                      {categories.map((category) => (
                        <button
                          key={category.slug}
                          type="button"
                          onMouseEnter={() =>
                            setActiveCategory(category.slug)
                          }
                          className={`
                            flex w-full items-center justify-between rounded-lg
                            px-3 py-3 text-left text-sm transition
                            ${
                              activeCategory === category.slug
                                ? "bg-orange-500 font-semibold text-white"
                                : "text-zinc-700 hover:bg-zinc-200"
                            }
                          `}
                        >
                          <span>{category.name}</span>
                          <span>›</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* RIGHT PRODUCTS */}
                  <div className="p-7">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-orange-500">
                        Category
                      </p>

                      <h3 className="mt-1 text-2xl font-black text-zinc-900">
                        {activeCategoryInfo?.name}
                      </h3>
                    </div>

                    {activeProducts.length > 0 ? (
                      <div className="mt-6 grid max-h-[500px] grid-cols-3 gap-4 overflow-y-auto pr-1">
                        {activeProducts.map((product) => (
                          <Link
                            key={product.slug}
                            href={`/products/${activeCategory}/${product.slug}`}
                            className="group overflow-hidden rounded-xl border border-zinc-200 bg-white transition hover:border-orange-300 hover:bg-orange-50 hover:shadow-md"
                            onClick={() => setMenuOpen(false)}
                          >
                            {product.image && (
                              <div className="relative h-24 w-full overflow-hidden bg-white">
                                <Image
                                  src={product.image}
                                  alt={product.name}
                                  fill
                          unoptimized
                                  sizes="300px"
                                  className="object-contain p-2 transition duration-300 group-hover:scale-105"
                                />
                              </div>
                            )}

                            <div className="p-4">
                              <div className="flex items-center justify-between gap-3">
                                <h4 className="font-bold text-zinc-900 group-hover:text-orange-500">
                                  {product.name}
                                </h4>

                                <span className="shrink-0 text-orange-500">
                                  →
                                </span>
                              </div>

                              <p className="mt-2 text-sm leading-6 text-zinc-500">
                                {product.description}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <div className="mt-8 rounded-xl border border-zinc-200 bg-zinc-50 p-8">
                        <p className="font-semibold text-zinc-900">
                          Products will be added soon.
                        </p>

                        <p className="mt-2 text-sm leading-6 text-zinc-500">
                          New products for this category will be available
                          here soon.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* BOTTOM BAR */}
                <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-950 px-6 py-4 text-white">
                  <div>
                    <p className="font-semibold">
                      Need help choosing the right equipment?
                    </p>

                    <p className="mt-1 text-xs text-zinc-400">
                      Our sales team can recommend the suitable model for
                      your application.
                    </p>
                  </div>

                  <Link
                    href="/#contact"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-orange-600"
                  >
                    Contact Sales
                  </Link>
                </div>
              </div>
            )}
          </div>
<Link
  href="/product-videos"
  className="text-sm font-semibold text-zinc-900"
>
  {t("productVideos")}
</Link>
          <Link
            href="/#about"
            className="text-sm font-semibold text-zinc-900"
          >
            {t("about")}
          </Link>

          <Link
            href="/#contact"
            className="text-sm font-semibold text-zinc-900"
          >
            {t("contact")}
          </Link>
        </nav>
{/* PRODUCT SEARCH */}
<div className="relative hidden xl:block">
  <div
    className={`flex h-11 w-[260px] items-center gap-2 rounded-xl border px-3 transition ${
      searchOpen
        ? "border-orange-400 bg-white shadow-sm"
        : "border-zinc-200 bg-zinc-50"
    }`}
  >
    {/* SEARCH ICON */}
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0 fill-none stroke-zinc-400"
      strokeWidth="2"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>

    <input
      type="search"
      value={searchQuery}
      placeholder="Search products..."
      aria-label="Search products"
      onChange={(e) => {
        setSearchQuery(e.target.value);
        setSearchOpen(true);
      }}
      onFocus={() => {
        setSearchOpen(true);
        setMenuOpen(false);
      }}
      onBlur={() => {
        setTimeout(() => {
          setSearchOpen(false);
        }, 150);
      }}
      className="min-w-0 flex-1 bg-transparent text-sm text-zinc-900 outline-none placeholder:text-zinc-400"
    />

    {searchQuery && (
      <button
        type="button"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => {
          setSearchQuery("");
          setSearchOpen(true);
        }}
        className="flex h-6 w-6 items-center justify-center rounded-full text-zinc-400 transition hover:bg-zinc-200 hover:text-zinc-700"
      >
        ×
      </button>
    )}
  </div>

  {/* SEARCH RESULTS */}
  {searchOpen && searchQuery.trim() && (
    <div className="absolute right-0 top-[calc(100%+10px)] z-[120] w-[390px] overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl">

      <div className="border-b border-zinc-100 px-4 py-3">
        <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
          Product Search
        </p>
      </div>

      {searchResults.length > 0 ? (
        <div className="max-h-[430px] overflow-y-auto p-2">
          {searchResults.map((product) => (
            <Link
              key={`${product.categorySlug}-${product.slug}`}
              href={`/products/${product.categorySlug}/${product.slug}`}
              onClick={() => {
                setSearchOpen(false);
                setSearchQuery("");
              }}
              className="group flex items-center gap-3 rounded-xl p-3 transition hover:bg-orange-50"
            >
              {/* IMAGE */}
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-zinc-100 bg-white">
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                          unoptimized
                    sizes="56px"
                    className="object-contain p-1"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs font-bold text-zinc-300">
                    JYH
                  </div>
                )}
              </div>

              {/* PRODUCT INFO */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <p className="truncate text-sm font-bold text-zinc-900 group-hover:text-orange-500">
                    {product.name}
                  </p>

                  <span className="shrink-0 text-orange-500">
                    →
                  </span>
                </div>

                <p className="mt-1 truncate text-xs text-zinc-500">
                  {product.categoryName}
                </p>

                <p className="mt-1 truncate text-xs text-zinc-400">
                  {product.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="px-5 py-7 text-center">
          <p className="font-semibold text-zinc-900">
            No products found
          </p>

          <p className="mt-1 text-sm text-zinc-500">
            Try another model or product name.
          </p>
        </div>
      )}
    </div>
  )}
</div>
{/* LANGUAGE SELECTOR */}
<div className="flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 p-1">
  <button
    type="button"
    onClick={() => changeLanguage("en")}
    className={`rounded-md px-2.5 py-1.5 text-xs font-bold transition ${
      locale === "en"
        ? "bg-orange-500 text-white"
        : "text-zinc-600 hover:bg-white"
    }`}
  >
    EN
  </button>

  <button
    type="button"
    onClick={() => changeLanguage("fr")}
    className={`rounded-md px-2.5 py-1.5 text-xs font-bold transition ${
      locale === "fr"
        ? "bg-orange-500 text-white"
        : "text-zinc-600 hover:bg-white"
    }`}
  >
    FR
  </button>

  <button
    type="button"
    onClick={() => changeLanguage("ar")}
    className={`rounded-md px-2.5 py-1.5 text-xs font-bold transition ${
      locale === "ar"
        ? "bg-orange-500 text-white"
        : "text-zinc-600 hover:bg-white"
    }`}
  >
    AR
  </button>
</div>

        {/* QUOTE */}
        <div>
          <QuoteModal />
        </div>
      </div>
    </header>
  );
}