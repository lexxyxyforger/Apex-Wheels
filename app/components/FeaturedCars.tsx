"use client";

import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Gauge, Zap, Timer, Fuel } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { allCars } from "@/app/data/cars";
import { useSettings } from "@/app/context/SettingsContext";
import AnimatedImage from "./AnimatedImage";

const featuredSlugs = [
  "porsche-911-gt3-rs",
  "lamborghini-huracan-evo",
  "ferrari-sf90-stradale",
  "mclaren-750s",
  "bugatti-chiron-sport",
  "aston-martin-valkyrie",
];

const brandGradients: Record<string, string> = {
  Porsche: "from-red-600 via-red-700 to-red-900",
  Lamborghini: "from-yellow-500 via-amber-600 to-amber-800",
  Ferrari: "from-red-500 via-red-600 to-red-800",
  McLaren: "from-orange-500 via-orange-600 to-orange-800",
  Bugatti: "from-blue-700 via-blue-800 to-indigo-900",
  "Aston Martin": "from-emerald-700 via-emerald-800 to-emerald-950",
};

const brandTags: Record<string, string> = {
  "porsche-911-gt3-rs": "Track Beast",
  "lamborghini-huracan-evo": "Icon",
  "ferrari-sf90-stradale": "Hybrid Hypercar",
  "mclaren-750s": "Lightweight",
  "bugatti-chiron-sport": "Fastest",
  "aston-martin-valkyrie": "F1 for the Road",
};

const featuredCars = featuredSlugs
  .map((slug) => allCars.find((c) => c.slug === slug))
  .filter((c) => c !== undefined);

const specIcons = {
  power: Zap,
  speed: Gauge,
  acceleration: Timer,
  engine: Fuel,
};

export default function FeaturedCars() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t, formatPrice } = useSettings();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const specLabels = {
    power: mounted ? t("featured.power") : "Power",
    speed: mounted ? t("featured.topSpeed") : "Top Speed",
    acceleration: mounted ? t("featured.acceleration") : "0-100",
    engine: mounted ? t("featured.engine") : "Engine",
  };

  return (
    <section
      id="collection"
      className="py-32 bg-linear-to-b from-neutral-50 to-white dark:from-neutral-900 dark:to-neutral-950"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block px-4 py-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-full text-sm font-medium text-neutral-600 dark:text-neutral-300 mb-6"
          >
            {mounted ? t("featured.badge") : "Featured Collection"}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white mb-6"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            {mounted ? t("featured.title1") : "Exceptional"} <span className="gradient-text">{mounted ? t("featured.machines") : "Machines"}</span> {mounted ? t("featured.title2") : "Await"}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-neutral-500 dark:text-neutral-400 leading-relaxed"
          >
            {mounted ? t("featured.description") : "Hand-picked selection of the world's most extraordinary supercars."}
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredCars.map((car, index) => {
            const specs = {
              power: car.power,
              speed: car.speed,
              acceleration: car.acceleration,
              engine: car.engine.split(" ").slice(0, 3).join(" "),
            };

            return (
              <motion.div
                key={car.slug}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 * index }}
                whileHover={{ y: -12, transition: { duration: 0.4, ease: "easeOut" } }}
              >
                <motion.div
                  whileHover={{
                    boxShadow: "0 30px 60px -12px rgba(0, 0, 0, 0.25), 0 0 40px rgba(217, 119, 6, 0.15)"
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="h-full rounded-3xl overflow-hidden"
                >
                  <Link
                    href={`/cars/${car.slug}`}
                    className="block group bg-white dark:bg-neutral-900 rounded-3xl overflow-hidden border border-neutral-100 dark:border-neutral-800 transition-all duration-500 h-full"
                  >
                  <div className="relative h-56 overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                    <AnimatedImage
                      src={car.image}
                      alt={car.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent group-hover:from-black/30 transition-all duration-1000" />

                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-semibold rounded-full border border-white/20">
                        {brandTags[car.slug] ?? car.category}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4">
                      <div className="text-white/60 text-xs font-medium mb-1">
                        {mounted ? t("featured.startingFrom") : "Starting from"}
                      </div>
                      <div className="text-white text-2xl font-bold">
                        {mounted ? formatPrice(car.price) : car.price}
                      </div>
                    </div>

                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-black/30 backdrop-blur-md text-white text-xs font-medium rounded-full">
                        {car.brand}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-4 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
                      {car.name}
                    </h3>

                    <div className="grid grid-cols-2 gap-3">
                      {(
                        Object.entries(specs) as [
                          keyof typeof specIcons,
                          string,
                        ][]
                      ).map(([key, value]) => {
                        const Icon = specIcons[key];
                        return (
                          <div
                            key={key}
                            className="flex items-center gap-2 p-2.5 bg-neutral-50 dark:bg-neutral-800 rounded-xl"
                          >
                            <Icon className="text-amber-600 shrink-0" />
                            <div>
                              <div className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
                                {specLabels[key]}
                              </div>
                              <div className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">
                                {value}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <span className="w-full mt-5 py-3 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-2xl text-sm font-medium group-hover:bg-amber-600 dark:group-hover:bg-amber-500 group-hover:text-white transition-all duration-300 flex items-center justify-center">
                      {mounted ? t("featured.viewDetails") : "View Details"}
                    </span>
                  </div>
                </Link>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
