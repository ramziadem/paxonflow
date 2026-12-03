import ContactForm from "@/components/contact-form";
import TestimonialCarousel from "@/components/testimonial-carousel";
import ZohoCalendar from "@/components/zoho-calendar";
import Logo from "@/app/Logo.png";
import Image from "next/image";
import Script from "next/script";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Packages", href: "#packages" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "How we work", href: "#testimonials" },
  { label: "Schedule", href: "#schedule" },
  { label: "Contact", href: "#contact" },
];

const services = [
  {
    title: "Market research & opportunity mapping",
    description:
      "Understand your target markets, customer segments, competitors, and routes to growth before committing time and budget.",
  },
  {
    title: "Lead generation & qualification",
    description:
      "Identify relevant prospects, qualify them against your goals, and build an organized outreach pipeline for your team.",
  },
  {
    title: "Sales representation",
    description:
      "Extend your commercial reach with structured prospecting, relationship development, follow-up, and clear reporting.",
  },
  {
    title: "Partner and distributor research",
    description:
      "Find and assess potential channel partners, distributors, suppliers, and strategic collaborators in your chosen markets.",
  },
  {
    title: "Go-to-market support",
    description:
      "Shape your market-entry approach, refine your value proposition, and create practical plans for reaching the right buyers.",
  },
  {
    title: "Pipeline and outreach operations",
    description:
      "Improve prospect lists, CRM organization, outreach workflows, and handoffs so opportunities are easier to track and act on.",
  },
];

const packages = [
  {
    name: "Market Clarity",
    price: "$269 / £199",
    description: "A focused first step for founders exploring a new market or customer segment.",
    items: ["Discovery and goals session", "Initial market opportunity review", "Prioritized next-step plan"],
  },
  {
    name: "Outbound Starter",
    price: "$799 / £600",
    description: "For small teams that need a clearer target list and a practical outreach foundation.",
    items: ["Ideal-customer profile review", "Prospect research and shortlist", "Outreach messaging and handoff"],
  },
  {
    name: "Market Expansion Sprint",
    price: "$3,399 / £2,499",
    description: "A structured research and business-development sprint for a new market or growth initiative.",
    items: ["Market and competitor research", "Lead or partner opportunity mapping", "Outreach and pipeline plan", "Findings and recommendations"],
    featured: true,
  },
  {
    name: "Ongoing Growth Support",
    price: "$399 / £299",
    description: "Continuing research and business-development support as your priorities evolve.",
    items: ["Monthly prospect or partner research", "Pipeline follow-up support", "Progress summary and next steps"],
  },
];

const caseStudies = [
  {
    title: "Entering a new market",
    summary:
      "A research-led engagement can map target segments, local competitors, and potential routes to market before a launch decision.",
    metric: "Market opportunity map",
  },
  {
    title: "Building a qualified sales pipeline",
    summary:
      "Define the right buyer profile, research relevant organizations, and give the sales team a prioritized list and outreach plan.",
    metric: "Qualified prospect shortlist",
  },
  {
    title: "Finding strategic partners",
    summary:
      "Identify and assess potential distributors, channel partners, and collaborators against agreed commercial criteria.",
    metric: "Partner landscape review",
  },
];

const platforms = ["LinkedIn", "HubSpot", "Salesforce", "Apollo", "Crunchbase", "Google Workspace", "Airtable", "Notion", "Pipedrive"];

const promotions = [
  {
    title: "Market-entry discovery",
    description:
      "Start with a focused conversation about your target customers, market questions, and what evidence you need to move forward.",
  },
  {
    title: "Focused outreach sprint",
    description:
      "Test a defined prospect segment with a research-backed list, tailored messaging, and a clear process for capturing responses.",
  },
  {
    title: "Partner landscape review",
    description:
      "Explore potential distributors and strategic partners with a shortlist based on your requirements and target geography.",
  },
];

const stats = [
  { value: "01", label: "research to clarify where the opportunity is" },
  { value: "02", label: "targeted outreach to reach relevant decision-makers" },
  { value: "03", label: "partner discovery to build stronger market access" },
];

export default function Home() {
  return (
    <>
      <Script
        id="schema-org"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: "PaxonFlow",
            url: "https://paxonflow.dev",
            logo: "https://paxonflow.dev/logo.svg",
            description:
              "International sales representation, lead generation, partner research, and market research for companies looking to grow.",
            areaServed: "Worldwide",
            serviceType: [
              "Sales representation",
              "Lead generation",
              "Market research",
              "Partner research",
              "Go-to-market support",
            ],
            email: "contact@paxonflow.dev",
            priceRange: "€€",
          }),
        }}
      />
      <main className="relative overflow-hidden text-slate-100">
        <div className="pointer-events-none absolute inset-0 grid-pattern opacity-25" />
        <div className="pointer-events-none absolute left-[-8rem] top-20 h-72 w-72 rounded-full bg-cyan-400/20 floating-orb" />
        <div className="pointer-events-none absolute right-[-6rem] top-64 h-80 w-80 rounded-full bg-amber-300/15 floating-orb" />

        <header className="sticky top-0 z-50 border-b border-white/8 bg-slate-950/65 backdrop-blur-xl">
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
            <a href="#top" className="flex items-center gap-3">
              <Image src={Logo} alt="PaxonFlow logo" className="flex h-11 w-11 items-center justify-center rounded-2xl ring-1 ring-amber-300/25" />
              <span className="text-display text-lg font-semibold tracking-[0.24em] text-white">PAXONFLOW</span>
            </a>

            <nav className="hidden items-center gap-2 lg:flex">
              {navItems.map((item) => (
                <a key={item.label} href={item.href} className="rounded-full px-4 py-2 text-sm text-slate-300 transition hover:bg-white/8 hover:text-white">
                  {item.label}
                </a>
              ))}
              <a href="#schedule" className="ml-3 rounded-full bg-amber-300 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-200">
                Book a call
              </a>
            </nav>

            <details className="group relative lg:hidden">
              <summary className="list-none rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white outline-none transition hover:bg-white/10">Menu</summary>
              <div className="absolute right-0 mt-3 w-72 rounded-3xl border border-white/10 bg-slate-950/95 p-3 shadow-2xl shadow-black/40 backdrop-blur-xl">
                <div className="flex flex-col gap-1">
                  {navItems.map((item) => (
                    <a key={item.label} href={item.href} className="rounded-2xl px-4 py-3 text-sm text-slate-200 transition hover:bg-white/6 hover:text-white">
                      {item.label}
                    </a>
                  ))}
                  <a href="#schedule" className="mt-2 rounded-2xl bg-amber-300 px-4 py-3 text-center text-sm font-semibold text-slate-950">Book a call</a>
                </div>
              </div>
            </details>
          </div>
        </header>

        <section id="top" className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/8 px-4 py-2 text-sm text-cyan-100">
                <span className="h-2 w-2 rounded-full bg-cyan-300" />
                International business development and market growth
              </div>
              <div className="space-y-5">
                <h1 className="max-w-3xl text-display text-5xl font-semibold leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
                  Find the right clients, partners, and opportunities to grow.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                  PaxonFlow helps companies explore markets, identify qualified prospects and partners, and build a more focused path to international growth.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a href="#schedule" className="inline-flex items-center justify-center rounded-full bg-amber-300 px-6 py-3.5 font-semibold text-slate-950 transition hover:bg-amber-200">Discuss your growth goals</a>
                <a href="#services" className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/5 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10">Explore our services</a>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {stats.map((item) => (
                  <div key={item.value} className="glass-panel rounded-3xl p-4">
                    <div className="text-display text-2xl font-semibold text-amber-300">{item.value}</div>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="glass-panel glow-border relative overflow-hidden rounded-[2.5rem] p-5 sm:p-6">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/60 to-transparent" />
                <div className="grid gap-4 sm:grid-cols-[1.2fr_0.8fr]">
                  <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-5">
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Your growth partner</p>
                    <h2 className="mt-3 text-display text-3xl font-semibold text-white">From market questions to meaningful conversations.</h2>
                    <p className="mt-4 text-sm leading-7 text-slate-300">We bring research, prospecting, partner discovery, and sales follow-through together around your business goals.</p>
                  </div>
                  <div className="grid gap-4">
                    <div className="rounded-[1.75rem] border border-cyan-300/15 bg-cyan-300/8 p-4">
                      <p className="text-xs uppercase tracking-[0.28em] text-cyan-100/70">Explore</p>
                      <p className="mt-3 text-display text-2xl font-semibold text-white">Markets</p>
                      <p className="mt-2 text-sm text-slate-300">Research customers, competitors, and routes to market.</p>
                    </div>
                    <div className="rounded-[1.75rem] border border-amber-300/15 bg-amber-300/8 p-4">
                      <p className="text-xs uppercase tracking-[0.28em] text-amber-100/80">Connect</p>
                      <p className="mt-3 text-display text-2xl font-semibold text-white">People</p>
                      <p className="mt-2 text-sm text-slate-300">Find prospects and partners aligned with your goals.</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {["Market research", "Lead generation", "Partner discovery"].map((item) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">{item}</div>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-6 right-6 hidden w-56 rounded-[2rem] border border-white/10 bg-slate-950/95 p-4 shadow-2xl shadow-black/40 lg:block">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-400">A focused process</p>
                <div className="mt-3 space-y-3 text-sm text-slate-200">
                  {["Research → prioritize", "Identify → qualify", "Connect → follow up"].map((item) => (
                    <div key={item} className="rounded-xl bg-white/5 px-3 py-2">{item}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">About PaxonFlow</p>
              <h2 className="mt-3 text-display text-4xl font-semibold text-white sm:text-5xl">A practical partner for finding your next opportunity.</h2>
            </div>
            <p className="text-lg leading-8 text-slate-300">We support companies that want to reach new customers, understand a market, or build valuable commercial relationships. We combine research and hands-on business development, with clear priorities and useful next steps—not a one-size-fits-all growth promise.</p>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-amber-200/70">Services</p>
              <h2 className="mt-3 text-display text-4xl font-semibold text-white sm:text-5xl">Build a clearer route to growth</h2>
            </div>
            <p className="max-w-2xl text-slate-300">Choose a focused research project or ongoing commercial support, shaped around your market and objectives.</p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <article key={service.title} className="glass-panel hover-lift rounded-[1.75rem] p-6">
                <h3 className="text-display text-2xl font-semibold text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="packages" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Packages</p>
              <h2 className="mt-3 text-display text-4xl font-semibold text-white sm:text-5xl">Flexible ways to work together</h2>
            </div>
            <p className="max-w-2xl text-slate-300">Indicative starting packages for focused projects. We can confirm the scope, deliverables, and currency before work begins.</p>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-4">
            {packages.map((pkg) => (
              <article key={pkg.name} className={`glass-panel hover-lift rounded-[2rem] p-6 ${pkg.featured ? "border-amber-300/30 bg-white/7" : ""}`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-display text-2xl font-semibold text-white">{pkg.name}</h3>
                    <p className="mt-2 text-sm text-slate-400">{pkg.description}</p>
                  </div>
                  {pkg.featured ? <span className="rounded-full bg-amber-300 px-3 py-1 text-xs font-semibold text-slate-950">Featured</span> : null}
                </div>
                <p className="mt-6 text-3xl font-semibold text-amber-300">{pkg.price}</p>
                <ul className="mt-6 space-y-3 text-sm text-slate-200">
                  {pkg.items.map((item) => (
                    <li key={item} className="flex items-start gap-3"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-300" />{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="promotions" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-amber-200/70">Ways to get started</p>
            <h2 className="mt-3 text-display text-4xl font-semibold text-white sm:text-5xl">Start with the question you need answered</h2>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {promotions.map((item) => (
              <article key={item.title} className="glass-panel rounded-[1.75rem] p-6">
                <h3 className="text-display text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
              </article>
            ))}
          </div>
          <div className="mx-auto max-w-7xl px-4 py-10 text-center sm:px-6 lg:px-8">
            <a href="#contact" className="inline-flex items-center justify-center rounded-full bg-amber-300 px-6 py-3 text-base font-semibold text-slate-950 hover:bg-amber-400">Tell us what you need</a>
          </div>
        </section>

        <section id="portfolio" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Portfolio</p>
              <h2 className="mt-3 text-display text-4xl font-semibold text-white sm:text-5xl">Examples of where we can help</h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-slate-400">Illustrative engagement areas, not guaranteed results or named client case studies.</p>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {caseStudies.map((study, index) => (
              <article key={study.title} className="glass-panel hover-lift rounded-[1.75rem] p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">0{index + 1}</p>
                <h3 className="mt-4 text-display text-2xl font-semibold text-white">{study.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{study.summary}</p>
                <div className="mt-6 inline-flex rounded-full border border-emerald-300/20 bg-emerald-300/8 px-4 py-2 text-sm font-semibold text-emerald-200">{study.metric}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="testimonials" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-sm uppercase tracking-[0.35em] text-amber-200/70">Our approach</p>
            <h2 className="mt-3 text-display text-4xl font-semibold text-white sm:text-5xl">How we work with you</h2>
          </div>
          <TestimonialCarousel />
        </section>

        <section id="brands" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="glass-panel rounded-[2rem] p-6 sm:p-8">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Tools we can work with</p>
            <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
              {platforms.map((platform) => (
                <div key={platform} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-center text-sm font-medium text-slate-200">{platform}</div>
              ))}
            </div>
          </div>
        </section>

        <section id="schedule" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-amber-200/70">Schedule</p>
              <h2 className="mt-3 text-display text-4xl font-semibold text-white sm:text-5xl">Talk through your growth goals</h2>
              <p className="mt-4 max-w-xl text-lg leading-8 text-slate-300">Book a short introductory conversation to share your target market, commercial priorities, and the kind of research or representation you are looking for.</p>
            </div>
            <ZohoCalendar />
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Contact</p>
              <h2 className="mt-3 text-display text-4xl font-semibold text-white sm:text-5xl">Tell us where you want to grow</h2>
              <p className="mt-4 max-w-xl text-lg leading-8 text-slate-300">Share your target geography, ideal customers or partners, and the questions you need answered. We will reply with a clear next step.</p>
              <div className="mt-6 space-y-3 text-slate-300">
                <a href="mailto:contact@paxonflow.dev" className="block rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-lg hover:text-white">contact@paxonflow.dev</a>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-lg">Response time: within 1 business day</div>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>

        <footer className="border-t border-white/8 bg-slate-950/60">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <div>
              <Image src={Logo} alt="PaxonFlow logo" className="float-left mr-8 h-10 w-10 rounded-2xl ring-1 ring-amber-300/25" />
              <p className="text-display text-xl font-semibold text-white">PAXONFLOW</p>
              <p className="mt-2 text-sm text-slate-400">International sales, lead generation, partner research, and market insight.</p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm text-slate-300">
              {navItems.slice(0, 5).map((item) => (
                <a key={item.label} href={item.href} className="rounded-full px-3 py-2 transition hover:bg-white/8 hover:text-white">{item.label}</a>
              ))}
            </div>
          </div>
          <div className="border-t border-white/8 py-4 text-center text-xs text-slate-500">© {new Date().getFullYear()} PaxonFlow. All rights reserved.</div>
        </footer>
      </main>
    </>
  );
}
