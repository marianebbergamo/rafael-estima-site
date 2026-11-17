import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ConversionDock() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollPercent = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      setVisible(scrollPercent > 0.15);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed bottom-0 left-0 right-0 z-40 bg-[#636B46] hidden md:block"
        >
          <div className="max-w-7xl mx-auto px-12 flex items-center justify-between h-14">
            <p className="text-[#F2F0E9]/80 text-sm">
              Pronto para redefinir a trajetória do seu negócio?
            </p>
            <a
              href="#contato"
              className="bg-[#F2F0E9] text-[#121212] px-6 py-2 text-xs tracking-widest uppercase font-medium hover:bg-white transition-colors"
            >
              Conversar agora
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
