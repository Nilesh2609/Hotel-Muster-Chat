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
  apiErrors: {
    badRequest: string;
    tooManyMessages: string;
    messageTooLong: string;
    server: string;
  };
};

// Every error names the phone number and email, so a guest is never stuck.
const contactDe = `Sie erreichen uns unter ${contact.phoneDisplay} oder ${contact.email}.`;
const contactEn = `You can reach us at ${contact.phoneDisplay} or ${contact.email}.`;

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
    apiErrors: {
      badRequest: `Ihre Nachricht konnte nicht gelesen werden. Bitte laden Sie die Seite neu und versuchen Sie es erneut. ${contactDe}`,
      tooManyMessages: `Dieser Chat ist sehr lang geworden. Bitte starten Sie einen neuen Chat. ${contactDe}`,
      messageTooLong: `Ihre Nachricht ist zu lang (maximal 1.000 Zeichen). Bitte kürzen Sie sie. ${contactDe}`,
      server: `Entschuldigung, da ist etwas schiefgelaufen. Bitte versuchen Sie es erneut. ${contactDe}`,
    },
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
    apiErrors: {
      badRequest: `We couldn't read your message. Please reload the page and try again. ${contactEn}`,
      tooManyMessages: `This chat has become very long. Please start a new chat. ${contactEn}`,
      messageTooLong: `Your message is too long (maximum 1,000 characters). Please shorten it. ${contactEn}`,
      server: `Sorry, something went wrong. Please try again. ${contactEn}`,
    },
  },
};
