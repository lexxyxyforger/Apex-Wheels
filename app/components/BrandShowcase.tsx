"use client";

import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import AnimatedImage from "./AnimatedImage";
import Link from "next/link";
import { brands as brandData, getCarsByBrand } from "@/app/data/cars";
import { useSettings } from "@/app/context/SettingsContext";

const brands = brandData.map((b) => ({
  ...b,
  models: getCarsByBrand(b.name)
    .map((c) => c.name.replace(`${b.name} `, ""))
    .slice(0, 8)
    .join(" · "),
}));

export default function BrandShowcase() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useSettings();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section
      id="brands"
      className="py-32 bg-white dark:bg-neutral-950"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block px-4 py-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-full text-sm font-medium text-neutral-600 dark:text-neutral-300 mb-6"
          >
            {mounted ? t("brands.badge") : "Legendary Brands"}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white mb-6"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            {mounted ? t("brands.title1") : "World's Most"}{" "}
            <span className="gradient-text">
              {mounted ? t("brands.iconic") : "Iconic"}
            </span>{" "}
            {mounted ? t("brands.title2") : "Marques"}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-neutral-500 dark:text-neutral-400 leading-relaxed"
          >
            {mounted
              ? t("brands.description")
              : "From Italian passion to German precision, explore the brands that define automotive excellence."}
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {brands.map((brand, index) => (
            <Link key={brand.name} href={`/brands/${brand.slug}`}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.4, ease: "easeOut" },
                }}
                className="group relative bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-3xl overflow-hidden transition-all duration-500 cursor-pointer h-full"
              >
                <motion.div
                  whileHover={{
                    boxShadow:
                      "0 20px 50px -12px rgba(0, 0, 0, 0.2), 0 0 30px rgba(217, 119, 6, 0.12)",
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="h-full"
                >
                  <div className="relative h-40 overflow-hidden">
                    <AnimatedImage
                      src={brand.heroImage}
                      alt={brand.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-white dark:from-neutral-900 via-white/40 dark:via-neutral-900/40 to-transparent group-hover:via-white/20 dark:group-hover:via-neutral-900/20 transition-all duration-1000" />
                    <div
                      className={`absolute top-4 left-4 w-12 h-12 bg-linear-to-br ${brand.color} rounded-xl flex items-center justify-center shadow-lg`}
                    >
                      <span className="text-white font-bold text-sm">
                        {brand.icon}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`absolute inset-0 bg-linear-to-br ${brand.color} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`}
                  />

                  <div className="relative z-10 p-6 pt-2">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-1">
                          {brand.name}
                        </h3>
                        <p className="text-sm text-neutral-400 dark:text-neutral-500 italic">
                          &ldquo;{brand.tagline}&rdquo;
                        </p>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-neutral-50 dark:bg-neutral-800 flex items-center justify-center group-hover:bg-neutral-900 dark:group-hover:bg-white transition-colors duration-300">
                        <ArrowUpRight
                          size={16}
                          className="text-neutral-400 group-hover:text-white dark:group-hover:text-neutral-900 transition-colors duration-300"
                        />
                      </div>
                    </div>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-400 dark:text-neutral-500">
                          {mounted ? t("brands.origin") : "Origin"}
                        </span>
                        <span className="text-neutral-700 dark:text-neutral-300 font-medium">
                          {brand.origin}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-400 dark:text-neutral-500">
                          {mounted ? t("brands.founded") : "Founded"}
                        </span>
                        <span className="text-neutral-700 dark:text-neutral-300 font-medium">
                          {brand.founded}
                        </span>
                      </div>
                      <div className="w-full h-px bg-neutral-100 dark:bg-neutral-800" />
                    </div>

                    <div
                      className={`inline-flex px-3 py-1.5 rounded-full text-xs font-medium border ${brand.accent}`}
                    >
                      {brand.models}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
