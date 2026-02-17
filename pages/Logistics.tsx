import React from "react";
import Section from "../components/Section";
import ImagePlaceholder from "../components/ImagePlaceholder";
import TextReveal from "../components/TextReveal";
import { CITIES } from "../constants";
import { motion } from "framer-motion";

const Logistics: React.FC = () => {
  return (
    <div className="pt-32">
      {/* HERO (left big copy / right ship) */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-16">
          {/* Left: Big copy that fills space */}
          <div className="lg:col-span-5 bg-stone-50 rounded-2xl p-10 md:p-12 flex flex-col justify-between min-h-[55vh]">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-2 h-2 rounded-full bg-afri-green" />
                <span className="text-5xl md:text-7xl lg:text-[82px] font-extrabold leading-[0.92] tracking-tight text-afri-black" style={{ fontSize: "40px" }}>
                  Logistics & Warehousing
                </span>
              </div>

              <TextReveal
                as="h1"
                className="text-5xl md:text-7xl lg:text-[82px] font-extrabold leading-[0.92] tracking-tight text-afri-black"
              >
                Integrated <br />
                Logistics <br />
                Chain
              </TextReveal>

              <p className="text-lg md:text-xl text-stone-600 mt-6 leading-relaxed">
                AFRIFOOD coordinates import flows, warehousing, and nationwide distribution
                to keep essential FMCG products available across the DRC—fast, safe, and reliable.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "Import & transit",
                  "Warehousing",
                  "Quality control",
                  "Distribution",
                ].map((t) => (
                  <span
                    key={t}
                    className="px-4 py-2 rounded-full bg-white border border-stone-200 text-sm text-stone-700"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom stats strip (fills the left block nicely) */}
            <div className="mt-10 pt-8 border-t border-stone-200/70">
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <p className="text-2xl md:text-3xl font-bold text-afri-black">55+</p>
                  <p className="text-[11px] uppercase tracking-widest text-stone-500 mt-1">
                    Stores
                  </p>
                </div>
                <div>
                  <p className="text-2xl md:text-3xl font-bold text-afri-black">7+</p>
                  <p className="text-[11px] uppercase tracking-widest text-stone-500 mt-1">
                    Warehouses
                  </p>
                </div>
                <div>
                  <p className="text-2xl md:text-3xl font-bold text-afri-black">DRC</p>
                  <p className="text-[11px] uppercase tracking-widest text-stone-500 mt-1">
                    Coverage
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Ship */}
          <div className="lg:col-span-7 overflow-hidden rounded-2xl shadow-2xl bg-white">
            <ImagePlaceholder
              label="USE AFRIFOOD IMAGE: Logistics Hero Ship"
              height="h-[55vh] lg:h-full"
              className="w-full"
            />
          </div>
        </div>

        {/* Below hero: text + map card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left text */}
          <div className="lg:col-span-7">
            <h3 className="text-lg font-bold uppercase tracking-wider mb-4">
              From manufacturers to customers
            </h3>

            <p className="text-stone-600 leading-relaxed text-lg">
              We work with strategic partners to move goods efficiently in time and cost.
              Our network spans across the DRC to support retailers, wholesalers, and
              distributors—ensuring availability, consistency, and strong service quality.
            </p>

            <div className="mt-8 bg-white p-8 rounded-2xl border border-stone-100 shadow-sm">
              <h4 className="text-afri-green font-bold mb-5 uppercase text-sm">
                Key success factors
              </h4>

              <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: "Supply Chain", desc: "Reliable sourcing & coordination" },
                  { title: "Logistics", desc: "Optimized transport & planning" },
                  { title: "Warehousing", desc: "Secure storage & order preparation" },
                ].map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <div className="mt-2 w-1.5 h-1.5 rounded-full bg-afri-black flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-afri-black">{item.title}</p>
                      <p className="text-sm text-stone-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right map */}
          <div className="lg:col-span-5">
            <div className="bg-stone-50 rounded-2xl p-8 border border-stone-100 shadow-sm">
              <h3 className="text-lg font-bold uppercase tracking-wider mb-4">
                Coverage network
              </h3>

              <div className="rounded-xl overflow-hidden mb-6 bg-white">
                <ImagePlaceholder
                  label="USE AFRIFOOD IMAGE: Logistics Map"
                  height="h-64"
                  className="rounded-xl"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                {CITIES.map((city, idx) => (
                  <motion.div
                    key={city}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.06 }}
                    className="px-5 py-2.5 bg-white border border-stone-200 rounded-full text-afri-black font-medium"
                  >
                    {city}
                  </motion.div>
                ))}
                <div className="px-5 py-2.5 border border-stone-300 rounded-full text-stone-500 italic bg-white">
                  + expanding regions
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* WAREHOUSING FEATURE (white section, premium, not another dark block) */}
      <Section className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 bg-stone-900 text-white rounded-2xl p-10 md:p-12 border border-stone-800 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-afri-green" />
              <span className="text-xs font-bold tracking-widest uppercase text-stone-300">
                Warehousing & Handling
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Secure storage. <br />
              Fast dispatch. <br />
              Reliable availability.
            </h2>

            <p className="text-stone-300 mt-6 leading-relaxed">
              We manage stock organization, order preparation, and dispatch with strict handling
              processes—reducing delays and improving delivery performance across the country.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3">
              {[
                "Secure warehouse storage & handling",
                "Order preparation & dispatch",
                "Support for wholesalers & retailers",
              ].map((t) => (
                <div key={t} className="flex items-center gap-3 text-stone-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-afri-green" />
                  <span className="text-sm">{t}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 overflow-hidden rounded-2xl bg-white shadow-xl border border-stone-100">
            <ImagePlaceholder
              label="USE AFRIFOOD IMAGE: Logistics Warehouse"
              height="h-[45vh] lg:h-full"
              className="w-full"
            />
          </div>
        </div>
      </Section>

      {/* PROCESS (single dark section, premium cards) */}
      <Section className="bg-stone-900 text-white">
        <div className="text-center mb-14">
          <p className="text-xs font-bold tracking-widest uppercase text-stone-400 mb-3">
            Our operating flow
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">The Process</h2>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[1px] bg-stone-700 -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {[
              {
                title: "Sourcing",
                desc: "Selecting manufacturers and confirming supply availability.",
              },
              {
                title: "Quality Check",
                desc: "Verification of standards before dispatch and reception.",
              },
              {
                title: "Warehousing",
                desc: "Secure storage, stock organization, and order preparation.",
              },
              {
                title: "Distribution",
                desc: "Planned deliveries across cities and partner networks.",
              },
            ].map((step, idx) => (
              <motion.div
                key={step.title}
                initial={{ y: 16, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.18 }}
                className="bg-stone-800 p-8 rounded-2xl border border-stone-700 text-center"
              >
                <div className="w-10 h-10 rounded-full bg-afri-green flex items-center justify-center text-white font-bold mx-auto mb-5">
                  {idx + 1}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-stone-400 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Logistics;
