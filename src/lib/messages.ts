import { quoteTotals } from "./pricing";
import type { Booking, Payment, Settings, Venue } from "./types";
import { money, prettyDate, SLOT_LABEL } from "./utils";

export function quoteMessage(b: Booking, venue: Venue) {
  const t = quoteTotals(b.quote);
  const lines = [
    `*${venue.name}* — Quotation`,
    `Namaste ${b.clientName},`,
    ``,
    `Event: ${b.eventType}`,
    `Date: ${prettyDate(b.date)} (${SLOT_LABEL[b.slot]})`,
    `Venue: ${b.quote.hallName}`,
    ``,
    `Hall: ${money(t.hall)}`,
  ];
  if (b.quote.packageName) {
    lines.push(`Catering (${b.quote.packageName}): ${b.quote.plates} plates × ${money(b.quote.pricePerPlate)} = ${money(t.catering)}`);
  }
  b.quote.extras.forEach((e) => lines.push(`${e.name}: ${money(e.price)}`));
  if (t.discount) lines.push(`Discount (${b.quote.discountPct}%): −${money(t.discount)}`);
  if (t.gst) lines.push(`GST (${b.quote.gstRatePct}%): ${money(t.gst)}`);
  lines.push(``, `*Total: ${money(t.total)}*`);
  if (b.status === "pencil" && b.pencilExpiresOn) {
    lines.push(``, `This date is held for you until ${prettyDate(b.pencilExpiresOn)}. Pay an advance to confirm.`);
  }
  lines.push(``, `Call/WhatsApp: ${venue.phone}`);
  return lines.join("\n");
}

export function receiptMessage(b: Booking, p: Payment, due: number, venue: Venue, settings: Settings) {
  return [
    `*${venue.name}* — Payment receipt ${p.receiptNo}`,
    ``,
    `Received ${money(p.amount)} (${p.mode.toUpperCase()}) on ${prettyDate(p.date)}`,
    `From: ${b.clientName}`,
    `For: ${b.eventType}, ${prettyDate(b.date)} (${SLOT_LABEL[b.slot]}), ${b.quote.hallName}`,
    `Balance due: ${money(due)}`,
    ``,
    `*Cancellation terms:* ${settings.cancellationTerms}`,
    ``,
    `Please reply "Agreed" to confirm you have read the terms.`,
  ].join("\n");
}
