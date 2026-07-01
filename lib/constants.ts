// ──────────────────────────────────────────────────────────────
//  Single source of truth for all wedding content.
//  Edit here to update the whole site.
// ──────────────────────────────────────────────────────────────

export const WEDDING = {
  bride: "Maitri",
  groom: "Karan",
  // Order shown on the name-reveal screen
  coupleLine: "Karan & Maitri",

  // Primary date used for Save-the-Date + countdown (ISO, local IST)
  date: "2026-07-19T17:30:00+05:30",
  dateLabel: "19 July 2026",
  dayLabel: "Sunday",
  timeLabel: "5:30 PM Onwards",

  hashtag: "#KaranWedsMaitri",

  // Hosting
  host: "Alpa Amin",
  kuldevi: "Khodiyar Maa",

  blessing:
    "With the divine blessings of Lord Ganesha, our Kuldevi Khodiyar Maa, and elders, we joyfully invite you & your family to grace this auspicious occasion & shower your blessings as they begin their sacred journey of togetherness. Your presence & blessings will be the greatest gift for us.",

  ganeshBlessing: "॥ श्री गणेशाय नमः ॥",
  ganeshSub: "May Lord Ganesha bless this union with prosperity & joy",

  rsvpBy: "10 July 2026",

  // Events
  events: [
    {
      name: "Graha Shanti Pooja",
      date: "18 July 2026",
      time: "4:00 PM",
      note: "Followed by Dinner",
      venue: "Pihu Baug, New Science City Road, Ahmedabad",
    },
    {
      name: "Wedding",
      date: "19 July 2026",
      time: "5:30 PM Onwards",
      note: "",
      venue: "Nakshatra Party Plot, Harni, Vadodara",
    },
  ],

  // RSVP contacts
  rsvp: [
    { name: "Alpa Amin", phone: "+91 98250 00000" },
    { name: "Karan Amin", phone: "+91 98765 00000" },
  ],

  // Venues for the map screen
  venues: [
    {
      title: "Graha Shanti Pooja",
      name: "Pihu Baug",
      address: "New Science City Road, Ahmedabad",
      lat: 23.0742,
      lng: 72.5119,
      maps: "https://www.google.com/maps/search/?api=1&query=Pihu+Baug+New+Science+City+Road+Ahmedabad",
    },
    {
      title: "Wedding",
      name: "Nakshatra Party Plot",
      address: "Harni, Vadodara",
      lat: 22.3366,
      lng: 73.2175,
      maps: "https://www.google.com/maps/search/?api=1&query=Nakshatra+Party+Plot+Harni+Vadodara",
    },
  ],
} as const;

// Ordered list of screens (for nav dots / progress)
export const SCREENS = [
  "ganesh",
  "name",
  "chandan",
  "graha",
  "hands",
  "couple",
  "date",
  "phere",
  "rsvp",
  "map",
  "blessing",
] as const;
