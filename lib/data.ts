// All site content lives here so it can be edited without touching components.

const pexels = (id: number, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export type Img = { src: string; alt: string };

export const site = {
  name: "Sakura Salon",
  tagline: "Where beauty blooms like cherry blossoms",
  description:
    "Japanese head spa rituals and bespoke nail, lash and brow care. A cozy retreat for relaxation and rejuvenation.",
  url: "https://sakura-salon.netlify.app",
};

export const contact = {
  // TODO: replace with the salon's real details before launch.
  address: "123 Sakura Street, Beauty District, City 12345",
  phone: "+1 (555) 123-4567",
  phoneHref: "tel:+15551234567",
  email: "hello@sakurasaloon.com",
  hours: "Mon–Sat 9:00 AM – 8:00 PM · Sun 10:00 AM – 6:00 PM",
  socials: [
    { name: "Instagram", href: "https://instagram.com", icon: "instagram" },
    { name: "Facebook", href: "https://facebook.com", icon: "facebook" },
    { name: "TikTok", href: "https://tiktok.com", icon: "tiktok" },
  ] as const,
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Rituals", href: "#rituals" },
  { label: "Process", href: "#process" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  image: { src: pexels(23349902), alt: "Woman relaxing during a head massage and hair wash" },
  sakura: { src: pexels(5473005, 900), alt: "Pink cherry blossoms against a blue sky" },
};

export const principles = [
  { title: "Premium products", text: "Organic and natural beauty products for the best care." },
  { title: "Expert stylists", text: "A professional team with years of experience." },
  { title: "Relaxing atmosphere", text: "A peaceful environment for your complete relaxation." },
];

export const moments: (Img & { shape: "card" | "arch" | "circle" })[] = [
  { src: pexels(2187300, 900), alt: "Cherry blossom tree over a quiet stream", shape: "card" },
  { src: pexels(23349910, 700), alt: "Hair wash at the salon basin", shape: "arch" },
  { src: pexels(3997384, 700), alt: "Red manicure at the nail station", shape: "card" },
  { src: pexels(8474184, 700), alt: "Matcha prepared with a bamboo whisk", shape: "circle" },
];

export type Ritual = {
  id: string;
  name: string;
  minutes: number;
  price: string;
  description: string;
  image: Img;
};

export const rituals: Ritual[] = [
  {
    id: "imperial-retreat",
    name: "Imperial Retreat",
    minutes: 120,
    price: "¥160",
    description:
      "Our most luxurious ritual: aromatherapy, nourishing hair masks and herbal tea for complete rejuvenation.",
    image: { src: pexels(8951773), alt: "Matcha being whisked in a ceramic bowl" },
  },
  {
    id: "deep-sleep-ritual",
    name: "Deep Sleep Ritual",
    minutes: 100,
    price: "¥150",
    description:
      "Slow, hypnotic scalp strokes, warm herbal poultices and sound-bath elements for deeper rest.",
    image: { src: pexels(5659011, 900), alt: "Woman receiving a calming head massage" },
  },
  {
    id: "aurora-head-luminance",
    name: "Aurora Head Luminance",
    minutes: 95,
    price: "¥145",
    description:
      "Chromotherapy-inspired treatment with iridescent masks and a revitalising scalp massage to boost radiance.",
    image: { src: pexels(17553843, 900), alt: "Client relaxing during a scalp massage" },
  },
];

export const services = [
  {
    title: "Japanese Head Spa",
    text: "A soothing ritual designed to melt stress, improve scalp health and restore inner peace.",
    includes: ["Scalp massage", "Aromatherapy", "Nourishing hair masks", "Herbal poultices & tea"],
    image: { src: pexels(7755447, 900), alt: "Woman enjoying a hair wash and scalp massage" },
    cta: { label: "More about head spa", href: "#rituals" },
    choice: "Imperial Retreat",
  },
  {
    title: "Nails",
    text: "Flawless nails with careful attention to every detail.",
    includes: ["Manicures", "Nail art"],
    image: { src: pexels(4677846, 900), alt: "Manicurist applying nail polish" },
    cta: { label: "More about nails", href: "#contact" },
    choice: "Nails",
  },
  {
    title: "Lashes",
    text: "Gorgeous lashes that frame your eyes and enhance your natural charm.",
    includes: ["Lash extensions"],
    image: { src: pexels(8554941, 900), alt: "Beautician applying eyelash extensions" },
    cta: { label: "More about lashes", href: "#contact" },
    choice: "Lashes & brows",
  },
  {
    title: "Brows",
    text: "Perfectly shaped brows, so your beauty blooms with confidence.",
    includes: ["Brow shaping"],
    image: { src: pexels(6135662, 900), alt: "Close-up beauty treatment around the eyes" },
    cta: { label: "More about brows", href: "#contact" },
    choice: "Lashes & brows",
  },
];

export const steps = [
  { title: "Welcome", text: "Settle in and tell us how you feel and what you need today." },
  { title: "Scalp check", text: "We look at your scalp and hair to choose the right care." },
  { title: "Deep cleanse", text: "A gentle, thorough cleanse of the scalp and hair." },
  { title: "Massage", text: "Slow, rhythmic scalp massage to release tension." },
  { title: "Treatment", text: "Aromatherapy, nourishing masks or herbal poultices, depending on your ritual." },
  { title: "Tea & finish", text: "Unwind with herbal tea before you step back into your day." },
];

// Every figure here comes from the salon's own published menu and hours.
export const stats = [
  { value: 3, label: "signature head spa rituals", tone: "pink" },
  { value: 120, label: "minutes in our longest ritual", tone: "plain" },
  { value: 7, label: "days a week, open for you", tone: "matcha" },
] as const;

export const treatments = [
  "Head spa",
  "Scalp care",
  "Aromatherapy",
  "Hair masks",
  "Sound bath",
  "Chromotherapy",
  "Nail art",
  "Lash extensions",
  "Brow shaping",
  "Herbal tea",
];

// TODO: no team information was supplied. Replace these placeholders with real
// names, roles and photos (put photos in /public/team and set `photo`).
export const team: { id: string; name: string; role: string; photo?: string }[] = [
  { id: "SS-001", name: "[Stylist name]", role: "Head spa therapist" },
  { id: "SS-002", name: "[Stylist name]", role: "Nail artist" },
  { id: "SS-003", name: "[Stylist name]", role: "Lash & brow stylist" },
];

// Sample reviews carried over from the current site.
// Replace with real client reviews (with their permission) before launch.
export const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Regular client",
    quote: "The Japanese Head Spa was absolutely amazing! I felt so relaxed and rejuvenated.",
  },
  {
    name: "Emily Chen",
    role: "Spa enthusiast",
    quote: "Best nail art experience I’ve ever had! The attention to detail is incredible.",
  },
  {
    name: "Maria Rodriguez",
    role: "Beauty lover",
    quote: "Every visit is perfect. The lash extensions are beautiful and last so long.",
  },
];

export const faqs = [
  {
    q: "What is a Japanese head spa?",
    a: "A soothing scalp ritual that combines cleansing, massage and nourishing treatments to melt stress, improve scalp health and restore inner peace.",
  },
  {
    q: "How long do the rituals take?",
    a: "Our signature rituals run from 95 to 120 minutes: Aurora Head Luminance (95 min), Deep Sleep Ritual (100 min) and Imperial Retreat (120 min).",
  },
  {
    q: "Do you also do nails, lashes and brows?",
    a: "Yes. Alongside the head spa we offer bespoke nail, lash and brow services. Contact us for the current beauty menu.",
  },
  {
    q: "How do I book?",
    a: `Send a booking request with the form below, call ${contact.phone} or email ${contact.email}, and we will confirm your time.`,
  },
  {
    q: "When are you open?",
    a: "Monday to Saturday from 9:00 AM to 8:00 PM, and Sunday from 10:00 AM to 6:00 PM.",
  },
];

export const bookingChoices = [
  ...rituals.map((r) => r.name),
  "Nails",
  "Lashes & brows",
  "Not sure yet",
];

export const perks = [
  "Free consultation",
  "Open 7 days",
  "Warm herbal tea",
  "Gift vouchers",
  "Organic oils",
  "Quiet private rooms",
  "Walk-ins welcome",
  "Aftercare advice",
];
