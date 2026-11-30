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
  },
  {
    id: "hall_lawn",
    name: "Moti Bagh Lawn",
    capacity: 900,
    slotPrices: { morning: 60000, evening: 90000, fullDay: 140000 },
  },
];

export const seedPackages: MenuPackage[] = [
  {
    id: "pkg_silver",
    name: "Silver Veg",
    pricePerPlate: 650,
    minPlates: 150,
    items: ["2 starters", "Paneer + 2 sabzi", "Dal makhani", "Rice, roti", "1 sweet"],
  },
  {
    id: "pkg_gold",
    name: "Gold Veg",
    pricePerPlate: 900,
    minPlates: 200,
    items: ["4 starters", "Chaat counter", "Paneer + 3 sabzi", "Dal, rice, breads", "2 sweets", "Mocktails"],
  },
  {
    id: "pkg_royal",
    name: "Royal Shahi",
    pricePerPlate: 1250,
    minPlates: 250,
    items: ["6 starters", "Live chaat + pasta", "Shahi paneer + 4 sabzi", "Dal, biryani, breads", "3 sweets + kulfi", "Mocktails"],
  },
];

export const seedExtras: Extra[] = [
  { id: "ext_stage", name: "Stage + floral decor", price: 35000 },
  { id: "ext_mandap", name: "Mandap decor", price: 25000 },
  { id: "ext_dj", name: "DJ + sound (5 hrs)", price: 18000 },
  { id: "ext_lights", name: "Fairy lights + entry gate", price: 12000 },
  { id: "ext_genset", name: "Generator backup", price: 8000 },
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
        extras: seedExtras.filter((e) => r.extras.includes(e.id)).map((e) => ({ ...e })),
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
