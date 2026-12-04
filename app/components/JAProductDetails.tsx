
"use client";

import { useState } from "react";

type JAModel = {
  model: string;
  towing: string;
  rated: string;
  motor: string;
  battery: string;
  wheels: string;
  steel: string;
  weight: string;
  description: string;
};

const models: JAModel[] = [
  {
    model: "JA-10T",
    towing: "10T",
    rated: "5T",
    motor: "500W × 2",
    battery: "48V60A",
    wheels: "4pcs 135×90",
    steel: "10mm",
    weight: "115KG",
    description:
      "The JA-10T is a compact electric tank transporter with a 10-ton towing capacity and a 5-ton rated load. Its dual 500W motor configuration is designed for industrial machinery handling.",
  },
  {
    model: "JA-20T",
    towing: "20T",
    rated: "10T",
    motor: "750W × 2",
    battery: "48V60A",
    wheels: "4pcs 135×90",
    steel: "10mm",
    weight: "120KG",
    description:
      "The JA-20T offers a 20-ton towing capacity and a 10-ton rated load. With two 750W motors, it provides a higher-capacity option for industrial load transportation.",
  },
  {
    model: "JA-25T",
    towing: "25T",
    rated: "12.5T",
    motor: "1000W × 2",
    battery: "48V60A",
    wheels: "4pcs 135×90",
    steel: "12mm",
    weight: "130KG",
    description:
      "The JA-25T combines a 25-ton towing capacity with a 12.5-ton rated load. It features dual 1000W motors and a 12mm steel plate for industrial moving applications.",
  },
  {
    model: "JA-30T",
    towing: "30T",
    rated: "15T",
    motor: "1000W × 2",
    battery: "48V60A",
    wheels: "4pcs 140×110",
    steel: "12mm",
    weight: "150KG",
    description:
      "The JA-30T is designed for industrial machinery transportation, offering a 30-ton towing capacity and a 15-ton rated load. It uses dual 1000W motors and four 140×110 drive wheels.",
  },
  {
    model: "JA-35T",
    towing: "35T",
    rated: "17.5T",
    motor: "1000W × 2",
    battery: "48V60A",
    wheels: "4pcs 140×110",
    steel: "12mm",
    weight: "180KG",
    description:
      "The JA-35T provides a 35-ton towing capacity and a 17.5-ton rated load. Its configuration includes two 1000W motors and a 12mm steel plate.",
  },
  {
    model: "JA-40T",
    towing: "40T",
    rated: "20T",
    motor: "1500W × 2",
    battery: "48V120A",
    wheels: "4pcs 140×140",
    steel: "16mm",
    weight: "180KG",
    description:
      "The JA-40T is a heavy-duty electric transporter with a 40-ton towing capacity and a 20-ton rated load. It features dual 1500W motors, a 48V120A battery specification, and a 16mm steel plate.",
  },
  {
    model: "JA-50T",
    towing: "50T",
    rated: "25T",
    motor: "2000W × 2",
    battery: "48V120A",
    wheels: "4pcs 140×140",
    steel: "16mm",
    weight: "210KG",
    description:
      "The JA-50T is built for heavier industrial load-moving requirements. It offers a 50-ton towing capacity, a 25-ton rated load, and two 2000W motors.",
  },
  {
    model: "JA-60T",
    towing: "60T",
    rated: "30T",
    motor: "3000W × 2",
    battery: "72V120A",
    wheels: "4pcs 165×150",
    steel: "18mm",
    weight: "220KG",
    description:
      "The JA-60T offers a 60-ton towing capacity and a 30-ton rated load. Its configuration includes two 3000W motors, a 72V120A battery specification, and four 165×150 drive wheels.",
  },
  {
    model: "JA-100T",
    towing: "100T",
    rated: "50T",
    motor: "2000W × 4",
    battery: "48V240A",
    wheels: "8pcs 140×140",
    steel: "20mm",
    weight: "600KG",
    description:
      "The JA-100T is the highest-capacity model in this listed JA Series range. It offers a 100-ton towing capacity and a 50-ton rated load, with four 2000W motors, eight drive wheels, and a 20mm steel plate.",
  },
];

export default function JAProductDetails() {
  const [selectedModel, setSelectedModel] = useState("JA-10T");

  const selected =
    models.find((item) => item.model === selectedModel) ||
    models[0];

  return (
    <div className="w-full bg-[#F5F5F5] py-16 sm:py-20">

      <div className="mx-auto max-w-6xl px-5 lg:px-8">

        {/* TECHNICAL SPECIFICATIONS */}
        <section>
          <p className="text-xs font-bold uppercase tracking-[3px] text-[#FF6A00]">
            TECHNICAL DATA
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-[#181818] sm:text-4xl">
            Product Specifications
          </h2>

          <p className="mt-3 text-sm text-gray-600">
            Compare available JA Series models and technical specifications.
          </p>

          <div className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1050px] border-collapse text-left text-sm">

                <thead>
                  <tr className="bg-[#FF6A00] text-white">
                    {[
                      "Model",
                      "Towing Capacity",
                      "Rated Load",
                      "Motor Power",
                      "Battery",
                      "Drive Wheels",
                      "Steel Plate",
                      "Net Weight",
                    ].map((heading) => (
                      <th
                        key={heading}
                        className="whitespace-nowrap border-r border-white/15 px-4 py-4 font-bold"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {models.map((item, index) => (
                    <tr
                      key={item.model}
                      className={
                        selectedModel === item.model
                          ? "bg-orange-50"
                          : index % 2 === 0
                          ? "bg-white"
                          : "bg-gray-50"
                      }
                    >
                      <td className="border-b border-gray-200 px-4 py-4">
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedModel(item.model)
                          }
                          className="font-extrabold text-[#FF6A00] hover:underline"
                        >
                          {item.model}
                        </button>
                      </td>

                      {[
                        item.towing,
                        item.rated,
                        item.motor,
                        item.battery,
                        item.wheels,
                        item.steel,
                        item.weight,
                      ].map((value, i) => (
                        <td
                          key={i}
                          className="whitespace-nowrap border-b border-l border-gray-200 px-4 py-4 text-gray-700"
                        >
                          {value}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          </div>
        </section>

        {/* ABOUT THIS ITEM */}
        <section className="mt-16">
          <p className="text-xs font-bold uppercase tracking-[3px] text-[#FF6A00]">
            PRODUCT DETAILS
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-[#181818] sm:text-4xl">
            About This Item
          </h2>

          <p className="mt-3 text-sm text-gray-600">
            Select a model to view its individual specifications.
          </p>

          {/* MODEL SELECTOR */}
          <div className="mt-7 flex flex-wrap gap-3">
            {models.map((item) => (
              <button
                key={item.model}
                type="button"
                onClick={() => setSelectedModel(item.model)}
                aria-pressed={selectedModel === item.model}
                className={`rounded-lg border px-5 py-3 text-sm font-bold transition ${
                  selectedModel === item.model
                    ? "border-[#FF6A00] bg-[#FF6A00] text-white"
                    : "border-gray-200 bg-white text-gray-700 hover:border-[#FF6A00]"
                }`}
              >
                {item.model}
              </button>
            ))}
          </div>

          {/* SELECTED MODEL INFO */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

            <div className="border-b border-gray-200 bg-[#FFF6EF] px-6 py-6 sm:px-9">
              <h3 className="text-2xl font-extrabold text-[#181818]">
                {selected.model} Electric Tank Transporter
              </h3>

              <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-700">
                {selected.description}
              </p>
            </div>

            {/* MODEL-SPECIFIC FEATURES */}
            <div className="grid gap-6 p-6 sm:grid-cols-2 sm:p-9">

              {[
                {
                  title: "Towing Capacity",
                  value: selected.towing,
                  text: "Specified towing capacity for this model.",
                },
                {
                  title: "Rated Load",
                  value: selected.rated,
                  text: "Specified rated load capacity.",
                },
                {
                  title: "Motor Configuration",
                  value: selected.motor,
                  text: "Motor power and quantity for this model.",
                },
                {
                  title: "Battery",
                  value: selected.battery,
                  text: "Battery specification listed for this model.",
                },
                {
                  title: "Drive Wheels",
                  value: selected.wheels,
                  text: "Drive wheel quantity and dimensions.",
                },
                {
                  title: "Steel Plate",
                  value: selected.steel,
                  text: "Specified steel plate thickness.",
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="flex gap-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF0E5] font-bold text-[#FF6A00]">
                    ✓
                  </div>

                  <div>
                    <h4 className="text-base font-extrabold text-[#181818]">
                      {feature.title}: {feature.value}
                    </h4>

                    <p className="mt-2 text-sm leading-6 text-gray-600">
                      {feature.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 px-6 py-5 text-sm text-gray-600 sm:px-9">
              <strong>Net Weight:</strong> {selected.weight}
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
