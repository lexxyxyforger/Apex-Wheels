"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Gauge, Zap, Timer, ArrowRight } from "lucide-react";
import Image from "next/image";
import AnimatedImage from "./AnimatedImage";
import Link from "next/link";
import { allCars as sharedCars, brands as brandList } from "@/app/data/cars";
import { useSettings } from "@/app/context/SettingsContext";

const allCars = sharedCars.map((c) => ({
  name: c.name,
  brand: c.brand,
  slug: c.slug,
  price: c.price,
  power: c.power,
  speed: c.speed,
  acceleration: c.acceleration,
  image: c.image.replace("w=600", "w=400"),
  category: c.category,
}));

const brands = ["All", ...brandList.map((b) => b.name)];

export default function SearchSection() {
  const [query, setQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [mounted, setMounted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const sectionRef = useRef(null);
  const { t, formatPrice } = useSettings();

  const filtered = allCars.filter((car) => {
    const matchesQuery =
      query === "" ||
      car.name.toLowerCase().includes(query.toLowerCase()) ||
      car.brand.toLowerCase().includes(query.toLowerCase()) ||
      car.category.toLowerCase().includes(query.toLowerCase());
    const matchesBrand = selectedBrand === "All" || car.brand === selectedBrand;
    return matchesQuery && matchesBrand;
  });

  const brandCounts = brands.reduce(
    (acc, brand) => {
      acc[brand] =
        brand === "All"
          ? allCars.length
          : allCars.filter((c) => c.brand === brand).length;
      return acc;
    },
    {} as Record<string, number>,
  );

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setQuery("");
        inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section
      id="search"
      className="py-24 bg-linear-to-b from-white via-neutral-50/50 to-white dark:from-neutral-950 dark:via-neutral-900/50 dark:to-neutral-950"
      ref={sectionRef}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 bg-amber-50 dark:bg-amber-500/10 border border-amber-200/60 dark:border-amber-500/20 rounded-full text-sm font-medium text-amber-700 dark:text-amber-400 mb-6">
            <Search size={14} className="inline mr-1.5 -mt-0.5" />
            {mounted ? t("search.badge") : "Advanced Search"}
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white mb-4"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            {mounted ? t("search.title1") : "Find Your"}{" "}
            <span className="gradient-text">{mounted ? t("search.dream") : "Dream"}</span>{" "}
            {mounted ? t("search.title2") : "Car"}
          </h2>
          <p className="text-lg text-neutral-500 dark:text-neutral-400">
            {mounted ? t("search.description") : "Search through our extensive collection of luxury vehicles."}
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-8">
          <div
            className={`relative flex items-center bg-white dark:bg-neutral-900 rounded-2xl border transition-all duration-300 shadow-sm ${
              isInputFocused
                ? "border-amber-400 shadow-lg shadow-amber-500/10 ring-4 ring-amber-500/5"
                : "border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600"
            }`}
          >
            <Search
              size={20}
              className="absolute left-5 text-neutral-400 dark:text-neutral-500 pointer-events-none"
            />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsInputFocused(true)}
              onBlur={() => setIsInputFocused(false)}
              placeholder={mounted ? t("search.placeholder") : "Search by name, brand, or category..."}
              className="w-full py-4 pl-13 pr-12 bg-transparent text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none text-base"
            />
            <AnimatePresence>
              {query && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => setQuery("")}
                  className="absolute right-4 p-1.5 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors"
                >
                  <X size={16} />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => setSelectedBrand(brand)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedBrand === brand
                  ? "bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 shadow-lg shadow-neutral-900/20"
                  : "bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600 hover:bg-neutral-50 dark:hover:bg-neutral-700"
              }`}
            >
              {brand === "All" ? (mounted ? t("search.all") : "All") : brand}
              <span
                className={`text-xs px-1.5 py-0.5 rounded-full ${
                  selectedBrand === brand
                    ? "bg-white/20 text-white dark:bg-neutral-900/20 dark:text-neutral-900"
                    : "bg-neutral-100 dark:bg-neutral-700 text-neutral-500 dark:text-neutral-400"
                }`}
              >
                {brandCounts[brand]}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            {mounted ? t("search.showing") : "Showing"}{" "}
            <span className="font-semibold text-neutral-900 dark:text-white">
              {filtered.length}
            </span>{" "}
            {filtered.length === 1 ? (mounted ? t("search.car") : "car") : (mounted ? t("search.cars") : "cars")}
            {query && (
              <>
                {" "}
                {mounted ? t("search.for") : "for"} &ldquo;
                <span className="font-semibold text-amber-700 dark:text-amber-400">
                  {query}
                </span>
                &rdquo;
              </>
            )}
            {selectedBrand !== "All" && (
              <>
                {" "}
                {mounted ? t("search.in") : "in"}{" "}
                <span className="font-semibold text-neutral-900 dark:text-white">
                  {selectedBrand}
                </span>
              </>
            )}
          </p>
        </div>

        <AnimatePresence mode="popLayout">
          {filtered.length > 0 ? (
            <motion.div
              layout
              className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
            >
              {filtered.map((car) => (
                <motion.div
                  key={car.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35 }}
                  whileHover={{ y: -10, transition: { duration: 0.4, ease: "easeOut" } }}
                  className="group bg-white dark:bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-100 dark:border-neutral-800 transition-all duration-400 h-full"
                >
                  <motion.div
                    whileHover={{
                      boxShadow: "0 25px 55px -12px rgba(0, 0, 0, 0.22), 0 0 35px rgba(217, 119, 6, 0.13)"
                    }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="h-full flex flex-col"
                  >
                  <div className="relative h-44 overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                    <AnimatedImage
                      src={car.image}
                      alt={car.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm text-[11px] font-semibold text-neutral-700 dark:text-neutral-200 rounded-lg">
                      {car.category}
                    </span>
                    <span className="absolute top-3 right-3 px-2.5 py-1 bg-black/40 backdrop-blur-sm text-[11px] font-medium text-white rounded-lg">
                      {car.brand}
                    </span>
                  </div>

                  <div className="p-4">
                    <h3 className="font-bold text-neutral-900 dark:text-white mb-1 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors text-[15px]">
                      {car.name}
                    </h3>
                    <p className="text-lg font-bold text-amber-600 mb-3">
                      {mounted ? formatPrice(car.price) : car.price}
                    </p>

                    <div className="flex items-center gap-3 text-xs text-neutral-500 dark:text-neutral-400">
                      <span className="inline-flex items-center gap-1">
                        <Zap size={12} className="text-amber-500" />
                        {car.power}
                      </span>
                      <span className="w-px h-3 bg-neutral-200 dark:bg-neutral-700" />
                      <span className="inline-flex items-center gap-1">
                        <Gauge size={12} className="text-amber-500" />
                        {car.speed}
                      </span>
                      <span className="w-px h-3 bg-neutral-200 dark:bg-neutral-700" />
                      <span className="inline-flex items-center gap-1">
                        <Timer size={12} className="text-amber-500" />
                        {car.acceleration}
                      </span>
                    </div>

                    <Link
                      href={`/cars/${car.slug}`}
                      className="w-full mt-4 py-2.5 flex items-center justify-center gap-1.5 bg-neutral-50 dark:bg-neutral-800 hover:bg-neutral-900 dark:hover:bg-white text-neutral-700 dark:text-neutral-300 hover:text-white dark:hover:text-neutral-900 rounded-xl text-sm font-medium transition-all duration-300"
                    >
                      {mounted ? t("search.viewDetails") : "View Details"}
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center py-20"
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                <Search
                  size={32}
                  className="text-neutral-300 dark:text-neutral-600"
                />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2">
                {mounted ? t("search.noCars") : "No cars found"}
              </h3>
              <p className="text-neutral-500 dark:text-neutral-400 mb-6">
                {mounted ? t("search.tryDifferent") : "Try a different search term or filter."}
              </p>
              <button
                onClick={() => {
                  setQuery("");
                  setSelectedBrand("All");
                }}
                className="px-6 py-2.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-full text-sm font-medium hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors"
              >
                {mounted ? t("search.clearFilters") : "Clear Filters"}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
