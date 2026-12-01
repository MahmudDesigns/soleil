import imgVinyasa from "@/assets/practice-vinyasa.jpg";
import imgPilates from "@/assets/practice-pilates.jpg";
import imgYin from "@/assets/practice-yin.jpg";

export type Discipline = "Yoga" | "Pilates" | "Breathwork" | "Meditation";

export type ClassItem = {
  id: string;
  day: string;
  time: string;
  end: string;
  name: string;
  discipline: Discipline;
  teacher: string;
  room: string;
  spots: number;
  duration: number;
};

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

export const DISCIPLINES: Discipline[] = ["Yoga", "Pilates", "Breathwork", "Meditation"];

const raw: Omit<ClassItem, "id">[] = [
  { day: "Mon", time: "06:45", end: "07:45", name: "Sunrise Vinyasa", discipline: "Yoga", teacher: "Amara Osei", room: "Studio Sol", spots: 4, duration: 60 },
  { day: "Mon", time: "09:30", end: "10:15", name: "Reformer Foundations", discipline: "Pilates", teacher: "Léa Fontaine", room: "Studio Argile", spots: 2, duration: 45 },
  { day: "Mon", time: "12:15", end: "12:45", name: "Midday Breath Reset", discipline: "Breathwork", teacher: "Noor Haddad", room: "The Nook", spots: 9, duration: 30 },
  { day: "Mon", time: "18:30", end: "19:45", name: "Yin & Nidra", discipline: "Meditation", teacher: "Noor Haddad", room: "Studio Sol", spots: 6, duration: 75 },

  { day: "Tue", time: "07:15", end: "08:15", name: "Slow Flow & Sound", discipline: "Yoga", teacher: "Tomas Riel", room: "Studio Sol", spots: 7, duration: 60 },
  { day: "Tue", time: "10:00", end: "10:50", name: "Reformer Progressions", discipline: "Pilates", teacher: "Léa Fontaine", room: "Studio Argile", spots: 0, duration: 50 },
  { day: "Tue", time: "17:45", end: "18:30", name: "Mat Pilates Core", discipline: "Pilates", teacher: "Ivy Chen", room: "Studio Argile", spots: 5, duration: 45 },
  { day: "Tue", time: "19:30", end: "20:30", name: "Candlelit Yin", discipline: "Yoga", teacher: "Amara Osei", room: "Studio Sol", spots: 3, duration: 60 },

  { day: "Wed", time: "06:45", end: "07:45", name: "Sunrise Vinyasa", discipline: "Yoga", teacher: "Amara Osei", room: "Studio Sol", spots: 8, duration: 60 },
  { day: "Wed", time: "09:00", end: "09:45", name: "Reformer Foundations", discipline: "Pilates", teacher: "Léa Fontaine", room: "Studio Argile", spots: 1, duration: 45 },
  { day: "Wed", time: "12:30", end: "13:15", name: "Desk Unwind", discipline: "Yoga", teacher: "Ivy Chen", room: "The Nook", spots: 11, duration: 45 },
  { day: "Wed", time: "18:00", end: "18:40", name: "Coherent Breathing", discipline: "Breathwork", teacher: "Noor Haddad", room: "The Nook", spots: 6, duration: 40 },
  { day: "Wed", time: "19:15", end: "20:15", name: "Strength & Length", discipline: "Pilates", teacher: "Tomas Riel", room: "Studio Argile", spots: 4, duration: 60 },

  { day: "Thu", time: "07:15", end: "08:00", name: "Morning Mat Pilates", discipline: "Pilates", teacher: "Ivy Chen", room: "Studio Argile", spots: 6, duration: 45 },
  { day: "Thu", time: "10:30", end: "11:30", name: "Gentle Hatha", discipline: "Yoga", teacher: "Tomas Riel", room: "Studio Sol", spots: 9, duration: 60 },
  { day: "Thu", time: "17:30", end: "18:15", name: "Reformer Progressions", discipline: "Pilates", teacher: "Léa Fontaine", room: "Studio Argile", spots: 3, duration: 45 },
  { day: "Thu", time: "19:00", end: "19:45", name: "Breath & Blueprint", discipline: "Breathwork", teacher: "Noor Haddad", room: "The Nook", spots: 7, duration: 45 },
  { day: "Thu", time: "20:00", end: "20:30", name: "Body Scan for Sleep", discipline: "Meditation", teacher: "Amara Osei", room: "The Nook", spots: 12, duration: 30 },

  { day: "Fri", time: "07:00", end: "08:00", name: "Sunrise Vinyasa", discipline: "Yoga", teacher: "Amara Osei", room: "Studio Sol", spots: 5, duration: 60 },
  { day: "Fri", time: "09:45", end: "10:35", name: "Reformer Foundations", discipline: "Pilates", teacher: "Léa Fontaine", room: "Studio Argile", spots: 2, duration: 50 },
  { day: "Fri", time: "12:15", end: "12:50", name: "Midday Breath Reset", discipline: "Breathwork", teacher: "Noor Haddad", room: "The Nook", spots: 8, duration: 35 },
  { day: "Fri", time: "17:45", end: "18:45", name: "Friday Flow & Release", discipline: "Yoga", teacher: "Tomas Riel", room: "Studio Sol", spots: 0, duration: 60 },
  { day: "Fri", time: "19:30", end: "20:30", name: "Sound Bath Restorative", discipline: "Meditation", teacher: "Ivy Chen", room: "Studio Sol", spots: 4, duration: 60 },

  { day: "Sat", time: "08:30", end: "09:45", name: "Weekend Long Flow", discipline: "Yoga", teacher: "Amara Osei", room: "Studio Sol", spots: 6, duration: 75 },
  { day: "Sat", time: "10:15", end: "11:15", name: "Reformer + Mat Combo", discipline: "Pilates", teacher: "Léa Fontaine", room: "Studio Argile", spots: 1, duration: 60 },
  { day: "Sat", time: "11:45", end: "12:30", name: "Pranayama Primer", discipline: "Breathwork", teacher: "Noor Haddad", room: "The Nook", spots: 10, duration: 45 },
  { day: "Sat", time: "16:30", end: "17:30", name: "Deep Stretch Yin", discipline: "Yoga", teacher: "Tomas Riel", room: "Studio Sol", spots: 7, duration: 60 },

  { day: "Sun", time: "09:00", end: "10:00", name: "Slow Sunday Hatha", discipline: "Yoga", teacher: "Tomas Riel", room: "Studio Sol", spots: 8, duration: 60 },
  { day: "Sun", time: "10:30", end: "11:15", name: "Mat Pilates Core", discipline: "Pilates", teacher: "Ivy Chen", room: "Studio Argile", spots: 5, duration: 45 },
  { day: "Sun", time: "12:00", end: "12:40", name: "Gratitude Meditation", discipline: "Meditation", teacher: "Amara Osei", room: "The Nook", spots: 14, duration: 40 },
  { day: "Sun", time: "17:00", end: "18:00", name: "Yin & Nidra", discipline: "Meditation", teacher: "Noor Haddad", room: "Studio Sol", spots: 3, duration: 60 },
];

export const SCHEDULE: ClassItem[] = raw.map((c, i) => ({ ...c, id: `c${i}` }));

export const PRACTICES = [
  {
    n: "01",
    title: "Vinyasa & Hatha",
    kicker: "Move with breath",
    img: imgVinyasa,
    level: "All levels",
    length: "45–75 min",
    copy: "Sequences that build like a sentence — one shape flowing into the next, paced to the breath. You leave warmer, taller, and quieter than you arrived.",
    tags: ["Alignment", "Strength", "Heat"],
  },
  {
    n: "02",
    title: "Reformer Pilates",
    kicker: "Precision & control",
    img: imgPilates,
    level: "Beginner → Advanced",
    length: "45–60 min",
    copy: "Eight reformers, springs set by hand, and teachers who actually correct you. Deep core work that holds up in a long week at a desk.",
    tags: ["Core", "Posture", "Mobility"],
  },
  {
    n: "03",
    title: "Yin, Breath & Nidra",
    kicker: "The slower half",
    img: imgYin,
    level: "Everyone",
    length: "30–75 min",
    copy: "Long holds, guided breath, and yoga nidra for the nervous system. The classes people describe as 'the best sleep I've had all month'.",
    tags: ["Restore", "Calm", "Sleep"],
  },
];

export const RETREATS = [
  {
    id: "marrakech",
    place: "Marrakech, Morocco",
    name: "Clay & Citrus",
    dates: "12 – 18 September 2026",
    nights: "7 days / 6 nights",
    price: 2450,
    left: 4,
    total: 12,
    copy: "Sunrise vinyasa on the riad rooftop, long lunches under the date palms, and an afternoon of restorative work in the shade of the Atlas foothills. Clay, mint, orange blossom.",
    includes: ["Riad courtyard lodging", "Two practice sessions daily", "Atlas foothill day trip", "All meals, vegetarian"],
  },
  {
    id: "sintra",
    place: "Sintra, Portugal",
    name: "Moss & Morning Light",
    dates: "24 – 30 October 2026",
    nights: "7 days / 6 nights",
    price: 2180,
    left: 9,
    total: 14,
    copy: "A stone house in the mist-forest. Morning reformer and mat work, afternoon walks through fern gullies, evening breathwork by the fire. Cool green quiet.",
    includes: ["Quinta guest rooms", "Daily reformer & mat", "Forest sound bath", "Chef's table dinners"],
  },
];

export const TIERS = [
  {
    id: "dropin",
    name: "Drop-In",
    tag: "For the occasional visit",
    month: 22,
    year: 220,
    unit: "per class",
    features: ["Any single studio class", "Mat, props & towels included", "Online library for 7 days", "No commitment, ever"],
    cta: "Book a class",
    featured: false,
  },
  {
    id: "practice",
    name: "Practice",
    tag: "Our most chosen membership",
    month: 149,
    year: 1490,
    unit: "per month",
    features: [
      "8 studio classes each month",
      "Unlimited on-demand sessions",
      "1 guest pass per month",
      "15% off retreats & workshops",
      "Quarterly posture check-in",
    ],
    cta: "Start free trial",
    featured: true,
  },
  {
    id: "unlimited",
    name: "Unlimited",
    tag: "For the daily practitioner",
    month: 219,
    year: 2190,
    unit: "per month",
    features: [
      "Unlimited studio classes",
      "Everything in Practice",
      "Priority booking 72h early",
      "2 guest passes each month",
      "25% off retreats & workshops",
      "Annual private session",
    ],
    cta: "Start free trial",
    featured: false,
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "I came for the pilates and stayed for the people. Six months in, my back pain is gone and I actually look forward to Tuesday mornings — which is not a sentence I expected to write.",
    name: "Rania Boulos",
    detail: "Member since 2024 · Practice tier",
    featured: true,
  },
  {
    quote:
      "The teachers correct you by name, not by shouting across the room. It feels like a studio that has been doing this for a decade, because it has.",
    name: "Jonas Weill",
    detail: "Member since 2023 · Unlimited tier",
    featured: false,
  },
  {
    quote:
      "The Marrakech retreat rearranged something in me. I came home sleeping better, eating slower, and finally understanding what people mean by 'nervous system'.",
    name: "Priya Raghavan",
    detail: "Retreat guest · Clay & Citrus 2025",
    featured: false,
  },
];

export const FAQS = [
  {
    q: "I've never done yoga or pilates. Where do I start?",
    a: "Start with any class marked Beginner or Foundations — our Reformer Foundations and Gentle Hatha sessions are built for first-timers. Arrive fifteen minutes early and your teacher will walk you through the room, the props, and the language before anyone else arrives.",
  },
  {
    q: "What should I bring to my first class?",
    a: "Yourself, something you can move in, and a bottle of water. We provide mats, blocks, straps, bolsters, blankets and reformer shoes free of charge, plus towels and filtered water. Leave your shoes at the door — the studio is barefoot.",
  },
  {
    q: "What is the cancellation policy?",
    a: "Cancel or move a booking up to 12 hours before class at no cost, straight from your confirmation email. Later cancellations and no-shows use the class credit. Members get two free late cancels each month, because life happens.",
  },
  {
    q: "Can I practise online if I can't make it to the studio?",
    a: "Yes. Every membership includes our on-demand library of over 240 recorded sessions, and Practice members and above can join any studio class live on Zoom at no extra cost. Recordings stay available for the length of your membership.",
  },
  {
    q: "How do retreat deposits and payment plans work?",
    a: "A 30% deposit holds your place, with the balance due six weeks before departure. We split payments into three interest-free instalments on request, and deposits are transferable to another guest up to 45 days out.",
  },
];

export const NAV_LINKS = [
  { href: "#practice", label: "Practice" },
  { href: "#breathe", label: "Breathe" },
  { href: "#schedule", label: "Schedule" },
  { href: "#retreats", label: "Retreats" },
  { href: "#membership", label: "Membership" },
  { href: "#faq", label: "FAQ" },
];
