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

// Icon names for the suggested questions (mapped to icons in SuggestedQuestions.tsx).
export type SuggestionIcon = "clock" | "coffee" | "car" | "dog" | "waves" | "bus";

export type Copy = {
  title: string;
  subtitle: string;
  welcome: string;
  inputLabel: string;
  inputPlaceholder: string;
  send: string;
  newChat: string;
  newChatConfirm: string;
  stop: string;
  tryAgain: string;
  typing: string;
  charCount: (used: number, max: number) => string;
  you: string;
  assistant: string;
  languageLabel: string;
  suggestionsLabel: string;
  suggestions: { label: string; question: string; icon: SuggestionIcon }[];
  error: string;
  contact: {
    label: string;
    call: string;
    email: string;
    book: string;
  };
  newTab: string;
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
    subtitle: "Göttingen · KI-Assistent",
    welcome:
      "Willkommen im Hotel Rennschuh! Ich bin der KI-Assistent des Hotels. Sie können mir Fragen zu Zimmern, Frühstück, Anfahrt und mehr stellen – auf Deutsch oder Englisch.",
    inputLabel: "Ihre Frage",
    inputPlaceholder: "Stellen Sie Ihre Frage …",
    send: "Senden",
    newChat: "Neuer Chat",
    newChatConfirm: "Diesen Chat löschen und neu beginnen?",
    stop: "Stopp",
    tryAgain: "Erneut versuchen",
    typing: "Der Assistent schreibt …",
    charCount: (used, max) => `${used.toLocaleString("de-DE")} / ${max.toLocaleString("de-DE")} Zeichen`,
    you: "Sie",
    assistant: "Assistent",
    languageLabel: "Sprache",
    suggestionsLabel: "Häufige Fragen",
    suggestions: [
      { label: "Check-in-Zeiten", question: "Wann sind Check-in und Check-out?", icon: "clock" },
      { label: "Frühstück", question: "Wann gibt es Frühstück?", icon: "coffee" },
      { label: "Parken", question: "Gibt es Parkplätze am Hotel?", icon: "car" },
      { label: "Hund mitbringen", question: "Darf ich meinen Hund mitbringen?", icon: "dog" },
      { label: "Pool & Sauna", question: "Wann sind Pool und Sauna geöffnet?", icon: "waves" },
      { label: "Anfahrt mit Bus", question: "Wie komme ich mit dem Bus vom Bahnhof zum Hotel?", icon: "bus" },
    ],
    error: `Entschuldigung, da ist etwas schiefgelaufen. Bitte versuchen Sie es erneut oder kontaktieren Sie uns: ${contact.phoneDisplay} oder ${contact.email}.`,
    contact: {
      label: "Kontakt",
      call: "Anrufen",
      email: "E-Mail",
      book: "Online buchen",
    },
    newTab: "öffnet in neuem Tab",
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
    subtitle: "Göttingen · AI assistant",
    welcome:
      "Welcome to Hotel Rennschuh! I'm the hotel's AI assistant. Ask me about rooms, breakfast, getting here and more – in English or German.",
    inputLabel: "Your question",
    inputPlaceholder: "Type your question …",
    send: "Send",
    newChat: "New chat",
    newChatConfirm: "Clear this chat and start over?",
    stop: "Stop",
    tryAgain: "Try again",
    typing: "The assistant is typing …",
    charCount: (used, max) => `${used.toLocaleString("en-GB")} / ${max.toLocaleString("en-GB")} characters`,
    you: "You",
    assistant: "Assistant",
    languageLabel: "Language",
    suggestionsLabel: "Common questions",
    suggestions: [
      { label: "Check-in times", question: "What are the check-in and check-out times?", icon: "clock" },
      { label: "Breakfast", question: "When is breakfast served?", icon: "coffee" },
      { label: "Parking", question: "Is there parking at the hotel?", icon: "car" },
      { label: "Bringing a dog", question: "Can I bring my dog?", icon: "dog" },
      { label: "Pool & sauna", question: "When are the pool and sauna open?", icon: "waves" },
      { label: "Bus from the station", question: "How do I get from the train station to the hotel by bus?", icon: "bus" },
    ],
    error: `Sorry, something went wrong. Please try again or contact us: ${contact.phoneDisplay} or ${contact.email}.`,
    contact: {
      label: "Contact",
      call: "Call",
      email: "Email",
      book: "Book online",
    },
    newTab: "opens in a new tab",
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
