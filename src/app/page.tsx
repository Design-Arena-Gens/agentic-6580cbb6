'use client';

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const heroStats = [
  { label: "Enterprise Installs", value: "1.2K+" },
  { label: "Availability SLA", value: "99.995%" },
  { label: "Global Partners", value: "42" },
];

const products = [
  {
    name: "TitanEdge Core Switch",
    description:
      "Modular 400G backbone switch for data centers and carrier-grade networks with adaptive routing.",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
    tags: ["400G-ready", "Layer-3+", "Segment Routing"],
  },
  {
    name: "AeroMesh AX9000",
    description:
      "Wi-Fi 7 mesh suite engineered for hybrid campuses with seamless zero-touch deployment.",
    image:
      "https://images.unsplash.com/photo-1580894906472-6f3c1b1e9f83?auto=format&fit=crop&w=900&q=80",
    tags: ["Wi-Fi 7", "Zero-Touch", "IoT Shield"],
  },
  {
    name: "Sentinel Secure Gateway",
    description:
      "Unified SD-WAN and security appliance delivering deep packet inspection with AI anomaly detection.",
    image:
      "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=900&q=80",
    tags: ["SD-WAN", "TLS 1.3", "AI Defense"],
  },
];

const services = [
  {
    title: "Network Architecture",
    description:
      "Design resilient leaf-spine, MPLS, and SDN topologies tailored to mission-critical workloads.",
  },
  {
    title: "Lifecycle Automation",
    description:
      "Deploy CI/CD for infrastructure with intent-based networking, telemetry, and OTA firmware.",
  },
  {
    title: "Managed Monitoring",
    description:
      "24/7 observability powered by Netwave SpectraTM with predictive ticketing and live NOC dashboards.",
  },
];

const articles = [
  {
    title: "Designing a Zero-Trust Campus Fabric",
    excerpt:
      "A blueprint for segmenting identities, enabling adaptive access, and weaving telemetry into every layer.",
    image:
      "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=1200&q=80",
    readTime: "8 min read",
    url: "#zero-trust-campus-fabric",
  },
  {
    title: "How Wi-Fi 7 Redefines Hybrid Work",
    excerpt:
      "Breaking down multi-link operation and deterministic latency so teams can collaborate across any medium.",
    image:
      "https://images.unsplash.com/photo-1595370701420-95070491523c?auto=format&fit=crop&w=1200&q=80",
    readTime: "6 min read",
    url: "#wifi7-hybrid-work",
  },
  {
    title: "Telemetry Pipelines Built for Scale",
    excerpt:
      "From streaming gNMI feeds to lakehouse analytics—here is how to transform raw packets into foresight.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    readTime: "10 min read",
    url: "#telemetry-at-scale",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.08 * i,
      duration: 0.7,
    },
  }),
};

export default function Home() {
  return (
    <main className="relative mx-auto flex max-w-6xl flex-col gap-28 px-6 pb-24 pt-16 text-slate-100 md:pt-20">
      <div className="grid-overlay" />
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 px-10 py-16 shadow-2xl shadow-cyan-500/20 backdrop-blur">
        <div className="absolute right-24 top-8 hidden h-32 w-32 rounded-full bg-cyan-400/20 blur-3xl md:block" />
        <div className="absolute -left-16 bottom-8 hidden h-44 w-44 rounded-full bg-sky-500/30 blur-3xl lg:block" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="max-w-2xl space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200/90">
              Networked for the future
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl">
              Power every connection with{" "}
              <span className="gradient-text">Netwave Networks</span>
            </h1>
            <p className="text-lg text-slate-300 md:text-xl">
              End-to-end hardware, automation, and expertise that scale from
              intelligent edge to hyperscale core. We architect networks that
              accelerate innovation, keep threats at bay, and stay live when the
              world depends on your uptime.
            </p>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link
                className="group flex items-center gap-3 rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-slate-900 transition hover:bg-cyan-400 hover:shadow-[0_0_25px_rgba(6,182,212,0.45)]"
                href="#solutions"
              >
                Explore solutions
                <span className="relative inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-900 bg-white/80 text-slate-900 transition group-hover:translate-x-1">
                  →
                </span>
              </Link>
              <Link
                className="flex items-center gap-3 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:border-cyan-300 hover:text-cyan-200"
                href="#articles"
              >
                Read the latest insights
              </Link>
            </div>
          </div>
          <div className="flex w-full max-w-xs flex-col items-center gap-8 rounded-2xl border border-white/10 bg-slate-950/60 p-6 text-center shadow-lg shadow-cyan-500/20">
            <div className="scroll-indicator" />
            <p className="text-sm uppercase tracking-[0.40em] text-slate-400">
              Mission Metrics
            </p>
            <div className="grid w-full gap-6">
              {heroStats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={index + 1}
                  className="rounded-xl border border-white/5 bg-slate-900/60 p-4"
                >
                  <p className="text-3xl font-semibold text-cyan-300">
                    {stat.value}
                  </p>
                  <p className="text-xs uppercase tracking-widest text-slate-400">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section
        id="solutions"
        className="grid gap-12 lg:grid-cols-[1.1fr,0.9fr] lg:items-center"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="space-y-7"
        >
          <h2 className="text-3xl font-semibold text-white md:text-5xl">
            Architected for uptime, engineered for agility.
          </h2>
          <p className="text-base text-slate-300 md:text-lg">
            Whether you are spinning up a new data center fabric or securing the
            edge, Netwave unifies networking, automation, and observability into
            one cohesive experience. Our specialists orchestrate every layer so
            your teams stay focused on delivering value.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                custom={index + 1}
                className="glow rounded-2xl border border-cyan-500/20 bg-slate-900/60 p-6 shadow-lg"
              >
                <h3 className="text-lg font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-slate-300">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-cyan-500/10"
        >
          <div className="absolute inset-x-0 top-0 h-24 rounded-t-3xl bg-gradient-to-br from-cyan-500/30 via-sky-500/20 to-violet-500/10 blur-2xl" />
          <div className="relative space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/80">
                Live Telemetry
              </p>
              <span className="rounded-full border border-cyan-300/50 px-3 py-1 text-xs font-medium text-cyan-200">
                realtime
              </span>
            </div>
            <div className="grid gap-4 text-sm text-slate-300">
              <TelemetryBar label="East DC latency" value="3.8ms" percent={28} />
              <TelemetryBar
                label="Backbone utilization"
                value="62%"
                percent={62}
              />
              <TelemetryBar label="Threats mitigated" value="98%" percent={98} />
              <TelemetryBar label="Packet loss" value="0.02%" percent={2} />
            </div>
            <p className="text-xs text-slate-500">
              Netwave Spectra™ harmonizes flow logs, SNMP, and streaming gNMI to
              deliver proactive recommendations before incidents surface.
            </p>
          </div>
        </motion.div>
      </section>

      <section className="space-y-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold text-white md:text-5xl">
              Signature infrastructure portfolio
            </h2>
            <p className="max-w-2xl text-base text-slate-300 md:text-lg">
              Discover modular hardware built for the era of software-defined,
              AI-assisted networking. Each system ships hardened, monitored, and
              ready to plug into your automation pipeline.
            </p>
          </div>
          <Link
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-slate-300 transition hover:border-cyan-400 hover:text-cyan-200"
          >
            Request a tailored quote
            <span className="transition group-hover:translate-x-1">→</span>
          </Link>
        </motion.div>
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product, index) => (
            <motion.article
              key={product.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={index + 1}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-950/60 to-slate-900/40 shadow-xl transition hover:border-cyan-400/40"
            >
              <div className="absolute inset-0 bg-gradient-radial from-cyan-500/10 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              <div className="relative">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={600}
                  height={360}
                  className="h-56 w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="relative space-y-4 p-6">
                <h3 className="text-xl font-semibold text-white">
                  {product.name}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {product.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-widest text-cyan-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="articles" className="space-y-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold text-white md:text-5xl">
              Latest field intelligence
            </h2>
            <p className="max-w-2xl text-base text-slate-300 md:text-lg">
              Stay ahead with deep dives from our architects, featuring
              deployment frameworks, gear reviews, and network transformation
              playbooks.
            </p>
          </div>
          <Link
            href="#"
            className="inline-flex items-center gap-3 text-sm font-medium text-cyan-300 transition hover:text-cyan-200"
          >
            Browse knowledge base
            <span aria-hidden>↗</span>
          </Link>
        </motion.div>
        <div className="grid gap-8 md:grid-cols-2">
          {articles.map((article, index) => (
            <ArticleCard key={article.title} article={article} index={index} />
          ))}
        </div>
      </section>

      <motion.section
        id="contact"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
        className="relative overflow-hidden rounded-3xl border border-cyan-400/20 bg-slate-900/80 px-10 py-14 text-center shadow-2xl"
      >
        <div className="absolute left-20 top-0 hidden h-32 w-32 rounded-full bg-cyan-500/20 blur-3xl md:block" />
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full border border-cyan-400/30 opacity-70 blur-2xl" />
        <div className="relative space-y-6">
          <span className="rounded-full border border-white/10 px-4 py-1 text-xs uppercase tracking-[0.4em] text-cyan-200">
            Let&apos;s build resilience
          </span>
          <h2 className="text-3xl font-semibold text-white md:text-5xl">
            Ready to reimagine your network backbone?
          </h2>
          <p className="mx-auto max-w-2xl text-base text-slate-300 md:text-lg">
            Engage with Netwave to co-create a roadmap—from site survey and ROI
            modeling to full-stack deployment and handover. Our engineers are
            on standby.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 md:flex-row">
            <Link
              href="mailto:solutions@netwave.network"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-slate-900 transition hover:bg-slate-200"
            >
              Schedule a discovery call
            </Link>
            <Link
              href="#"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white transition hover:border-cyan-300 hover:text-cyan-200"
            >
              Download portfolio
            </Link>
          </div>
        </div>
      </motion.section>
    </main>
  );
}

type TelemetryBarProps = {
  label: string;
  value: string;
  percent: number;
};

function TelemetryBar({ label, value, percent }: TelemetryBarProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
        <span>{label}</span>
        <span className="text-cyan-200">{value}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full border border-white/10 bg-slate-800">
        <motion.span
          className="block h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-500 to-violet-500"
          initial={{ width: 0 }}
          whileInView={{ width: `${percent}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        />
      </div>
    </div>
  );
}

type Article = (typeof articles)[number];

function ArticleCard({ article, index }: { article: Article; index: number }) {
  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      custom={index + 1}
      className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-950/60 shadow-lg transition hover:border-cyan-400/40"
    >
      <div className="relative">
        <Image
          src={article.image}
          alt={article.title}
          width={1200}
          height={720}
          className="h-64 w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-6 top-6 rounded-full border border-white/20 bg-black/30 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white backdrop-blur">
          {article.readTime}
        </span>
      </div>
      <div className="space-y-4 p-6">
        <h3 className="text-xl font-semibold text-white">{article.title}</h3>
        <p className="text-sm leading-relaxed text-slate-300">
          {article.excerpt}
        </p>
        <Link
          href={article.url}
          className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 transition hover:gap-3 hover:text-cyan-200"
        >
          Continue reading
          <span aria-hidden>→</span>
        </Link>
      </div>
    </motion.article>
  );
}
