import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import phoneScene from "@/assets/phone_reach.webp.asset.json";
import MYImage from "../assets/Images/my-5.png"
import workWithMe from "../assets/Images/work-with-me.png";
import vrWoman from "@/assets/vr_woman.webp.asset.json";
import designBrandingCertificate from "../assets/Images/Certificate/Design-branding-guidlines.png";
import designLeadershipCertificate from "../assets/Images/Certificate/Design-leadership-masterClass.png";
import resumePdf from "../assets/Images/Thomas_Sathish_Designer.pdf?url";
import uxArchitectureImage from "../assets/Images/AI Design Tools.jpg";
import productSaasImage from "../assets/Images/PRODUCT & SAAS UI DESIGN.png";
import visualGraphicImage from "../assets/Images/Visual-Graphic Design.jpg";
import realEstateImage from "../assets/Images/3d-images/real-estate.png";
import fanImage from "../assets/Images/3d-images/Fan.png";
import lakeVistaIcon1 from "../assets/Images/3d-images/img-icon1.png";
import lakeVistaIcon2 from "../assets/Images/3d-images/img-icon2.png";
import lakeVistaBackdrop from "../assets/Images/3d-images/img-backdrop1.svg";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CodeXml,
  Layers,
  PanelsTopLeft,
  Sparkles,
  UsersRound,
  Workflow,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { NewsletterFooter } from "@/components/NewsletterFooter";

export const Route = createFileRoute("/")({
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

const wrap = "mx-auto w-full max-w-[1194px] px-2";
const h2 = "font-heading text-[34px] leading-[1.22] font-normal text-heading md:text-[44px]";
const h3 = "font-heading text-[28px] leading-[1.25] font-medium text-foreground";
const h8 = "font-heading text-[30px] leading-[1.25]  font-medium tracking-[0.20em] text-foreground";
const h9 = "font-heading text-[68px] leading-[1.25] font-semibold tracking-[0.02em] text-foreground md:text-[100px]";
const h10 = "font-heading text-[110px] leading-[1.25] font-bold tracking-[0.02em] text-foreground md:text-[200px]";

function Label({ children }: { children: string }) {
  return (
    <p className="font-body text-[16px] uppercase tracking-tight text-label">
      <span className="opacity-60">// </span>
      {children}
    </p>
  );
}

function Index() {
  return (
    <div>
      <main className="overflow-x-clip bg-[oklch(0.13_0.006_25)]">
        <Hero />
        <MarqueeTrack />
        <Services />
        <MotionShowcase />
        <LakeVistaShowcase />
        <CromptonFanShowcase />
        <Capabilities />
        <WhyUs />
        <Testimonial />
        <NewsletterFooter />
      </main>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="hero-editorial relative isolate overflow-hidden">
      <SiteHeader activePage="home" />

      <div className="hero-editorial-stage">
        <p className="hero-editorial-wordmark" aria-hidden="true">PORTFOLIO</p>
        <div className="hero-editorial-portrait">
          <img
            src={MYImage}
            alt="Portrait of Thomas Sathish"
            fetchPriority="high"
            className="hero-editorial-portrait-image"
          />
        </div>

        <div className="hero-editorial-intro">
          <p className="hero-editorial-script">Hello, I&apos;m</p>
          <h1>Thomas<br />Sathish</h1>
          <p className="hero-editorial-role">UI/UX &amp; Product Designer</p>
          <p className="hero-editorial-bio">
            5+ years of experience designing and building thoughtful digital experiences across SaaS, eCommerce, and the web.
          </p>
          <p className="hero-editorial-availability">
            <span aria-hidden="true" />
            Available worldwide
          </p>
        </div>

        <div className="hero-editorial-caption">
          <span className="hero-editorial-caption-mark" aria-hidden="true">
            <Sparkles />
          </span>
          <p>Turning ideas into clear, intuitive digital experiences.</p>
        </div>

        <aside className="hero-editorial-stats" aria-label="Experience and focus">
          <div>
            <strong className="text-[12px]">01 UX Strategy</strong>
            <span>Product Strategy & Architecture</span>
          </div>
          <div>
            <strong className="text-[12px]">02 Visual Graphic Design</strong>
            <span>UI & Scalable Design Systems</span>
          </div>
          <div>
            <strong className="text-[12px]">03 AI-Assisted Design</strong>
            <span>Rapid Exploration & Prototyping</span>
          </div>
        </aside>
      </div>
    </section>
  );
}

const services = [
  { title: ["Product Designer & UI/UX Designer"], body: "Build your brand on a strong, thoughtful foundation. Develop a clear strategy that shapes your visuals and guides smart, long term business decisions." },
  { title: ["Visual Graphic Designer"], body: "Create a powerful visual identity that brings your brand to life. Craft meaningful designs, build a consistent visual language, and communicate your brand's story through impactful creativity." },
];

function Services() {
  return (
    <section id="services" className={`${wrap} grid gap-10 pt-[120px] md:grid-cols-2 md:gap-[130px]`}>
      <div>
        <p className="font-body text-[16px] uppercase tracking-tight text-[oklch(0.62_0.23_25)]"><span className="opacity-60">// </span>Who I Am</p>
        <h2><span className={`${h10} text-foreground`}>5</span><span className={`${h9} text-foreground px-2`}>Years</span>
          <br /><span className={`${h8}`}>of Experience</span></h2>
        <a href={resumePdf} target="_blank" rel="noopener noreferrer" className="hero-editorial-cta mt-[48px]">
          View Resume <ArrowUpRight className="size-4" />
        </a>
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
           // Case Studies
          </p>
          <h2 className="max-w-[850px] font-heading text-[32px] leading-[1.08] font-normal tracking-[-0.04em]">
            I specialize in end-to-end <span className="text-[oklch(0.62_0.23_25)]">UI/UX</span> and <span className="text-[oklch(0.62_0.23_25)]"> product design</span>, building scalable digital experiences that solve <span className="text-[oklch(0.62_0.23_25)]">real user </span><span className="text-[oklch(0.62_0.23_25)]"> </span> and <span className="text-[oklch(0.62_0.23_25)]">business problems</span>.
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
                  className="mt-4 inline-flex items-center gap-2 font-display text-[10px] uppercase tracking-[0.1em] text-[#34343a] transition-colors hover:text-[oklch(0.62_0.23_25)] focus-visible:text-[oklch(0.62_0.23_25)]"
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

const capabilities = [
  {
    icon: PanelsTopLeft,
    title: "PRODUCT DESIGN",
    description: "Designing digital products from structure and flows to polished interfaces.",
  },
  {
    icon: Workflow,
    title: "UX / UI",
    description: "Creating intuitive, scalable and conversion-focused experiences.",
  },
  {
    icon: Layers,
    title: "DESIGN SYSTEMS",
    description: "Building consistent visual languages that scale across products.",
  },
  {
    icon: CodeXml,
    title: "DESIGN → DEVELOPMENT",
    description: "Bridging the gap between design and implementation.",
  },
  {
    icon: Sparkles,
    title: "AI-ASSISTED DESIGN",
    description: "Using AI to accelerate ideation, exploration, prototyping and development.",
  },
  {
    icon: UsersRound,
    title: "CREATIVE LEADERSHIP",
    description: "Leading designers, mentoring teams and establishing stronger design workflows.",
  },
];

function Capabilities() {
  return (
    <section aria-labelledby="design-capabilities-heading" className="relative overflow-hidden bg-[oklch(0.13_0.006_25)] pt-[80px]">
      <div className={`${wrap} relative z-10`}>
        <p className="font-body text-[16px] uppercase tracking-tight text-[oklch(0.62_0.23_25)]"><span className="opacity-60">// </span>What I Do Best</p>
        <h2 id="design-capabilities-heading" className="mt-[20px] max-w-[850px] font-heading text-[28px] leading-[1.2] font-medium text-[oklch(0.97_0.01_20)] md:text-[36px]">
          Design from product strategy through implementation.
        </h2>

        <div className="mt-[32px] grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map(({ icon: Icon, title, description }, index) => (
            <article
              key={title}
              className={`min-h-[170px] p-5 sm:p-6 ${index % 2 === 0 ? "bg-white/[0]" : "bg-white/[0.02]"
                }`}
            >
              <Icon aria-hidden="true" className="size-[26px] text-[oklch(0.62_0.23_25)]" strokeWidth={1.6} />
              <h3 className="mt-4 font-heading text-[16px] font-medium text-[oklch(0.97_0.01_20)]">{title}</h3>
              <p className="mt-2 max-w-[38ch] text-[13px] leading-[1.55] text-[oklch(0.76_0.01_20)]">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function LakeVistaShowcase() {
  return (
    <section className="relative overflow-hidden bg-[oklch(0.13_0.006_25)] py-[70px] text-[oklch(0.97_0.01_20)] md:py-[92px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <img src={lakeVistaBackdrop} alt="" className="absolute bottom-0 left-0 h-[78%] w-[522px] max-w-[42%] object-contain object-bottom-left" />
      </div>
      <div className={`${wrap} relative z-10`}>
        <div className="grid items-start gap-10 md:grid-cols-[250px_minmax(0,1fr)] md:gap-[44px]">
          <div className="pt-[8px]">

            <p className="text-[10px] uppercase tracking-[0.14em] text-[#c55a72]">
              // Featured Website Project
            </p>
            <div className="mt-5 h-px w-[44px] bg-[#c55a72]" />
            <h3 className="mt-5 font-heading text-[44px] leading-none font-medium tracking-[-0.05em] text-[oklch(0.97_0.01_20)]">
              Lake<span className="text-[oklch(0.62_0.23_25)]">Vista</span>
            </h3>
            <p className="mt-5 pb-[30px] max-w-[31ch] text-[13px] leading-[1.65] text-[oklch(0.76_0.01_20)]">
              A premium real-estate website that turns a residence into a clear, aspirational, and memorable digital experience.
            </p>

            <div className="relative mt-8 pl-10">

              <div className="absolute bottom-[0px] left-0 origin-bottom-left -rotate-90 text-[16px] leading-none text-center text-[oklch(0.78_0.01_20)] bg-[#ffffff] px-[0px] py-[13px] w-full">
                Optimal Success
              </div>
              <div className="mt-10">
                <strong className="block font-heading text-[31px] leading-none font-medium">90%</strong>
                <p className="mt-1 text-[9px] leading-[1.35] text-[oklch(0.78_0.01_20)]">
                  Positioning
                </p>
              </div>
              <div className="mt-10">
                <strong className="block font-heading text-[31px] leading-none font-medium">80%</strong>
                <p className="mt-1 text-[9px] leading-[1.35] text-[oklch(0.78_0.01_20)]">
                  Engagement in visual exploration
                </p>
              </div>
              <div className="mt-10">
                <strong className="block font-heading text-[31px] leading-none font-medium">100%</strong>
                <p className="mt-1 text-[9px] leading-[1.35] text-[oklch(0.78_0.01_20)]">
                  Tailored solutions with cinematic storytelling
                </p>
              </div>
            </div>
          </div>

          <div className="min-w-0">
            <h2 className="mb-6 max-w-[660px] font-heading text-[20px] leading-[1.35] font-medium tracking-[-0.02em] md:text-[24px]">
              A residence above the ordinary — designed around water, gardens, sky, and the feeling of coming home.
            </h2>
            <a
              href="https://thomassathish-ux.github.io/Real-Estate/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open the Lake Vista real-estate project"
              className="relative overflow-hidden rounded-[7px] bg-black/20 shadow-[0_14px_36px_rgba(0,0,0,0.35)]"
            >
              <div className="relative w-full">
                <img
                  src={lakeVistaIcon2}
                  alt=""
                  className="absolute -top-[5px] -right-[5px] w-[82px] object-contain"
                />
                <img
                  src={realEstateImage}
                  alt="Lake Vista residential experience"
                  loading="lazy"
                  className="aspect-[16/8.9] w-full object-cover"
                />
                <img
                  src={lakeVistaIcon1}
                  alt=""
                  className="absolute -left-[5px] -bottom-[5px] w-[82px] object-contain z-1"
                />
              </div>
            </a>

            <div className="mt-5 grid gap-4 border-t border-white/12 pt-5 md:grid-cols-[minmax(0,1fr)_150px] md:items-center">
              <p className="max-w-[76ch] text-[12px] leading-[1.65] text-[oklch(0.76_0.01_20)] md:text-[13px]">
                LakeVista presents the property through a calm, editorial visual language. The experience highlights waterfront views, curated amenities, and private residence details while guiding visitors toward a personal appointment.
              </p>
              <a
                href="https://thomassathish-ux.github.io/Real-Estate/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 border-b border-[oklch(0.62_0.23_25)] pb-1 font-heading text-[11px] font-medium text-[oklch(0.97_0.01_20)] transition-colors hover:text-[oklch(0.62_0.23_25)]"
              >
                View Live Website <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CromptonFanShowcase() {
  const projectUrl = "https://thomassathish-ux.github.io/Fan/";

  return (
    <section className="relative overflow-hidden bg-[oklch(0.13_0.006_25)] py-[70px] text-[oklch(0.97_0.01_20)] md:py-[92px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={lakeVistaBackdrop}
          alt=""
          className="absolute bottom-0 right-0 h-[78%] w-[522px] max-w-[42%] rotate-180 object-contain object-bottom-left"
        />
      </div>
      <div className={`${wrap} relative z-10`}>
        <div className="grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_250px] md:gap-[44px]">
          <div className="order-2 pt-[8px]">
            <p className="text-[10px] uppercase tracking-[0.14em] text-[#c7a86a]">
              // Featured Website Project
            </p>
            <div className="mt-5 h-px w-[44px] bg-[#c7a86a]" />
            <h3 className="mt-5 font-heading text-[34px] leading-[1.08] font-medium tracking-[-0.04em] text-[oklch(0.97_0.01_20)]">
              Crompton <span className="text-[#c7a86a]">SilentPro</span>
            </h3>
            <p className="mt-5 max-w-[31ch] pb-[30px] text-[13px] leading-[1.65] text-[oklch(0.76_0.01_20)]">
              A cinematic product experience presenting quiet airflow, smart comfort, and thoughtful design for everyday living.
            </p>

            <div className="mt-8 grid grid-cols-[34px_minmax(0,1fr)] items-stretch gap-x-5">
                <div className="rotate-180 text-[11px] text-center leading-none text-[oklch(0.78_0.01_20)] [writing-mode:vertical-rl] bg-[#ffffff] px-[0px] py-[13px] w-full">
                  Designed for Comfort
                </div>
              <div className="grid grid-rows-3">
                <div className="flex min-h-[78px] flex-col justify-center">
                  <strong className="block font-heading text-[31px] leading-none font-medium">60%</strong>
                  <p className="mt-1 text-[9px] leading-[1.35] text-[oklch(0.78_0.01_20)]">Up to energy savings</p>
                </div>
                <div className="flex min-h-[78px] flex-col justify-center">
                  <strong className="block font-heading text-[31px] leading-none font-medium">04</strong>
                  <p className="mt-1 text-[9px] leading-[1.35] text-[oklch(0.78_0.01_20)]">Interactive story chapters</p>
                </div>
                <div className="flex min-h-[78px] flex-col justify-center">
                  <strong className="block font-heading text-[25px] leading-none font-medium">BLDC</strong>
                  <p className="mt-1 text-[9px] leading-[1.35] text-[oklch(0.78_0.01_20)]">Efficient, quiet performance</p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 min-w-0">
            <h2 className="mb-6 max-w-[660px] font-heading text-[20px] leading-[1.35] font-medium tracking-[-0.02em] md:text-[24px]">
              Air that moves. Silence that stays.
            </h2>
            <a
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open the Crompton SilentPro fan experience"
              className="relative overflow-hidden rounded-[7px] bg-black/20 shadow-[0_14px_36px_rgba(0,0,0,0.35)]"
            >
              <div className="relative w-full">
                <img
                  src={lakeVistaIcon2}
                  alt=""
                  className="absolute -top-[5px] -right-[5px] w-[82px] object-contain"
                />
                <img
                  src={fanImage}
                  alt="Crompton SilentPro fan website experience"
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
                <img
                  src={lakeVistaIcon1}
                  alt=""
                  className="absolute -left-[5px] -bottom-[5px] w-[82px] object-contain z-1"
                />
              </div>

            </a>

            <div className="mt-5 grid gap-4 border-t border-white/12 pt-5 md:grid-cols-[minmax(0,1fr)_150px] md:items-center">
              <p className="max-w-[76ch] text-[12px] leading-[1.65] text-[oklch(0.76_0.01_20)] md:text-[13px]">
                A scroll-led brand story moves from a calm home setting to product benefits and design details, connecting energy-efficient BLDC technology with a quieter, more comfortable everyday experience.
              </p>
              <a
                href={projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 border-b border-[#c7a86a] pb-1 font-heading text-[11px] font-medium text-[oklch(0.97_0.01_20)] transition-colors hover:text-[#c7a86a]"
              >
                View Live Website <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({ n, title, body, className = "" }: { n: string; title: string; body: string; className?: string }) {
  return (
    <div className={`relative max-w-[290px] ${className}`}>
      <span className="mb-[8px] block font-[Bebas_Neue] text-[24px] font-regular tracking-[0.18em] text-[oklch(0.62_0.23_25)]">{n}</span>
      <h3 className="font-heading text-[24px] leading-[1.25] font-light text-[oklch(0.97_0.01_20)]">{title}</h3>
      <p className="mt-[16px] text-[14px] font-light leading-[1.65] tracking-tight text-[oklch(0.78_0.01_20)]">{body}</p>
    </div>
  );
}

function WhyUs() {
  return (
    <section className="relative mt-[150px] overflow-hidden bg-[oklch(0.13_0.006_25)]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,oklch(0.38_0.16_25_/_22%),transparent_58%)]" />
      <div className={`${wrap} relative z-10`}>
        <p className="font-body text-[16px] uppercase tracking-tight text-[oklch(0.62_0.23_25)]"><span className="opacity-60">// </span>WHY WORK WITH ME</p>
        <h2 className="mt-[22px] font-heading text-[24px] leading-[1.25] font-medium text-[oklch(0.97_0.01_20)]">I work at the intersection of UX strategy, product thinking, and execution - focusing on clarity, scalability, and real business outcomes.</h2>
      </div>
      <div className="relative z-10 mt-[40px] grid gap-10 px-6 md:mx-auto md:block md:h-[650px] md:max-w-[1194px] md:px-0">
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

const certificates = [
  {
    title: "Design Branding Guidelines Program",
    provider: "Zen Class",
    period: "December 2022 – February 2023",
    description: "Successfully completed all modules in the Design Branding Guidelines Program.",
    image: designBrandingCertificate,
    alt: "Zen Class certificate for completing the Design Branding Guidelines Program",
  },
  {
    title: "Design Leadership Master Class",
    provider: "Great Learning",
    period: "Completed July 18, 2025",
    description: "Successfully completed the online Design Leadership Master Class.",
    image: designLeadershipCertificate,
    alt: "Great Learning certificate for completing the Design Leadership Master Class",
  },
];

function Testimonial() {
  const [activeCertificate, setActiveCertificate] = useState(0);
  const showPrevious = () => setActiveCertificate((index) => (index - 1 + certificates.length) % certificates.length);
  const showNext = () => setActiveCertificate((index) => (index + 1) % certificates.length);

  return (
    <section className="relative overflow-hidden bg-[image:var(--gradient-testimonial)] text-ink">
      <div className={`${wrap} grid items-center gap-12 py-16 md:py-20 lg:min-h-[746px] lg:grid-cols-[minmax(0,1.6fr)_minmax(0,0.8fr)] lg:gap-[72px]`}>
        <div className="min-w-0">
          <p className="font-body text-[12px] uppercase tracking-[0.12em] text-ink/65">Course Certificates</p>
          <div className="mt-5 overflow-hidden rounded-[12px] border border-ink/10 bg-white p-2 shadow-xl sm:p-3">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeCertificate * 100}%)` }}
              role="region"
              aria-label="Course certificate carousel"
              aria-roledescription="carousel"
            >
              {certificates.map((item, index) => (
                <div
                  key={item.title}
                  className="w-full shrink-0"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${certificates.length}: ${item.title}`}
                  aria-hidden={activeCertificate !== index}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="block aspect-[3/2] h-auto w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex min-h-[320px] flex-col justify-between gap-10 lg:py-8">
          <div>
            <p className="font-body text-[12px] uppercase tracking-[0.12em] text-ink/65">Course Details</p>
            <div
              className="mt-5 overflow-hidden"
              role="region"
              aria-label="Course details carousel"
              aria-roledescription="carousel"
              aria-live="polite"
            >
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${activeCertificate * 100}%)` }}
              >
                {certificates.map((item, index) => (
                  <article
                    key={item.title}
                    className="w-full shrink-0"
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${index + 1} of ${certificates.length}: ${item.title}`}
                    aria-hidden={activeCertificate !== index}
                  >
                    <p className="font-heading text-[24px] leading-[1.25] font-medium md:text-[30px]">{item.title}</p>
                    <p className="mt-3 font-heading text-[18px] font-medium">{item.provider}</p>
                    <p className="mt-2 text-sm text-ink/75">{item.period}</p>
                    <p className="mt-6 font-body text-[15px] leading-[1.7] text-ink/85 md:text-[17px]">{item.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-ink/15 pt-5">
            <button type="button" aria-label="Previous course details" onClick={showPrevious} className="grid size-10 place-items-center rounded-full border border-ink/20 transition-colors hover:bg-ink/10">
              <ArrowLeft className="size-4" />
            </button>
            <p className="font-heading text-[42px] leading-none font-light md:text-[56px]">{String(activeCertificate + 1).padStart(2, "0")}<span className="ml-2 text-[16px]">/ {String(certificates.length).padStart(2, "0")}</span></p>
            <button type="button" aria-label="Next course details" onClick={showNext} className="grid size-10 place-items-center rounded-full border border-ink/20 transition-colors hover:bg-ink/10">
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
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
