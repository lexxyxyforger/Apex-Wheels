"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { useSettings } from "@/app/context/SettingsContext";

export default function Footer() {
  const { t } = useSettings();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const footerLinks: Record<string, string[]> = {
    [mounted ? t("footer.brands") : "Brands"]: [
      "Porsche",
      "Lamborghini",
      "Ferrari",
      "McLaren",
      "Bugatti",
      "Aston Martin",
    ],
    [mounted ? t("footer.company") : "Company"]: [
      mounted ? t("footer.aboutUs") : "About Us",
      mounted ? t("footer.careers") : "Careers",
      mounted ? t("footer.press") : "Press",
      mounted ? t("footer.blog") : "Blog",
    ],
    [mounted ? t("footer.support") : "Support"]: [
      mounted ? t("footer.contact") : "Contact",
      mounted ? t("footer.faq") : "FAQ",
      mounted ? t("footer.shipping") : "Shipping",
      mounted ? t("footer.returns") : "Returns",
    ],
    [mounted ? t("footer.legal") : "Legal"]: [
      mounted ? t("footer.privacy") : "Privacy",
      mounted ? t("footer.terms") : "Terms",
      mounted ? t("footer.cookies") : "Cookies",
    ],
  };

  return (
    <footer className="bg-neutral-900 dark:bg-neutral-950 text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-linear-to-br from-amber-500 to-amber-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <div className="text-xl font-bold tracking-tight">
                <span className="text-white">APEX</span>
                <span className="text-amber-500">WHEELS</span>
              </div>
            </div>
            <p className="text-neutral-400 leading-relaxed max-w-sm mb-6">
              {mounted ? t("footer.description") : "Your premier destination for the world's most exclusive automobiles."}
            </p>
            <div className="flex items-center gap-3">
              {["X", "IG", "YT", "LI"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sm font-medium text-neutral-400 hover:bg-amber-500/20 hover:border-amber-500/30 hover:text-amber-400 transition-all duration-300"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-5">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-neutral-400 hover:text-white transition-colors text-sm inline-flex items-center gap-1 group"
                    >
                      {link}
                      <ArrowUpRight
                        size={12}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="h-px bg-white/10 mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-neutral-500">
            {mounted ? t("footer.copyright") : "© 2026 APEX WHEELS. All rights reserved."}
          </p>
          <p className="text-sm text-neutral-600">
            {mounted ? t("footer.crafted") : "Crafted with passion in Indonesia"}
          </p>
        </div>
      </div>
    </footer>
  );
}
