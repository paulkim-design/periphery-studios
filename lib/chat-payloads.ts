export type QuickReply = {
  label: string;
  payload: string;
};

export type ChatNode = {
  payload: string;
  keywords: string[];
  message: string;
  replies: QuickReply[];
};

export const MAIN_MENU_PAYLOAD = "MAIN_MENU";
export const FALLBACK_PAYLOAD = "FALLBACK";

export const chatNodes: Record<string, ChatNode> = {
  MAIN_MENU: {
    payload: MAIN_MENU_PAYLOAD,
    keywords: ["menu", "help", "start over", "hi", "hello"],
    message:
      "Hi, I'm the Periphery Studios shop assistant. Choose a topic below, or just ask me something.",
    replies: [
      { label: "Shipping", payload: "SHIPPING" },
      { label: "Returns & Exchanges", payload: "RETURNS" },
      { label: "Sizing Help", payload: "SIZING" },
      { label: "Track My Order", payload: "TRACK_ORDER" },
      { label: "About the Collections", payload: "COLLECTIONS_INFO" },
      { label: "Contact a Human", payload: "CONTACT" },
    ],
  },
  SHIPPING: {
    payload: "SHIPPING",
    keywords: ["shipping", "deliver", "delivery", "ship"],
    message:
      "We ship worldwide. Orders are processed within 1–2 business days and typically arrive in 3–7 business days domestically, or 7–14 days internationally. Shipping costs are calculated at checkout based on destination.",
    replies: [
      { label: "Returns & Exchanges", payload: "RETURNS" },
      { label: "Track My Order", payload: "TRACK_ORDER" },
      { label: "Back to Menu", payload: MAIN_MENU_PAYLOAD },
    ],
  },
  RETURNS: {
    payload: "RETURNS",
    keywords: ["return", "exchange", "refund"],
    message:
      "You can return unworn items with tags attached within 30 days of delivery for a full refund. Exchanges are free on your first swap. Start a return from your order confirmation email, or reach out below and we'll help directly.",
    replies: [
      { label: "Shipping Info", payload: "SHIPPING" },
      { label: "Contact a Human", payload: "CONTACT" },
      { label: "Back to Menu", payload: MAIN_MENU_PAYLOAD },
    ],
  },
  SIZING: {
    payload: "SIZING",
    keywords: ["size", "sizing", "fit", "measurements"],
    message:
      "Each product page has a Sizing tab with a full measurement chart (chest, length, sleeve or waist, inseam). Our pieces generally run true to size with an oversized, relaxed cut — if you're between sizes, we recommend sizing down for a closer fit.",
    replies: [
      { label: "About the Collections", payload: "COLLECTIONS_INFO" },
      { label: "Contact a Human", payload: "CONTACT" },
      { label: "Back to Menu", payload: MAIN_MENU_PAYLOAD },
    ],
  },
  TRACK_ORDER: {
    payload: "TRACK_ORDER",
    keywords: ["track", "order status", "where is my order"],
    message:
      "Once your order ships, you'll receive a tracking link by email. If it's been more than 2 business days since your confirmation email and you haven't received tracking yet, please contact us and we'll look into it.",
    replies: [
      { label: "Shipping Info", payload: "SHIPPING" },
      { label: "Contact a Human", payload: "CONTACT" },
      { label: "Back to Menu", payload: MAIN_MENU_PAYLOAD },
    ],
  },
  COLLECTIONS_INFO: {
    payload: "COLLECTIONS_INFO",
    keywords: ["collection", "sans papiers", "riot", "about"],
    message:
      "SANS PAPIERS explores identity through conceptual fashion, built around oversized silhouettes and multi-pocket construction. in_visible(riot) reimagines resistance as wearable art. You can browse both under Collections.",
    replies: [
      { label: "Sizing Help", payload: "SIZING" },
      { label: "Back to Menu", payload: MAIN_MENU_PAYLOAD },
    ],
  },
  CONTACT: {
    payload: "CONTACT",
    keywords: ["contact", "human", "support", "email"],
    message:
      "You can reach our studio team through the Contact page linked in the site footer, and we'll get back to you within 1–2 business days. For order-specific questions, include your order number if you have it.",
    replies: [{ label: "Back to Menu", payload: MAIN_MENU_PAYLOAD }],
  },
  FALLBACK: {
    payload: FALLBACK_PAYLOAD,
    keywords: [],
    message:
      "I'm a simple assistant and didn't quite catch that. Here's what I can help with:",
    replies: [
      { label: "Shipping", payload: "SHIPPING" },
      { label: "Returns & Exchanges", payload: "RETURNS" },
      { label: "Sizing Help", payload: "SIZING" },
      { label: "Track My Order", payload: "TRACK_ORDER" },
      { label: "Contact a Human", payload: "CONTACT" },
    ],
  },
};

export function resolveChatNode({
  payload,
  message,
}: {
  payload?: string;
  message?: string;
}): ChatNode {
  if (payload && chatNodes[payload]) {
    return chatNodes[payload];
  }

  const text = (message || "").toLowerCase().trim();
  if (text) {
    const match = Object.values(chatNodes).find((node) =>
      node.keywords.some((keyword) => text.includes(keyword))
    );
    if (match) return match;
  }

  return chatNodes[FALLBACK_PAYLOAD];
}
