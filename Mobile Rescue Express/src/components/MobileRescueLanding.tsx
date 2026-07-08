import { useState, type FormEvent } from "react";
import {
  Phone, MessageCircle, MapPin, Clock, Shield, Wrench, Zap, Battery,
  Smartphone, Camera, Volume2, Cpu, Droplets, Package, Star,
  CheckCircle2, ArrowRight, Truck, Home, ClipboardCheck, PackageCheck,
  Menu, X, Award, BadgeCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import heroImg from "@/assets/hero-repair.jpg";
import svcScreen from "@/assets/svc-screen.jpg";
import svcBattery from "@/assets/svc-battery.jpg";
import svcCharging from "@/assets/svc-charging.jpg";
import svcWater from "@/assets/svc-water.jpg";
import svcSoftware from "@/assets/svc-software.jpg";
import svcCamera from "@/assets/svc-camera.jpg";
import svcSpeaker from "@/assets/svc-speaker.jpg";
import svcMotherboard from "@/assets/svc-motherboard.jpg";
import svcBody from "@/assets/svc-body.jpg";

const PHONE = "8949768641";
const WA_LINK = `https://wa.me/91${PHONE}`;
const TEL_LINK = `tel:+91${PHONE}`;

const services = [
  { icon: Smartphone, image: svcScreen, title: "Screen / Display", desc: "Cracked or dead display replacement with genuine panels." },
  { icon: Battery, image: svcBattery, title: "Battery Replacement", desc: "Original batteries with warranty for long-lasting backup." },
  { icon: Zap, image: svcCharging, title: "Charging Port", desc: "Loose or dead charging jack repair & replacement." },
  { icon: Droplets, image: svcWater, title: "Water Damage", desc: "Deep cleaning & board-level water damage recovery." },
  { icon: Cpu, image: svcSoftware, title: "Software / OS", desc: "Flashing, unbricking, boot loops, updates & unlocks." },
  { icon: Camera, image: svcCamera, title: "Camera Repair", desc: "Front & rear camera module and lens replacement." },
  { icon: Volume2, image: svcSpeaker, title: "Speaker / Mic", desc: "Ear speaker, loudspeaker and microphone fixes." },
  { icon: Wrench, image: svcMotherboard, title: "Motherboard", desc: "Chip-level micro-soldering by senior technicians." },
  { icon: Package, image: svcBody, title: "Back Panel / Body", desc: "Housing, frame and back glass replacements." },
];

const brands = ["Apple", "Samsung", "Xiaomi", "OnePlus", "Oppo", "Vivo", "Realme", "Motorola", "Google", "Nothing"];

const steps = [
  { icon: MessageCircle, title: "Book a Pickup", desc: "Fill the form, call or WhatsApp us in 30 seconds." },
  { icon: Truck, title: "We Pick Up", desc: "Our technician collects your phone from your doorstep." },
  { icon: ClipboardCheck, title: "Repair + QC", desc: "Fixed at our workshop with a full quality check." },
  { icon: PackageCheck, title: "Delivered Back", desc: "Phone returned home. Pay on delivery — cash or UPI." },
];

const whyUs = [
  { icon: Home, title: "Doorstep Convenience", desc: "Zero travel. We come to you across the city." },
  { icon: BadgeCheck, title: "Transparent Pricing", desc: "Upfront quotes. No hidden charges, ever." },
  { icon: Clock, title: "Quick Turnaround", desc: "Most repairs done same-day or within 24–48 hrs." },
  { icon: Award, title: "Genuine Parts", desc: "OEM-grade spares, tested before installation." },
  { icon: Shield, title: "90-Day Warranty", desc: "Every repair covered — parts and service." },
  { icon: Wrench, title: "Expert Technicians", desc: "8+ years of chip-level repair experience." },
];

const reviews = [
  { name: "Rahul S.", text: "Picked up my iPhone in 40 minutes, returned next day with a brand-new screen. Best experience ever.", rating: 5 },
  { name: "Priya M.", text: "Battery replaced at home literally. Transparent pricing and warranty card. Highly recommended!", rating: 5 },
  { name: "Amit K.", text: "Water-damaged my OnePlus. They revived it completely. Genuine work at fair prices.", rating: 5 },
  { name: "Neha T.", text: "Fast, polite and skilled. Saved me a trip to the crowded market. Doorstep FTW.", rating: 5 },
];

const areas = ["City Center", "MG Road", "Civil Lines", "Sector 5–15", "Old Town", "Ring Road", "New Colony", "Industrial Area"];

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    ["How it works", "#how"],
    ["Services", "#services"],
    ["Book Pickup", "#book"],
    ["Contact", "#contact"],
  ] as const;
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-2 font-black tracking-tight">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[image:var(--gradient-hero)] text-primary-foreground shadow-[var(--shadow-glow)]">
            <Smartphone className="h-5 w-5" />
          </span>
          <span className="text-lg">Mobile <span className="text-accent-orange">Rescue</span></span>
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              {label}
            </a>
          ))}
        </nav>
        <div className="hidden md:block">
          <a href={TEL_LINK}>
            <Button size="sm" className="gap-2 rounded-full bg-primary shadow-[var(--shadow-glow)] hover:bg-primary/90">
              <Phone className="h-4 w-4" /> Call Now
            </Button>
          </a>
        </div>
        <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-lg border border-border md:hidden" aria-label="Menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="flex flex-col gap-1 px-4 py-3">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-muted">
                {label}
              </a>
            ))}
            <a href={TEL_LINK} className="mt-2">
              <Button className="w-full gap-2 rounded-full"><Phone className="h-4 w-4" /> Call {PHONE}</Button>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-primary/25 blur-3xl" />
        <div className="absolute top-40 -right-24 h-96 w-96 rounded-full bg-accent-orange/25 blur-3xl" />
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:py-24">
        <div className="flex flex-col justify-center">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary">
            <span className="grid h-1.5 w-1.5 place-items-center">
              <span className="absolute h-1.5 w-1.5 animate-ping rounded-full bg-primary/60" />
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            Doorstep pickup live now
          </div>
          <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Mobile Repair,
            <span className="block bg-[image:var(--gradient-hero)] bg-clip-text text-transparent">Right At Your Door.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
            Free pickup & delivery mobile repair service. Certified technicians, genuine parts,
            transparent pricing and a 90-day warranty on every fix.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#book">
              <Button size="lg" className="gap-2 rounded-full bg-primary text-primary-foreground shadow-[var(--shadow-glow)] hover:bg-primary/90">
                Book Doorstep Pickup <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
            <a href="#contact">
              <Button size="lg" variant="outline" className="gap-2 rounded-full border-2">
                <MapPin className="h-4 w-4" /> Visit Our Shop
              </Button>
            </a>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-3 sm:max-w-md">
            {[
              { icon: Shield, label: "90-Day Warranty" },
              { icon: Award, label: "Genuine Parts" },
              { icon: CheckCircle2, label: "Certified Techs" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="rounded-2xl border border-border bg-card p-3 text-center shadow-[var(--shadow-card)]">
                <Icon className="mx-auto h-5 w-5 text-primary" />
                <div className="mt-1.5 text-[11px] font-semibold leading-tight sm:text-xs">{label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-[image:var(--gradient-hero)] opacity-20 blur-2xl" />
          <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-[var(--shadow-glow)]">
            <img src={heroImg} alt="Technician repairing a smartphone" width={1600} height={1200} className="h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-5 -left-5 hidden max-w-[240px] rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)] sm:block">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[image:var(--gradient-accent)] text-accent-orange-foreground">
                <Truck className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-muted-foreground">Avg. pickup time</div>
                <div className="text-sm font-bold">Under 45 minutes</div>
              </div>
            </div>
          </div>
          <div className="absolute -top-5 -right-3 hidden rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)] sm:block">
            <div className="flex items-center gap-1 text-accent-orange">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
            </div>
            <div className="mt-1 text-xs font-semibold">4.9 / 5 · 800+ repairs</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function How() {
  return (
    <section id="how" className="border-y border-border bg-secondary/40 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary">How it works</div>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Doorstep repair in 4 easy steps</h2>
          <p className="mt-3 text-muted-foreground">Book in a minute. Pay only after delivery.</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.title} className="relative rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
              <div className="absolute right-4 top-4 text-5xl font-black text-primary/10">0{i + 1}</div>
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-[image:var(--gradient-hero)] text-primary-foreground shadow-[var(--shadow-glow)]">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-accent-orange">Services</div>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Everything your phone needs</h2>
          <p className="mt-3 text-muted-foreground">From cracked screens to chip-level board repair — we handle it all.</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="group overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-[var(--shadow-glow)]">
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/0 to-transparent" />
                <div className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-xl bg-background/90 text-primary shadow-[var(--shadow-card)] backdrop-blur">
                  <s.icon className="h-5 w-5" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <div>
              <div className="text-sm font-bold">All brands supported</div>
              <div className="text-xs text-muted-foreground">Original spares for every major brand.</div>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {brands.map((b) => (
                <span key={b} className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", address: "", device: "", issue: "", time: "" });

  function update<K extends keyof typeof form>(k: K, v: string) { setForm((f) => ({ ...f, [k]: v })); }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !/^\d{10}$/.test(form.phone.trim()) || !form.address.trim() || !form.device.trim() || !form.issue.trim()) {
      toast.error("Please fill all required fields correctly (10-digit phone).");
      return;
    }
    const msg = `*New Pickup Request*%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(form.phone)}%0AAddress: ${encodeURIComponent(form.address)}%0ADevice: ${encodeURIComponent(form.device)}%0AIssue: ${encodeURIComponent(form.issue)}%0APreferred time: ${encodeURIComponent(form.time || "ASAP")}`;
    window.open(`${WA_LINK}?text=${msg}`, "_blank");
    setSubmitted(true);
    toast.success("Request sent! We'll call you shortly.");
  }

  return (
    <section id="book" className="relative overflow-hidden py-16 sm:py-24">
      <div className="absolute inset-0 -z-10 bg-[image:var(--gradient-hero)] opacity-[0.06]" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Free Pickup</div>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Book your doorstep pickup</h2>
          <p className="mt-3 text-muted-foreground">Tell us about your phone. We'll call you within 15 minutes to confirm pickup.</p>
          <ul className="mt-6 space-y-3">
            {["Free pickup & delivery", "No advance payment", "Pay after phone delivered", "Written warranty card"].map((t) => (
              <li key={t} className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" /> {t}
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)]">
            <div className="text-xs text-muted-foreground">Prefer a call?</div>
            <a href={TEL_LINK} className="mt-1 flex items-center gap-2 text-lg font-black text-primary">
              <Phone className="h-5 w-5" /> {PHONE}
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-8 lg:col-span-3">
          {submitted ? (
            <div className="flex flex-col items-center py-10 text-center">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-[image:var(--gradient-accent)] text-accent-orange-foreground">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="mt-4 text-2xl font-black">Request received!</h3>
              <p className="mt-2 max-w-sm text-muted-foreground">Thanks {form.name.split(" ")[0]}. Our team will reach out on {form.phone} within 15 minutes to confirm your pickup.</p>
              <Button variant="outline" className="mt-6 rounded-full" onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", address: "", device: "", issue: "", time: "" }); }}>
                Book another
              </Button>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <Label htmlFor="name">Full name *</Label>
                <Input id="name" required maxLength={80} value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Your name" className="mt-1.5" />
              </div>
              <div className="sm:col-span-1">
                <Label htmlFor="phone">Phone number *</Label>
                <Input id="phone" required inputMode="numeric" pattern="\d{10}" maxLength={10} value={form.phone} onChange={(e) => update("phone", e.target.value.replace(/\D/g, ""))} placeholder="10-digit mobile" className="mt-1.5" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="address">Pickup address *</Label>
                <Input id="address" required maxLength={200} value={form.address} onChange={(e) => update("address", e.target.value)} placeholder="House / street / area" className="mt-1.5" />
              </div>
              <div className="sm:col-span-1">
                <Label htmlFor="device">Phone brand & model *</Label>
                <Input id="device" required maxLength={80} value={form.device} onChange={(e) => update("device", e.target.value)} placeholder="e.g. iPhone 13, Redmi Note 12" className="mt-1.5" />
              </div>
              <div className="sm:col-span-1">
                <Label htmlFor="time">Preferred pickup time</Label>
                <Input id="time" maxLength={40} value={form.time} onChange={(e) => update("time", e.target.value)} placeholder="e.g. Today 5 PM" className="mt-1.5" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="issue">Issue description *</Label>
                <Textarea id="issue" required maxLength={500} rows={4} value={form.issue} onChange={(e) => update("issue", e.target.value)} placeholder="Screen cracked, battery drains fast, etc." className="mt-1.5" />
              </div>
              <div className="sm:col-span-2">
                <Button type="submit" size="lg" className="w-full gap-2 rounded-full bg-[image:var(--gradient-hero)] text-primary-foreground shadow-[var(--shadow-glow)] hover:opacity-95">
                  Request Free Pickup <ArrowRight className="h-4 w-4" />
                </Button>
                <p className="mt-3 text-center text-xs text-muted-foreground">By submitting, you agree to be contacted about your repair.</p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="border-t border-border bg-secondary/40 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-accent-orange">Why Mobile Rescue</div>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Repair you can actually trust</h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((w) => (
            <div key={w.title} className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent-orange/15 text-accent-orange">
                <w.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-bold">{w.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="border-y border-border bg-secondary/40 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-accent-orange">Reviews</div>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Loved by 800+ customers</h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r) => (
            <div key={r.name} className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-0.5 text-accent-orange">
                {Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/85">"{r.text}"</p>
              <div className="mt-4 text-sm font-bold">{r.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceAreas() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Service Area</div>
        <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">We cover your neighborhood</h2>
        <p className="mt-3 text-muted-foreground">Doorstep pickup available across these localities and more.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {areas.map((a) => (
            <span key={a} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold shadow-[var(--shadow-card)]">
              <MapPin className="mr-1.5 -mt-0.5 inline h-3.5 w-3.5 text-primary" /> {a}
            </span>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">Not sure if we cover you? <a href={WA_LINK} className="font-semibold text-primary hover:underline">WhatsApp us</a> — we probably do.</p>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="border-t border-border bg-secondary/40 py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-accent-orange">Visit us</div>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Come to the shop</h2>
          <p className="mt-3 text-muted-foreground">Walk-ins welcome. Watch your repair happen live.</p>
          <div className="mt-8 space-y-5">
            <div className="flex items-start gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><MapPin className="h-5 w-5" /></div>
              <div>
                <div className="text-sm font-bold">Address</div>
                <div className="text-sm text-muted-foreground">Street 3, In front of Clothing World</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><Phone className="h-5 w-5" /></div>
              <div>
                <div className="text-sm font-bold">Phone / WhatsApp</div>
                <a href={TEL_LINK} className="text-sm text-muted-foreground hover:text-primary">+91 {PHONE}</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><Clock className="h-5 w-5" /></div>
              <div>
                <div className="text-sm font-bold">Working Hours</div>
                <div className="text-sm text-muted-foreground">Monday – Sunday · 10:00 AM – 8:00 PM</div>
              </div>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={TEL_LINK}><Button className="gap-2 rounded-full"><Phone className="h-4 w-4" /> Call Now</Button></a>
            <a href={WA_LINK} target="_blank" rel="noreferrer"><Button variant="outline" className="gap-2 rounded-full border-2"><MessageCircle className="h-4 w-4" /> WhatsApp</Button></a>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-card)]">
          <iframe
            title="Mobile Rescue location"
            src="https://www.google.com/maps?q=mobile+repair+shop&output=embed"
            className="h-full min-h-[360px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-black">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[image:var(--gradient-hero)] text-primary-foreground">
              <Smartphone className="h-5 w-5" />
            </span>
            <span>Mobile <span className="text-accent-orange">Rescue</span></span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">Doorstep mobile repair with genuine parts and 90-day warranty.</p>
        </div>
        <div>
          <div className="text-sm font-bold">Quick Links</div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><a href="#how" className="hover:text-primary">How it works</a></li>
            <li><a href="#services" className="hover:text-primary">Services</a></li>
            <li><a href="#book" className="hover:text-primary">Book Pickup</a></li>
            <li><a href="#pricing" className="hover:text-primary">Pricing</a></li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-bold">Contact</div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Street 3, In front of Clothing World</li>
            <li><a href={TEL_LINK} className="hover:text-primary">+91 {PHONE}</a></li>
            <li>Mon–Sun · 10 AM – 8 PM</li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-bold">Get in touch</div>
          <div className="mt-3 flex gap-2">
            <a href={TEL_LINK}><Button size="sm" className="gap-2 rounded-full"><Phone className="h-3.5 w-3.5" /> Call</Button></a>
            <a href={WA_LINK} target="_blank" rel="noreferrer"><Button size="sm" variant="outline" className="gap-2 rounded-full border-2"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp</Button></a>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-border px-4 pt-6 text-center text-xs text-muted-foreground sm:px-6">
        © 2026 Mobile Rescue. All rights reserved.
      </div>
    </footer>
  );
}

function StickyActions() {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3">
      <a href={WA_LINK} target="_blank" rel="noreferrer" aria-label="WhatsApp"
        className="grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_10px_30px_-8px_oklch(0.65_0.17_145/0.6)] transition-transform hover:scale-105">
        <MessageCircle className="h-6 w-6" />
      </a>
      <a href={TEL_LINK} aria-label="Call"
        className="grid h-14 w-14 place-items-center rounded-full bg-[image:var(--gradient-hero)] text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:scale-105 sm:hidden">
        <Phone className="h-6 w-6" />
      </a>
    </div>
  );
}

export function MobileRescueLanding() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <How />
        <Services />
        <BookingForm />
        <WhyUs />
        <Reviews />
        <ServiceAreas />
        <Contact />
      </main>
      <Footer />
      <StickyActions />
      <Toaster position="top-center" />
    </div>
  );
}
