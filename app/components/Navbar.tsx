"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, Settings, Sparkles, Heart } from "lucide-react";
import Link from "next/link";
import { useSettings } from "@/app/context/SettingsContext";
import { useWishlist } from "@/app/context/WishlistContext";

function NavLink({ label, href }: { label: string; href: string }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.a
      href={href}
      className="relative text-sm font-medium text-neutral-500 dark:text-neutral-400 transition-colors px-3 py-2"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <span className="relative z-10">{label}</span>

      {/* Animated background */}
      <AnimatePresence>
        {isHovered && (
          <motion.span
            className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-amber-400/15 to-amber-500/10 dark:from-amber-500/20 dark:via-amber-400/25 dark:to-amber-500/20 rounded-lg"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          />
        )}
      </AnimatePresence>

      {/* Glowing underline */}
      <motion.span
        className="absolute bottom-0 left-1/2 h-0.5 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 rounded-full"
        initial={{ width: 0, x: "-50%" }}
        animate={{
          width: isHovered ? "80%" : 0,
          x: "-50%",
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />

      {/* Sparkle effect on hover */}
      <AnimatePresence>
        {isHovered && (
          <>
            <motion.span
              className="absolute -top-1 -right-1 text-amber-500"
              initial={{ opacity: 0, scale: 0, rotate: -45 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: 0.2, delay: 0.1 }}
            >
              <Sparkles size={10} />
            </motion.span>
          </>
        )}
      </AnimatePresence>
    </motion.a>
  );
}

function IconButton({
  href,
  icon: Icon,
  label,
  isLink = false,
}: {
  href: string;
  icon: React.ElementType;
  label: string;
  isLink?: boolean;
}) {
  const [isHovered, setIsHovered] = useState(false);

  const ButtonContent = (
    <motion.div
      className="relative w-10 h-10 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center overflow-hidden"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {/* Animated ring */}
      <motion.span
        className="absolute inset-0 rounded-full border-2 border-amber-500/50"
        initial={{ scale: 1.5, opacity: 0 }}
        animate={{
          scale: isHovered ? 1 : 1.5,
          opacity: isHovered ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Glow effect */}
      <motion.span
        className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-amber-600/20 rounded-full"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      />

      {/* Icon with rotation */}
      <motion.span
        animate={{ rotate: isHovered ? 15 : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 15 }}
      >
        <Icon
          size={16}
          className={`relative z-10 transition-colors duration-200 ${isHovered ? "text-amber-600 dark:text-amber-400" : "text-neutral-600 dark:text-neutral-400"}`}
        />
      </motion.span>
    </motion.div>
  );

  if (isLink) {
    return (
      <Link href={href} aria-label={label}>
        {ButtonContent}
      </Link>
    );
  }

  return (
    <a href={href} aria-label={label}>
      {ButtonContent}
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { t } = useSettings();
  const { wishlistCount } = useWishlist();

  const navLinks = mounted
    ? [
        { label: t("nav.home"), href: "#home" },
        { label: t("nav.brands"), href: "#brands" },
        { label: t("nav.search"), href: "#search" },
        { label: t("nav.collection"), href: "#collection" },
        { label: t("nav.about"), href: "#about" },
      ]
    : [
        { label: "Home", href: "#home" },
        { label: "Brands", href: "#brands" },
        { label: "Search", href: "#search" },
        { label: "Collection", href: "#collection" },
        { label: "About", href: "#about" },
      ];

  useEffect(() => {
    const rafId = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl shadow-lg shadow-black/4"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo with hover effect */}
        <motion.a
          href="#home"
          className="flex items-center gap-2 group"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <motion.div
            className="relative w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-700 rounded-xl flex items-center justify-center overflow-hidden"
            whileHover={{ rotate: [0, -5, 5, 0] }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-white font-bold text-lg relative z-10">
              A
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-tr from-white/30 to-transparent"
              initial={{ x: "-100%", y: "100%" }}
              whileHover={{ x: "100%", y: "-100%" }}
              transition={{ duration: 0.5 }}
            />
          </motion.div>
          <div className="text-xl font-bold tracking-tight">
            <span className="text-neutral-900 dark:text-white group-hover:text-amber-600 transition-colors duration-300">
              APEX
            </span>
            <motion.span
              className="text-amber-600"
              whileHover={{ scale: 1.05 }}
            >
              WHEELS
            </motion.span>
          </div>
        </motion.a>

        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <NavLink key={link.label} label={link.label} href={link.href} />
          ))}

          <div className="flex items-center gap-2 ml-4">
            {/* Wishlist button with badge */}
            <Link href="/wishlist" aria-label="Wishlist" className="relative">
              <motion.div
                className="relative w-10 h-10 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center overflow-hidden group"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <motion.span
                  className="absolute inset-0 rounded-full border-2 border-red-500/50"
                  initial={{ scale: 1.5, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.span
                  className="absolute inset-0 bg-gradient-to-br from-red-400/20 to-pink-600/20 rounded-full opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.2 }}
                />
                <Heart
                  size={16}
                  className="relative z-10 transition-colors duration-200 text-neutral-600 dark:text-neutral-400 group-hover:text-red-500 dark:group-hover:text-red-400"
                />
              </motion.div>
              {/* Badge */}
              <AnimatePresence>
                {mounted && wishlistCount > 0 && (
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-lg"
                  >
                    {wishlistCount > 9 ? "9+" : wishlistCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
            <IconButton
              href="/settings"
              icon={Settings}
              label="Settings"
              isLink
            />
            <IconButton href="#search" icon={Search} label="Search" />
          </div>

          {/* CTA Button with enhanced hover */}
          <motion.a
            href="#collection"
            className="relative ml-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 px-6 py-2.5 rounded-full text-sm font-medium overflow-hidden group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            {/* Animated gradient background */}
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.6 }}
            />

            {/* Shine effect */}
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
              initial={{ x: "-200%" }}
              whileHover={{ x: "200%" }}
              transition={{ duration: 0.8, delay: 0.1 }}
            />

            <span className="relative z-10 flex items-center gap-2">
              {mounted ? t("nav.explore") : "Explore Collection"}
              <motion.span
                initial={{ x: 0 }}
                whileHover={{ x: 3 }}
                transition={{
                  repeat: Infinity,
                  repeatType: "reverse",
                  duration: 0.4,
                }}
              >
                →
              </motion.span>
            </span>
          </motion.a>
        </div>

        {/* Mobile menu button */}
        <motion.button
          className="md:hidden text-neutral-900 dark:text-white p-2 relative"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          whileTap={{ scale: 0.9 }}
        >
          <AnimatePresence mode="wait">
            {menuOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X size={24} />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu size={24} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mobile menu with enhanced animations */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white/95 dark:bg-neutral-900/95 backdrop-blur-xl border-t border-neutral-100 dark:border-neutral-800 overflow-hidden"
          >
            <div className="px-6 py-4 space-y-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="block py-3 text-neutral-600 dark:text-neutral-300 hover:text-amber-600 dark:hover:text-amber-400 font-medium text-lg relative group"
                  onClick={() => setMenuOpen(false)}
                  whileHover={{ x: 10 }}
                >
                  <span className="relative z-10">{link.label}</span>
                  <motion.span
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-amber-500 rounded-full"
                    whileHover={{ height: "60%" }}
                    transition={{ duration: 0.2 }}
                  />
                </motion.a>
              ))}
              <Link
                href="/wishlist"
                className="flex items-center justify-between py-3 text-neutral-600 dark:text-neutral-300 hover:text-red-500 dark:hover:text-red-400 font-medium text-lg"
                onClick={() => setMenuOpen(false)}
              >
                <span className="flex items-center gap-2">
                  <Heart size={18} />
                  {mounted ? t("nav.wishlist") || "Wishlist" : "Wishlist"}
                </span>
                {mounted && wishlistCount > 0 && (
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <Link
                href="/settings"
                className="block py-3 text-neutral-600 dark:text-neutral-300 hover:text-amber-600 dark:hover:text-amber-400 font-medium text-lg"
                onClick={() => setMenuOpen(false)}
              >
                {mounted ? t("nav.settings") : "Settings"}
              </Link>
              <motion.a
                href="#collection"
                className="block mt-4 text-center bg-gradient-to-r from-amber-500 to-amber-600 text-white px-6 py-3 rounded-full font-medium"
                onClick={() => setMenuOpen(false)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {mounted ? t("nav.explore") : "Explore Collection"}
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
