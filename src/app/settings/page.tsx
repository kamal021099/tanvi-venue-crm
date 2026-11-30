"use client";

import { Lock, Plus, RotateCcw, Trash2 } from "lucide-react";
import { Button, Card, Field, Input, SectionTitle, Select, Textarea } from "@/components/ui";
import { useStore } from "@/lib/store";
import { PhotoManager } from "@/components/PhotoManager";
import type { Art, ExtraCategory, Slot } from "@/lib/types";
import { SLOT_LABEL, uid } from "@/lib/utils";

const num = (v: string) => Number(v.replace(/\D/g, "")) || 0;

const NEW_ART: Art = { from: "#7a6a5f", to: "#e8dfd2", icon: "stage" };

export default function SettingsPage() {
  const s = useStore();
  const locked = s.role !== "owner";

  return (
    <div>
      <h1 className="mt-3 font-serif text-xl font-semibold">Rate card & settings</h1>
      {locked && (
        <p className="mt-2 flex items-center gap-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">
          <Lock size={16} /> Only the owner can change prices. Switch to Owner view to edit.
        </p>
      )}

      <fieldset disabled={locked} className="disabled:opacity-70">
        <SectionTitle>Rules</SectionTitle>
        <Card className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <Field label="Staff discount limit (%)" hint="Above this, owner approves">
              <Input inputMode="numeric" value={s.settings.staffDiscountCapPct} onChange={(e) => s.updateSettings({ staffDiscountCapPct: num(e.target.value) })} />
            </Field>
            <Field label="Pencil hold (days)" hint="Then the date is released">
              <Input inputMode="numeric" value={s.settings.pencilExpiryDays} onChange={(e) => s.updateSettings({ pencilExpiryDays: num(e.target.value) || 1 })} />
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Field label="GST rate (%)" hint="Confirm with your accountant">
              <Input inputMode="numeric" value={s.settings.gstRatePct} onChange={(e) => s.updateSettings({ gstRatePct: num(e.target.value) })} />
            </Field>
            <label className="flex items-end justify-between gap-2 pb-3 text-sm">
              <span>GST on by default</span>
              <input type="checkbox" className="h-4 w-4 accent-maroon" checked={s.settings.gstOnByDefault} onChange={(e) => s.updateSettings({ gstOnByDefault: e.target.checked })} />
            </label>
          </div>
          <Field label="Cancellation terms (printed on receipts)">
            <Textarea rows={4} value={s.settings.cancellationTerms} onChange={(e) => s.updateSettings({ cancellationTerms: e.target.value })} />
          </Field>
        </Card>

        <SectionTitle action={<AddBtn onClick={() => s.upsertHall({ id: uid("hall"), name: "New hall", capacity: 200, slotPrices: { morning: 0, evening: 0, fullDay: 0 }, description: "", highlights: [], art: { ...NEW_ART, icon: "hall" }, photos: [], stock: [] })} />}>
          Halls
        </SectionTitle>
        <div className="space-y-2">
          {s.halls.map((h) => (
            <Card key={h.id} className="space-y-2">
              <div className="flex gap-2">
                <Input value={h.name} onChange={(e) => s.upsertHall({ ...h, name: e.target.value })} />
                <DelBtn onClick={() => s.removeHall(h.id)} />
              </div>
              <div className="grid grid-cols-4 gap-2">
                <Field label="Capacity">
                  <Input inputMode="numeric" value={h.capacity} onChange={(e) => s.upsertHall({ ...h, capacity: num(e.target.value) })} />
                </Field>
                {(Object.keys(SLOT_LABEL) as Slot[]).map((slot) => (
                  <Field key={slot} label={`${SLOT_LABEL[slot]} ₹`}>
                    <Input inputMode="numeric" value={h.slotPrices[slot]} onChange={(e) => s.upsertHall({ ...h, slotPrices: { ...h.slotPrices, [slot]: num(e.target.value) } })} />
                  </Field>
                ))}
              </div>
              <Field label="Description (shown to clients)">
                <Textarea rows={2} value={h.description} onChange={(e) => s.upsertHall({ ...h, description: e.target.value })} />
              </Field>
              <Field label="Highlights (comma separated)">
                <Input value={h.highlights.join(", ")} onChange={(e) => s.upsertHall({ ...h, highlights: e.target.value.split(",").map((x) => x.trimStart()) })} />
              </Field>
              <PhotoManager photos={h.photos} art={h.art} onChange={(photos) => s.upsertHall({ ...h, photos })} />
            </Card>
          ))}
        </div>

        <SectionTitle action={<AddBtn onClick={() => s.upsertPackage({ id: uid("pkg"), name: "New package", pricePerPlate: 0, minPlates: 100, items: [], description: "", art: { ...NEW_ART, icon: "food" }, photos: [], stock: [] })} />}>
          Menu packages
        </SectionTitle>
        <div className="space-y-2">
          {s.packages.map((p) => (
            <Card key={p.id} className="space-y-2">
              <div className="flex gap-2">
                <Input value={p.name} onChange={(e) => s.upsertPackage({ ...p, name: e.target.value })} />
                <DelBtn onClick={() => s.removePackage(p.id)} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Field label="₹ per plate">
                  <Input inputMode="numeric" value={p.pricePerPlate} onChange={(e) => s.upsertPackage({ ...p, pricePerPlate: num(e.target.value) })} />
                </Field>
                <Field label="Minimum plates">
                  <Input inputMode="numeric" value={p.minPlates} onChange={(e) => s.upsertPackage({ ...p, minPlates: num(e.target.value) })} />
                </Field>
              </div>
              <Field label="Items (comma separated)">
                <Input value={p.items.join(", ")} onChange={(e) => s.upsertPackage({ ...p, items: e.target.value.split(",").map((x) => x.trimStart()) })} />
              </Field>
              <Field label="Description (shown to clients)">
                <Textarea rows={2} value={p.description} onChange={(e) => s.upsertPackage({ ...p, description: e.target.value })} />
              </Field>
              <PhotoManager photos={p.photos} art={p.art} onChange={(photos) => s.upsertPackage({ ...p, photos })} />
            </Card>
          ))}
        </div>

        <SectionTitle action={<AddBtn onClick={() => s.upsertExtra({ id: uid("ext"), name: "New item", price: 0, category: "decor", description: "", art: NEW_ART, photos: [], stock: [] })} />}>
          Decor & add-ons
        </SectionTitle>
        <div className="space-y-2">
          {s.extras.map((e) => (
            <Card key={e.id} className="space-y-2">
              <div className="flex gap-2">
                <Input value={e.name} onChange={(ev) => s.upsertExtra({ ...e, name: ev.target.value })} />
                <DelBtn onClick={() => s.removeExtra(e.id)} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Field label="Price ₹">
                  <Input inputMode="numeric" value={e.price} onChange={(ev) => s.upsertExtra({ ...e, price: num(ev.target.value) })} />
                </Field>
                <Field label="Type">
                  <Select value={e.category} onChange={(ev) => s.upsertExtra({ ...e, category: ev.target.value as ExtraCategory })}>
                    <option value="decor">Decor</option>
                    <option value="addon">Add-on</option>
                  </Select>
                </Field>
              </div>
              <Field label="Description (shown to clients)">
                <Textarea rows={2} value={e.description} onChange={(ev) => s.upsertExtra({ ...e, description: ev.target.value })} />
              </Field>
              <PhotoManager photos={e.photos} art={e.art} onChange={(photos) => s.upsertExtra({ ...e, photos })} />
            </Card>
          ))}
        </div>

        <SectionTitle>Venue details</SectionTitle>
        <Card className="space-y-3">
          <Field label="Name">
            <Input value={s.venue.name} onChange={(e) => s.updateVenue({ name: e.target.value })} />
          </Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label="City">
              <Input value={s.venue.city} onChange={(e) => s.updateVenue({ city: e.target.value })} />
            </Field>
            <Field label="Phone">
              <Input value={s.venue.phone} onChange={(e) => s.updateVenue({ phone: e.target.value })} />
            </Field>
          </div>
          <Field label="Address">
            <Input value={s.venue.address} onChange={(e) => s.updateVenue({ address: e.target.value })} />
          </Field>
          <Field label="GSTIN">
            <Input value={s.venue.gstin} onChange={(e) => s.updateVenue({ gstin: e.target.value })} />
          </Field>
        </Card>
      </fieldset>

      <p className="mt-6 text-xs text-ink-soft">
        Changing prices doesn&apos;t change quotes already sent — each booking keeps the prices it was quoted at.
      </p>
      <Button
        variant="danger"
        className="mt-3 w-full"
        onClick={() => {
          if (confirm("Reset all demo data? Your changes will be lost.")) s.resetDemo();
        }}
      >
        <RotateCcw size={16} /> Reset demo data
      </Button>
    </div>
  );
}

function AddBtn({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="inline-flex items-center gap-1 text-xs font-medium text-maroon">
      <Plus size={14} /> Add
    </button>
  );
}

function DelBtn({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="shrink-0 rounded-xl border border-line px-3 text-ink-soft hover:text-red-700" aria-label="Remove">
      <Trash2 size={16} />
    </button>
  );
}
