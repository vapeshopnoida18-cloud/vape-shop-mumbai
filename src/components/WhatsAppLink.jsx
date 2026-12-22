"use client";

import { useSiteContact } from "@/context/SiteContactContext";

export function WhatsAppLink({
  message = "Hi Vape Shop Mumbai, I want to order vapes in Mumbai.",
  children,
  ...props
}) {
  const { whatsappNumber } = useSiteContact();
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

export function PhoneText() {
  const { displayPhone } = useSiteContact();
  return <span data-phone>{displayPhone}</span>;
}
