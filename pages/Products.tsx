import React, { useMemo, useState } from "react";
import Section from "../components/Section";
import ImagePlaceholder from "../components/ImagePlaceholder";
import TextReveal from "../components/TextReveal";
import Button from "../components/Button";
import { PRODUCTS_DATA, RoutePath } from "../constants";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const Products: React.FC = () => {
  const [filter, setFilter] = useState<"all" | "food" | "non-food">("all");

  const filteredProducts = useMemo(() => {
    return PRODUCTS_DATA.filter((p) => (filter === "all" ? true : p.type === filter));
  }, [filter]);

  return (
    <div className="pt-32">
      {/* Hero */}
      <Section className="!py-0">
        {/* ✅ Wider container only for this page */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="max-w-4xl space-y-6 mb-16">
            <TextReveal as="h1" className="text-5xl md:text-7xl font-bold">
              OUR CATEGORIES
            </TextReveal>

            <p className="text-xl text-stone-600 max-w-2xl">
              Here's a list of our main food products. We are also looking to expand our products range.
            </p>

            <div className="inline-block px-4 py-2 bg-afri-green/10 text-afri-green rounded-full text-sm font-medium tracking-wide">
              RANGE OF PRODUCTS / HIGH QUALITY
            </div>

            <p className="text-stone-500">
              Premium products from all the most renowned manufacturers in the world.
            </p>
          </div>

          {/* Filter Chips */}
          <div className="flex gap-3 md:gap-4 mb-12 border-b border-stone-200 pb-4 overflow-x-auto">
            {(["all", "food", "non-food"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`text-sm uppercase tracking-wider font-medium px-4 py-2 rounded-full transition-colors whitespace-nowrap ${
                  filter === f
                    ? "bg-afri-black text-white"
                    : "text-stone-400 hover:text-afri-black hover:bg-stone-100"
                }`}
              >
                {f.replace("-", " ")}
              </button>
            ))}
          </div>

          {/* ✅ Wider grid */}
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-14">
            <AnimatePresence>
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="group"
                >
                  <div className="overflow-hidden rounded-2xl mb-4 bg-white shadow-sm border border-stone-100">
                    <ImagePlaceholder
                      label={product.imageLabel}
                      height="h-56 md:h-64 lg:h-72"
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <h3 className="text-xl font-bold mb-2 group-hover:text-afri-green transition-colors">
                    {product.category}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {product.items.map((item) => (
                      <span
                        key={item}
                        className="px-2 py-1 bg-stone-100 rounded text-[10px] uppercase tracking-wide text-stone-600"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* ✅ More card matches height + layout */}
            <div className="flex flex-col justify-center items-center p-10 border border-dashed border-stone-300 rounded-2xl bg-stone-50 min-h-[320px]">
              <h3 className="text-lg font-medium mb-4 text-center">Looking for something else?</h3>
              <Link to={RoutePath.CONTACT}>
                <Button variant="outline">Request Catalog</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Request Panel */}
      <Section bgColor="bg-afri-black text-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Need a custom quote?</h2>
              <p className="text-stone-400">We handle large-scale orders efficiently.</p>
            </div>
            <Link to={RoutePath.CONTACT}>
              <Button
                variant="primary"
                className="!bg-white !text-afri-black hover:!bg-stone-200"
              >
                Request a Quote
              </Button>
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Products;
