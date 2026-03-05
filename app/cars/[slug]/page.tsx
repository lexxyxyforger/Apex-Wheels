"use client";

import { useParams } from "next/navigation";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import AnimatedImage from "@/app/components/AnimatedImage";
import Link from "next/link";
import {
  ArrowLeft,
  Zap,
  Gauge,
  Timer,
  Fuel,
  Weight,
  Settings2,
  CircleDot,
  Users,
  Calendar,
  Tag,
  Battery,
  ArrowRight,
  Share2,
  Heart,
} from "lucide-react";
import { getCarBySlug, getBrandBySlug, getCarsByBrand } from "@/app/data/cars";
import { useSettings } from "@/app/context/SettingsContext";
import { useWishlist } from "@/app/context/WishlistContext";

export default function CarDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const car = getCarBySlug(slug);
  const { t, formatPrice } = useSettings();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [mounted, setMounted] = useState(false);
  const isWishlisted = mounted && car ? isInWishlist(car.slug) : false;
  
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const heroRef = useRef(null);
  const specsRef = useRef(null);
  const relatedRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });
  const specsInView = useInView(specsRef, { once: true, margin: "-50px" });
  const relatedInView = useInView(relatedRef, { once: true, margin: "-50px" });

  if (!car) {
    return (
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-neutral-300 dark:text-neutral-700 mb-4">
            404
          </h1>
          <p className="text-neutral-500 mb-8">{mounted ? t("carPage.notFound") : "Car not found"}</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-full hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors"
          >
            <ArrowLeft size={18} />
            {mounted ? t("carPage.backHome") : "Back Home"}
          </Link>
        </div>
      </div>
    );
  }

  const brand = getBrandBySlug(car.brand.toLowerCase().replace(/\s+/g, "-"));
  const relatedCars = getCarsByBrand(car.brand)
    .filter((c) => c.slug !== car.slug)
    .slice(0, 4);

  const specItems = [
    {
      icon: Zap,
      label: mounted ? t("carPage.power") : "Power",
      value: car.power,
      color:
        "bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
    },
    {
      icon: Settings2,
      label: mounted ? t("carPage.torque") : "Torque",
      value: car.torque,
      color:
        "bg-violet-50 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400",
    },
    {
      icon: Gauge,
      label: mounted ? t("carPage.topSpeed") : "Top Speed",
      value: car.speed,
      color: "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
    },
    {
      icon: Timer,
      label: mounted ? t("carPage.acceleration") : "Acceleration",
      value: car.acceleration,
      color:
        "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
    },
    {
      icon: Fuel,
      label: mounted ? t("carPage.engine") : "Engine",
      value: car.engine,
      color: "bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400",
    },
    {
      icon: CircleDot,
      label: mounted ? t("carPage.transmission") : "Transmission",
      value: car.transmission,
      color: "bg-cyan-50 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-400",
    },
    {
      icon: ArrowRight,
      label: mounted ? t("carPage.drivetrain") : "Drivetrain",
      value: car.drivetrain,
      color:
        "bg-orange-50 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
    },
    {
      icon: Weight,
      label: mounted ? t("carPage.weight") : "Weight",
      value: car.weight,
      color:
        "bg-slate-50 text-slate-600 dark:bg-slate-900/30 dark:text-slate-400",
    },
    {
      icon: Battery,
      label: mounted ? t("carPage.fuelType") : "Fuel Type",
      value: car.fuelType,
      color:
        "bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400",
    },
    {
      icon: Users,
      label: mounted ? t("carPage.seating") : "Seating",
      value: `${car.seating} ${car.seating === 1 ? "seat" : "seats"}`,
      color: "bg-pink-50 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400",
    },
    {
      icon: Calendar,
      label: mounted ? t("carPage.year") : "Year",
      value: car.year,
      color:
        "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400",
    },
    {
      icon: Tag,
      label: mounted ? t("carPage.category") : "Category",
      value: car.category,
      color: "bg-teal-50 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400",
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <nav className="fixed top-0 left-0 right-0 z-50 glass dark:bg-neutral-900/80 dark:backdrop-blur-xl border-b border-white/20 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href={brand ? `/brands/${brand.slug}` : "/"}
            className="inline-flex items-center gap-2 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">
              {mounted ? t("carPage.backTo") : "Back to"} {car.brand}
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/#search"
              className="text-sm font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
            >
              {mounted ? t("carPage.search") : "Search"}
            </Link>
            <Link
              href="/"
              className="text-sm font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
            >
              {mounted ? t("carPage.home") : "Home"}
            </Link>
          </div>
        </div>
      </nav>

      <section ref={heroRef} className="relative pt-16">
        <div className="relative h-[55vh] min-h-[420px] overflow-hidden bg-neutral-200 dark:bg-neutral-800">
          <Image
            src={car.image.replace("w=600", "w=1200")}
            alt={car.name}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-t from-neutral-50 via-neutral-50/40 to-transparent dark:from-neutral-950 dark:via-neutral-950/40" />
          {brand && (
            <div
              className={`absolute inset-0 bg-linear-to-br ${brand.color} opacity-10`}
            />
          )}
        </div>

        <div className="relative -mt-52 z-10 max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex flex-wrap gap-2 mb-4">
              {brand && (
                <Link
                  href={`/brands/${brand.slug}`}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${brand.accent} hover:opacity-80 transition-opacity`}
                >
                  <span
                    className={`w-5 h-5 rounded-md bg-linear-to-br ${brand.color} flex items-center justify-center`}
                  >
                    <span className="text-white text-[9px] font-bold">
                      {brand.icon}
                    </span>
                  </span>
                  {car.brand}
                </Link>
              )}
              <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300">
                {car.category}
              </span>
              <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300">
                {car.year}
              </span>
            </div>

            <h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-neutral-900 dark:text-white mb-4 tracking-tight"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              {car.name}
            </h1>

            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div className="px-5 py-2.5 bg-white dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700 shadow-sm">
                <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-widest mb-0.5">
                  {mounted ? t("carPage.startingFrom") : "Starting From"}
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                  {mounted ? formatPrice(car.price) : car.price}
                </p>
              </div>
              <motion.button
                onClick={() => toggleWishlist(car.slug)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`group relative inline-flex items-center gap-2 px-4 py-3 rounded-xl border text-sm overflow-hidden transition-all duration-300 ${
                  isWishlisted
                    ? "bg-red-50 dark:bg-red-900/30 border-red-200 dark:border-red-800 text-red-600 dark:text-red-400"
                    : "bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 text-neutral-500 dark:text-neutral-400 hover:text-red-500 dark:hover:text-red-400 hover:border-red-200 dark:hover:border-red-800"
                }`}
              >
                {/* Background glow effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-pink-500/20"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isWishlisted ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />
                {/* Heart icon with animation */}
                <motion.div
                  animate={isWishlisted ? { scale: [1, 1.3, 1] } : { scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Heart
                    size={16}
                    className={`relative z-10 transition-colors ${
                      isWishlisted ? "fill-red-500 text-red-500" : ""
                    }`}
                  />
                </motion.div>
                <span className="relative z-10">
                  {mounted
                    ? isWishlisted
                      ? t("carPage.wishlisted") || "Wishlisted"
                      : t("carPage.wishlist") || "Wishlist"
                    : "Wishlist"}
                </span>
                {/* Sparkle particles when added */}
                {isWishlisted && (
                  <>
                    {[...Array(6)].map((_, i) => (
                      <motion.span
                        key={i}
                        className="absolute w-1 h-1 bg-red-400 rounded-full"
                        initial={{
                          opacity: 1,
                          x: 20,
                          y: 12,
                          scale: 1,
                        }}
                        animate={{
                          opacity: 0,
                          x: 20 + Math.cos((i * 60 * Math.PI) / 180) * 25,
                          y: 12 + Math.sin((i * 60 * Math.PI) / 180) * 25,
                          scale: 0,
                        }}
                        transition={{
                          duration: 0.5,
                          delay: i * 0.05,
                          ease: "easeOut",
                        }}
                      />
                    ))}
                  </>
                )}
              </motion.button>
              <button className="inline-flex items-center gap-2 px-4 py-3 bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:border-neutral-300 dark:hover:border-neutral-600 transition-colors text-sm">
                <Share2 size={16} />
                {mounted ? t("carPage.share") : "Share"}
              </button>
            </div>

            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-3xl text-base sm:text-lg">
              {car.description}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 mt-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={heroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          {[
            {
              label: mounted ? t("carPage.power") : "Power",
              value: car.power,
              icon: Zap,
              gradient: "from-amber-500 to-orange-600",
            },
            {
              label: mounted ? t("carPage.topSpeed") : "Top Speed",
              value: car.speed,
              icon: Gauge,
              gradient: "from-blue-500 to-indigo-600",
            },
            {
              label: mounted ? t("carPage.acceleration") : "Acceleration",
              value: car.acceleration,
              icon: Timer,
              gradient: "from-emerald-500 to-teal-600",
            },
            {
              label: mounted ? t("carPage.torque") : "Torque",
              value: car.torque,
              icon: Settings2,
              gradient: "from-violet-500 to-purple-600",
            },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="relative overflow-hidden bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-100 dark:border-neutral-800 p-5 hover:shadow-lg dark:hover:shadow-black/30 transition-shadow duration-300"
            >
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-linear-to-r ${stat.gradient}`}
              />
              <stat.icon
                size={20}
                className="text-neutral-400 dark:text-neutral-500 mb-3"
              />
              <p className="text-[11px] text-neutral-400 dark:text-neutral-500 uppercase tracking-widest mb-1">
                {stat.label}
              </p>
              <p className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                {stat.value}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section ref={specsRef} className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={specsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <h2
            className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-3"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            {mounted ? t("carPage.fullSpecs1") : "Full"}{" "}
            <span className="gradient-text">{mounted ? t("carPage.specifications") : "Specifications"}</span>
          </h2>
          <p className="text-neutral-500 dark:text-neutral-400 text-base">
            {mounted ? t("carPage.completeDetails") : "Complete details about"} {car.name}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {specItems.map((spec, i) => (
            <motion.div
              key={spec.label}
              initial={{ opacity: 0, y: 20 }}
              animate={specsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.04 * i }}
              className="group flex items-center gap-4 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-100 dark:border-neutral-800 p-5 hover:shadow-md dark:hover:shadow-black/20 hover:border-neutral-200 dark:hover:border-neutral-700 transition-all duration-300"
            >
              <div
                className={`w-11 h-11 rounded-xl ${spec.color} flex items-center justify-center shrink-0`}
              >
                <spec.icon size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-neutral-400 dark:text-neutral-500 uppercase tracking-widest mb-0.5">
                  {spec.label}
                </p>
                <p className="text-sm font-bold text-neutral-900 dark:text-white truncate">
                  {spec.value}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={specsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-100 dark:border-neutral-800 p-8 hover:shadow-lg dark:hover:shadow-black/20 transition-shadow"
        >
          <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-4">
            {mounted ? t("carPage.powertrain") : "Powertrain"}
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <p className="text-[11px] text-neutral-400 dark:text-neutral-500 uppercase tracking-widest mb-1">
                {mounted ? t("carPage.engine") : "Engine"}
              </p>
              <p className="text-base font-semibold text-neutral-900 dark:text-white">
                {car.engine}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-neutral-400 dark:text-neutral-500 uppercase tracking-widest mb-1">
                {mounted ? t("carPage.transmission") : "Transmission"}
              </p>
              <p className="text-base font-semibold text-neutral-900 dark:text-white">
                {car.transmission}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-neutral-400 dark:text-neutral-500 uppercase tracking-widest mb-1">
                {mounted ? t("carPage.drivetrain") : "Drivetrain"}
              </p>
              <p className="text-base font-semibold text-neutral-900 dark:text-white">
                {car.drivetrain}
              </p>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-neutral-100 dark:border-neutral-800 grid md:grid-cols-4 gap-6">
            <div>
              <p className="text-[11px] text-neutral-400 dark:text-neutral-500 uppercase tracking-widest mb-1">
                {mounted ? t("carPage.fuelType") : "Fuel Type"}
              </p>
              <p className="text-sm font-semibold text-neutral-900 dark:text-white">
                {car.fuelType}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-neutral-400 dark:text-neutral-500 uppercase tracking-widest mb-1">
                {mounted ? t("carPage.curbWeight") : "Curb Weight"}
              </p>
              <p className="text-sm font-semibold text-neutral-900 dark:text-white">
                {car.weight}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-neutral-400 dark:text-neutral-500 uppercase tracking-widest mb-1">
                {mounted ? t("carPage.seatingCapacity") : "Seating Capacity"}
              </p>
              <p className="text-sm font-semibold text-neutral-900 dark:text-white">
                {car.seating} {car.seating === 1 ? "person" : "persons"}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-neutral-400 dark:text-neutral-500 uppercase tracking-widest mb-1">
                {mounted ? t("carPage.powerToWeight") : "Power-to-Weight"}
              </p>
              <p className="text-sm font-semibold text-neutral-900 dark:text-white">
                {(() => {
                  const hp = parseInt(car.power.replace(/[^0-9]/g, ""));
                  const kg = parseInt(car.weight.replace(/[^0-9]/g, ""));
                  return kg > 0 ? `${(hp / kg).toFixed(2)} HP/kg` : "N/A";
                })()}
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {relatedCars.length > 0 && (
        <section ref={relatedRef} className="max-w-7xl mx-auto px-6 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={relatedInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-between mb-8"
          >
            <div>
              <h2
                className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white mb-1"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                {mounted ? t("carPage.moreFrom") : "More from"} {car.brand}
              </h2>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                {mounted ? t("carPage.exploreOther") : "Explore other models from"} {car.brand}
              </p>
            </div>
            <Link
              href={brand ? `/brands/${brand.slug}` : "/"}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-full text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:border-neutral-300 dark:hover:border-neutral-600 transition-colors"
            >
              {mounted ? t("carPage.viewAll") : "View All"}
              <ArrowRight size={14} />
            </Link>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedCars.map((related, i) => (
              <motion.div
                key={related.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={relatedInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.08 * i }}
                whileHover={{ y: -8, transition: { duration: 0.4, ease: "easeOut" } }}
                className="group h-full"
              >
                <Link href={`/cars/${related.slug}`} className="block h-full">
                  <motion.div
                    whileHover={{
                      boxShadow: "0 20px 50px -12px rgba(0, 0, 0, 0.2), 0 0 30px rgba(217, 119, 6, 0.12)"
                    }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="h-full bg-white dark:bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-100 dark:border-neutral-800 transition-all duration-400 flex flex-col"
                  >
                    <div className="relative h-36 overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                      <AnimatedImage
                        src={related.image}
                        alt={related.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                      <span className="absolute top-2 right-2 px-2 py-0.5 bg-black/40 backdrop-blur-sm text-[10px] text-white rounded-md font-medium">
                        {related.year}
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-neutral-900 dark:text-white text-sm mb-1 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors truncate">
                        {related.name}
                      </h3>
                      <div className="flex items-center justify-between">
                        <p className="text-base font-bold text-amber-600 dark:text-amber-400">
                          {mounted ? formatPrice(related.price) : related.price}
                        </p>
                        <span className="text-xs text-neutral-400 dark:text-neutral-500">
                          {related.power}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 text-center sm:hidden">
            <Link
              href={brand ? `/brands/${brand.slug}` : "/"}
              className="inline-flex items-center gap-1.5 px-6 py-3 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-full text-sm font-medium"
            >
              {mounted ? t("carPage.viewAll") : "View All"} {car.brand}
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      )}

      <section className="border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              {mounted ? t("carPage.interested") : "Interested in the"} {car.name}?
            </p>
            <p className="text-lg font-bold text-neutral-900 dark:text-white">
              {mounted ? formatPrice(car.price) : car.price}
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href={brand ? `/brands/${brand.slug}` : "/"}
              className="px-6 py-3 border border-neutral-200 dark:border-neutral-700 rounded-full text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
            >
              <ArrowLeft size={14} className="inline mr-1.5" />
              {mounted ? t("carPage.backTo") : "Back to"} {car.brand}
            </Link>
            <Link
              href="/#search"
              className="px-6 py-3 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-full text-sm font-medium hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors"
            >
              {mounted ? t("carPage.exploreCollection") : "Explore Collection"}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
