"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowRight, MessageCircle, Moon, Sun } from "lucide-react";
import {
  assetPath,
  houseConfig,
  type CollectionCategory,
  type CurrencyCode,
  type LookbookItem
} from "@/config/site.config";
import { CraftSplitReveal } from "./CraftSplitReveal";
import { ItemInspectorDrawer } from "./ItemInspectorDrawer";

type CategoryFilter = "All" | CollectionCategory;

export function BoutiqueResortApp() {
  const [theme, setTheme] = useState<"night" | "day">("night");
  const [scrolled, setScrolled] = useState(false);
  const [showMobileBar, setShowMobileBar] = useState(false);
  const [currency, setCurrency] = useState<CurrencyCode>(houseConfig.defaultCurrency);
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [selectedItem, setSelectedItem] = useState<LookbookItem | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const visibleItems = useMemo(() => {
    if (category === "All") return houseConfig.items;
    return houseConfig.items.filter((i) => i.category === category);
  }, [category]);

  useEffect(() => {
    const initial = document.documentElement.getAttribute("data-theme");
    if (initial === "day" || initial === "night") setTheme(initial);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      setShowMobileBar(y > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.to(".hero-bg-img", {
        yPercent: 10,
        scale: 1.09,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-full",
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === "night" ? "day" : "night";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(houseConfig.themeStorageKey, next);
    } catch {
      // ignore storage errors
    }
  };

  const quickWaUrl = `https://wa.me/${houseConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${houseConfig.houseName} Concierge,\nI would like to arrange a private viewing or suite inquiry.`
  )}`;

  return (
    <div ref={rootRef} id="top">
      {/* Transparent Floating Overlay Header */}
      <header className={`overlay-header ${scrolled ? "scrolled" : ""}`}>
        <div className="header-left">
          <a href="#lookbook" className="ghost-trigger desktop-only">
            Lookbook
          </a>
          <a href="#craft" className="ghost-trigger desktop-only">
            Provenance
          </a>
        </div>

        <a href="#top" className="header-wordmark">
          {houseConfig.houseName}
        </a>

        <div className="header-right">
          <label htmlFor="house-currency" className="sr-only">
            Currency
          </label>
          <select
            id="house-currency"
            className="minimal-select"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
          >
            {houseConfig.currencies.map((code) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="ghost-trigger"
            onClick={toggleTheme}
            aria-label={
              theme === "night"
                ? "Switch to Heritage Parchment mode"
                : "Switch to Obsidian Vault mode"
            }
          >
            {theme === "night" ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
          </button>

          <a href={quickWaUrl} target="_blank" rel="noopener noreferrer" className="ghost-trigger desktop-only">
            Concierge
          </a>
        </div>
      </header>

      <main>
        {/* Full-Bleed 100vh Cinematic Editorial Hero */}
        <section className="hero-full">
          <img
            src={assetPath(houseConfig.heroImage)}
            alt={houseConfig.heroImageAlt}
            width={1344}
            height={756}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="hero-bg-img"
          />
          <div className="hero-scrim" aria-hidden="true" />
          <div className="hero-content">
            <h1 className="hero-title">{houseConfig.heroTitle}</h1>
            <p className="hero-sub">{houseConfig.heroSubtitle}</p>
            <a href="#lookbook" className="hero-action">
              <span>Enter the Lookbook</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Editorial Lookbook & Suites Switcher */}
        <section id="lookbook" className="band">
          <div className="wrap">
            <div className="band-head">
              <h2 className="band-title">
                The <em>Collection</em> &amp; Suites
              </h2>
              <span style={{ fontSize: "0.86rem", color: "var(--muted)" }}>
                {houseConfig.directBookingPerk}
              </span>
            </div>

            <div className="cat-tabs" role="group" aria-label="Filter collection or suites">
              {(["All", ...houseConfig.categories] as CategoryFilter[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className="cat-tab"
                  aria-pressed={category === cat}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className={`lookbook-track ${category !== "All" ? "filtered" : ""}`}>
              {visibleItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="plate-card"
                  onClick={() => setSelectedItem(item)}
                >
                  <div className="plate-media">
                    <img
                      src={assetPath(item.image)}
                      alt={item.imageAlt}
                      width={720}
                      height={900}
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                  <div className="plate-caption">
                    <div className="plate-meta">
                      <span>{item.category}</span>
                      <span className="tabular">{item.index}</span>
                    </div>
                    <h3 className="plate-title">{item.title}</h3>
                    <div className="plate-meta">
                      <span>{item.origin}</span>
                      <strong className="tabular" style={{ color: "var(--gold)", fontWeight: 400 }}>
                        {item.basePrice[currency]}
                      </strong>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Cartier-Style Craft & Provenance Split Reveal */}
        <section id="craft" className="band">
          <div className="wrap craft-grid">
            <div>
              <h2 className="band-title">
                Loom study to <em>finished heirloom.</em>
              </h2>
              <p style={{ marginTop: 18, color: "var(--muted)", maxWidth: "46ch", lineHeight: 1.7 }}>
                {houseConfig.craftCaption}
              </p>
              <a href={quickWaUrl} target="_blank" rel="noopener noreferrer" className="hero-action" style={{ color: "var(--ink)", borderColor: "var(--gold)", marginTop: 24 }}>
                <span>Arrange a Private Viewing</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>

            <CraftSplitReveal
              beforeSrc={assetPath(houseConfig.craftBeforeImage)}
              afterSrc={assetPath(houseConfig.craftAfterImage)}
              beforeLabel={houseConfig.craftBeforeLabel}
              afterLabel={houseConfig.craftAfterLabel}
              alt="Kerala kasavu zari textile craftsmanship"
            />
          </div>
        </section>

        {/* Showroom & Sanctuary Closing Band */}
        <section className="closing-band">
          <div className="wrap">
            <h2 className="band-title" style={{ fontSize: "clamp(2.4rem, 5vw, 4.4rem)" }}>
              By private appointment, <em>year round.</em>
            </h2>
            <p style={{ margin: "18px auto 0", maxWidth: "68ch", color: "var(--muted)" }}>
              {houseConfig.showroomAddress} ·{" "}
              <span style={{ whiteSpace: "nowrap" }}>{houseConfig.phoneDisplay}</span>
            </p>
            <div style={{ marginTop: 28 }}>
              <a href={quickWaUrl} target="_blank" rel="noopener noreferrer" className="gold-cta">
                <MessageCircle size={16} aria-hidden="true" />
                <span>Speak with Concierge</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <span>{houseConfig.houseName}</span>
          <span>{houseConfig.email}</span>
          <span>Direct Reservations · Best Rate Guaranteed</span>
          <a
            href="https://apoorv-xs.vercel.app/sprint"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "inherit", opacity: 0.72, textDecoration: "none" }}
          >
            Built by Apoorv A S | 48h build
          </a>
        </div>
      </footer>

      {/* Scroll-Gated Mobile Concierge Bar */}
      <div className={`mobile-bar ${showMobileBar ? "visible" : ""}`} aria-label="Quick concierge actions">
        <a
          href="#lookbook"
          className="ghost-trigger"
          style={{ justifyContent: "center", border: "1px solid var(--hairline)", minHeight: 42 }}
        >
          Lookbook
        </a>
        <a href={quickWaUrl} target="_blank" rel="noopener noreferrer" className="gold-cta" style={{ minHeight: 42, padding: "8px 14px" }}>
          <MessageCircle size={15} aria-hidden="true" />
          <span>Concierge</span>
        </a>
      </div>

      <ItemInspectorDrawer
        item={selectedItem}
        currency={currency}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
}
