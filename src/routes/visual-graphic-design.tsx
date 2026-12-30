import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { NewsletterFooter } from "@/components/NewsletterFooter";

import boleroMaxx from "@/assets/Images/Visual_Graphi_Design/Creatives/Bolero-MAXX-HD_1.png";
import doYouKnow from "@/assets/Images/Visual_Graphi_Design/Creatives/DO YOU KNOW.png";
import autoRenewals from "@/assets/Images/Visual_Graphi_Design/Creatives/HOW MANY AUTO-RENEWALS ARE ON YOUR RADAR.png";
import kumarakom from "@/assets/Images/Visual_Graphi_Design/Creatives/Kumarakom.png";
import paintingDentRemoval from "@/assets/Images/Visual_Graphi_Design/Creatives/Master the Art of Painting & Dent Removal.png";
import nilgiri from "@/assets/Images/Visual_Graphi_Design/Creatives/Nilgiri.png";
import rannOfKutch from "@/assets/Images/Visual_Graphi_Design/Creatives/RunnOfKutch.png";
import suproMini from "@/assets/Images/Visual_Graphi_Design/Creatives/Supro_Mini_1.png";
import xev9e from "@/assets/Images/Visual_Graphi_Design/Creatives/XEV_9e.png";
import ayuthaPoster from "@/assets/Images/Visual_Graphi_Design/Creatives/ayutha-opening-poster.png";
import house1 from "@/assets/Images/Visual_Graphi_Design/Creatives/house1.png";
import house2 from "@/assets/Images/Visual_Graphi_Design/Creatives/house2.png";
import alexion from "@/assets/Images/Visual_Graphi_Design/Logo-Branding/Alexion.jpg";
import alexionBrandingPdf from "@/assets/Images/Visual_Graphi_Design/Logo-Branding/Alexion_logo_branding.pdf?url";
import proglint from "@/assets/Images/Visual_Graphi_Design/Logo-Branding/proglint.jpg";
import proglintBrandingPdf from "@/assets/Images/Visual_Graphi_Design/Logo-Branding/proglint_logo_branding.pdf?url";
import senseek from "@/assets/Images/Visual_Graphi_Design/Logo-Branding/senseek.png";
import senseekBrandingPdf from "@/assets/Images/Visual_Graphi_Design/Logo-Branding/Senseek_logo_branding.pdf?url";
import karurDigitalink from "@/assets/Images/Visual_Graphi_Design/Logo-Branding/Karur-digitalink.jpg";
import canteen from "@/assets/Images/Visual_Graphi_Design/Logo-Branding/Canteen.png";
import canteenBrandingPdf from "@/assets/Images/Visual_Graphi_Design/Logo-Branding/Canteen 2019 Style Guide.pdf?url";
import protonect from "@/assets/Images/Visual_Graphi_Design/Logo-Branding/protonect.jpg";
import vizmentrix from "@/assets/Images/Visual_Graphi_Design/Logo-Branding/Vizmetrix.png";
import proglintCricketClub from "@/assets/Images/Visual_Graphi_Design/Logo-Branding/Proglint-cricket-club.png";
import blocklith from "@/assets/Images/Visual_Graphi_Design/Logo-Branding/Blocklith.png";
import dexianVideo from "@/assets/Images/Visual_Graphi_Design/Video/Dexian.mp4";
import dexianPoster from "@/assets/Images/Visual_Graphi_Design/Video/Dexian-thumbnail.png";
import thanjavurVideo from "@/assets/Images/Visual_Graphi_Design/Video/Thanjavur.mp4";
import thanjavurPoster from "@/assets/Images/Visual_Graphi_Design/Video/Thanjavur-thumbnail.jpg";
import tharVideo from "@/assets/Images/Visual_Graphi_Design/Video/Thar_OG_v2.mp4";
import tharPoster from "@/assets/Images/Visual_Graphi_Design/Video/Thar-thumbnail.jpg";
import udoVideo from "@/assets/Images/Visual_Graphi_Design/Video/UDO.mp4";
import udoPoster from "@/assets/Images/Visual_Graphi_Design/Video/UDO-thumbnail.jpg";
import collegeVideo from "@/assets/Images/Visual_Graphi_Design/Video/college.mp4";
import collegePoster from "@/assets/Images/Visual_Graphi_Design/Video/college-thumbnail.jpg";
import invitationVideo from "@/assets/Images/Visual_Graphi_Design/Video/invitation.mp4";
import invitationPoster from "@/assets/Images/Visual_Graphi_Design/Video/invitation-thumbnail.png";
import keralaAyurvedaVideo from "@/assets/Images/Visual_Graphi_Design/Video/kerala_AYURVEDA.mp4";
import keralaAyurvedaPoster from "@/assets/Images/Visual_Graphi_Design/Video/kerala-AYURVEDA-thumbnail.jpg";
import passengerVideo from "@/assets/Images/Visual_Graphi_Design/Video/passenger.mp4";
import passengerPoster from "@/assets/Images/Visual_Graphi_Design/Video/passenger-thumbnail.jpg";
import proglintVideo from "@/assets/Images/Visual_Graphi_Design/Video/proglint.mp4";
import proglintPoster from "@/assets/Images/Visual_Graphi_Design/Video/proglint-thumbnail.png";
import industrialSafetyPpt from "@/assets/Images/Visual_Graphi_Design/PPT/AI-Powered Industrial Safety & Smart Manufacturing.pdf?url";
import dexionPpt from "@/assets/Images/Visual_Graphi_Design/PPT/Dexion-ppt.pdf?url";
import proglintStorePpt from "@/assets/Images/Visual_Graphi_Design/PPT/Proglint  Smart Store Application.pdf?url";
import protonectPpt from "@/assets/Images/Visual_Graphi_Design/PPT/protonect.pptx.pdf?url";

export const Route = createFileRoute("/visual-graphic-design")({
  head: () => ({
    meta: [
      { title: "Visual & Graphic Design — Thomas Sathish" },
      { name: "description", content: "A selection of visual creatives, logo and branding work, and videos by Thomas Sathish." },
    ],
  }),
  component: VisualGraphicDesignPage,
});

const galleryTabs = ["All", "Creatives", "Brandings", "Videos", "PPT"] as const;
type GalleryTab = (typeof galleryTabs)[number];
type GalleryItem =
  | { title: string; category: "Creatives"; kind: "image"; image: string }
  | { title: string; category: "Brandings"; kind: "branding"; image: string; pdf?: string }
  | { title: string; category: "Videos"; kind: "video"; src: string; poster?: string }
  | { title: string; category: "PPT"; kind: "pdf"; src: string };

const creatives: GalleryItem[] = [
  { title: "Bolero MAXX HD", category: "Creatives", kind: "image", image: boleroMaxx },
  { title: "Do You Know?", category: "Creatives", kind: "image", image: doYouKnow },
  { title: "Auto Renewals", category: "Creatives", kind: "image", image: autoRenewals },
  { title: "Kumarakom", category: "Creatives", kind: "image", image: kumarakom },
  { title: "Painting & Dent Removal", category: "Creatives", kind: "image", image: paintingDentRemoval },
  { title: "Nilgiri", category: "Creatives", kind: "image", image: nilgiri },
  { title: "Rann of Kutch", category: "Creatives", kind: "image", image: rannOfKutch },
  { title: "Supro Mini", category: "Creatives", kind: "image", image: suproMini },
  { title: "XEV 9e", category: "Creatives", kind: "image", image: xev9e },
  { title: "Ayutha Opening Poster", category: "Creatives", kind: "image", image: ayuthaPoster },
  { title: "House Creative 1", category: "Creatives", kind: "image", image: house1 },
  { title: "House Creative 2", category: "Creatives", kind: "image", image: house2 },
];

const brands: GalleryItem[] = [
  { title: "Alexion", category: "Brandings", kind: "branding", image: alexion, pdf: alexionBrandingPdf },
  { title: "Proglint", category: "Brandings", kind: "branding", image: proglint, pdf: proglintBrandingPdf },
  { title: "Senseek", category: "Brandings", kind: "branding", image: senseek, pdf: senseekBrandingPdf },
  { title: "Karur Digitalink", category: "Brandings", kind: "branding", image: karurDigitalink },
  { title: "Canteen", category: "Brandings", kind: "branding", image: canteen, pdf: canteenBrandingPdf },
  { title: "Protonect", category: "Brandings", kind: "branding", image: protonect },
  { title: "Vizmentrix", category: "Brandings", kind: "branding", image: vizmentrix },
  { title: "Proglint Cricket Club", category: "Brandings", kind: "branding", image: proglintCricketClub },
  { title: "Blocklith", category: "Brandings", kind: "branding", image: blocklith },
];

const videos: GalleryItem[] = [
  { title: "Dexian", category: "Videos", kind: "video", src: dexianVideo, poster: dexianPoster },
  { title: "Thanjavur", category: "Videos", kind: "video", src: thanjavurVideo, poster: thanjavurPoster },
  { title: "Thar", category: "Videos", kind: "video", src: tharVideo, poster: tharPoster },
  { title: "UDO", category: "Videos", kind: "video", src: udoVideo, poster: udoPoster },
  { title: "College", category: "Videos", kind: "video", src: collegeVideo, poster: collegePoster },
  { title: "Invitation", category: "Videos", kind: "video", src: invitationVideo, poster: invitationPoster },
  { title: "Kerala Ayurveda", category: "Videos", kind: "video", src: keralaAyurvedaVideo, poster: keralaAyurvedaPoster },
  { title: "Passenger", category: "Videos", kind: "video", src: passengerVideo, poster: passengerPoster },
  { title: "Proglint", category: "Videos", kind: "video", src: proglintVideo, poster: proglintPoster },
];

const presentations: GalleryItem[] = [
  { title: "AI-Powered Industrial Safety & Smart Manufacturing", category: "PPT", kind: "pdf", src: industrialSafetyPpt },
  { title: "Dexion", category: "PPT", kind: "pdf", src: dexionPpt },
  { title: "Proglint Smart Store Application", category: "PPT", kind: "pdf", src: proglintStorePpt },
  { title: "Protonect", category: "PPT", kind: "pdf", src: protonectPpt },
];

const wrap = "mx-auto w-full max-w-[1350px] px-2";
const galleryItems: GalleryItem[] = [...creatives, ...brands, ...videos, ...presentations];

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-[32px]">
      <p className="font-body text-[12px] uppercase tracking-tight text-label"><span className="opacity-60">// </span>{eyebrow}</p>
      <h2 className="mt-[14px] font-heading text-[30px] font-normal text-heading md:text-[40px]">{title}</h2>
    </div>
  );
}

function VisualGraphicDesignPage() {
  const [activeTab, setActiveTab] = useState<GalleryTab>("All");
  const [isTabLoading, setIsTabLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const tabLoadingTimeout = useRef<number | null>(null);
  const visibleItems = activeTab === "All"
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeTab);
  const activeItem = activeIndex === null ? null : visibleItems[activeIndex];

  useEffect(() => () => {
    if (tabLoadingTimeout.current !== null) {
      window.clearTimeout(tabLoadingTimeout.current);
    }
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowLeft") {
        setActiveIndex((index) => index === null ? null : (index - 1 + visibleItems.length) % visibleItems.length);
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((index) => index === null ? null : (index + 1) % visibleItems.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, visibleItems.length]);

  const selectTab = (tab: GalleryTab) => {
    if (tab === activeTab && !isTabLoading) return;

    if (tabLoadingTimeout.current !== null) {
      window.clearTimeout(tabLoadingTimeout.current);
    }

    setActiveTab(tab);
    setActiveIndex(null);
    setIsTabLoading(true);
    tabLoadingTimeout.current = window.setTimeout(() => {
      setIsTabLoading(false);
      tabLoadingTimeout.current = null;
    }, 300);
  };

  const showPrevious = () => {
    setActiveIndex((index) => index === null ? null : (index - 1 + visibleItems.length) % visibleItems.length);
  };
  const showNext = () => {
    setActiveIndex((index) => index === null ? null : (index + 1) % visibleItems.length);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-surface text-foreground">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[560px] [mask-image:linear-gradient(180deg,black_20%,transparent)]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 26% 38% at 50% 2%, oklch(0.58 0.22 25 / 42%), transparent 70%), linear-gradient(90deg, oklch(0.15 0.015 25), oklch(0.2 0.055 25) 70%, oklch(0.15 0.015 25))",
        }}
      />

      <SiteHeader />

      <section className={`${wrap} relative z-10 pb-[70px] pt-[100px]`}>
        <p className="font-body text-[12px] uppercase tracking-tight text-[oklch(0.62_0.23_25)]"><span className="opacity-60">// </span>Selected Work</p>
        <h1 className="mt-[22px] max-w-[850px] font-heading text-[38px] leading-[1.18] font-normal text-[oklch(0.97_0.01_20)] md:text-[62px]">Visual &amp; Graphic Design</h1>
        <p className="mt-[20px] max-w-[660px] text-[16px] font-light leading-[1.7] text-[oklch(0.82_0.01_20)]">
          A collection of creative campaigns, brand identities, and motion work.
        </p>
      </section>

      <section className={`${wrap} relative z-10 pb-[110px]`}>
        <div className="mb-[36px] flex flex-wrap gap-2" role="group" aria-label="Filter visual design work">
          {galleryTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              aria-pressed={activeTab === tab}
              onClick={() => selectTab(tab)}
              className={`cursor-pointer rounded-full border px-5 py-3 font-display text-[11px] uppercase tracking-[0.08em] transition-colors ${
                activeTab === tab
                  ? "border-brand-soft bg-brand-soft text-ink"
                  : "border-foreground/20 bg-foreground/[0.04] text-foreground hover:border-brand-soft/60"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative" aria-busy={isTabLoading}>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item, index) => (
              <button
                key={`${item.category}-${item.title}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Open ${item.title} in viewer`}
                className="group cursor-pointer overflow-hidden rounded-[12px] border border-foreground/10 bg-foreground/[0.03] text-left transition-[border-color,box-shadow] duration-300 ease-out hover:border-brand-soft/50 hover:shadow-[var(--shadow-glow)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-soft"
              >
                <div className={`relative grid place-items-center overflow-hidden bg-black/20 ${item.kind === "video" || item.kind === "pdf" ? "aspect-video" : "aspect-[4/5] p-5"}`}>
                  {item.kind === "video" ? (
                    <>
                      <video src={item.src} muted playsInline preload="none" poster={item.poster} className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
                      <span className="absolute grid size-12 place-items-center rounded-full bg-surface/85 text-foreground transition-transform group-hover:scale-110">
                        <Play className="ml-1 size-5" fill="currentColor" />
                      </span>
                    </>
                  ) : item.kind === "pdf" ? (
                    <iframe
                      src={`${item.src}#page=1&toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                      title={`${item.title} first slide preview`}
                      aria-hidden="true"
                      tabIndex={-1}
                      loading="lazy"
                      className="pointer-events-none h-full w-full border-0 bg-white"
                    />
                  ) : (
                    <img src={item.image} alt="" loading="lazy" className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
                  )}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-gradient-to-t from-[#08101f]/60 to-transparent p-4 opacity-100 transition-opacity duration-300 ease-out md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                    <span className="inline-flex items-center gap-1 rounded-full bg-surface/90 px-3 py-2 font-display text-[10px] uppercase tracking-[0.08em] text-foreground">
                      View <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 px-4 py-4">
                  <h2 className="font-heading text-[14px] font-medium text-foreground">{item.title}</h2>
                  <span className="font-display text-[9px] uppercase tracking-[0.08em] text-muted-foreground">{item.category}</span>
                </div>
              </button>
            ))}
          </div>
          {isTabLoading && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-surface/70 backdrop-blur-[2px]" role="status" aria-live="polite">
              <span className="size-9 animate-spin rounded-full border-2 border-foreground/20 border-t-[oklch(0.62_0.23_25)]" />
              <span className="sr-only">Loading {activeTab} gallery</span>
            </div>
          )}
        </div>
      </section>

      <NewsletterFooter />

      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-modal-title"
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col rounded-[16px] border border-foreground/15 bg-surface p-4 shadow-2xl md:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-display text-[10px] uppercase tracking-[0.12em] text-brand-soft">{activeItem.category}</p>
                <h2 id="gallery-modal-title" className="mt-1 font-heading text-[18px] font-medium text-foreground">{activeItem.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close viewer"
                className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-foreground/20 text-foreground transition-colors hover:bg-foreground/10"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden">
              {activeItem.kind === "video" ? (
                <video key={activeItem.src} controls autoPlay playsInline preload="metadata" poster={activeItem.poster} className="max-h-[72vh] max-w-full bg-black">
                  <source src={activeItem.src} type="video/mp4" />
                  Your browser does not support the video element.
                </video>
              ) : activeItem.kind === "pdf" ? (
                <iframe
                  src={`${activeItem.src}#toolbar=0&navpanes=0&scrollbar=0`}
                  title={`${activeItem.title} presentation PDF`}
                  className="h-[72vh] w-full rounded-md bg-white"
                />
              ) : activeItem.kind === "branding" && activeItem.pdf ? (
                <iframe
                  src={`${activeItem.pdf}#toolbar=0&navpanes=0&scrollbar=0`}
                  title={`${activeItem.title} branding PDF`}
                  className="h-[65vh] w-full rounded-md bg-white"
                />
              ) : (
                <img src={activeItem.image} alt={activeItem.title} className="max-h-[72vh] max-w-full object-contain" />
              )}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous item"
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-foreground/20 px-4 text-[12px] text-foreground transition-colors hover:bg-foreground/10"
              >
                <ChevronLeft className="size-4" /> Previous
              </button>
              <span className="font-display text-[10px] text-muted-foreground">{activeIndex + 1} / {visibleItems.length}</span>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next item"
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-foreground/20 px-4 text-[12px] text-foreground transition-colors hover:bg-foreground/10"
              >
                Next <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
