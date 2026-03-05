"use client";

import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Car, Trophy, Globe2, Wrench } from "lucide-react";
import { useSettings } from "@/app/context/SettingsContext";

export default function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const { t } = useSettings();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const stats = [
    {
      icon: Car,
      value: "500+",
      label: mounted ? t("stats.luxuryCars") : "Luxury Cars",
      description: mounted ? t("stats.luxuryCarsDesc") : "In our collection",
    },
    {
      icon: Trophy,
      value: "12",
      label: mounted ? t("stats.premiumBrands") : "Premium Brands",
      description: mounted ? t("stats.premiumBrandsDesc") : "World-renowned",
    },
    {
      icon: Globe2,
      value: "45+",
      label: mounted ? t("stats.countries") : "Countries",
      description: mounted ? t("stats.countriesDesc") : "Global reach",
    },
    {
      icon: Wrench,
      value: "25+",
      label: mounted ? t("stats.yearsExp") : "Years Experience",
      description: mounted ? t("stats.yearsExpDesc") : "Industry expertise",
    },
  ];

  return (
    <section
      id="about"
      className="py-32 bg-white dark:bg-neutral-950"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-linear-to-br from-neutral-900 via-neutral-800 to-neutral-900 dark:from-neutral-800 dark:via-neutral-900 dark:to-neutral-950 p-12 md:p-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl" />
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />

          <div className="relative z-10">
            <div className="text-center mb-16">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
                className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                {mounted ? t("stats.title1") : "Numbers That"}{" "}
                <span className="text-amber-400">
                  {mounted ? t("stats.speak") : "Speak"}
                </span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-neutral-400 text-lg max-w-lg mx-auto"
              >
                {mounted
                  ? t("stats.description")
                  : "Our track record speaks for itself."}
              </motion.p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.15 * index }}
                  className="text-center group"
                >
                  <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-amber-500/20 group-hover:border-amber-500/30 transition-all duration-500">
                    <stat.icon
                      size={24}
                      className="text-amber-400"
                      strokeWidth={1.5}
                    />
                  </div>
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-lg font-semibold text-white/80 mb-1">
                    {stat.label}
                  </div>
                  <div className="text-sm text-neutral-500">
                    {stat.description}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
