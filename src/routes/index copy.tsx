import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import phoneScene from "@/assets/phone_reach.webp.asset.json";
import testimonialBg from "@/assets/testimonial_scene.webp.asset.json";
import MYImage from "../assets/Images/my-5.png"
import workWithMe from "../assets/Images/work-with-me.png";
import vrWoman from "@/assets/vr_woman.webp.asset.json";
import Certificate2 from "../assets/Images/Certificate2.jpg";
import uxArchitectureImage from "../assets/Images/AI Design Tools.jpg";
import productSaasImage from "../assets/Images/PRODUCT & SAAS UI DESIGN.png";
import visualGraphicImage from "../assets/Images/Visual-Graphic Design.jpg";
import type { ReactNode } from "react";
import { ArrowUpRight, Network, Palette, PanelsTopLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";

export const Route = createFileRoute("/index copy")({
  head: () => ({
    meta: [
      { title: "Thomas Sathish — Strategic Branding & AI Design" },
      { name: "description", content: "Helping young and scaling businesses build strong design with strategic branding and AI." },
      { property: "og:title", content: "Thomas Sathish — Strategic Branding & AI Design" },
      { property: "og:description", content: "Helping young and scaling businesses build strong design." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const wrap = "mx-auto w-full max-w-[1194px] px-6";
const h2 = "font-heading text-[34px] leading-[1.22] font-normal text-heading md:text-[44px]";
const h3 = "font-heading text-[28px] leading-[1.25] font-medium text-foreground";
const h8 = "font-heading text-[30px] leading-[1.25]  font-medium tracking-[0.20em] text-foreground";
const h9 = "font-heading text-[100px] leading-[1.25] font-semibold tracking-[0.02em] text-foreground";
const h10 = "font-heading text-[200px] leading-[1.25] font-bold tracking-[0.02em] text-foreground";

function Label({ children }: { children: string }) {
  return (
    <p className="font-body text-[16px] uppercase tracking-tight text-label">
      <span className="opacity-60">// </span>
      {children}
    </p>
  );
}

function PillButton({ children, className = "", to }: { children: string; className?: string; to?: "/case-studies" }) {
  const classes = `inline-flex h-[45px] items-center gap-2 rounded-full bg-surface px-5 text-[12px] uppercase text-foreground shadow-[var(--shadow-glow)] ${className}`;
  const content = (
    <>
      <span className="size-2 rounded-full bg-label" />
      {children}
    </>
  );

  return to
    ? <Link to={to} className={classes}>{content}</Link>
    : <a href="#newsletter" className={classes}>{content}</a>;
}

function Index() {
  return (
    <div>
      <main className="overflow-x-clip bg-surface">
        <Hero />
        <MarqueeTrack />
        <Services />
        <MotionShowcase />
        <Features />
        <WhyUs />
        <Testimonial />
        <Newsletter />
      </main>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[560px] bg-[image:var(--gradient-hero)] [mask-image:linear-gradient(180deg,black_20%,transparent)]" />
      <div aria-hidden="true" className="hero-dot-field pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute top-[150px] left-1/2 size-[420px] -translate-x-1/2 rounded-full bg-brand/20 blur-[90px]" />
      <SiteHeader />
      <div className="hero-reveal hero-delay-1 hero-portrait-stage relative mx-auto mt-[48px] flex max-w-[520px] justify-center">
        <img src={MYImage} alt="Portrait of Thomas Sathish" fetchPriority="high" width={500} height={410} className="hero-portrait-float w-[340px] md:w-[500px] [mask-image:radial-gradient(ellipse_48%_60%_at_50%_45%,black_60%,transparent)]" />
      </div>
      <div className="relative -mt-[40px] px-6 text-center">
        <h1 className="hero-reveal hero-delay-2 font-display text-[36px] uppercase leading-none tracking-[0.12em] text-brand-soft drop-shadow-[0_6px_10px_oklch(0.6_0.2_285/0.6)] md:text-[34px]">UI/UX & Product Designer</h1>
        {/* <p className="hero-reveal hero-delay-3 mt-[34px] font-display text-[14px] tracking-[0.02em] text-foreground md:text-[21px]">Bridging business goals with user needs.</p> */}
        <p className="hero-reveal hero-delay-3 mt-[34px] font-display text-[14px] tracking-[0.02em] text-foreground md:text-[18px] md:mx-[250px]">5+ years of experience in UX/UI design, SaaS platforms, eCommerce, web design, design systems, and front-end development.</p>
      </div>
      <div className="hero-reveal hero-delay-4 relative mt-[132px] text-center mb-[45px]">
        <span className="inline-flex h-[32px] items-center gap-3 rounded-full border border-foreground/20 bg-foreground/5 px-3 text-[12px] uppercase">
          <span className="size-2.5 rounded-full bg-foreground/80" />
          Trusted by fast-growing companies <span className="text-muted-foreground">worldwide</span>
        </span>
        {/* <img src={logos.url} alt="Starbucks, Webflow, Grab, Gojek, FedEx, Kakao and Slack logos" loading="lazy" className="mx-auto mt-[28px] w-full max-w-[1160px]" /> */}
      </div>
    </section>
  );
}

const services = [
  { title: ["Product Designer & UI/UX Designer"], body: "Build your brand on a strong, thoughtful foundation. Develop a clear strategy that shapes your visuals and guides smart, long term business decisions." },
  { title: ["Visual Graphic Designer"], body: "Build your brand on a strong, thoughtful foundation. Develop a clear strategy that shapes your visuals and guides smart, long term business decisions." },
];

function Services() {
  return (
    <section id="services" className={`${wrap} grid gap-10 pt-[120px] md:grid-cols-2 md:gap-[130px]`}>
      <div>
        <Label>Who I Am</Label>
        <h2><span className={`${h10} text-foreground`}>5</span><span className={`${h9} text-foreground px-2`}>Years</span>
        <br/><span className={`${h8}`}>of Experience</span></h2>
        <PillButton className="mt-[48px] w-[140px]">View Resume</PillButton>
      </div>
      <div className="overflow-hidden rounded-[8px] border border-border">
        {services.map((s, i) => (
          <div key={i} className={`px-[47px] pt-[46px] pb-[38px] ${i ? "bg-[image:var(--glass)] pb-[70px]" : ""}`}>
            <h3 className="font-heading text-[24px] leading-[1.25] text-foreground">{s.title[0]}<br />{s.title[1]}</h3>
            <p className="mt-[30px] text-[16px] font-light leading-[1.45] text-muted-foreground">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const motionStories = [
  {
    label: "01 / UX ARCHITECTURE",
    nav: "UX Architecture",
    title: "UX Architecture",
    description: "Structuring complex digital products with clear logic, flows, and hierarchy.",
    image: uxArchitectureImage,
    to: "/ux-architecture" as const,
  },
  {
    label: "02 / PRODUCT & SAAS UI DESIGN",
    nav: "Product & SaaS UI Design",
    title: "Product & SaaS UI Design",
    description: "Creating intuitive, conversion-focused SaaS interfaces with clear workflows, scalable UI systems, and seamless end-to-end experiences.",
    image: productSaasImage,
    to: "/product-and-saas-ui-design" as const,
  },
  {
    label: "03 / VISUAL GRAPHIC DESIGN",
    nav: "Visual Graphic Design",
    title: "Visual Graphic Design",
    description: "Creating intentional brand visuals, posters, campaigns, and marketing assets that communicate clearly and stay consistent.",
    image: visualGraphicImage,
    to: "/visual-graphic-design" as const,
  },
];

function MotionShowcase() {
  const [activeStep, setActiveStep] = useState(0);
  const showcaseRef = useRef<HTMLElement | null>(null);
  const stepRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const showcase = showcaseRef.current;
    const cards = stepRefs.current.filter((card): card is HTMLElement => card !== null);
    if (!showcase) return;

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("motion-showcase-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );

    cards.forEach((card) => revealObserver.observe(card));

    let frame = 0;
    const updateActiveStep = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const viewportHeight = window.innerHeight;
        const sectionTop = showcase.getBoundingClientRect().top;
        const scaleStart = viewportHeight * 1.3;
        const scaleEnd = viewportHeight * 0.25;
        const scaleProgress = Math.min(
          1,
          Math.max(0, (scaleStart - sectionTop) / (scaleStart - scaleEnd)),
        );
        showcase.style.setProperty(
          "--motion-showcase-scale",
          (0.88 + scaleProgress * 0.12).toFixed(4),
        );

        const focusY = window.innerHeight * 0.42;
        let closestStep = 0;
        let closestDistance = Number.POSITIVE_INFINITY;

        cards.forEach((card, index) => {
          const bounds = card.getBoundingClientRect();
          const distance = focusY < bounds.top
            ? bounds.top - focusY
            : focusY > bounds.bottom
              ? focusY - bounds.bottom
              : 0;

          if (distance < closestDistance) {
            closestDistance = distance;
            closestStep = index;
          }
        });

        setActiveStep(closestStep);
      });
    };

    updateActiveStep();
    window.addEventListener("scroll", updateActiveStep, { passive: true });
    window.addEventListener("resize", updateActiveStep);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveStep);
      window.removeEventListener("resize", updateActiveStep);
      revealObserver.disconnect();
    };
  }, []);

  return (
    <section ref={showcaseRef} id="motion-showcase" className="motion-showcase relative mt-[120px] bg-[#f5f5f0] py-[100px] text-[#17171a] md:py-[140px]">
      <div className={`${wrap} relative`}>
        <div className="grid gap-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] md:gap-[2vw]">
          <p className="max-w-[36ch] font-body text-[19px] leading-[1.5] text-[#34343a] md:max-w-[24ch] md:text-[22px]">
           // What I Do Best
          </p>
          <h2 className="max-w-[850px] font-heading text-[32px] leading-[1.08] font-normal tracking-[-0.04em] ">
           I specialize in end-to-end UI/UX and product designer and I focus on building structured, scalable digital experiences that solve real business and user problems.
          </h2>
        </div>

        <div className="mt-[90px] grid gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] md:gap-[2vw]">
          <nav aria-label="Design approach" className="hidden self-start md:sticky md:top-[40svh] md:grid md:gap-[1.2vw]">
            {motionStories.map((story, index) => (
              <a
                key={story.nav}
                href={`#motion-step-${index + 1}`}
                aria-current={activeStep === index ? "step" : undefined}
                className={`motion-showcase-nav-item ${activeStep === index ? "motion-showcase-nav-active" : ""}`}
              >
                {story.nav}
              </a>
            ))}
          </nav>

          <div className="space-y-[72px] md:space-y-[120px]">
            {motionStories.map((story, index) => (
              <article
                key={story.label}
                id={`motion-step-${index + 1}`}
                ref={(element) => { stepRefs.current[index] = element; }}
                className={`motion-showcase-card scroll-mt-24 ${activeStep === index ? "motion-showcase-current" : ""}`}
              >
                <p className="font-display text-[9px] uppercase tracking-[0.14em] text-[#777781]">{story.label}</p>
                <h3 className="mt-4 font-heading text-[26px] leading-[1.2] font-normal tracking-[-0.025em] md:text-[34px]">{story.title}</h3>
                <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.65] text-[#686871] md:text-[17px]">{story.description}</p>
                <Link
                  to={story.to}
                  aria-label={`View ${story.title} work`}
                  className="mt-4 inline-flex items-center gap-2 font-display text-[10px] uppercase tracking-[0.1em] text-[#34343a] transition-colors hover:text-brand"
                >
                  Explore work <ArrowUpRight className="size-4" />
                </Link>

                <div className="motion-preview mt-8">
                  <img src={story.image} alt={`${story.title} project preview`} loading="lazy" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, description, className = "", to }: { icon: ReactNode; title: [string, string]; description: string; className?: string; to?: "/visual-graphic-design" | "/ux-architecture" | "/product-and-saas-ui-design" }) {
  const card = (
    <article className={`group relative flex h-[278px] flex-col justify-between overflow-hidden rounded-[10px] border border-foreground/12 bg-[image:var(--glass)] bg-surface/80 p-[28px] shadow-[var(--shadow-glow)] backdrop-blur-md transition-all duration-500 hover:border-brand/50 hover:bg-[linear-gradient(145deg,oklch(0.3_0.08_250),oklch(0.16_0.03_250))] md:h-[352px] ${className}`}>
      <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ backgroundImage: "radial-gradient(circle at 85% 15%, oklch(0.55 0.2 285 / 0.22), transparent 28%), radial-gradient(circle at 20% 110%, oklch(0.58 0.14 230 / 0.28), transparent 38%)" }} />
      <div className="relative">
        <div className="mb-[28px] grid size-[54px] place-items-center text-brand transition-all duration-500 group-hover:text-brand-soft">
          {icon}
        </div>
        <h3 className="font-heading text-[22px] leading-[1.25] font-medium text-foreground transition-colors duration-500 group-hover:text-brand-soft">
          {title[0]}<br />{title[1]}
        </h3>
        <p className="mt-[18px] max-w-[270px] text-[15px] font-light leading-[1.55] text-muted-foreground transition-colors duration-500 group-hover:text-foreground/80">
          {description}
        </p>
      </div>
      {to ? (
        <span className="relative flex items-center justify-end gap-4 font-display text-[10px] uppercase tracking-[0.1em] text-foreground">
          Learn more
          <span className="grid size-[30px] place-items-center rounded-[3px] bg-foreground text-ink transition-all duration-500 group-hover:bg-brand-soft group-hover:text-ink">
            <ArrowUpRight className="size-[16px]" strokeWidth={1.8} />
          </span>
        </span>
      ) : (
        <a href="#newsletter" className="relative flex items-center justify-end gap-4 font-display text-[10px] uppercase tracking-[0.1em] text-foreground">
          Learn more
          <span className="grid size-[30px] place-items-center rounded-[3px] bg-foreground text-ink transition-all duration-500 group-hover:bg-brand-soft group-hover:text-ink">
            <ArrowUpRight className="size-[16px]" strokeWidth={1.8} />
          </span>
        </a>
      )}
    </article>
  );

  return to ? <Link to={to} className="block cursor-pointer">{card}</Link> : card;
}

function Features() {
  return (
    <section className="relative pt-[100px]">
      <div className={`${wrap} flex flex-col justify-between gap-6 md:flex-row md:items-end`}>
        <div>
          <Label>What I Do Best</Label>
          <h2 className={`${h3} mt-[22px]`}>I specialize in end-to-end UI/UX and product designer and I focus on building structured, scalable digital experiences that solve real business and user problems.</h2>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-[300px] h-[500px] bg-[radial-gradient(ellipse_60%_30%_at_40%_50%,oklch(0.4_0.08_285/0.5),transparent)] blur-2xl" />
      <div className={`${wrap} relative mt-[100px] grid items-end gap-[30px] md:grid-cols-[316px_360px_316px] md:justify-between`}>
        <FeatureCard
          icon={<Network className="size-[48px]" strokeWidth={1.2} />}
          title={["UX", "Architecture"]}
          description="Structuring complex digital products with clear logic, flows, and hierarchy."
          className="md:h-[278px]"
          to="/ux-architecture"
        />
        <FeatureCard
          icon={<PanelsTopLeft className="size-[48px]" strokeWidth={1.2} />}
          title={["Product &", "SaaS UI Design"]}
          description="Creating intuitive, conversion-focused SaaS interfaces with clear workflows, scalable UI systems, and seamless end-to-end experiences."
          className="md:h-[450px]"
          to="/product-and-saas-ui-design"
        />
        <div className="flex flex-col gap-[52px]">
          <FeatureCard
            icon={<Palette className="size-[48px]" strokeWidth={1.2} />}
            title={["Visual", "Graphic Design"]}
            description="Creating intentional brand visuals, posters, campaigns, and marketing assets that communicate clearly and stay consistent."
            className="md:h-[352px]"
            to="/visual-graphic-design"
          />
          <PillButton to="/case-studies" className="w-full">View Case Studies</PillButton>
        </div>
      </div>
    </section>
  );
}

function Step({ n, title, body, className = "" }: { n: string; title: string; body: string; className?: string }) {
  return (
    <div className={`relative max-w-[290px] ${className}`}>
      <span className="mb-[12px] block font-heading text-[18px] font-light tracking-[0.18em] text-brand-soft">{n}</span>
      <h3 className="font-heading text-[24px] leading-[1.25] font-light text-foreground">{title}</h3>
      <p className="mt-[16px] text-[14px] font-light leading-[1.65] tracking-tight text-muted-foreground">{body}</p>
    </div>
  );
}

function WhyUs() {
  return (
    <section className="relative mt-[150px] overflow-hidden">
      <div className={wrap}>
        <Label>WHY WORK WITH ME</Label>
        <h2 className={`${h3} mt-[22px]`}>I work at the intersection of UX strategy, product thinking, and execution - focusing on clarity, scalability, and real business outcomes.</h2>
      </div>
      <div className="relative mt-[40px] grid gap-10 px-6 md:mx-auto md:block md:h-[650px] md:max-w-[1194px] md:px-0">
        <Step
          n="01"
          title="Business-Focused Thinking"
          body="Every design decision aligns user needs with business goals and growth metrics."
          className="md:absolute md:top-[90px] md:left-0"
        />
        <Step
          n="02"
          title="UX Architecture"
          body="I don't just design screens — I design structured systems that scale with your product."
          className="md:absolute md:top-[90px] md:right-0"
        />
        <img src={workWithMe} alt="Thomas Sathish working with a client" loading="lazy" width={662} height={547} className="mx-auto w-full max-w-[520px] md:absolute bottom-0 md:left-1/2 md:w-[630px] md:-translate-x-1/2" />
        <Step
          n="03"
          title="Developer-Friendly Delivery"
          body="Clear documentation, clean components, and smooth handoff for faster development."
          className="md:absolute md:bottom-[70px] md:left-0"
        />
        <Step
          n="04"
          title="Scalable Design Approach"
          body="Every product designed with future growth in mind."
          className="md:absolute md:bottom-[70px] md:right-0"
        />
      </div>
    </section>
  );
}

const reviews = [
  { name: "David Markham", role: "Director, Vanguard Logistics", quote: "The tailored AI features perfectly align with our primary business goals, driving remarkable efficiency and providing the high-level insights we needed to dominate our current market." },
  { name: "Sara Lindqvist", role: "Founder, Northwind Studio", quote: "Our brand finally feels consistent everywhere. The strategy work clarified every decision we made after launch." },
  { name: "Marcus Chen", role: "COO, Helio Labs", quote: "Automation and design worked together from day one, and our team shipped faster than ever before." },
  { name: "Priya Raman", role: "CMO, Orbit Finance", quote: "A thoughtful, data-driven partner. The new visual system lifted engagement across all our channels." },
];

function Testimonial() {
  const [i, setI] = useState(0);
  const r = reviews[i] ?? reviews[0]!;
  return (
    <section className="relative h-[746px] overflow-hidden bg-[image:var(--gradient-testimonial)] text-ink">
      <img src={Certificate2} alt="Portrait of a client in a tailored suit" loading="lazy" width={900} height={900} className="absolute inset-0 justify-center align-center" />
      <span className="absolute top-[105px] left-[182px] hidden h-[36px] items-center rounded-full border border-ink/15 px-[31px] text-[13px] uppercase md:inline-flex">Driving real-world results with custom AI</span>
      <blockquote className="absolute top-[40px] right-6 left-6 md:top-[95px] md:right-[60px] md:left-auto md:w-[455px]">
        <span className="font-heading text-[48px] leading-none font-bold">”</span>
        <p className="font-heading text-[16px] leading-[1.5] font-light md:text-[20px]">{r.quote}</p>
      </blockquote>
      <div className="absolute bottom-[40px] left-6 md:top-[625px] md:left-[146px]">
        <p className="font-heading text-[24px] font-medium md:text-[34px]">{r.name}</p>
        <p className="mt-2 text-[11px]">{r.role}</p>
        <span className="mt-[14px] block h-[2px] w-[98px] bg-ink" />
      </div>
      <div className="absolute right-6 bottom-[40px] flex items-center gap-10 md:top-[620px] md:right-[78px]">
        <button aria-label="Previous review" onClick={() => setI((i + 3) % 4)} className="text-[40px] leading-none">‹</button>
        <p className="font-heading text-[56px] leading-none font-light">0{i + 1}<span className="ml-2 text-[16px]">/ 04</span></p>
        <button aria-label="Next review" onClick={() => setI((i + 1) % 4)} className="text-[40px] leading-none opacity-60">›</button>
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section id="newsletter" className="relative mt-[100px] pt-[100px]">
      <div className="absolute top-0 left-1/2 aspect-square w-[calc(100vw_-_64px)] max-w-[1400px] -translate-x-1/2 rounded-full shadow-[0_-6px_30px_oklch(0.6_0.2_290/0.9),inset_0_10px_40px_oklch(0.55_0.2_290/0.5)]" />
      <div className="relative px-6 text-center">
        <p className="font-body text-[14px] uppercase tracking-tight text-label">I'm excited to hear from you!</p>
        <h2 className="mt-[18px] font-heading text-[30px] leading-[1.35] text-heading md:text-[36px]">Let’s work together on your <br/>next project</h2>
        <div className="mx-auto mt-[34px] flex h-[42px] max-w-[422px] items-center rounded-full border border-foreground/40 bg-foreground/5 p-[3px]">
          <span className="min-w-0 flex-1 truncate px-5 text-left text-[10px] text-muted-foreground sm:text-lg">thomassathishuiux@gmail.com</span>
          <a href="mailto:thomassathishuiux@gmail.com" className="inline-flex h-full shrink-0 items-center rounded-full bg-[image:var(--gradient-cta)] px-[26px] text-[12px] font-medium uppercase text-foreground">Email</a>
        </div>
      </div>
      <footer className={`${wrap} relative mt-[82px] flex flex-col justify-between gap-3 border-t border-border py-[24px] text-[13px] md:flex-row`}>
        <p>Copyright © {new Date().getFullYear()} . All Rights Reserved | Designed by <a href="#home" className="underline">Thomas Sathish</a></p>
        <p className="flex gap-3"><a href="#home">Privacy &amp; Policy</a><a href="#home">Terms &amp; Condition</a></p>
      </footer>
    </section>
  );
}

function MarqueeTrack() {
  const services = [
    ["◆", "Corporate Design"],
    ["✦", "Clean Layout"],
    ["♟", "Professional UI"],
    ["▦", "Responsive Design"],
    ["◢", "Fast Performance"],
    ["ϟ", "Business Website"],
  ];
  const extra = [
    ["◆", "Component Based"],
    ["⚒", "Utility Classes"],
    ["●", "Reusable Styles"],
    ["■", "Smooth Transitions"],
    ["⊙", "Retina Ready"],
    ["◐", "Dark Mode"],
  ];

  const renderTrack = (items: string[][]) => (
    <>
      {[0, 1].map((copy) => (
        <div key={copy} className="flex shrink-0 gap-[16px] pr-[16px]" aria-hidden={copy === 1}>
          {items.map(([icon, label]) => (
            <div key={`${copy}-${label}`} className="flex h-[48px] min-w-[230px] items-center gap-4 rounded-[10px] border border-foreground/10 bg-[image:var(--glass)] px-6 font-heading text-[18px] shadow-[var(--shadow-glow)]">
              <span className="text-[20px] text-foreground">{icon}</span>
              <span className="whitespace-nowrap">{label}</span>
            </div>
          ))}
        </div>
      ))}
    </>
  );

  return (
    <section aria-label="Design and development capabilities" className="marquee-fade relative -mt-[18px] space-y-[20px] overflow-hidden py-[18px]">
      <div className="marquee-track marquee-scroll-left">
        {renderTrack(services)}
      </div>
      <div className="marquee-track marquee-scroll-right">
        {renderTrack(extra)}
      </div>
    </section>
  );
}
