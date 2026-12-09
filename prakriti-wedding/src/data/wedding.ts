export type EventKey = "mehndi" | "engagement" | "haldi" | "wedding" | "reception";

export const wedding = {
  groom: "Prakhar",
  bride: "Akriti",
  groomParents: "Santosh Pandey & Uma Pandey",
  brideParents: "Supid Tiwari & Meenu Tiwari",
  venue: "Riddhi Siddhi Resort, Prayagraj, Uttar Pradesh",
  hashtag: "#PrAkriti",
  events: {
    mehndi: {
      key: "mehndi" as EventKey,
      title: "Mehndi",
      date: "21 February 2027",
      time: "As per family programme",
      note: "A celebration of colours, music and beautiful beginnings.",
      image: "/images/event-mehndi.jpg"
    },
    engagement: {
      key: "engagement" as EventKey,
      title: "Engagement & Sangeet",
      date: "21 February 2027",
      time: "As per family programme",
      note: "An evening of celebration as two hearts and families come together.",
      image: "/images/event-engagement.jpg"
    },
    haldi: {
      key: "haldi" as EventKey,
      title: "Haldi",
      date: "22 February 2027",
      time: "Morning",
      note: "With love, laughter and the blessings of our loved ones.",
      image: "/images/event-haldi.jpg"
    },
    wedding: {
      key: "wedding" as EventKey,
      title: "Vivah Sanskar",
      date: "22 February 2027",
      time: "Evening",
      note: "Together with our families, we invite you to bless our sacred union.",
      image: "/images/event-wedding.jpg"
    },
    reception: {
      key: "reception" as EventKey,
      title: "Reception",
      date: "28 February 2027",
      time: "Time to be announced",
      note: "Join us for an evening of blessings, joy and celebration.",
      image: "/images/event-reception.jpg"
    }
  }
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
    events: ["mehndi", "engagement", "haldi", "wedding", "reception"] as EventKey[]
  },
  reception: {
    label: "Wedding & Reception",
    subtitle: "The wedding ceremony and reception",
    events: ["wedding", "reception"] as EventKey[]
  }
};
