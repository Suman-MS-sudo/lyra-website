"use client";

import { useEffect, useState, type ComponentType } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { openCart, useCart } from "@/lib/cart";
import { trackLead } from "@/lib/analytics";
import { RENTAL_PATH } from "@/lib/rental";
import { useCatalog } from "@/components/store/StoreProvider";
import { IconBag, IconCalendar, IconChat, IconGrid, IconHome, IconMail, IconPhone, IconPin, IconWhatsApp, IconX } from "@/components/store/icons";

const PHONE = "+918122378860";
const WHATSAPP = `https://wa.me/918122378860?text=${encodeURIComponent("Hi! I'm interested in Lyra vending machines / incinerators.")}`;
const MAPS = "https://maps.google.com/maps?q=10/21,+Vasuki+Street,+Cholapuram,+Ambattur,+Chennai+600053,+India";

const ITEM = "flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-medium";

function Glyph({ icon: Icon, active }: { icon: ComponentType<{ className?: string }>; active?: boolean }) {
  return (
    <span className={`flex h-8 w-12 items-center justify-center rounded-full transition-colors duration-200 ${active ? "bg-ink text-canvas" : "text-muted"}`}>
      <Icon className="h-[19px] w-[19px]" />
    </span>
  );
}

/** Phone-only app navigation: floating tab bar plus a contact sheet. Hidden while a fixed buy bar is on screen (see globals.css). */
export default function MobileTabBar() {
  const pathname = usePathname();
  const { items } = useCart();
  const { bySlug } = useCatalog();
  const [talk, setTalk] = useState(false);

  useEffect(() => setTalk(false), [pathname]);

  if (pathname === "/checkout") return null;

  // Napkin packs count as one line, not 100 items (same rule as the header cart).
  const units = Object.entries(items).reduce((n, [slug, q]) => n + (bySlug.get(slug)?.category === "napkin" ? 1 : q), 0);
  const label = (active: boolean) => (active ? "font-semibold text-ink" : "text-muted");
  const home = pathname === "/";
  const shop = pathname.startsWith("/products");
  const rent = pathname === RENTAL_PATH;
  const cart = pathname === "/cart";

  return (
    <>
      <nav aria-label="App navigation" className="m-tabbar glass fixed inset-x-3 bottom-3 z-50 flex h-16 items-center rounded-full border border-line px-1.5 shadow-[0_18px_40px_-16px_rgba(15,23,42,0.45)] md:hidden">
        <Link href="/" aria-current={home ? "page" : undefined} className={ITEM}>
          <Glyph icon={IconHome} active={home} />
          <span className={label(home)}>Home</span>
        </Link>
        <Link href="/products" aria-current={shop ? "page" : undefined} className={ITEM}>
          <Glyph icon={IconGrid} active={shop} />
          <span className={label(shop)}>Shop</span>
        </Link>
        <Link href={RENTAL_PATH} aria-current={rent ? "page" : undefined} className={ITEM}>
          <Glyph icon={IconCalendar} active={rent} />
          <span className={label(rent)}>Rent</span>
        </Link>
        <button type="button" onClick={openCart} aria-label={units > 0 ? `Open cart, ${units} item${units === 1 ? "" : "s"}` : "Open cart"} className={`relative ${ITEM}`}>
          <Glyph icon={IconBag} active={cart} />
          <span className={label(cart)}>Cart</span>
          {units > 0 && (
            <span className="absolute left-1/2 top-0 ml-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary-600 px-1 text-[11px] font-bold leading-none text-white tabular">
              {units > 99 ? "99+" : units}
            </span>
          )}
        </button>
        <button type="button" onClick={() => setTalk(true)} aria-haspopup="dialog" aria-expanded={talk} className={ITEM}>
          <Glyph icon={IconChat} active={talk} />
          <span className={label(talk)}>Talk</span>
        </button>
      </nav>

      <TalkSheet open={talk} onClose={() => setTalk(false)} />
    </>
  );
}

function TalkSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [email, setEmail] = useState("");
  // Assembled in the browser so the address stays out of the server HTML.
  useEffect(() => setEmail(["sales", "lyraenterprise.co.in"].join("@")), []);

  const row = "flex min-h-[60px] items-center gap-3.5 rounded-[20px] bg-surface px-4 text-left text-[15px] font-semibold text-ink";
  const tile = "flex h-10 w-10 flex-none items-center justify-center rounded-2xl";

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[85] md:hidden" role="dialog" aria-modal="true" aria-label="Talk to Lyra">
          <motion.button type="button" aria-label="Close" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-night/55 backdrop-blur-sm" />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%", transition: { duration: 0.2 } }}
            transition={{ type: "spring", stiffness: 380, damping: 38 }}
            className="absolute inset-x-0 bottom-0 rounded-t-[32px] bg-canvas px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3"
          >
            <span aria-hidden className="mx-auto mb-3 block h-1 w-10 rounded-full bg-line-strong" />
            <div className="mb-4 flex items-center justify-between pl-1">
              <div>
                <p className="font-display text-xl font-bold tracking-tight text-ink">Talk to Lyra</p>
                <p className="text-[13px] text-muted">Monday to Saturday, 9:30 AM to 6:30 PM IST</p>
              </div>
              <button type="button" onClick={onClose} aria-label="Close" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface text-ink">
                <IconX />
              </button>
            </div>
            <div className="grid gap-2">
              <a href={`tel:${PHONE}`} onClick={() => trackLead("call")} className={row}>
                <span className={`${tile} bg-primary-50 text-primary-600`}><IconPhone /></span>
                Call sales
              </a>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" onClick={() => trackLead("whatsapp")} className={row}>
                <span className={`${tile} bg-green-50 text-green-600`}><IconWhatsApp /></span>
                WhatsApp
              </a>
              <a href={email ? `mailto:${email}?subject=Product Inquiry - Lyra Enterprises` : undefined} onClick={() => trackLead("email")} className={row}>
                <span className={`${tile} bg-sky-50 text-sky-600`}><IconMail /></span>
                Email
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  window.dispatchEvent(new Event("lyra:open-chat"));
                }}
                className={row}
              >
                <span className={`${tile} bg-primary-50 text-primary-600`}><IconChat /></span>
                Chat with us
              </button>
              <a href={MAPS} target="_blank" rel="noopener noreferrer" className={row}>
                <span className={`${tile} bg-subtle text-body`}><IconPin /></span>
                Get directions
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
