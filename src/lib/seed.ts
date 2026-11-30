import { addDays, subDays } from "date-fns";
import type {
  Booking,
  BookingStatus,
  Enquiry,
  Extra,
  Hall,
  MenuPackage,
  Payment,
  PaymentMode,
  Settings,
  Slot,
  Venue,
} from "./types";
import { ymd } from "./utils";

/** Fictional demo venue. All names and numbers are made up. */
export const seedVenue: Venue = {
  name: "Shubh Mangal Banquets",
  city: "Kanpur",
  address: "Plot 14, Swaroop Nagar, Kanpur, UP",
  phone: "9876500000",
  gstin: "09ABCDE1234F1Z5",
};

export const seedHalls: Hall[] = [
  {
    id: "hall_raj",
    name: "Rajmahal Hall",
    capacity: 400,
    slotPrices: { morning: 45000, evening: 65000, fullDay: 95000 },
    description: "Air-conditioned banquet hall with chandeliers, a raised stage and a separate dining area.",
    highlights: ["Fully AC", "Up to 400 guests", "2 bridal rooms", "Parking for 80 cars"],
    art: { from: "#8a1c2b", to: "#e8a317", icon: "hall" },
    photos: [], stock: ["https://images.unsplash.com/photo-1763429338698-439aa108e7fb", "https://images.unsplash.com/photo-1783314867628-220ab03cac99", "https://images.unsplash.com/photo-1768508951405-10e83c4a2872", "https://pd.w.org/2023/02/863e9e88379a7c6.17958136.jpg"],
  },
  {
    id: "hall_lawn",
    name: "Moti Bagh Lawn",
    capacity: 900,
    slotPrices: { morning: 60000, evening: 90000, fullDay: 140000 },
    description: "Open-air lawn for big weddings, with space for a mandap, buffet counters and a baraat entry.",
    highlights: ["Open lawn", "Up to 900 guests", "Baraat entry path", "Parking for 200 cars"],
    art: { from: "#1f6b45", to: "#c7d36f", icon: "lawn" },
    photos: [], stock: ["https://images.unsplash.com/photo-1769812344081-92b3e2ac39c0", "https://images.unsplash.com/photo-1772127822525-7eda37383b9f", "https://images.unsplash.com/photo-1712068534065-f56c36e21759"],
  },
];

export const seedPackages: MenuPackage[] = [
  {
    id: "pkg_silver",
    name: "Silver Veg",
    pricePerPlate: 650,
    minPlates: 150,
    items: ["2 starters", "Paneer + 2 sabzi", "Dal makhani", "Rice, roti", "1 sweet"],
    description: "A simple, filling vegetarian spread for smaller functions.",
    art: { from: "#b9873a", to: "#f3dfb4", icon: "food" },
    photos: [], stock: ["https://images.unsplash.com/photo-1585937421612-70a008356fbe", "https://pd.w.org/2025/08/893689211a0997e09.37739532-rotated.jpg"],
  },
  {
    id: "pkg_gold",
    name: "Gold Veg",
    pricePerPlate: 900,
    minPlates: 200,
    items: ["4 starters", "Chaat counter", "Paneer + 3 sabzi", "Dal, rice, breads", "2 sweets", "Mocktails"],
    description: "Our most booked menu, with a live chaat counter and welcome mocktails.",
    art: { from: "#c2571a", to: "#f6c86b", icon: "food" },
    photos: [], stock: ["https://images.unsplash.com/photo-1555244162-803834f70033", "https://images.unsplash.com/photo-1601050690597-df0568f70950", "https://images.unsplash.com/photo-1728910156510-77488f19b152"],
  },
  {
    id: "pkg_royal",
    name: "Royal Shahi",
    pricePerPlate: 1250,
    minPlates: 250,
    items: ["6 starters", "Live chaat + pasta", "Shahi paneer + 4 sabzi", "Dal, biryani, breads", "3 sweets + kulfi", "Mocktails"],
    description: "A grand wedding feast with live counters, biryani and a kulfi cart.",
    art: { from: "#6b1630", to: "#d9a441", icon: "food" },
    photos: [], stock: ["https://images.unsplash.com/photo-1767114915989-c6ab3c8fc42e", "https://images.unsplash.com/photo-1682862279256-b2a9e4f3d22c", "https://images.unsplash.com/photo-1773409414133-9c5d141cb4c5"],
  },
];

export const seedExtras: Extra[] = [
  { id: "ext_stage", name: "Royal stage + floral decor", price: 35000, category: "decor", description: "Carved backdrop, velvet sofa and fresh marigold and rose garlands.", art: { from: "#8a1c2b", to: "#f2b6a0", icon: "stage" }, photos: [], stock: ["https://pd.w.org/2023/12/960657296446e4a81.40048356.jpeg", "https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2"] },
  { id: "ext_pastel", name: "Pastel floral stage", price: 42000, category: "decor", description: "Soft pink and white flowers with a modern arch, popular for receptions.", art: { from: "#d97a9a", to: "#fbe3ea", icon: "stage" }, photos: [], stock: ["https://images.unsplash.com/photo-1670529776180-60e4132ab90c", "https://images.unsplash.com/photo-1469371670807-013ccf25f16a", "https://images.unsplash.com/photo-1727081203667-4792c134061a"] },
  { id: "ext_mandap", name: "Traditional mandap", price: 25000, category: "decor", description: "Four-pillar mandap with marigold strings, kalash and havan setup.", art: { from: "#c2571a", to: "#f6d36b", icon: "mandap" }, photos: [], stock: ["https://pd.w.org/2024/02/25065bfd5a3c91660.08105718.jpg"] },
  { id: "ext_entry", name: "Grand entry gate", price: 18000, category: "decor", description: "Flower-covered entry arch and welcome board with the couple's names.", art: { from: "#9c2b5c", to: "#f0a35e", icon: "entry" }, photos: [], stock: ["https://images.unsplash.com/photo-1607861884586-c7cfaed16290", "https://images.unsplash.com/photo-1738225734899-30852be7e396"] },
  { id: "ext_lights", name: "Fairy light canopy", price: 12000, category: "decor", description: "Warm string lights over the lawn or dining area.", art: { from: "#2b2350", to: "#e8c36b", icon: "lights" }, photos: [], stock: ["https://images.unsplash.com/photo-1758198233786-e63c5eb93c04"] },
  { id: "ext_dj", name: "DJ + sound (5 hrs)", price: 18000, category: "addon", description: "DJ with dance floor lights and sound for up to 900 guests.", art: { from: "#3b1f6b", to: "#c86bd6", icon: "music" }, photos: [], stock: ["https://images.unsplash.com/photo-1578736641330-3155e606cd40"] },
  { id: "ext_dhol", name: "Dhol players (2)", price: 6000, category: "addon", description: "Two dhol players for the baraat and entry.", art: { from: "#a3361d", to: "#f2a65a", icon: "dhol" }, photos: [], stock: ["https://images.unsplash.com/photo-1761124739538-587cd3e3f72a"] },
  { id: "ext_photo", name: "Photo booth corner", price: 9000, category: "addon", description: "Decorated selfie corner with props.", art: { from: "#1d4f73", to: "#8fd0e8", icon: "camera" }, photos: [], stock: [] },
  { id: "ext_valet", name: "Valet parking", price: 7000, category: "addon", description: "4 valet attendants for the evening.", art: { from: "#33403f", to: "#9fb3ad", icon: "car" }, photos: [], stock: [] },
  { id: "ext_genset", name: "Generator backup", price: 8000, category: "addon", description: "Full power backup for the event.", art: { from: "#4a4a2a", to: "#d6d06b", icon: "power" }, photos: [], stock: [] },
];

export const seedSettings: Settings = {
  staffDiscountCapPct: 5,
  pencilExpiryDays: 7,
  gstRatePct: 18,
  gstOnByDefault: false,
  cancellationTerms:
    "Advance confirms the date. Cancellation more than 60 days before the event: 75% of advance refunded. 30–60 days: 50% refunded. Less than 30 days: advance adjusted against a future date within 12 months. (Sample terms — get yours reviewed by a lawyer.)",
};

interface SeedRow {
  client: string;
  phone: string;
  type: string;
  offset: number; // days from today
  slot: Slot;
  hall: string;
  pkg: string | null;
  plates: number;
  extras: string[];
  discount: number;
  status: BookingStatus;
  paid: [number, PaymentMode][];
  pencilLeft?: number; // days until pencil expires
  approval?: "pending";
}

const rows: SeedRow[] = [
  { client: "Gupta family", phone: "9839011111", type: "Wedding", offset: -18, slot: "evening", hall: "hall_lawn", pkg: "pkg_gold", plates: 450, extras: ["ext_stage", "ext_dj", "ext_lights"], discount: 3, status: "completed", paid: [[200000, "bank"], [250000, "upi"], [95000, "cash"]] },
  { client: "Verma & Sons (corporate)", phone: "9839022222", type: "Annual dinner", offset: -9, slot: "evening", hall: "hall_raj", pkg: "pkg_silver", plates: 220, extras: ["ext_dj"], discount: 0, status: "completed", paid: [[100000, "bank"], [80000, "bank"]] },
  { client: "Mishra family", phone: "9839033333", type: "Ring ceremony", offset: -3, slot: "morning", hall: "hall_raj", pkg: "pkg_silver", plates: 160, extras: [], discount: 0, status: "completed", paid: [[80000, "upi"], [69000, "cash"]] },
  { client: "Srivastava family", phone: "9839044444", type: "Wedding", offset: 0, slot: "evening", hall: "hall_lawn", pkg: "pkg_royal", plates: 600, extras: ["ext_stage", "ext_mandap", "ext_dj", "ext_lights", "ext_genset"], discount: 5, status: "confirmed", paid: [[300000, "bank"], [250000, "upi"]] },
  { client: "Agarwal family", phone: "9839055555", type: "Mehendi + Sangeet", offset: 2, slot: "evening", hall: "hall_raj", pkg: "pkg_gold", plates: 250, extras: ["ext_dj", "ext_lights"], discount: 0, status: "confirmed", paid: [[150000, "upi"]] },
  { client: "Tiwari family", phone: "9839066666", type: "Wedding", offset: 5, slot: "fullDay", hall: "hall_lawn", pkg: "pkg_gold", plates: 500, extras: ["ext_stage", "ext_mandap", "ext_genset"], discount: 2, status: "confirmed", paid: [[200000, "bank"]] },
  { client: "Kapoor family", phone: "9839077777", type: "Reception", offset: 9, slot: "evening", hall: "hall_raj", pkg: "pkg_royal", plates: 300, extras: ["ext_stage", "ext_lights"], discount: 0, status: "pencil", paid: [], pencilLeft: 1 },
  { client: "Yadav family", phone: "9839088888", type: "Wedding", offset: 9, slot: "evening", hall: "hall_raj", pkg: "pkg_gold", plates: 280, extras: ["ext_dj"], discount: 0, status: "pencil", paid: [], pencilLeft: 4 },
  { client: "Saxena family", phone: "9839099999", type: "Engagement", offset: 14, slot: "morning", hall: "hall_lawn", pkg: "pkg_silver", plates: 200, extras: ["ext_lights"], discount: 8, status: "pencil", paid: [], pencilLeft: 5, approval: "pending" },
  { client: "Pandey family", phone: "9839100000", type: "Wedding", offset: 21, slot: "evening", hall: "hall_lawn", pkg: "pkg_royal", plates: 700, extras: ["ext_stage", "ext_mandap", "ext_dj", "ext_lights", "ext_genset"], discount: 4, status: "confirmed", paid: [[400000, "bank"]] },
  { client: "Jain family", phone: "9839111111", type: "Birthday (60th)", offset: 26, slot: "morning", hall: "hall_raj", pkg: "pkg_silver", plates: 150, extras: [], discount: 0, status: "confirmed", paid: [[50000, "cash"]] },
  { client: "Bajpai family", phone: "9839122222", type: "Wedding", offset: 33, slot: "fullDay", hall: "hall_raj", pkg: "pkg_gold", plates: 350, extras: ["ext_stage", "ext_mandap"], discount: 0, status: "pencil", paid: [], pencilLeft: 6 },
  { client: "Shukla family", phone: "9839133333", type: "Wedding", offset: 40, slot: "evening", hall: "hall_lawn", pkg: "pkg_gold", plates: 550, extras: ["ext_stage", "ext_dj"], discount: 3, status: "confirmed", paid: [[250000, "upi"]] },
  { client: "Dixit family", phone: "9839144444", type: "Tilak", offset: 12, slot: "morning", hall: "hall_raj", pkg: "pkg_silver", plates: 180, extras: [], discount: 0, status: "cancelled", paid: [] },
];

function buildBookings(today: Date): { bookings: Booking[]; payments: Payment[] } {
  const bookings: Booking[] = [];
  const payments: Payment[] = [];
  let receipt = 101;

  rows.forEach((r, i) => {
    const hall = seedHalls.find((h) => h.id === r.hall)!;
    const pkg = seedPackages.find((p) => p.id === r.pkg) ?? null;
    const id = `bk_${i + 1}`;
    const date = ymd(addDays(today, r.offset));
    bookings.push({
      id,
      clientName: r.client,
      phone: r.phone,
      eventType: r.type,
      date,
      slot: r.slot,
      guests: r.plates,
      status: r.status,
      pencilExpiresOn: r.pencilLeft !== undefined ? ymd(addDays(today, r.pencilLeft)) : undefined,
      discountApproval: r.approval,
      quote: {
        hallId: hall.id,
        hallName: hall.name,
        hallPrice: hall.slotPrices[r.slot],
        packageId: pkg?.id ?? null,
        packageName: pkg?.name ?? null,
        pricePerPlate: pkg?.pricePerPlate ?? 0,
        plates: r.plates,
        extras: seedExtras.filter((e) => r.extras.includes(e.id)).map(({ id, name, price }) => ({ id, name, price })),
        discountPct: r.discount,
        gstOn: false,
        gstRatePct: seedSettings.gstRatePct,
      },
      createdBy: i % 3 === 0 ? "owner" : "staff",
      createdAt: subDays(today, 40 - i).toISOString(),
    });
    r.paid.forEach(([amount, mode], j) => {
      payments.push({
        id: `pay_${i + 1}_${j + 1}`,
        bookingId: id,
        amount,
        mode,
        date: ymd(subDays(addDays(today, Math.min(r.offset, 0)), 30 - j * 12)),
        receivedBy: j % 2 === 0 ? "owner" : "staff",
        receiptNo: `SMB-${receipt++}`,
      });
    });
  });

  return { bookings, payments };
}

function buildEnquiries(today: Date): Enquiry[] {
  const d = (n: number) => ymd(addDays(today, n));
  const created = (n: number) => subDays(today, n).toISOString();
  return [
    { id: "enq_1", name: "Rohit Chaturvedi", phone: "9839200001", eventType: "Wedding", eventDate: d(45), slot: "evening", guests: 400, source: "call", status: "new", nextCallOn: d(0), notes: "Wants lawn, asking about parking", createdAt: created(1) },
    { id: "enq_2", name: "Neha Awasthi", phone: "9839200002", eventType: "Reception", eventDate: d(30), slot: "evening", guests: 250, source: "whatsapp", status: "quoted", nextCallOn: d(0), notes: "Sent Gold Veg quote, comparing with 2 other halls", createdAt: created(4) },
    { id: "enq_3", name: "Amit Trivedi", phone: "9839200003", eventType: "Engagement", eventDate: d(18), slot: "morning", guests: 150, source: "walk-in", status: "new", nextCallOn: d(1), createdAt: created(2) },
    { id: "enq_4", name: "Kapoor family", phone: "9839077777", eventType: "Reception", eventDate: d(9), slot: "evening", guests: 300, source: "referral", status: "pencil", nextCallOn: d(0), notes: "Pencil expires tomorrow — push for advance", createdAt: created(10) },
    { id: "enq_5", name: "Sunita Bajpai", phone: "9839200005", eventType: "Mundan", eventDate: d(22), slot: "morning", guests: 120, source: "instagram", status: "quoted", nextCallOn: d(2), createdAt: created(6) },
    { id: "enq_6", name: "Vikas Dubey", phone: "9839200006", eventType: "Wedding", eventDate: d(60), slot: "fullDay", guests: 700, source: "marketplace", status: "new", nextCallOn: d(-1), notes: "Missed call yesterday", createdAt: created(3) },
    { id: "enq_7", name: "Pooja Sharma", phone: "9839200007", eventType: "Birthday", eventDate: d(8), slot: "evening", guests: 80, source: "call", status: "lost", notes: "Too small for our halls", createdAt: created(12) },
    { id: "enq_8", name: "Srivastava family", phone: "9839044444", eventType: "Wedding", eventDate: d(0), slot: "evening", guests: 600, source: "referral", status: "booked", createdAt: created(60) },
  ];
}

export function buildSeed(today = new Date()) {
  const { bookings, payments } = buildBookings(today);
  return {
    venue: seedVenue,
    halls: seedHalls,
    packages: seedPackages,
    extras: seedExtras,
    settings: seedSettings,
    bookings,
    payments,
    enquiries: buildEnquiries(today),
  };
}
