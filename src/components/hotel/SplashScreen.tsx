import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import logo from "@/assets/logo.png.asset.json";

const DURATION_MS = 1700;

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), DURATION_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-navy flex flex-col items-center justify-center"
        >
          <motion.img
            src={logo.url}
            alt="BZN Airport Hotel"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-32 h-32 object-contain"
            width={128}
            height={128}
          />
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "12rem" }}
            transition={{ duration: DURATION_MS / 1000, ease: "linear" }}
            className="h-0.5 bg-gold mt-8 rounded-full"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
