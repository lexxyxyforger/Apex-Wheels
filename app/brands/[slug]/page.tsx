"use client";

import { useParams } from "next/navigation";
import { motion, useInView } from "framer-motion";
import { useRef, useMemo, useState, useEffect } from "react";
import Image from "next/image";
import AnimatedImage from "@/app/components/AnimatedImage";
import Link from "next/link";
import {
  ArrowLeft,
  Zap,
  Gauge,
  Timer,
  Fuel,
  MapPin,
  Calendar,
  ChevronRight,
} from "lucide-react";
import { getBrandBySlug, getCarsByBrand } from "@/app/data/cars";
import { useSettings } from "@/app/context/SettingsContext";

export default function BrandPage() {
  const params = useParams();
  const slug = params.slug as string;
  const brand = getBrandBySlug(slug);
  const { t, formatPrice } = useSettings();
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const cars = useMemo(
    () => (brand ? getCarsByBrand(brand.name) : []),
    [brand],
  );

  const heroRef = useRef(null);
  const gridRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });
  const gridInView = useInView(gridRef, { once: true, margin: "-50px" });

  if (!brand) {
    return (
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-neutral-300 dark:text-neutral-700 mb-4">
            404
          </h1>
          <p className="text-neutral-500 mb-8">{mounted ? t("brandPage.notFound") : "Brand not found"}</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-full hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors"
          >
            <ArrowLeft size={18} />
            {mounted ? t("brandPage.backHome") : "Back to Home"}
          </Link>
        </div>
      </div>
    );
  }

  const categories = ["All", ...new Set(cars.map((c) => c.category))];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <nav className="fixed top-0 left-0 right-0 z-50 glass dark:bg-neutral-900/80 dark:backdrop-blur-xl border-b border-white/20 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">
              {mounted ? t("brandPage.backHome") : "Back to Home"}
            </span>
          </Link>
          <Link
            href="/#brands"
            className="text-sm font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            {mounted ? t("brandPage.allBrands") : "All Brands"}
          </Link>
        </div>
      </nav>

      <section ref={heroRef} className="relative pt-16">
        <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
          <Image
            src={brand.heroImage}
            alt={brand.name}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-t from-neutral-50 via-neutral-50/60 to-transparent dark:from-neutral-950 dark:via-neutral-950/60" />
          <div
            className={`absolute inset-0 bg-linear-to-br ${brand.color} opacity-20`}
          />
        </div>

        <div className="relative -mt-48 z-10 max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div
              className={`inline-flex w-20 h-20 bg-linear-to-br ${brand.color} rounded-2xl items-center justify-center shadow-xl mb-6`}
            >
              <span className="text-white font-bold text-2xl">
                {brand.icon}
              </span>
            </div>

            <h1
              className="text-5xl md:text-7xl font-bold text-neutral-900 dark:text-white mb-3"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              {brand.name}
            </h1>

            <p className="text-lg md:text-xl text-neutral-500 dark:text-neutral-400 italic mb-6">
              &ldquo;{brand.tagline}&rdquo;
            </p>

            <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed mb-8">
              {brand.description}
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-neutral-800 rounded-full border border-neutral-200 dark:border-neutral-700 shadow-sm">
                <MapPin size={14} className="text-neutral-400" />
                <span className="text-sm text-neutral-700 dark:text-neutral-300 font-medium">
                  {brand.origin}
                </span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-neutral-800 rounded-full border border-neutral-200 dark:border-neutral-700 shadow-sm">
                <Calendar size={14} className="text-neutral-400" />
                <span className="text-sm text-neutral-700 dark:text-neutral-300 font-medium">
                  {mounted ? t("brandPage.founded") : "Founded"} {brand.founded}
                </span>
              </div>
              <div
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border shadow-sm ${brand.accent}`}
              >
                <span className="text-sm font-medium">
                  {cars.length} {mounted ? t("brandPage.models") : "Models"}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section ref={gridRef} className="max-w-7xl mx-auto px-6 py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={gridInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {categories.map((cat) => (
            <span
              key={cat}
              className="px-3 py-1.5 rounded-full text-xs font-medium bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300"
            >
              {cat}
              {cat !== "All" && (
                <span className="ml-1 text-neutral-400 dark:text-neutral-500">
                  ({cars.filter((c) => c.category === cat).length})
                </span>
              )}
            </span>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((car, index) => (
            <motion.div
              key={car.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={gridInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.05 * Math.min(index, 12) }}
              whileHover={{ y: -10, transition: { duration: 0.4, ease: "easeOut" } }}
              className="group h-full"
            >
              <Link
                href={`/cars/${car.slug}`}
                className="block bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-2xl overflow-hidden transition-all duration-400 h-full"
              >
                <motion.div
                  whileHover={{
                    boxShadow: "0 25px 55px -12px rgba(0, 0, 0, 0.22), 0 0 35px rgba(217, 119, 6, 0.13)"
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="h-full flex flex-col"
                >
                  <div className="relative h-48 overflow-hidden">
                  <AnimatedImage
                    src={car.image}
                    alt={car.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="absolute top-3 left-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider border ${brand.accent}`}
                    >
                      {car.category}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-white/90 dark:bg-neutral-800/90 backdrop-blur-sm text-neutral-700 dark:text-neutral-300">
                      {car.year}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-1 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
                    {car.name}
                  </h3>
                  <p className="text-sm text-neutral-400 dark:text-neutral-500 mb-4">
                    {car.engine}
                  </p>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center">
                        <Zap
                          size={13}
                          className="text-amber-600 dark:text-amber-400"
                        />
                      </div>
                      <div>
                        <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
                          {mounted ? t("brandPage.power") : "Power"}
                        </p>
                        <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                          {car.power}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
                        <Gauge
                          size={13}
                          className="text-blue-600 dark:text-blue-400"
                        />
                      </div>
                      <div>
                        <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
                          {mounted ? t("brandPage.topSpeed") : "Top Speed"}
                        </p>
                        <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                          {car.speed}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center">
                        <Timer
                          size={13}
                          className="text-emerald-600 dark:text-emerald-400"
                        />
                      </div>
                      <div>
                        <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
                          0-100
                        </p>
                        <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                          {car.acceleration}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center">
                        <Fuel
                          size={13}
                          className="text-purple-600 dark:text-purple-400"
                        />
                      </div>
                      <div>
                        <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
                          {mounted ? t("brandPage.engine") : "Engine"}
                        </p>
                        <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 truncate max-w-[100px]">
                          {car.engine.split(" ").slice(0, 2).join(" ")}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-neutral-100 dark:border-neutral-800">
                    <div>
                      <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
                        {mounted ? t("brandPage.startingFrom") : "Starting From"}
                      </p>
                      <p className="text-base font-bold text-neutral-900 dark:text-white">
                        {mounted ? formatPrice(car.price) : car.price}
                      </p>
                    </div>
                    <div
                      className={`w-8 h-8 rounded-full ${brand.colorBg} flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                    >
                      <ChevronRight size={14} className="text-white" />
                    </div>
                  </div>
                </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={gridInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white dark:bg-neutral-800 rounded-full border border-neutral-200 dark:border-neutral-700 shadow-sm">
            <span className="text-sm text-neutral-500 dark:text-neutral-400">
              {mounted ? t("brandPage.showingAll") : "Showing all"}{" "}
              <span className="font-bold text-neutral-900 dark:text-white">
                {cars.length}
              </span>{" "}
              {brand.name} {mounted ? t("brandPage.models").toLowerCase() : "models"}
            </span>
          </div>
        </motion.div>

        <div className="mt-12 text-center">
          <Link
            href="/#brands"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-full hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors font-medium text-sm"
          >
            <ArrowLeft size={16} />
            {mounted ? t("brandPage.exploreOther") : "Explore Other Brands"}
          </Link>
        </div>
      </section>
    </div>
  );
}
