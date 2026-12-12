export type EventKey = "godhbharai" | "roka" | "mehndi" | "engagement" | "haldi" | "wedding" | "reception";

export interface WeddingEvent {
  key: EventKey;
  title: string;
  date: string;
  time: string;
  venue: string;
  location: string;
  dressCode: string;
  note: string;
  image: string;
  mapUrl: string;
}

export const wedding = {
  groom: "Prakhar",
  bride: "Akriti",
  groomParents: "Mrs. Uma Pandey & Mr. Santosh Pandey",
  brideParents: "Mrs. Minu Tiwari & Mr. Sudip Tiwari",
  groomTitle: "S/O",
  brideTitle: "D/O",
  venue: "Riddhi Siddhi Resort & Banquet, Prayagraj, Uttar Pradesh",
  hashtag: "#PrAkriti",
  weddingDate: "2027-02-22T18:30:00",
  events: {
    godhbharai: {
      key: "godhbharai" as EventKey,
      title: "GodhBharai/Roka",
      date: "21 February 2027",
      time: "11:00 AM Onwards",
      venue: "Riddhi Siddhi Resorts",
      location: "Prayagraj",
      dressCode: "Traditional Festive Wear",
      note: "A sacred ceremony to shower the bride with blessings, love and good wishes for her new journey.",
      image: "/images/event-godhbharai.jpg",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Riddhi+Siddhi+Resort+Prayagraj"
    },
    roka: {
      key: "roka" as EventKey,
      title: "Baraksha & Tilak",
      date: "21 February 2027",
      time: "2:00 PM Onwards",
      venue: "Riddhi Siddhi Resorts",
      location: "Prayagraj",
      dressCode: "Traditional Festive Wear",
      note: "The auspicious beginning of our journey together, sealed with blessings and love from both families.",
      image: "/images/event-roka.jpg",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Riddhi+Siddhi+Resort+Prayagraj"
    },
    mehndi: {
      key: "mehndi" as EventKey,
      title: "Mehendi Ceremony",
      date: "21 February 2027",
      time: "4:00 PM Onwards",
      venue: "Riddhi Siddhi Resorts",
      location: "Prayagraj",
      dressCode: "Shades of Green",
      note: "Let the colours of mehendi paint our hearts with love and joy as we begin this beautiful celebration.",
      image: "/images/event-mehndi.jpg",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Riddhi+Siddhi+Resort+Prayagraj"
    },
    engagement: {
      key: "engagement" as EventKey,
      title: "Engagement & Sangeet",
      date: "21 February 2027",
      time: "8:00 PM Onwards",
      venue: "Riddhi Siddhi Resorts",
      location: "Prayagraj",
      dressCode: "Formal Suits & Cocktail Gowns \u{1F57A}\u{1F483}",
      note: "An evening of celebration as two hearts and families come together with rings and blessings.",
      image: "/images/event-engagement.jpg",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Riddhi+Siddhi+Resort+Prayagraj"
    },
    haldi: {
      key: "haldi" as EventKey,
      title: "Haldi Ceremony",
      date: "22 February 2027",
      time: "10:00 AM Onwards",
      venue: "Swimming Pool Area, Riddhi Siddhi Resorts",
      location: "Prayagraj",
      dressCode: "South Indian Attire (Shades of Yellow, white, golden, beige, orange)",
      note: "A South Indian twist on our North Indian celebrations! Get ready for haldi hues and marigold magic \u{1F33C}\u{1F49B}",
      image: "/images/event-haldi.jpg",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Riddhi+Siddhi+Resort+Prayagraj"
    },
    wedding: {
      key: "wedding" as EventKey,
      title: "Vivaah Sanskar",
      date: "22 February 2027",
      time: "6:30 PM Onwards",
      venue: "Riddhi Siddhi Resorts",
      location: "Prayagraj",
      dressCode: "Traditional Royal Indian Wear",
      note: "With Vedic rituals and seven sacred pheras, two souls become one in the presence of Agni Dev.",
      image: "/images/event-wedding.jpg",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Riddhi+Siddhi+Resort+Prayagraj"
    },
    reception: {
      key: "reception" as EventKey,
      title: "Reception",
      date: "28 February 2027",
      time: "7:00 PM Onwards",
      venue: "Shri Shyam Marriage Hall",
      location: "Azamgarh",
      dressCode: "Elegant Festive Wear",
      note: "Join us for an evening of blessings, joy and celebration as we begin our new journey together.",
      image: "/images/event-reception.jpg",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Shri+Shyam+Marriage+Hall+Azamgarh"
    }
  } as Record<EventKey, WeddingEvent>
};

export const variants = {
  main: {
    label: "Main Event",
    subtitle: "The sacred celebrations",
    events: ["haldi", "wedding"] as EventKey[]
  },
  complete: {
    label: "Complete Celebration",
    subtitle: "Every celebration, every cherished moment",
    events: ["godhbharai", "roka", "mehndi", "engagement", "haldi", "wedding"] as EventKey[]
  },
  "wedding-reception": {
    label: "Wedding & Reception",
    subtitle: "The wedding ceremony and reception",
    events: ["godhbharai", "roka", "mehndi", "engagement", "haldi", "wedding", "reception"] as EventKey[]
  },
  reception: {
    label: "Reception",
    subtitle: "An evening of blessings and celebration",
    events: ["reception"] as EventKey[]
  }
};
