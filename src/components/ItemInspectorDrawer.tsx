"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import {
  assetPath,
  houseConfig,
  type CurrencyCode,
  type LookbookItem
} from "@/config/site.config";

interface ItemInspectorDrawerProps {
  item: LookbookItem | null;
  currency: CurrencyCode;
  onClose: () => void;
}

export function ItemInspectorDrawer({ item, currency, onClose }: ItemInspectorDrawerProps) {
  const [variantId, setVariantId] = useState<string>("");
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (item) {
      setVariantId(item.variants[0]?.id ?? "");
    }
  }, [item]);

  useEffect(() => {
    if (!item) return;
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = window.requestAnimationFrame(() => closeRef.current?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const els = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
          )
        );
        const first = els[0];
        const last = els[els.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      openerRef.current?.focus();
    };
  }, [item, onClose]);

  if (!item) return null;

  const activeVariant = item.variants.find((v) => v.id === variantId) ?? item.variants[0];
  const priceLabel = activeVariant ? activeVariant.priceDelta[currency] : item.basePrice[currency];
  const waHref = `https://wa.me/${houseConfig.whatsappNumber}?text=${encodeURIComponent(
    [
      `Hello ${houseConfig.houseName} Concierge,`,
      `I would like to inquire about: ${item.title} (${item.category})`,
      activeVariant ? `Selection: ${activeVariant.label} (${priceLabel})` : `Indicative: ${priceLabel}`,
      `Origin: ${item.origin}`
    ].join("\n")
  )}`;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspector-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div ref={panelRef} className="drawer-panel">
        <div className="drawer-head">
          <span style={{ fontSize: "0.74rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)" }}>
            {item.category} / {item.index}
          </span>
          <button ref={closeRef} type="button" className="ghost-trigger" onClick={onClose}>
            <X size={15} aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        <div style={{ width: "100%", aspectRatio: "4 / 5", overflow: "hidden", background: "var(--surface)" }}>
          <img
            src={assetPath(item.image)}
            alt={item.imageAlt}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>

        <div>
          <h2 id="inspector-title" className="display" style={{ fontSize: "2.2rem", margin: 0 }}>
            {item.title}
          </h2>
          <p style={{ margin: "6px 0 0", fontSize: "0.86rem", color: "var(--muted)" }}>
            {item.origin} · {item.edition}
          </p>
        </div>

        <div className="display tabular" style={{ fontSize: "1.9rem", color: "var(--gold)" }}>
          {priceLabel}
        </div>

        <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.96rem", lineHeight: 1.7 }}>
          {item.summary}
        </p>

        <div>
          <span style={{ fontSize: "0.74rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)" }}>
            Finish / Package
          </span>
          <div className="swatch-row">
            {item.variants.map((v) => (
              <button
                key={v.id}
                type="button"
                className="swatch-btn"
                aria-pressed={activeVariant?.id === v.id}
                onClick={() => setVariantId(v.id)}
              >
                <span className="swatch-dot" style={{ backgroundColor: v.swatchHex }} aria-hidden="true" />
                <span>{v.label}</span>
              </button>
            ))}
          </div>
          {activeVariant && (
            <p style={{ margin: "10px 0 0", fontSize: "0.82rem", color: "var(--muted)" }}>
              {activeVariant.note}
            </p>
          )}
        </div>

        <div className="perk-strip">
          <strong style={{ display: "block", marginBottom: 4 }}>Direct Reservation Privilege</strong>
          {item.directPerk} {houseConfig.directBookingPerk}
        </div>

        <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--muted)", lineHeight: 1.65 }}>
          {item.provenance}
        </p>

        <a href={waHref} target="_blank" rel="noopener noreferrer" className="gold-cta">
          <MessageCircle size={16} aria-hidden="true" />
          <span>Inquire via WhatsApp Concierge</span>
        </a>
      </div>
    </div>
  );
}
