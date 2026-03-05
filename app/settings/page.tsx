"use client";

import { useSettings } from "@/app/context/SettingsContext";
import { Currency } from "@/app/context/SettingsContext";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, ArrowLeft, Check, Globe, Palette, Coins, Sparkles, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

function SettingCard({ 
  children, 
  icon: Icon, 
  title, 
  description, 
  iconBg, 
  iconColor,
  delay = 0 
}: { 
  children: React.ReactNode; 
  icon: React.ElementType; 
  title: string; 
  description: string;
  iconBg: string;
  iconColor: string;
  delay?: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group"
    >
      {/* Glow effect */}
      <motion.div
        className="absolute -inset-0.5 bg-gradient-to-r from-amber-500/20 via-amber-400/20 to-amber-600/20 rounded-[28px] blur-xl"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
      
      <div className="relative bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 p-8 overflow-hidden">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: '24px 24px'
          }} />
        </div>
        
        {/* Corner accent */}
        <motion.div
          className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-500/10 to-transparent rounded-bl-full"
          animate={{ scale: isHovered ? 1.2 : 1 }}
          transition={{ duration: 0.5 }}
        />
        
        <div className="relative">
          <div className="flex items-center gap-4 mb-6">
            <motion.div 
              className={`w-12 h-12 rounded-2xl ${iconBg} flex items-center justify-center shadow-lg`}
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Icon size={22} className={iconColor} />
            </motion.div>
            <div>
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
                {title}
              </h2>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                {description}
              </p>
            </div>
          </div>
          {children}
        </div>
      </div>
    </motion.div>
  );
}

function OptionButton({ 
  selected, 
  onClick, 
  icon, 
  label, 
  mounted 
}: { 
  selected: boolean; 
  onClick: () => void; 
  icon: React.ReactNode; 
  label: string;
  mounted: boolean;
}) {
  return (
    <motion.button
      onClick={onClick}
      className={`relative flex flex-col items-center gap-3 p-6 rounded-2xl border-2 transition-all duration-300 overflow-hidden ${
        mounted && selected
          ? "border-amber-500 bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-500/20 dark:to-amber-500/5"
          : "border-neutral-200 dark:border-neutral-700 hover:border-amber-300 dark:hover:border-amber-500/50 bg-white dark:bg-neutral-800/50"
      }`}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {/* Shine effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12"
        initial={{ x: "-200%" }}
        whileHover={{ x: "200%" }}
        transition={{ duration: 0.8 }}
      />
      
      <AnimatePresence>
        {mounted && selected && (
          <motion.div 
            className="absolute top-3 right-3 w-6 h-6 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center shadow-lg shadow-amber-500/30"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ type: "spring", stiffness: 500, damping: 25 }}
          >
            <Check size={14} className="text-white" />
          </motion.div>
        )}
      </AnimatePresence>
      
      <motion.div
        animate={{ 
          scale: mounted && selected ? 1.1 : 1,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        {icon}
      </motion.div>
      
      <span
        className={`text-sm font-semibold ${mounted && selected ? "text-amber-700 dark:text-amber-400" : "text-neutral-600 dark:text-neutral-400"}`}
      >
        {label}
      </span>
    </motion.button>
  );
}

function CurrencyButton({ 
  curr, 
  selected, 
  onClick, 
  mounted 
}: { 
  curr: { code: Currency; symbol: string; flag: string; name: string };
  selected: boolean;
  onClick: () => void;
  mounted: boolean;
}) {
  return (
    <motion.button
      onClick={onClick}
      className={`relative flex flex-col items-center gap-2 p-5 rounded-2xl border-2 transition-all duration-300 overflow-hidden ${
        mounted && selected
          ? "border-amber-500 bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-500/20 dark:to-amber-500/5"
          : "border-neutral-200 dark:border-neutral-700 hover:border-amber-300 dark:hover:border-amber-500/50 bg-white dark:bg-neutral-800/50"
      }`}
      whileHover={{ scale: 1.05, y: -3 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <AnimatePresence>
        {mounted && selected && (
          <motion.div 
            className="absolute top-2 right-2 w-5 h-5 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center shadow-lg shadow-amber-500/30"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 25 }}
          >
            <Check size={10} className="text-white" />
          </motion.div>
        )}
      </AnimatePresence>
      
      <motion.span 
        className="text-3xl"
        animate={{ 
          scale: mounted && selected ? 1.15 : 1,
          rotate: mounted && selected ? [0, -5, 5, 0] : 0
        }}
        transition={{ duration: 0.5 }}
      >
        {curr.flag}
      </motion.span>
      
      <span className={`text-xl font-bold ${mounted && selected ? "text-amber-700 dark:text-amber-400" : "text-neutral-700 dark:text-neutral-300"}`}>
        {curr.symbol}
      </span>
      
      <span className={`text-xs font-medium ${mounted && selected ? "text-amber-600 dark:text-amber-400" : "text-neutral-500 dark:text-neutral-400"}`}>
        {curr.name}
      </span>
    </motion.button>
  );
}

export default function SettingsPage() {
  const { theme, locale, currency, setTheme, setLocale, setCurrency, t } = useSettings();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const currencies = [
    { code: "USD" as Currency, symbol: "$", flag: "🇺🇸", name: "US Dollar" },
    { code: "IDR" as Currency, symbol: "Rp", flag: "🇮🇩", name: "Rupiah" },
    { code: "EUR" as Currency, symbol: "€", flag: "🇪🇺", name: "Euro" },
    { code: "MYR" as Currency, symbol: "RM", flag: "🇲🇾", name: "Ringgit" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-neutral-100 to-neutral-50 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-950 transition-colors duration-500">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 -left-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"
          animate={{ 
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-32 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl"
          animate={{ 
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/70 dark:bg-neutral-900/70 backdrop-blur-2xl border-b border-neutral-200/50 dark:border-neutral-800/50"
      >
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.div whileHover={{ x: -3 }} transition={{ type: "spring", stiffness: 400 }}>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-neutral-600 dark:text-neutral-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors group"
            >
              <motion.div
                whileHover={{ x: -3 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <ArrowLeft size={18} />
              </motion.div>
              <span className="text-sm font-medium">
                {t("settings.backHome")}
              </span>
            </Link>
          </motion.div>
          
          <motion.div 
            className="flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
          >
            <motion.div 
              className="w-8 h-8 bg-gradient-to-br from-amber-500 to-amber-700 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/20"
              whileHover={{ rotate: [0, -5, 5, 0] }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-white font-bold text-xs">A</span>
            </motion.div>
            <span className="text-sm font-bold text-neutral-900 dark:text-white">
              APEX<span className="text-amber-600">WHEELS</span>
            </span>
          </motion.div>
        </div>
      </motion.nav>

      <div className="max-w-3xl mx-auto px-6 pt-28 pb-20 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 dark:bg-amber-500/20 rounded-full mb-4"
          >
            <Sparkles size={14} className="text-amber-600" />
            <span className="text-xs font-semibold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
              Personalization
            </span>
          </motion.div>
          
          <h1
            className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-3"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            {mounted ? t("settings.title") : "Settings"}
          </h1>
          <p className="text-neutral-500 dark:text-neutral-400 text-lg">
            {mounted ? t("settings.description") : "Customize your APEX WHEELS experience"}
          </p>
        </motion.div>

        {/* Settings Cards */}
        <div className="space-y-6">
          {/* Theme Card */}
          <SettingCard
            icon={Palette}
            title={mounted ? t("settings.theme") : "Theme"}
            description={mounted ? t("settings.themeDesc") : "Choose your preferred appearance"}
            iconBg="bg-gradient-to-br from-amber-400 to-amber-600"
            iconColor="text-white"
            delay={0.1}
          >
            <div className="grid grid-cols-2 gap-4">
              <OptionButton
                selected={theme === "light"}
                onClick={() => setTheme("light")}
                mounted={mounted}
                icon={
                  <Sun
                    size={32}
                    className={mounted && theme === "light" ? "text-amber-500" : "text-neutral-400 dark:text-neutral-500"}
                  />
                }
                label={mounted ? t("settings.light") : "Light"}
              />
              <OptionButton
                selected={theme === "dark"}
                onClick={() => setTheme("dark")}
                mounted={mounted}
                icon={
                  <Moon
                    size={32}
                    className={mounted && theme === "dark" ? "text-amber-500" : "text-neutral-400 dark:text-neutral-500"}
                  />
                }
                label={mounted ? t("settings.dark") : "Dark"}
              />
            </div>
          </SettingCard>

          {/* Language Card */}
          <SettingCard
            icon={Globe}
            title={mounted ? t("settings.language") : "Language"}
            description={mounted ? t("settings.languageDesc") : "Select your preferred language"}
            iconBg="bg-gradient-to-br from-blue-400 to-blue-600"
            iconColor="text-white"
            delay={0.2}
          >
            <div className="grid grid-cols-2 gap-4">
              <OptionButton
                selected={locale === "en"}
                onClick={() => setLocale("en")}
                mounted={mounted}
                icon={<span className="text-4xl">🇬🇧</span>}
                label={mounted ? t("settings.english") : "English"}
              />
              <OptionButton
                selected={locale === "id"}
                onClick={() => setLocale("id")}
                mounted={mounted}
                icon={<span className="text-4xl">🇮🇩</span>}
                label={mounted ? t("settings.indonesian") : "Bahasa Indonesia"}
              />
            </div>
          </SettingCard>

          {/* Currency Card */}
          <SettingCard
            icon={Coins}
            title={mounted ? t("settings.currency") : "Currency"}
            description={mounted ? t("settings.currencyDesc") : "Choose your preferred currency for prices"}
            iconBg="bg-gradient-to-br from-emerald-400 to-emerald-600"
            iconColor="text-white"
            delay={0.3}
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {currencies.map((curr) => (
                <CurrencyButton
                  key={curr.code}
                  curr={curr}
                  selected={currency === curr.code}
                  onClick={() => setCurrency(curr.code)}
                  mounted={mounted}
                />
              ))}
            </div>
          </SettingCard>
        </div>

        {/* Auto-save indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 flex items-center justify-center"
        >
          <motion.div 
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-neutral-800 rounded-full border border-neutral-200 dark:border-neutral-700 shadow-sm"
            whileHover={{ scale: 1.02 }}
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Check size={14} className="text-emerald-500" />
            </motion.div>
            <span className="text-sm text-neutral-500 dark:text-neutral-400">
              {mounted ? t("settings.saved") : "Settings saved automatically"}
            </span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
