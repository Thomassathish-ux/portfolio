import { createFileRoute } from "@tanstack/react-router";
import { CloudCog, CodeXml, Palette, Workflow } from "lucide-react";
import { useEffect } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { NewsletterFooter } from "@/components/NewsletterFooter";

import figmaIcon from "@/assets/Images/icons/skill-figma.webp";
import xdIcon from "@/assets/Images/icons/skill-xd.webp";
import sketchIcon from "@/assets/Images/icons/skill-sketch.webp";
import balsamiqIcon from "@/assets/Images/icons/skill-balsamiq.webp";
import axureIcon from "@/assets/Images/icons/skill-axure.webp";
import miroIcon from "@/assets/Images/icons/skill-miro.webp";
import stitchIcon from "@/assets/Images/icons/skill-stitch.webp";
import uxpilotIcon from "@/assets/Images/icons/skill-uxpilot.webp";
import photoshopIcon from "@/assets/Images/icons/skill-photoshop.webp";
import illustratorIcon from "@/assets/Images/icons/skill-Illustrator.webp";
import canvaIcon from "@/assets/Images/icons/skill-canva.webp";
import premiereProIcon from "@/assets/Images/icons/skill-premiere-pro.webp";
import afterEffectsIcon from "@/assets/Images/icons/skill-After-effect.png";
import htmlIcon from "@/assets/Images/icons/skill-html.webp";
import cssIcon from "@/assets/Images/icons/skill-css.webp";
import sassIcon from "@/assets/Images/icons/skill-sass.webp";
import tailwindIcon from "@/assets/Images/icons/skill-tailwind.webp";
import bootstrapIcon from "@/assets/Images/icons/skill-bootstrap.webp";
import javascriptIcon from "@/assets/Images/icons/skill-js.webp";
import gitIcon from "@/assets/Images/icons/skill-git.webp";
import claudeIcon from "@/assets/Images/icons/skill-claud.webp";
import chatgptIcon from "@/assets/Images/icons/skill-chatgpt.png";
import geminiIcon from "@/assets/Images/icons/skill-gemini.png";
import googleFlowIcon from "@/assets/Images/icons/skill-google-flow.png";
import uxUiArtwork from "@/assets/Images/UX-UI Design Tools.jpg";
import visualArtwork from "@/assets/Images/Visual-Graphic Design.jpg";
import frontendArtwork from "@/assets/Images/Frontend-Web Technologies.jpg";
import aiArtwork from "@/assets/Images/AI Design Tools.jpg";
import productivityArtwork from "@/assets/Images/productivity-image.webp";
import projectArtwork from "@/assets/Images/project-image.webp";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Skills — Thomas Sathish" },
      { name: "description", content: "UX architecture, SaaS UI design, visual design, frontend technologies, and project collaboration skills." },
    ],
  }),
  component: SkillsPage,
});

const wrap = "mx-auto w-full max-w-[1300]";

const uxTools = ["Figma", "Adobe XD", "Sketch", "Balsamiq", "Axure RP", "Miro", "Google Stitch", "Uxpilot"];
const visualTools = ["Adobe Photoshop", "Adobe Illustrator", "Adobe Premiere Pro", "Adobe After Effects", "Canva"];
const webTools = ["HTML", "CSS",  "Sass", "Tailwind CSS", "Bootstrap", "JavaScript", "Git"];

const toolIcons: Record<string, string> = {
  Figma: figmaIcon,
  "Adobe XD": xdIcon,
  Sketch: sketchIcon,
  Balsamiq: balsamiqIcon,
  "Axure RP": axureIcon,
  Miro: miroIcon,
  "Google Stitch": stitchIcon,
  Uxpilot: uxpilotIcon,
  "Adobe Photoshop": photoshopIcon,
  "Adobe Illustrator": illustratorIcon,
  "Adobe Premiere Pro": premiereProIcon,
  "Adobe After Effects": afterEffectsIcon,
  Canva: canvaIcon,
  HTML: htmlIcon,
  CSS: cssIcon,
  Sass: sassIcon,
  "Tailwind CSS": tailwindIcon,
  Bootstrap: bootstrapIcon,
  JavaScript: javascriptIcon,
  Git: gitIcon,
  Claude: claudeIcon,
  ChatGPT: chatgptIcon,
  Gemini: geminiIcon,
  "Google Flow": googleFlowIcon,
  Stitch: stitchIcon,
};

function ToolPills({ tools }: { tools: string[] }) {
  return (
    <div className="group mt-[28px] flex flex-wrap gap-[10px]">
      {tools.map((tool) => (
        <span key={tool} className="inline-flex h-[36px] items-center gap-[8px] rounded-[6px] border border-foreground/10 bg-foreground/[0.055] px-3 font-heading text-[11px] font-medium text-foreground/80 transition-all duration-300 hover:-translate-y-[2px] hover:border-brand-soft/30 hover:bg-foreground/[0.09] hover:text-foreground">
          {toolIcons[tool] && <img src={toolIcons[tool]} alt="" aria-hidden="true" loading="lazy" className="size-[18px] object-contain transition-transform duration-300 group-hover:scale-105" />}
          {tool}
        </span>
      ))}
    </div>
  );
}

function SkillArtwork({ kind }: { kind: "ux" | "visual" | "web" | "project" }) {
  const artwork = {
    ux: { src: uxUiArtwork, alt: "UX and UI design tools workspace" },
    visual: { src: visualArtwork, alt: "Visual and graphic design workspace" },
    web: { src: frontendArtwork, alt: "Frontend and web technologies workspace" },
    project: { src: aiArtwork, alt: "AI design tools workspace" },
  }[kind];

  return (
    <div className="group/art relative aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-foreground/10 bg-surface/80 shadow-[var(--shadow-glow)] transition-all duration-700 hover:-translate-y-[4px] hover:border-brand-soft/30">
      <img src={artwork.src} alt={artwork.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/art:scale-[1.035]" />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_55%,oklch(0.55_0.2_285/0.16))] opacity-0 transition-opacity duration-700 group-hover/art:opacity-100" />
    </div>
  );
}

function SkillSection({ eyebrow, title, body, tools, kind, reversed = false }: { eyebrow: string; title: string; body: string; tools: string[]; kind: "ux" | "visual" | "web" | "project"; reversed?: boolean }) {
  return (
    <section className={`skill-reveal ${wrap} grid items-center gap-[60px] py-[70px] md:grid-cols-2 md:gap-[90px]`}>
      <div className={reversed ? "md:order-2" : ""}>
        <p className="font-heading text-[12px] uppercase tracking-[0.08em] text-brand-soft"><span className="mr-3 inline-block h-px w-[48px] align-middle bg-brand-soft" />{eyebrow}</p>
        <h2 className="mt-[18px] max-w-[520px] font-heading text-[34px] leading-[1.25] font-normal text-heading md:text-[42px]">{title}</h2>
        <p className="mt-[24px] max-w-[520px] text-[16px] font-light leading-[1.7] text-muted-foreground">{body}</p>
        <ToolPills tools={tools} />
      </div>
      <div className={reversed ? "md:order-1" : ""}>
        <SkillArtwork kind={kind} />
      </div>
    </section>
  );
}

function SkillsPage() {
  useEffect(() => {
    const elements = document.querySelectorAll(".skill-reveal");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("skill-reveal-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
    };
  }, []);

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

      <SiteHeader activePage="skills" />

      <section className="relative z-10 mx-auto w-full max-w-[1350px] px-2 pb-[120px] pt-[100px]">
        <p className="font-body text-[14px] uppercase tracking-tight text-[oklch(0.62_0.23_25)]"><span className="opacity-60">// </span>Skills &amp; Expertise</p>
        <h1 className="mt-[22px] max-w-[1250px] font-heading text-[38px] leading-[1.18] font-normal text-[oklch(0.97_0.01_20)] md:text-[62px]">
          Designing products with structure, clarity, and purpose.
        </h1>
      </section>

      <div className="relative z-10 mx-auto w-full max-w-[1300px]">
        <SkillSection
          eyebrow="UI & UX Design Tools"
          title="Designing user-centered interfaces with structure, clarity, and scalable workflows"
          body="These tools support my UX architecture and product design process—from early exploration and wireframing to high-fidelity design, collaboration, and validation."
          tools={uxTools}
          kind="ux"
        />

        <SkillSection
          eyebrow="Visual & Graphic Design"
          title="Crafting strong visual identities and design assets that support clear user experiences"
          body="Visual design plays a key role in usability, branding, and communication. I create consistent visual assets, marketing creatives, interface graphics, and brand elements that align with product goals."
          tools={visualTools}
          kind="visual"
          reversed
        />

        <SkillSection
          eyebrow="Frontend & Web Technologies"
          title="Bridging design and development with clean, maintainable, and scalable front-end code"
          body="A strong understanding of front-end technologies helps me design with technical feasibility in mind, collaborate effectively with developers, and ensure that experiences translate accurately from design to production."
          tools={webTools}
          kind="web"
        />

        <SkillSection
          eyebrow="AI Design Tools"
          title="Using AI to accelerate exploration, ideation, prototyping, and visual creation"
          body="AI tools help me move from ideas to structured concepts faster—supporting research, UX exploration, prompt-driven design, visual generation, rapid prototyping, and creative iteration."
          tools={["Claude", "ChatGPT", "Gemini", "Google Flow", "Stitch"]}
          kind="project"
          reversed
        />

       
      </div>
       <section className="skill-reveal relative mt-[40px] overflow-hidden bg-[#f5f5f0] py-[72px] text-[#082e48]">
          <div className="mx-auto grid w-[calc(100%-48px)] max-w-[1300] items-center gap-[50px] md:grid-cols-[1fr_420px]">
            <div>
              <p className="flex items-center gap-4 font-heading text-[12px] font-medium uppercase tracking-[0.02em]">
                <span className="h-px w-[58px] bg-[#00a796]" />
                Productivity &amp; Office Tools
              </p>
              <h2 className="mt-[18px] max-w-[650px] font-heading text-[34px] leading-[1.3] font-normal md:text-[42px]">
                Supporting clear documentation, planning, and communication across projects
              </h2>
              <p className="mt-[18px] max-w-[650px] text-[15px] leading-[1.8]">
                Strong documentation and presentation skills are essential for effective collaboration. These tools help me communicate ideas clearly, manage information, and support stakeholders throughout the design and delivery process.
              </p>
            </div>
            <img src={productivityArtwork} alt="Microsoft Office productivity tools" loading="lazy" className="mx-auto w-full max-w-[420px]" />
          </div>
        </section>

        <section className="skill-reveal relative overflow-hidden bg-[#ffd47a] py-[72px] text-[#082e48]">
          <div className="mx-auto grid w-[calc(100%-48px)] max-w-[1300] items-center gap-[50px] md:grid-cols-[360px_1fr]">
            <img src={projectArtwork} alt="Project and collaboration tools" loading="lazy" className="mx-auto w-full max-w-[330px] -rotate-[1deg]" />
            <div>
              <p className="flex items-center gap-4 font-heading text-[12px] font-medium uppercase tracking-[0.02em]">
                <span className="h-px w-[58px] bg-[#00a796]" />
                Project &amp; Collaboration Tools
              </p>
              <h2 className="mt-[18px] max-w-[700px] font-heading text-[34px] leading-[1.3] font-normal md:text-[42px]">
                Managing workflows, collaboration, and delivery across cross-functional teams
              </h2>
              <p className="mt-[18px] max-w-[720px] text-[15px] leading-[1.8]">
                These tools support structured project management, transparent communication, and efficient collaboration with designers, developers, and stakeholders throughout the project lifecycle.
              </p>
            </div>
          </div>
        </section>
      <NewsletterFooter />
    </main>
  );
}
