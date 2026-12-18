"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Globe } from "lucide-react";
import ContactModal from "./ContactModal";
import MobileNav from "./MobileNav";

interface NavbarProps {
  lang: string;
  dict: any;
}

export default function Navbar({ lang, dict }: NavbarProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const isEn = lang === "en";

  const navLinks = [
    { href: `/${lang}/about`, label: dict.navbar.about },
    { href: `/${lang}/projects`, label: dict.navbar.projects },
    { href: `/${lang}/products`, label: dict.navbar.products },
    { href: `/${lang}/blog`, label: dict.navbar.news || (isEn ? "Articles" : "Bài viết") },
    { href: `/${lang}/contact`, label: dict.navbar.contact },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleLanguage = () => {
    const newLang = isEn ? "vi" : "en";
    const newPath = pathname.replace(`/${lang}`, `/${newLang}`);
    router.push(newPath);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 hidden lg:block w-full bg-white/95 backdrop-blur-md border-b transition-shadow duration-200 ${
          isScrolled ? "border-slate-200 shadow-sm" : "border-slate-200/80"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-[72px] flex items-center justify-between gap-8">
          {/* Brand */}
          <Link href={`/${lang}`} className="flex items-center gap-3 shrink-0 group">
            <Image
              src="/logo.png"
              alt="FCT Vinh Thinh Logo - Enterprise Security Solutions"
              width={44}
              height={44}
              priority={true}
              style={{ height: "auto" }}
              className="object-contain"
            />
            <div className="flex flex-col leading-none">
              <span className="font-bold text-[17px] tracking-tight text-slate-900 group-hover:text-cyan-700 transition-colors whitespace-nowrap">
                FCT Vinh Thinh <span className="text-cyan-700 font-semibold">.,JSC</span>
              </span>
              <span className="text-[11px] text-slate-500 font-medium mt-0.5 hidden xl:block">
                {isEn ? "Enterprise Security & Industrial Data" : "Bảo mật Doanh nghiệp & Dữ liệu Công nghiệp"}
              </span>
            </div>
          </Link>

          {/* Primary Navigation */}
          <nav className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isProducts = link.href.includes("/products");
              const isActive =
                pathname === link.href ||
                (isProducts && pathname.startsWith(`/${lang}/products`));

              return (
                <div key={link.href} className="relative group">
                  <Link
                    href={link.href}
                    className={`px-3.5 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1 whitespace-nowrap ${
                      isActive
                        ? "text-cyan-700 bg-cyan-50/70 font-semibold"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
                    }`}
                  >
                    {link.label}
                    {isProducts && <ChevronDown className="w-3.5 h-3.5 opacity-60" />}
                  </Link>

                  {isProducts && (
                    <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50">
                      <div className="bg-white border border-slate-200 rounded-lg p-1.5 w-56 shadow-lg flex flex-col">
                        <Link
                          href={`/${lang}/products/thales-sentinel`}
                          className="px-3 py-2 hover:bg-slate-50 rounded-md text-slate-700 hover:text-cyan-700 text-sm font-medium transition-colors flex items-center justify-between"
                        >
                          <span>Thales Sentinel</span>
                          <span className="text-[11px] text-slate-400">Licensing</span>
                        </Link>
                        <Link
                          href={`/${lang}/products/guardsquare`}
                          className="px-3 py-2 hover:bg-slate-50 rounded-md text-slate-700 hover:text-cyan-700 text-sm font-medium transition-colors flex items-center justify-between"
                        >
                          <span>Guardsquare</span>
                          <span className="text-[11px] text-slate-400">Mobile</span>
                        </Link>
                        <Link
                          href={`/${lang}/products/canary-labs`}
                          className="px-3 py-2 hover:bg-slate-50 rounded-md text-slate-700 hover:text-cyan-700 text-sm font-medium transition-colors flex items-center justify-between"
                        >
                          <span>Canary Labs</span>
                          <span className="text-[11px] text-slate-400">Historian</span>
                        </Link>
                        <Link
                          href={`/${lang}/products/longmai`}
                          className="px-3 py-2 hover:bg-slate-50 rounded-md text-slate-700 hover:text-cyan-700 text-sm font-medium transition-colors flex items-center justify-between"
                        >
                          <span>Longmai</span>
                          <span className="text-[11px] text-slate-400">PKI / Token</span>
                        </Link>
                        <Link
                          href={`/${lang}/products/guardant`}
                          className="px-3 py-2 hover:bg-slate-50 rounded-md text-slate-700 hover:text-cyan-700 text-sm font-medium transition-colors flex items-center justify-between"
                        >
                          <span>Guardant</span>
                          <span className="text-[11px] text-slate-400">Dongle</span>
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              aria-label="Toggle language"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-slate-200 hover:border-slate-300 bg-white text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
              <span>{isEn ? "VI" : "EN"}</span>
            </button>

            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-cyan-700 hover:bg-cyan-800 text-white px-4 py-2 rounded-md text-sm font-semibold transition-colors whitespace-nowrap"
            >
              {dict.common.getAdvice}
            </button>
          </div>
        </div>
      </header>

      <MobileNav lang={lang} dict={dict} onOpenConsult={() => setIsModalOpen(true)} />
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} dict={dict} />
    </>
  );
}
