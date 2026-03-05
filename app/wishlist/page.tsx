"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Heart,
  Trash2,
  Sparkles,
  ExternalLink,
  Zap,
  Gauge,
  X,
  ChevronRight,
} from "lucide-react";
import { useSettings } from "@/app/context/SettingsContext";
import { useWishlist } from "@/app/context/WishlistContext";
import { getCarBySlug, getBrandBySlug } from "@/app/data/cars";

export default function WishlistPage() {
  const { t, formatPrice } = useSettings();
  const { getWishlistCars, removeFromWishlist, clearWishlist, wishlistCount } =
    useWishlist();
  const [mounted, setMounted] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [removingSlug, setRemovingSlug] = useState<string | null>(null);
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const wishlistCars = mounted ? getWishlistCars() : [];

  const handleRemove = (slug: string) => {
    setRemovingSlug(slug);
    setTimeout(() => {
      removeFromWishlist(slug);
      setRemovingSlug(null);
    }, 300);
  };

  const handleClearAll = () => {
    clearWishlist();
    setShowClearConfirm(false);
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 relative overflow-hidden">
      {/* Animated background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-96 h-96 bg-red-500/10 dark:bg-red-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/3 -left-40 w-80 h-80 bg-pink-500/10 dark:bg-pink-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-1/4 w-72 h-72 bg-amber-500/10 dark:bg-amber-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass dark:bg-neutral-900/80 dark:backdrop-blur-xl border-b border-white/20 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">
              {mounted ? t("wishlist.backHome") : "Back to Home"}
            </span>
          </Link>
          {mounted && wishlistCount > 0 && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={() => setShowClearConfirm(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-sm text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
            >
              <Trash2 size={14} />
              {t("wishlist.clearAll")}
            </motion.button>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="pt-28 pb-12 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={heroInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-red-500/10 to-pink-500/10 border border-red-500/20 mb-6"
            >
              <Heart size={14} className="text-red-500 fill-red-500" />
              <span className="text-sm font-medium text-red-600 dark:text-red-400">
                {mounted
                  ? `${wishlistCount} ${
                      wishlistCount === 1
                        ? t("wishlist.car")
                        : t("wishlist.cars")
                    }`
                  : "0 cars"}
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-neutral-900 dark:text-white mb-4 tracking-tight"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              {mounted ? t("wishlist.title") : "My Wishlist"}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto"
            >
              {mounted ? t("wishlist.description") : "Your curated collection of dream cars"}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Wishlist Content */}
      <section className="px-6 pb-20 relative">
        <div className="max-w-7xl mx-auto">
          {mounted && wishlistCars.length === 0 ? (
            /* Empty State */
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <motion.div
                className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-red-500/20 to-pink-500/20 mb-6"
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Heart size={40} className="text-red-400" />
              </motion.div>
              <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">
                {t("wishlist.empty")}
              </h2>
              <p className="text-neutral-500 dark:text-neutral-400 max-w-md mx-auto mb-8">
                {t("wishlist.emptyDesc")}
              </p>
              <Link
                href="/#search"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full font-medium hover:shadow-lg hover:shadow-red-500/25 transition-shadow"
              >
                <Sparkles size={18} />
                {t("wishlist.exploreCollection")}
              </Link>
            </motion.div>
          ) : (
            /* Wishlist Grid */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {wishlistCars.map((car, index) => {
                  const brand = getBrandBySlug(
                    car.brand.toLowerCase().replace(/\s+/g, "-")
                  );
                  const isRemoving = removingSlug === car.slug;

                  return (
                    <motion.div
                      key={car.slug}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{
                        opacity: isRemoving ? 0 : 1,
                        scale: isRemoving ? 0.8 : 1,
                      }}
                      exit={{ opacity: 0, scale: 0.8, y: -20 }}
                      transition={{
                        duration: 0.3,
                        delay: isRemoving ? 0 : index * 0.1,
                      }}
                      className="group relative"
                    >
                      <div className="relative bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 overflow-hidden hover:shadow-xl dark:hover:shadow-black/30 transition-all duration-500 hover:border-red-300 dark:hover:border-red-800">
                        {/* Glow effect on hover */}
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-red-500/0 to-pink-500/0 group-hover:from-red-500/5 group-hover:to-pink-500/5 transition-all duration-500 pointer-events-none" />

                        {/* Image */}
                        <div className="relative h-48 overflow-hidden">
                          <Image
                            src={car.image}
                            alt={car.name}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                          {/* Brand Badge */}
                          {brand && (
                            <div className="absolute top-3 left-3">
                              <span
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-white/90 dark:bg-neutral-800/90 backdrop-blur-sm ${brand.accent}`}
                              >
                                <span
                                  className={`w-4 h-4 rounded bg-gradient-to-br ${brand.color} flex items-center justify-center`}
                                >
                                  <span className="text-white text-[8px] font-bold">
                                    {brand.icon}
                                  </span>
                                </span>
                                {car.brand}
                              </span>
                            </div>
                          )}

                          {/* Remove Button */}
                          <motion.button
                            onClick={() => handleRemove(car.slug)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="absolute top-3 right-3 p-2 rounded-full bg-red-500 text-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X size={14} />
                          </motion.button>

                          {/* Price Badge */}
                          <div className="absolute bottom-3 left-3">
                            <span className="px-3 py-1.5 rounded-lg bg-white/90 dark:bg-neutral-800/90 backdrop-blur-sm text-sm font-bold text-neutral-900 dark:text-white">
                              {formatPrice(car.price)}
                            </span>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-5">
                          <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-3 group-hover:text-red-500 transition-colors">
                            {car.name}
                          </h3>

                          {/* Quick Stats */}
                          <div className="flex items-center gap-4 mb-4">
                            <div className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                              <Zap
                                size={12}
                                className="text-amber-500"
                              />
                              {car.power}
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                              <Gauge
                                size={12}
                                className="text-blue-500"
                              />
                              {car.speed}
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="flex gap-2">
                            <Link
                              href={`/cars/${car.slug}`}
                              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-xl text-sm font-medium hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
                            >
                              <ExternalLink size={14} />
                              {t("wishlist.view")}
                            </Link>
                            <motion.button
                              onClick={() => handleRemove(car.slug)}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="px-4 py-2.5 text-red-500 rounded-xl text-sm font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                            >
                              {t("wishlist.remove")}
                            </motion.button>
                          </div>
                        </div>

                        {/* Animated heart watermark */}
                        <div className="absolute bottom-4 right-4 opacity-5 group-hover:opacity-10 transition-opacity">
                          <Heart size={80} className="fill-red-500 text-red-500" />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Explore More CTA */}
          {mounted && wishlistCars.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-12 text-center"
            >
              <Link
                href="/#search"
                className="inline-flex items-center gap-2 text-neutral-500 dark:text-neutral-400 hover:text-red-500 dark:hover:text-red-400 transition-colors group"
              >
                <Sparkles size={16} />
                <span>{t("wishlist.exploreCollection")}</span>
                <ChevronRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </motion.div>
          )}
        </div>
      </section>

      {/* Clear Confirmation Modal */}
      <AnimatePresence>
        {showClearConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowClearConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-neutral-900 rounded-2xl p-6 w-full max-w-sm border border-neutral-200 dark:border-neutral-800 shadow-2xl"
            >
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 mb-4">
                  <Trash2 size={28} className="text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                  {t("wishlist.confirmClear")}
                </h3>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                  {mounted
                    ? `${wishlistCount} ${
                        wishlistCount === 1
                          ? t("wishlist.car")
                          : t("wishlist.cars")
                      }`
                    : ""}
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="flex-1 px-4 py-3 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-xl font-medium hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
                >
                  Cancel
                </button>
                <motion.button
                  onClick={handleClearAll}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 px-4 py-3 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 transition-colors"
                >
                  {t("wishlist.clearAll")}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
