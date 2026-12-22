/**
 * Site-wide settings. Change contact details, links and the video here.
 */
const WHATSAPP_NUMBER = "2349169562511"; // international format, no + or spaces
const WHATSAPP_MESSAGE = [
  "Hi Michael, I'd like to book a free call with ChotenLabs.",
  "",
  "My name is: ",
  "My business: ",
  "What takes most of my time: ",
].join("\n");
const CHECKLIST_MESSAGE = [
  "Hi Michael, please send me the 10 jobs checklist.",
  "",
  "My name is: ",
  "My business: ",
].join("\n");

export const site = {
  name: "ChotenLabs",
  legalName: "Choten Labs Limited",
  rc: "9918466",
  description:
    "Custom tools for small and medium businesses, built around your way of working. Stop doing by hand what software can do for you.",

  email: "hello@chotenlabs.com",
  whatsappDisplay: "+234 916 956 2511",
  /** Opens WhatsApp with the booking message already typed. */
  whatsappBookingUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  /** Opens WhatsApp with the checklist request already typed. */
  whatsappChecklistUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(CHECKLIST_MESSAGE)}`,
  /** Opens WhatsApp with no message. */
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}`,
  calendlyUrl: "https://calendly.com/chotencreativelabs/free-discovery-call",

  /**
   * Hero video. Leave `src` empty to show the grey placeholder.
   * When you have the video, put the file in /public (for example
   * /public/intro.mp4), set src: '/intro.mp4' and add a poster image.
   */
  video: {
    src: "/hero.mp4",
    poster: "/poster.jpg",
    caption: "Watch: 40 seconds with Michael",
  },
};
