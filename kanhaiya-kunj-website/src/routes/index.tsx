import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  MapPin,
  Phone,
  MessageCircle,
  Snowflake,
  Wind,
  Users,
  BedDouble,
  ShowerHead,
  ShieldCheck,
  Sparkles,
  Car,
  Droplets,
  Instagram,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const PHONE = "+91 97193 78899";
const TEL = "tel:+919719378899";
const WA =
  "https://wa.me/919719378899?text=Namaste%20Kanhaiya%20Kunj%20Guest%20House%2C%20I%20want%20to%20enquire%20about%20rooms%20in%20Govardhan.";
const MAP = "https://maps.app.goo.gl/5VRZDYYEKVQ8Bd5R8?g_st=aw";
const ADDRESS = "Sonkh Bypass Road, Govardhan, Mathura, Uttar Pradesh";
const photoDescriptions = [
  "Reception decorated with bright flowers",
  "Guest room corridor with room doors",
  "Guest room entrance",
  "Guest house lobby and seating area",
  "Four-bed family hall",
  "Guest house staircase",
  "Family hall with beds and cooler",
  "Family hall with patterned bedding",
  "Family hall interior",
  "Guest room with curtains and a bed",
  "Bedroom with a fresh white bed",
  "Bedroom with a fresh white bed",
  "Decorated guest room corridor",
  "Bathroom wash basin",
  "Air-conditioned guest bedroom",
  "Guest bathroom",
  "Guest bathroom with wash basin",
  "Guest bathroom with shower area",
  "Decorative Ganesh figure at the guest house",
  "Guest bedroom with a double bed",
  "Double bed in a guest room",
  "Staircase and indoor plants",
  "Guest house reception counter",
  "Patterned corridor leading to guest rooms",
  "Welcome counter at Kanhaiya Kunj",
  "Reception counter and entrance",
  "Kanhaiya Kunj Guest House exterior at night",
  "Lobby with reception and seating",
];
const photos = photoDescriptions.map((alt, index) => ({
  alt,
  url: `/guest-house/guest-house-${String(index + 1).padStart(2, "0")}.jpeg`,
}));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kanhaiya Kunj Heritage Guest House, Govardhan | AC & Non-AC Rooms" },
      {
        name: "description",
        content:
          "4 AC rooms, 4 Non-AC rooms and a 4-bed family hall in Govardhan, Mathura. Book direct on 9719378899.",
      },
      { property: "og:title", content: "Kanhaiya Kunj Heritage Guest House, Govardhan" },
      {
        property: "og:description",
        content: "Peaceful stay near Shri Giriraj Ji. Call or WhatsApp 9719378899.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const btnGold =
  "inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground shadow-sm transition hover:brightness-105";
const btnWa =
  "inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110";
const btnOutline =
  "inline-flex items-center justify-center gap-2 rounded-full border border-current px-5 py-3 text-sm font-semibold transition hover:bg-foreground/5";

const rooms = [
  {
    icon: Snowflake,
    title: "AC Rooms",
    image: "/guest-house/guest-house-15.jpeg",
    count: "4 Rooms Available",
    pts: [
      "Comfortable air-conditioned stay after parikrama and darshan",
      "Clean bedding & attached bathroom",
      "Calm, peaceful atmosphere",
    ],
  },
  {
    icon: Wind,
    title: "Non-AC Rooms",
    image: "/guest-house/guest-house-20.jpeg",
    count: "4 Rooms Available",
    pts: [
      "Budget-friendly, airy rooms",
      "Good natural ventilation",
      "Clean bedding & attached bathroom — ideal for yatris and families",
    ],
  },
  {
    icon: Users,
    title: "Family / Group Hall",
    image: "/guest-house/guest-house-07.jpeg",
    count: "1 Hall with 4 Beds",
    pts: [
      "Spacious hall with 4 beds",
      "For families or small groups travelling together",
      "Practical space for luggage",
    ],
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background pb-20 font-sans text-foreground md:pb-0">
      <header className="sticky top-0 z-40 border-b border-[#e9e1d4] bg-[#fbf8f1]/95 text-[#24362d] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#top" className="min-w-0">
            <img src="/guest-house/kanhaiya-kunj-logo.png" alt="Kanhaiya Kunj Heritage Guest House" className="h-12 w-auto max-w-[190px] object-contain sm:h-14" />
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#77776c]">
              Guest House · Govardhan
            </p>
          </a>
          <nav className="hidden gap-6 text-sm font-medium text-[#5d6258] lg:flex">
            <a href="#rooms" className="hover:text-accent">
              Rooms
            </a>
            <a href="#enquiry" className="hover:text-accent">
              Enquiry
            </a>
            <a href="#gallery" className="hover:text-accent">
              Photos
            </a>
            <a href="#location" className="hover:text-accent">
              Location
            </a>
            <a href="#faq" className="hover:text-accent">
              FAQ
            </a>
            <GuestAccountLink className="transition hover:text-primary" />
          </nav>
          <GuestAccountLink className="shrink-0 text-sm font-medium text-primary transition hover:text-accent lg:hidden" />
          <a href={TEL} className={`${btnGold} shrink-0 px-4 py-2`}>
            <Phone className="size-4" />
            <span className="hidden sm:inline">{PHONE}</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </header>

      <section id="top" className="overflow-hidden bg-[#f7f3eb]">
  <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:py-20">
    <div className="motion-enter order-2 lg:order-1">
      <p className="inline-flex items-center gap-2 rounded-full border border-[#d9c9a8] bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#725b35]">
        <Sparkles className="size-3.5" /> Radhe Radhe · Welcome to Braj
      </p>
      <h1 className="motion-enter motion-enter-delay-1 mt-6 max-w-2xl font-display text-5xl font-semibold leading-[1.04] text-[#263a2e] sm:text-6xl xl:text-7xl">
        A restful stay in the heart of Govardhan.
      </h1>
      <p className="mt-6 max-w-xl text-base leading-7 text-[#686b61] sm:text-lg sm:leading-8">
        Kanhaiya Kunj welcomes yatris and families with comfortable AC and Non-AC rooms, plus a shared family hall — a peaceful place to return to after darshan and parikrama.
      </p>
      <div className="motion-enter motion-enter-delay-2 mt-8 flex flex-wrap gap-3">
        <a href={WA} target="_blank" rel="noreferrer" className={btnWa}><MessageCircle className="size-4" /> Enquire on WhatsApp</a>
        <a href={TEL} className={`${btnOutline} border-[#315b45] text-primary`}><Phone className="size-4" /> Call {PHONE}</a>
      </div>
      <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#e5ddcf] pt-6 text-sm text-[#65685f]">
        <span><b className="mr-1 font-display text-2xl text-primary">4</b> AC rooms</span>
        <span><b className="mr-1 font-display text-2xl text-primary">4</b> Non-AC rooms</span>
        <span><b className="mr-1 font-display text-2xl text-primary">4</b> beds in family hall</span>
      </div>
    </div>
    <div className="motion-enter motion-enter-delay-1 relative order-1 min-h-[340px] overflow-hidden rounded-[2rem] bg-[#dfd6c8] shadow-[0_28px_70px_-36px_rgba(38,55,46,0.5)] sm:min-h-[480px] lg:order-2 lg:min-h-[600px]">
            <img src="/guest-house/signup-building.jpg" alt="Kanhaiya Kunj Heritage Guest House and Kanhaiya Café in Govardhan" className="absolute inset-0 size-full object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#17271e]/65 via-transparent to-transparent" />
      <a href={MAP} target="_blank" rel="noreferrer" className="absolute bottom-5 left-5 flex max-w-[calc(100%-2.5rem)] items-center gap-3 rounded-2xl border border-white/45 bg-white/90 px-4 py-3 text-[#263a2e] shadow-xl backdrop-blur-md transition hover:-translate-y-0.5 sm:bottom-7 sm:left-7 sm:px-5">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#315b45] text-white"><MapPin className="size-5" /></span>
        <span><span className="block text-xs text-[#77776c]">Find us in Govardhan</span><span className="mt-0.5 block text-sm font-semibold">Sonkh Bypass Road ↗</span></span>
      </a>
    </div>
  </div>
</section>

      <section id="rooms" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
        <SectionHead kicker="Stay with us" title="Rooms & Hall" />
        <div className="grid gap-6 md:grid-cols-3">
          {rooms.map((r) => (
            <article
              key={r.title}
              className="motion-lift flex flex-col rounded-[1.5rem] border border-[#e9e1d4] bg-card p-5 shadow-sm sm:p-6"
            >
              <img src={r.image} alt={r.title} loading="lazy" className="mb-5 h-52 w-full rounded-2xl object-cover" />
              <div className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
                <r.icon className="size-6" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold">{r.title}</h3>
              <p className="mt-1 inline-block w-fit rounded-full bg-accent/20 px-3 py-1 text-sm font-semibold text-primary">
                {r.count}
              </p>
              <ul className="mt-4 flex-1 space-y-2 text-sm text-muted-foreground">
                {r.pts.map((p) => (
                  <li key={p} className="flex gap-2">
                    <Sparkles className="mt-0.5 size-4 shrink-0 text-accent" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-6 grid gap-2">
                <a href={WA} target="_blank" rel="noreferrer" className={btnWa}>
                  <MessageCircle className="size-4" />
                  Book on WhatsApp
                </a>
                <a href={TEL} className={`${btnOutline} text-primary`}>
                  <Phone className="size-4" />
                  Call 9719378899
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Enquiry />

      <section id="gallery" className="mx-auto max-w-6xl px-4 py-20">
        <SectionHead kicker="Real photos" title="Inside Kanhaiya Kunj" />
        <div className="columns-2 gap-3 md:columns-3">
          {photos.map((p) => (
            <img
              key={p.url}
              src={p.url}
              alt={p.alt}
              loading="lazy"
              className="mb-3 w-full rounded-xl object-cover"
            />
          ))}
        </div>
      </section>

      <section id="location" className="bg-secondary py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-2">
          <div className="rounded-2xl bg-primary p-8 text-primary-foreground">
            <MapPin className="size-10 text-accent" />
            <h2 className="mt-4 font-display text-4xl font-bold">Find us in Govardhan</h2>
            <p className="mt-3 text-primary-foreground/80">
              {ADDRESS}. Tap below for exact directions.
            </p>
            <a href={MAP} target="_blank" rel="noreferrer" className={`${btnGold} mt-6`}>
              <MapPin className="size-4" />
              View on Google Maps
            </a>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-accent">Nearby</p>
            <h3 className="mt-2 font-display text-3xl font-bold">Govardhan landmarks</h3>
            <ul className="mt-6 space-y-4">
              {[
                [
                  "Shri Giriraj Ji",
                  "The sacred Govardhan Parvat, whose parikrama draws devotees all year.",
                ],
                ["Danghati Mandir", "A revered temple and a popular starting point for parikrama."],
                ["Mansi Ganga", "The holy kund at the heart of Govardhan town."],
                [
                  "Mukharvind",
                  "Where devotees offer milk and worship to Giriraj Ji's sacred face.",
                ],
              ].map(([t, d]) => (
                <li key={t} className="rounded-xl border bg-card p-4">
                  <p className="font-semibold">{t}</p>
                  <p className="text-sm text-muted-foreground">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-6xl px-4 py-20">
        <SectionHead kicker="Comfort" title="Amenities" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            [BedDouble, "Clean bedding"],
            [ShowerHead, "Attached bathrooms"],
            [Snowflake, "AC & Non-AC options"],
            [Users, "Family hall (4 beds)"],
            [Droplets, "Hygienic rooms"],
            [ShieldCheck, "Safe for families"],
            [Phone, "Direct booking"],
            [Car, "Easy to reach"],
          ].map(([I, t]) => {
            const Icon = I as typeof Phone;
            return (
              <div
                key={t as string}
                className="flex items-center gap-3 rounded-xl border bg-card p-4 text-sm"
              >
                <Icon className="size-5 shrink-0 text-accent" />
                {t as string}
              </div>
            );
          })}
        </div>
        <h3 className="mt-16 mb-4 font-display text-3xl font-bold">Frequently asked questions</h3>
        <Accordion type="single" collapsible className="rounded-2xl border bg-card px-6">
          {[
            [
              "How many rooms are available?",
              "We have 4 AC rooms, 4 Non-AC rooms and 1 family/group hall with 4 beds.",
            ],
            [
              "How do I book?",
              "Book directly by calling or WhatsApping +91 97193 78899. Share your dates and number of guests.",
            ],
            [
              "Is ID proof required?",
              "Yes, please carry a valid government photo ID for every adult guest at check-in.",
            ],
            [
              "Is the hall good for families?",
              "Yes, the hall has 4 beds and room for luggage — ideal for families or small groups.",
            ],
            [
              "How do I reach the property?",
              "Open our Google Maps location for exact directions, or call us and we will guide you.",
            ],
          ].map(([q, a]) => (
            <AccordionItem key={q} value={q ?? ""}>
              <AccordionTrigger>{q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <footer className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 py-12 text-center">
          <p className="font-display text-3xl font-bold text-accent">Kanhaiya Kunj Heritage Guest House</p>
          <p className="mt-1 text-primary-foreground/70">Govardhan, Mathura</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm">
            <a href={TEL} className="hover:text-accent">
              Call {PHONE}
            </a>
            <a href={WA} target="_blank" rel="noreferrer" className="hover:text-accent">
              WhatsApp
            </a>
            <a href={MAP} target="_blank" rel="noreferrer" className="hover:text-accent">
              Google Maps
            </a>
            <a href="https://www.instagram.com/kanhaiya_kunj_goverdhan/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-accent">
              <Instagram className="size-4" /> Instagram
            </a>
          </div>
          <p className="mt-8 font-display text-xl text-accent">Radhe Radhe · Jai Shri Giriraj Ji</p>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t bg-background p-2 md:hidden">
        <a href={TEL} className={btnGold}>
          <Phone className="size-4" />
          Call
        </a>
        <a href={WA} target="_blank" rel="noreferrer" className={btnWa}>
          <MessageCircle className="size-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}

function SectionHead({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-10 text-center">
      <p className="text-sm uppercase tracking-[0.25em] text-accent">{kicker}</p>
      <h2 className="mt-2 font-display text-4xl font-bold md:text-5xl">{title}</h2>
    </div>
  );
}

function GuestAccountLink({ className }: { className: string }) {
  const [guestName, setGuestName] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/session")
      .then((response) => response.ok ? response.json() : null)
      .then((result: { user?: { name?: string } } | null) => {
        if (active && result?.user?.name) setGuestName(result.user.name.split(" ")[0]);
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  if (!guestName) return <Link to="/sign-in" className={className}>Guest sign in</Link>;

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span>Namaste, {guestName}</span>
      <button
        type="button"
        onClick={() => {
          void fetch("/api/auth/signout", { method: "POST" }).then(() => setGuestName(null));
        }}
        className="underline underline-offset-4"
      >
        Sign out
      </button>
    </span>
  );
}

function Enquiry() {
  const [type, setType] = useState("AC Room");
  const [inD, setIn] = useState("");
  const [outD, setOut] = useState("");
  const [guests, setGuests] = useState("2");
  const today = new Date();
  const todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const nextDay = (date: string) => {
    const value = new Date(`${date}T12:00:00`);
    value.setDate(value.getDate() + 1);
    return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, "0")}-${String(value.getDate()).padStart(2, "0")}`;
  };
  const msg = `Namaste Kanhaiya Kunj Guest House, I want to enquire about a booking in Govardhan.\nPreference: ${type}\nCheck-in: ${inD || "-"}\nCheck-out: ${outD || "-"}\nGuests: ${guests}`;
  const href = `https://wa.me/919719378899?text=${encodeURIComponent(msg)}`;
  const field = "mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-sm";
  return (
    <section id="enquiry" className="bg-primary py-20 text-primary-foreground">
      <div className="mx-auto max-w-3xl px-4">
        <div className="mb-8 text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-accent">Quick booking</p>
          <h2 className="mt-2 font-display text-4xl font-bold md:text-5xl">
            Send an enquiry on WhatsApp
          </h2>
        </div>
        <div className="grid gap-4 rounded-2xl bg-card p-6 text-card-foreground sm:grid-cols-2">
          <label className="text-sm font-medium sm:col-span-2">
            Room / Hall preference
            <select className={field} value={type} onChange={(e) => setType(e.target.value)}>
              <option>AC Room</option>
              <option>Non-AC Room</option>
              <option>4-Bed Hall</option>
            </select>
          </label>
          <label className="text-sm font-medium">
            Check-in date
            <input
              type="date"
              min={todayString}
              className={field}
              value={inD}
              onChange={(e) => {
                const date = e.target.value;
                setIn(date);
                if (outD && outD <= date) setOut("");
              }}
            />
          </label>
          <label className="text-sm font-medium">
            Check-out date
            <input
              type="date"
              className={field}
              value={outD}
              min={nextDay(inD || todayString)}
              onChange={(e) => setOut(e.target.value)}
            />
          </label>
          <label className="text-sm font-medium sm:col-span-2">
            Number of guests
            <input
              type="number"
              min={1}
              required
              className={field}
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
            />
          </label>
          <a href={href} target="_blank" rel="noreferrer" className={`${btnWa} sm:col-span-2`}>
            <MessageCircle className="size-4" />
            Send on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
