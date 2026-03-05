"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Image from "next/image";
import { useSettings } from "@/app/context/SettingsContext";

export default function Hero() {
  const { t } = useSettings();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-b from-neutral-50 via-white to-neutral-50 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-950"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large gradient circle */}
        <div className="absolute -top-40 -right-40 w-175 h-175 rounded-full bg-linear-to-br from-amber-100/60 to-orange-50/30 dark:from-amber-900/20 dark:to-orange-950/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-125 h-125 rounded-full bg-linear-to-tr from-neutral-100/80 to-amber-50/40 dark:from-neutral-800/40 dark:to-amber-950/20 blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        {/* Floating shapes */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-1/4 w-20 h-20 border border-amber-200/50 rounded-2xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/3 left-1/6 w-14 h-14 border border-neutral-200/60 rounded-full"
        />
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 left-1/4 w-3 h-3 bg-amber-400/30 rounded-full"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 dark:bg-amber-500/10 border border-amber-200/60 dark:border-amber-500/20 rounded-full text-amber-700 dark:text-amber-400 text-sm font-medium">
                <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
                {mounted ? t("hero.badge") : "Premium Sports Car Collection"}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-neutral-900 dark:text-white"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              {mounted ? t("hero.title1") : "Discover the"}{" "}
              <span className="gradient-text">
                {mounted ? t("hero.pinnacle") : "Pinnacle"}
              </span>{" "}
              {mounted ? t("hero.title2") : "of Automotive"}{" "}
              <span className="relative">
                {mounted ? t("hero.title3") : "Excellence"}
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 300 12"
                  fill="none"
                >
                  <path
                    d="M2 8C50 2 100 2 150 6C200 10 250 4 298 8"
                    stroke="#C8A050"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-neutral-500 dark:text-neutral-400 leading-relaxed max-w-lg"
            >
              {mounted
                ? t("hero.description")
                : "Experience the world's most prestigious automobiles."}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#collection"
                className="group inline-flex items-center gap-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 px-8 py-4 rounded-full font-medium text-base hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-all duration-300 hover:shadow-xl hover:shadow-neutral-900/20"
              >
                {mounted ? t("hero.viewCollection") : "View Collection"}
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
              <button className="group inline-flex items-center gap-3 px-6 py-4 rounded-full font-medium text-base text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors">
                <span className="w-12 h-12 rounded-full bg-white dark:bg-neutral-800 shadow-lg shadow-black/10 flex items-center justify-center group-hover:shadow-xl transition-shadow">
                  <Play size={16} fill="currentColor" className="ml-0.5" />
                </span>
                {mounted ? t("hero.watchShowreel") : "Watch Showreel"}
              </button>
            </motion.div>

            {/* Mini stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex items-center gap-8 pt-4"
            >
              {[
                {
                  value: "50+",
                  label: mounted ? t("hero.carModels") : "Car Models",
                },
                {
                  value: "12",
                  label: mounted ? t("hero.topBrands") : "Top Brands",
                },
                { value: "4.9", label: mounted ? t("hero.rating") : "Rating" },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-2xl font-bold text-neutral-900 dark:text-white">
                    {stat.value}
                  </div>
                  <div className="text-sm text-neutral-400 dark:text-neutral-500">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right side - Car visual */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Background ring */}
              <div className="absolute inset-8 rounded-full bg-linear-to-br from-amber-100 to-orange-50 dark:from-amber-900/30 dark:to-orange-950/20 opacity-60" />
              <div className="absolute inset-12 rounded-full bg-linear-to-br from-amber-50 to-white dark:from-amber-950/20 dark:to-neutral-900" />

              {/* Main car image area */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-[90%] h-[70%] rounded-3xl overflow-hidden shadow-2xl shadow-neutral-900/30">
                  <Image
                    src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&q=80&auto=format"
                    alt="Porsche 911 GT3 RS"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 90vw, 45vw"
                    priority
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="text-white/60 text-xs font-medium tracking-[0.3em] uppercase mb-1">
                      {mounted ? t("hero.featured") : "Featured"}
                    </div>
                    <div className="text-white text-xl font-bold">
                      Porsche 911 GT3 RS
                    </div>
                  </div>
                  {/* Speed lines */}
                  <motion.div
                    animate={{ x: [-200, 400] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute top-1/3 left-0 w-32 h-px bg-linear-to-r from-transparent via-amber-400/40 to-transparent"
                  />
                  <motion.div
                    animate={{ x: [-300, 400] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "linear",
                      delay: 1,
                    }}
                    className="absolute top-1/2 left-0 w-24 h-px bg-linear-to-r from-transparent via-white/20 to-transparent"
                  />
                  <motion.div
                    animate={{ x: [-100, 400] }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "linear",
                      delay: 0.5,
                    }}
                    className="absolute top-2/3 left-0 w-20 h-px bg-linear-to-r from-transparent via-amber-400/30 to-transparent"
                  />
                </div>
              </div>

              {/* Floating brand badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-8 right-8 glass rounded-2xl px-4 py-3 shadow-lg"
              >
                <div className="text-xs font-bold text-neutral-900 dark:text-white">
                  PORSCHE
                </div>
                <div className="text-[10px] text-neutral-500 dark:text-neutral-400">
                  Stuttgart, DE
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-12 left-4 glass rounded-2xl px-4 py-3 shadow-lg"
              >
                <div className="text-xs font-bold text-neutral-900 dark:text-white">
                  0-100 km/h
                </div>
                <div className="text-lg font-bold gradient-text">3.2s</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute bottom-24 right-0 glass rounded-2xl px-4 py-3 shadow-lg"
              >
                <div className="text-xs font-bold text-neutral-900 dark:text-white">
                  Power
                </div>
                <div className="text-lg font-bold gradient-text">525 HP</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-neutral-400 dark:text-neutral-500 tracking-widest uppercase">
          {mounted ? t("hero.scroll") : "Scroll"}
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 border-2 border-neutral-300 dark:border-neutral-600 rounded-full flex items-start justify-center p-1"
        >
          <div className="w-1 h-2 bg-neutral-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
