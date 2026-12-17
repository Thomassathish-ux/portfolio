import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { NewsletterFooter } from "@/components/NewsletterFooter";
import proglint from "../assets/Images/Case-study/proglint.jpg";
import liveAgent from "../assets/Images/Case-study/live-agent.jpg";
import paulsFashion from "../assets/Images/Case-study/paulsfashion.png";
import aiArtwork from "../assets/Images/Case-study/aari-work.jpg";
import kfc from "../assets/Images/Case-study/kfc.jpg";
import freshBite from "../assets/Images/Case-study/freshbite.png";
import pepSico from "../assets/Images/Case-study/pepsico.jpg";
import aariWork from "../assets/Images/Case-study/aari-work.jpg";
import cai from "../assets/Images/Case-study/cai.jpg";


export const Route = createFileRoute("/case-studies")({
  head: () => ({
    meta: [
      { title: "Case Studies — Thomas Sathish" },
      { name: "description", content: "Selected UX, SaaS, visual design, AI, and frontend case studies by Thomas Sathish." },
    ],
  }),
  component: CaseStudiesPage,
});

const cases = [
  { title: "Learning Experience Platform", category: "UX & Product Design", image: proglint, wide: true },
  { title: "Brand Identity System", category: "Visual Design", image: freshBite },
  { title: "Smart Watch Interface", category: "UI Design", image: pepSico },
  { title: "E-Commerce Experience", category: "SaaS & Mobile", image: aiArtwork },
  { title: "Analytics Dashboard", category: "Product Design", image: paulsFashion, large: true },
  { title: "Project Workflow", category: "Collaboration", image: liveAgent },
  { title: "Marketing Visual System", category: "Graphic Design", image: kfc },
  { title: "Restaurant Brand Experience", category: "Brand & Digital", image: cai },
  { title: "Aari Work Portfolio", category: "Visual Identity", image: aariWork },
  // { title: "Smart Wearable UI", category: "Wearable Design", image: House1 },
  // { title: "Remote Work Platform", category: "Web Experience", image: House2 },
  { title: "AI Agent Interface", category: "AI Product Design", image: cai },
];

function CaseStudiesPage() {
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

      <SiteHeader activePage="case-studies" />

      <section className="relative z-10 mx-auto w-full max-w-[1350px] px-2 pb-[120px] pt-[100px]">
        <p className="font-body text-[14px] uppercase tracking-tight text-[oklch(0.62_0.23_25)]"><span className="opacity-60">// </span>Selected Work</p>
        <h1 className="mt-[22px] max-w-[1250px] font-heading text-[38px] leading-[1.18] font-normal text-[oklch(0.97_0.01_20)] md:text-[62px]">
          Digital experiences shaped with purpose.
        </h1>

        <div className="mt-[72px] grid auto-rows-[260px] gap-[18px] md:grid-cols-12">
          {cases.map((item, index) => {
            const position = index === 0
              ? "md:col-span-8 md:row-span-2"
              : index === 1
                ? "md:col-span-4 md:row-span-1"
                : index === 2
                  ? "md:col-span-4 md:row-span-1"
                  : index === 3
                    ? "md:col-span-4 md:row-span-1"
                    : index === 4
                      ? "md:col-span-8 md:row-span-2"
                      : index === 5
                        ? "md:col-span-4 md:row-span-1"
                        : index === 6
                          ? "md:col-span-8 md:row-span-2"
                          : "md:col-span-4 md:row-span-1";
                        

            return (
              <article key={item.title} className={`group relative min-h-[260px] overflow-hidden rounded-[12px] border border-foreground/10 bg-[image:var(--glass)] ${position}`}>
                <img src={item.image} alt={item.title} loading={index < 3 ? "eager" : "lazy"} className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08101f]/90 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute right-0 bottom-0 left-0 flex items-end justify-between p-[22px]">
                  <div>
                    <p className="font-heading text-[10px] uppercase tracking-[0.12em] text-brand-soft">{item.category}</p>
                    <h2 className="mt-[8px] font-heading text-[18px] font-medium text-foreground md:text-[22px]">{item.title}</h2>
                  </div>
                  <span className="grid size-[38px] place-items-center rounded-full border border-foreground/20 bg-surface/80 text-foreground transition-all duration-500 group-hover:border-brand-soft/40 group-hover:bg-brand-soft group-hover:text-ink">
                    <ArrowUpRight className="size-[18px]" strokeWidth={1.7} />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <NewsletterFooter />
    </main>
  );
}
