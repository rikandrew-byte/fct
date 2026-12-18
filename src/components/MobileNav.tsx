"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Globe } from "lucide-react";
import Image from "next/image";

interface MobileNavProps {
  lang: string;
  dict: any;
  onOpenConsult: () => void;
}

export default function MobileNav({ lang, dict, onOpenConsult }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const isEn = lang === "en";

  const toggleLanguage = () => {
    const newLang = isEn ? "vi" : "en";
    const newPath = pathname.replace(`/${lang}`, `/${newLang}`);
    router.push(newPath);
  };

  const navLinks = [
    { href: `/${lang}/about`, label: dict.navbar.about || (isEn ? "About Us" : "Về chúng tôi") },
    { href: `/${lang}/projects`, label: dict.navbar.projects || (isEn ? "Projects" : "Dự án tiêu biểu") },
    { href: `/${lang}/products`, label: dict.navbar.products || (isEn ? "Products" : "Sản phẩm") },
    { href: `/${lang}/resources`, label: isEn ? "Resources" : "Tài liệu" },
    { href: `/${lang}/blog`, label: dict.navbar.news || (isEn ? "Articles" : "Bài viết") },
    { href: `/${lang}/contact`, label: dict.navbar.contact || (isEn ? "Contact" : "Liên hệ") },
  ];

  return (
    <div className="lg:hidden sticky top-0 z-50">
      {/* Mobile Header Bar */}
      <div className="px-4 h-16 flex items-center justify-between bg-white border-b border-slate-200">
        <Link href={`/${lang}`} className="flex items-center gap-2.5">
          <Image src="/logo.png" alt="FCT Vinh Thinh Logo" width={36} height={36} className="object-contain" />
          <span className="font-bold text-slate-900 text-sm tracking-tight">FCT Vinh Thinh</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLanguage}
            aria-label="Toggle language"
            className="px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100 rounded-md border border-slate-200 text-slate-700 transition-colors flex items-center gap-1.5"
          >
            <Globe className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-xs font-semibold">{isEn ? "VI" : "EN"}</span>
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle mobile menu"
            className="p-2 text-slate-700 hover:text-slate-900 transition-colors flex items-center justify-center bg-slate-50 hover:bg-slate-100 rounded-md border border-slate-200"
          >
            {isOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Fullscreen Overlay Drawer */}
      {isOpen && (
        <div className="fixed inset-0 top-16 z-[100] bg-white flex flex-col justify-between p-6 overflow-y-auto border-t border-slate-200">
          <nav className="flex flex-col divide-y divide-slate-100">
            {navLinks.map((link) => {
              const isProducts = link.href.includes("/products");
              const isActive = pathname === link.href;

              return (
                <div key={link.href} className="py-3.5">
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block text-base font-semibold ${
                      isActive ? "text-cyan-700" : "text-slate-800"
                    }`}
                  >
                    {link.label}
                  </Link>
                  {isProducts && (
                    <div className="grid grid-cols-2 gap-2 mt-3 pl-3 border-l-2 border-slate-200">
                      <Link href={`/${lang}/products/thales-sentinel`} onClick={() => setIsOpen(false)} className="text-slate-600 hover:text-cyan-700 text-sm py-1">Thales Sentinel</Link>
                      <Link href={`/${lang}/products/guardsquare`} onClick={() => setIsOpen(false)} className="text-slate-600 hover:text-cyan-700 text-sm py-1">Guardsquare</Link>
                      <Link href={`/${lang}/products/canary-labs`} onClick={() => setIsOpen(false)} className="text-slate-600 hover:text-cyan-700 text-sm py-1">Canary Labs</Link>
                      <Link href={`/${lang}/products/longmai`} onClick={() => setIsOpen(false)} className="text-slate-600 hover:text-cyan-700 text-sm py-1">Longmai</Link>
                      <Link href={`/${lang}/products/guardant`} onClick={() => setIsOpen(false)} className="text-slate-600 hover:text-cyan-700 text-sm py-1">Guardant</Link>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="pt-6 pb-4">
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenConsult();
              }}
              className="w-full text-center px-6 py-3 bg-cyan-700 hover:bg-cyan-800 rounded-md text-white font-semibold text-sm transition-colors"
            >
              {dict.common.getAdviceNow}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
