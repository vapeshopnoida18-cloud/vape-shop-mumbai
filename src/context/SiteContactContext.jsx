"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { WHATSAPP_NUMBER } from "@/data/products";

const SITE_API_URL =
  "https://analog-mediumvioletred-starling-21.hostingersite.com/api/public/sites/vape-shop-mumbai";

function normalizePhone(raw) {
  if (!raw) return null;
  const digits = String(raw).replace(/\D/g, "");
  if (!digits) return null;
  const wa =
    digits.length === 10
      ? `91${digits}`
      : digits.startsWith("91") && digits.length >= 12
        ? digits.slice(0, 12)
        : digits;
  const local = wa.length === 12 && wa.startsWith("91") ? wa.slice(2) : wa;
  const display =
    local.length === 10
      ? `+91 ${local.slice(0, 5)} ${local.slice(5)}`
      : `+${wa}`;
  return { whatsappNumber: wa, displayPhone: display, telHref: `tel:+${wa}` };
}

const DEFAULT_CONTACT = normalizePhone(WHATSAPP_NUMBER) || {
  whatsappNumber: "919546694590",
  displayPhone: "+91 95466 94590",
  telHref: "tel:+919546694590",
};

const SiteContactContext = createContext(DEFAULT_CONTACT);

export function SiteContactProvider({ children }) {
  const [contact, setContact] = useState(DEFAULT_CONTACT);

  useEffect(() => {
    let active = true;
    fetch(SITE_API_URL, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active || !payload) return;
        const src = payload.data || payload.site || payload;
        const rawNumber =
          src.whatsappDigits ||
          src.whatsapp ||
          src.whatsappNumber ||
          src.phone ||
          src.tel ||
          src.phoneNumber ||
          src.mobile ||
          src.number;
        const normalized = normalizePhone(rawNumber);
        if (normalized) {
          setContact(normalized);
        }
      })
      .catch(() => {
        // Keep default fallback if API is unreachable
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <SiteContactContext.Provider value={contact}>
      {children}
    </SiteContactContext.Provider>
  );
}

export function useSiteContact() {
  return useContext(SiteContactContext);
}
