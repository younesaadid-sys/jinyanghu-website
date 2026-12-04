
"use client";

import QuoteModal from "@/app/components/QuoteModal";
import { useMemo, useState } from "react";
import { Icon } from "@iconify/react";

type Capacity = {
  value: string;
  label: string;
  description: string;
  tooltip?: string;
  specifications?: Specification[];
};

type AboutItem = {
  title: string;
  text: string;
};

type Specification = {
  label: string;
  value: string;
};

type ProductOptionsProps = {
  productName: string;
  capacities: Capacity[];
  aboutItems: AboutItem[];
  specifications?: Specification[];
  defaultCapacity?: string;
};

export default function ProductOptions({
  productName,
  capacities,
  aboutItems,
  specifications = [],
  defaultCapacity,
}: ProductOptionsProps) {
  const firstCapacity =
    defaultCapacity || capacities[0]?.value || "";

  const [selectedCapacity, setSelectedCapacity] =
  useState(firstCapacity);

const selectedOption =
  capacities.find(
    (capacity) => capacity.value === selectedCapacity
  ) || capacities[0];

const activeSpecifications =
  selectedOption?.specifications ?? specifications;

// Apply the new comparison layout only to stair climbers.
const isStairClimber = /stair[\s-]*climb/i.test(productName);

  const getSpecification = (label: string) =>
    specifications.find(
      (spec) =>
        spec.label.trim().toLowerCase() ===
        label.toLowerCase()
    )?.value;

  // Use the model names already supplied in specifications.
  const modelNames = useMemo(() => {
    const models = specifications.find(
      (spec) => spec.label.toLowerCase() === "models"
    );

    if (!models) return [];

    return models.value
      .split(/\s*\/\s*|,\s*/)
      .map((name) => name.trim())
      .filter(Boolean);
  }, [specifications]);

  const getModelName = (index: number) => {
    if (modelNames.length === capacities.length) {
      return modelNames[index];
    }

    return capacities[index]?.value || "Model";
  };

  // Each capacity becomes one row in the comparison table.
  // Unassigned specifications remain unchanged for each row.
  const specificationColumns = specifications.filter(
    (spec) =>
      !["models", "load capacity"].includes(
        spec.label.trim().toLowerCase()
      )
  );

  const selectedIndex = Math.max(
    0,
    capacities.findIndex(
      (capacity) => capacity.value === selectedCapacity
    )
  );

  const selectedModel = getModelName(selectedIndex);

  const fallbackAboutItems: AboutItem[] = [
    {
      title: "Model",
      text: `${selectedModel} — ${selectedCapacity} configuration.`,
    },
    {
      title: "Load Capacity",
      text: `The selected configuration has a listed load capacity of ${selectedCapacity}.`,
    },
    ...specificationColumns.map((spec) => ({
      title: spec.label,
      text: `Listed specification: ${spec.value}.`,
    })),
  ];

  // Preserve existing product copy if supplied.
  // Otherwise show the verified data passed into this component.
  const displayAboutItems =
    aboutItems && aboutItems.length > 0
      ? aboutItems
      : isStairClimber
      ? fallbackAboutItems
      : [];

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">

        {/* HEADER */}
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-500">
            Available Configurations
          </p>

          <h2 className="mt-3 text-3xl font-black text-zinc-900 md:text-4xl">
            Choose the load capacity for your application
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-600">
            Select the required load capacity. Our sales team
            can recommend the most suitable configuration
            for your working environment and application.
          </p>
        </div>

        {/* SELECTED CAPACITY */}
{capacities.length > 1 && (
  <div className="mt-10 flex flex-wrap items-center gap-3">
    <span className="text-sm font-semibold text-zinc-500">
      Selected:
    </span>

    <span className="rounded-full bg-zinc-950 px-4 py-2 text-sm font-bold text-white">
      {selectedCapacity}
    </span>
  </div>
)}
        {/* CAPACITY OPTIONS */}
{capacities.length > 1 && (
  <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {capacities.map((capacity) => {
            const active =
              selectedCapacity === capacity.value;

            return (
              <button
                key={capacity.value}
                type="button"
                onClick={() =>
                  setSelectedCapacity(capacity.value)
                }
                className={`group relative min-h-[165px] rounded-2xl border-2 p-5 text-left transition duration-300 ${
                  active
                    ? "border-orange-500 bg-orange-50 shadow-lg shadow-orange-500/10"
                    : "border-zinc-200 bg-white hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg"
                }`}
              >
                {capacity.tooltip && (
                  <div className="pointer-events-none absolute left-1/2 top-[-42px] z-20 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-zinc-950 px-3 py-2 text-xs font-semibold text-white shadow-lg group-hover:block">
                    {capacity.tooltip}
                  </div>
                )}

                {active && (
                  <div className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 text-white">
                    <Icon
                      icon="mdi:check"
                      className="text-base"
                    />
                  </div>
                )}

                <div
                  className={`text-2xl font-black ${
                    active
                      ? "text-orange-500"
                      : "text-zinc-900"
                  }`}
                >
                  {capacity.value}
                </div>

                <div className="mt-2 text-sm font-bold text-zinc-900">
                  {capacity.label}
                </div>

                <div className="mt-2 text-xs leading-5 text-zinc-500">
                  {capacity.description}
                </div>

                <div
                  className={`mt-4 text-xs font-bold ${
                    active
                      ? "text-orange-500"
                      : "text-zinc-400"
                  }`}
                >
                  Request Quote
                </div>
              </button>
            );
            })}
  </div>
)}

        {/* REQUEST QUOTE CTA */}
        <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-orange-500 p-6 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-xl font-black">
              Need the {selectedCapacity} configuration?
            </h3>

            <p className="mt-1 text-sm text-orange-100">
              Contact our sales team for technical details
              and quotation.
            </p>
          </div>

          <QuoteModal
            buttonText={`Request Price for ${selectedCapacity}`}
            product={productName}
            capacity={selectedCapacity}
          />
        </div>

        {/* ABOUT THIS ITEM */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50">

          <div className="border-b border-zinc-200 bg-zinc-950 px-6 py-5 text-white">
            <div className="flex items-center gap-3">
              <Icon
                icon="mdi:information-outline"
                className="text-2xl text-orange-500"
              />

              <div>
                <h3 className="text-xl font-black">
                  About This Item
                </h3>

                <p className="mt-1 text-sm text-zinc-400">
                  {productName}
                  {isStairClimber && selectedCapacity
                    ? ` — ${selectedCapacity}`
                    : ""}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-5 p-6 md:p-8">
            {displayAboutItems.length > 0 ? (
              displayAboutItems.map((item, index) => (
                <div
                  key={`${item.title}-${index}`}
                  className="flex gap-4"
                >
                  <Icon
                    icon="mdi:check-circle"
                    className="mt-1 shrink-0 text-xl text-orange-500"
                  />

                  <p className="leading-7 text-zinc-700">
                    <span className="font-bold text-zinc-900">
                      {item.title}:
                    </span>{" "}
                    {item.text}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-sm text-zinc-500">
                Product details will be added when
                confirmed technical information is available.
              </p>
            )}

            {isStairClimber &&
              (aboutItems?.length ?? 0) > 0 &&
              selectedOption && (
                <div className="flex gap-4 border-t border-zinc-200 pt-5">
                  <Icon
                    icon="mdi:check-circle"
                    className="mt-1 shrink-0 text-xl text-orange-500"
                  />

                  <p className="leading-7 text-zinc-700">
                    <span className="font-bold text-zinc-900">
                      Selected Configuration:
                    </span>{" "}
                    {selectedModel} — {selectedCapacity}.
                    {" "}
                    {selectedOption.description}
                  </p>
                </div>
              )}
          </div>
        </div>

        {/* PRODUCT SPECIFICATIONS */}
        {isStairClimber ? (
          <section className="mt-16">

            {/* HEADING LIKE JA SERIES */}
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6A00]">
                TECHNICAL DATA
              </p>

              <h2 className="mt-3 text-3xl font-black text-zinc-900 md:text-4xl">
                Product Specifications
              </h2>

              <p className="mt-3 text-sm text-zinc-600">
                Compare available models and technical
                specifications.
              </p>
            </div>

            {/* ORANGE COMPARISON TABLE */}
            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] border-collapse text-left text-sm">

                  <thead>
                    <tr className="bg-[#FF6A00] text-white">

                      <th className="whitespace-nowrap border-r border-white/20 px-5 py-4 font-bold">
                        Model
                      </th>

                      <th className="whitespace-nowrap border-r border-white/20 px-5 py-4 font-bold">
                        Load Capacity
                      </th>

                      {specificationColumns.map((spec) => (
                        <th
                          key={spec.label}
                          className="whitespace-nowrap border-r border-white/20 px-5 py-4 font-bold"
                        >
                          {spec.label}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {capacities.map((capacity, index) => {
                      const active =
                        selectedCapacity === capacity.value;

                      return (
                        <tr
                          key={capacity.value}
                          className={`transition ${
                            active
                              ? "bg-orange-50"
                              : index % 2 === 0
                              ? "bg-white"
                              : "bg-zinc-50"
                          }`}
                        >
                          <td className="border-b border-r border-zinc-200 px-5 py-4">
                            <button
                              type="button"
                              onClick={() =>
                                setSelectedCapacity(capacity.value)
                              }
                              className="font-extrabold text-[#FF6A00] hover:underline"
                            >
                              {getModelName(index)}
                            </button>
                          </td>

                          <td className="border-b border-r border-zinc-200 px-5 py-4 font-semibold text-zinc-800">
                            {capacity.value}
                          </td>

                          {specificationColumns.map((spec) => (
                            <td
                              key={`${capacity.value}-${spec.label}`}
                              className="whitespace-nowrap border-b border-r border-zinc-200 px-5 py-4 text-zinc-700"
                            >
                              {spec.value}
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>

                </table>
              </div>
            </div>

            <p className="mt-4 text-xs leading-6 text-zinc-500">
              Specifications shared across the product series
              are shown as supplied. Where multiple technical
              options are listed, their assignment to individual
              models must be confirmed with the manufacturer.
            </p>

          </section>
        ) : (
          activeSpecifications.length > 0 && (
            <div className="mt-8 overflow-hidden rounded-3xl border border-zinc-200 bg-white">

              {/* ORIGINAL DESIGN FOR OTHER PRODUCTS */}
              <div className="bg-zinc-950 px-6 py-5 text-white">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-500">
                  Technical Data
                </p>

                <h3 className="mt-2 text-2xl font-black">
                  Product Specifications
                </h3>
              </div>

              <div className="divide-y divide-zinc-200">
                {activeSpecifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-2 px-6 py-4 md:grid-cols-[260px_1fr]"
                  >
                    <div className="font-bold text-zinc-900">
                      {spec.label}
                    </div>

                    <div className="text-zinc-600">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )
        )}

      </div>
    </section>
  );
}
