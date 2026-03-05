"use client";

import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { useSettings } from "@/app/context/SettingsContext";

export default function Newsletter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const { t } = useSettings();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section className="py-32 bg-neutral-50 dark:bg-neutral-950" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[2.5rem] bg-linear-to-r from-amber-50 via-white to-amber-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900 border border-amber-100/60 dark:border-neutral-700 p-12 md:p-20 text-center"
        >
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-amber-200/20 dark:bg-amber-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-amber-100/30 dark:bg-amber-500/5 rounded-full blur-3xl" />

          <div className="relative z-10">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-block px-4 py-1.5 bg-amber-100 dark:bg-amber-900/40 rounded-full text-sm font-medium text-amber-700 dark:text-amber-400 mb-6"
            >
              {mounted ? t("newsletter.badge") : "Newsletter"}
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white mb-4"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              {mounted ? t("newsletter.title1") : "Never Miss a"} <span className="gradient-text">{mounted ? t("newsletter.launch") : "Launch"}</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg text-neutral-500 dark:text-neutral-400 max-w-lg mx-auto mb-10"
            >
              {mounted ? t("newsletter.description") : "Subscribe to our newsletter for exclusive previews."}
            </motion.p>

            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder={mounted ? t("newsletter.placeholder") : "Enter your email"}
                className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-400 transition-all"
              />
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-2xl font-medium hover:bg-neutral-800 dark:hover:bg-amber-500 dark:hover:text-white transition-all duration-300 hover:shadow-lg hover:shadow-neutral-900/20 dark:hover:shadow-black/30 shrink-0"
              >
                {mounted ? t("newsletter.subscribe") : "Subscribe"}
                <ArrowRight size={16} />
              </button>
            </motion.form>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-xs text-neutral-400 dark:text-neutral-500 mt-4"
            >
              {mounted ? t("newsletter.noSpam") : "No spam, unsubscribe anytime."}
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
