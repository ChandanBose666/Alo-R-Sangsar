export const site = {
  // Country code first, NO leading "+".
  whatsappNumber: "919609479394",
  instagramHandle: "craftyrupa25",
  instagramUrl: "https://www.instagram.com/craftyrupa25/",
  // QR codes for desktop visitors to scan (shown in the footer).
  whatsappQr: "/pictures/Whatsapp_QR_CODE_PRERANA.png",
  instagramQr: "/pictures/Instagram_QR_CODE_PRERANA.png",
  city: "Kolkata",
  tagline: "Hand-painted treasures, made one at a time.",
  blessingBn: "আপনার ঘর আলোয় ভরে উঠুক", // "May your home fill with light"
};

/** WhatsApp deep link with a warm English+Bengali pre-filled order message. */
export function whatsappOrderLink(pieceName: string, size?: string): string {
  const sizePart = size ? ` (${size})` : "";
  const message = `Hi! আমি অর্ডার করতে চাই — ${pieceName}${sizePart} ✨`;
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** WhatsApp deep link for a general enquiry (nav / footer). */
export function whatsappGeneralLink(): string {
  const message = `Hi AloRSangsar! আমি আপনাদের শিল্পকর্ম সম্পর্কে জানতে চাই ✨`;
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
