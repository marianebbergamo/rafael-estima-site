import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const brands = [
  {
    name: "PIB Plural Intelligence Business",
    src: "/images/logo-pib.png",
  },
];

const groupCompanies = ["Clínicas União", "Oral Unic", "Face Unic", "Lisô Laser", "We Scale"];

export default function BrandLogos() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div className="space-y-4 pt-2" ref={ref}>
      <div className="flex flex-wrap items-center gap-6 md:gap-10">
        {brands.map((b, i) => (
          <motion.div
            key={b.name}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 * i }}
            className="bg-[#121217] flex items-center justify-center px-5 py-4 h-24 w-auto min-w-[160px] overflow-hidden"
          >
            <img
              src={b.src}
              alt={b.name}
              className="h-full w-auto object-contain object-center"
            />
          </motion.div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {groupCompanies.map((name) => (
          <span
            key={name}
            className="text-[#121212]/40 text-xs tracking-wide border border-[#121212]/10 px-3 py-1.5"
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
