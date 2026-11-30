export type Role = "owner" | "staff";

export type Slot = "morning" | "evening" | "fullDay";

export type BookingStatus = "pencil" | "confirmed" | "completed" | "cancelled";

export type EnquiryStatus = "new" | "quoted" | "pencil" | "booked" | "lost";

export type EnquirySource =
  | "walk-in"
  | "call"
  | "whatsapp"
  | "referral"
  | "instagram"
  | "marketplace";

export type PaymentMode = "cash" | "upi" | "bank" | "cheque";

export interface Venue {
  name: string;
  city: string;
  address: string;
  phone: string;
  gstin: string;
}

/** Placeholder artwork shown until the owner uploads real photos. */
export interface Art {
  from: string;
  to: string;
  icon: "hall" | "lawn" | "stage" | "mandap" | "entry" | "lights" | "food" | "music" | "dhol" | "power" | "car" | "camera";
}

export interface Showcase {
  description: string;
  art: Art;
  /** IDs of photos stored in the browser (IndexedDB). */
  photos: string[];
  /** Free-licence sample photo URLs (Unsplash / WordPress Photo Directory), shown until real photos are uploaded. */
  stock: string[];
}

export interface Hall extends Showcase {
  id: string;
  name: string;
  capacity: number;
  slotPrices: Record<Slot, number>;
  highlights: string[];
}

export interface MenuPackage extends Showcase {
  id: string;
  name: string;
  pricePerPlate: number;
  minPlates: number;
  items: string[];
}

export type ExtraCategory = "decor" | "addon";

export interface Extra extends Showcase {
  id: string;
  name: string;
  price: number;
  category: ExtraCategory;
}

export interface Settings {
  staffDiscountCapPct: number;
  pencilExpiryDays: number;
  gstRatePct: number;
  gstOnByDefault: boolean;
  cancellationTerms: string;
}

/** Frozen copy of prices at the time of quoting, so later rate-card edits don't change old quotes. */
export interface QuoteSnapshot {
  hallId: string;
  hallName: string;
  hallPrice: number;
  packageId: string | null;
  packageName: string | null;
  pricePerPlate: number;
  plates: number;
  extras: { id: string; name: string; price: number }[];
  discountPct: number;
  gstOn: boolean;
  gstRatePct: number;
}

export interface Booking {
  id: string;
  enquiryId?: string;
  clientName: string;
  phone: string;
  eventType: string;
  date: string; // yyyy-MM-dd
  slot: Slot;
  guests: number;
  status: BookingStatus;
  pencilExpiresOn?: string; // yyyy-MM-dd
  quote: QuoteSnapshot;
  discountApproval?: "pending" | "approved" | "rejected";
  notes?: string;
  createdBy: Role;
  createdAt: string; // ISO
}

export interface Enquiry {
  id: string;
  name: string;
  phone: string;
  eventType: string;
  eventDate?: string;
  slot?: Slot;
  guests?: number;
  source: EnquirySource;
  status: EnquiryStatus;
  nextCallOn?: string;
  notes?: string;
  createdAt: string;
}

export interface Payment {
  id: string;
  bookingId: string;
  amount: number;
  mode: PaymentMode;
  date: string; // yyyy-MM-dd
  receivedBy: Role;
  receiptNo: string;
  note?: string;
}
