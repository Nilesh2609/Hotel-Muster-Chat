// All guest-facing text lives here, in German (default) and English.
// Contact details are kept in one place so they only need changing here
// (the knowledge base in content/hotel.md holds the same facts for the bot).

export const contact = {
  phoneDisplay: "+49 551 9009-0",
  phoneHref: "tel:+4955190090",
  email: "hotel@rennschuh.de",
  emailHref: "mailto:hotel@rennschuh.de",
  bookingUrl:
    "https://www.secure-hotel-booking.com/smart/Hotel-Rennschuh-Gottingen/2Q43/de/",
} as const;

export type Lang = "de" | "en";

export type Copy = {
  title: string;
  welcome: string;
  inputLabel: string;
  inputPlaceholder: string;
  send: string;
  error: string;
  contact: {
    call: string;
    email: string;
    book: string;
  };
  footerNote: string;
};

export const copy: Record<Lang, Copy> = {
  de: {
    title: "Hotel Rennschuh",
    welcome:
      "Willkommen im Hotel Rennschuh! Ich bin der KI-Assistent des Hotels. Sie können mir Fragen zu Zimmern, Frühstück, Anfahrt und mehr stellen – auf Deutsch oder Englisch.",
    inputLabel: "Ihre Frage",
    inputPlaceholder: "Stellen Sie Ihre Frage …",
    send: "Senden",
    error: `Entschuldigung, da ist etwas schiefgelaufen. Bitte versuchen Sie es erneut oder kontaktieren Sie uns: ${contact.phoneDisplay} oder ${contact.email}.`,
    contact: {
      call: "Anrufen",
      email: "E-Mail",
      book: "Online buchen",
    },
    footerNote:
      "KI-Assistent (Prototyp). Antworten können fehlerhaft sein. Buchungen nur über die Rezeption oder die Online-Buchung.",
  },
  en: {
    title: "Hotel Rennschuh",
    welcome:
      "Welcome to Hotel Rennschuh! I'm the hotel's AI assistant. Ask me about rooms, breakfast, getting here and more – in English or German.",
    inputLabel: "Your question",
    inputPlaceholder: "Type your question …",
    send: "Send",
    error: `Sorry, something went wrong. Please try again or contact us: ${contact.phoneDisplay} or ${contact.email}.`,
    contact: {
      call: "Call",
      email: "Email",
      book: "Book online",
    },
    footerNote:
      "AI assistant (prototype). Answers can be wrong. Bookings only via reception or online booking.",
  },
};
