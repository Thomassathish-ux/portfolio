import { createFileRoute } from "@tanstack/react-router";

import cai from "@/assets/Images/UX_Architecture/cai.jpg";
import freshbite from "@/assets/Images/UX_Architecture/freshbite.png";
import liveAgent from "@/assets/Images/UX_Architecture/live-agent.jpg";
import Akal from "@/assets/Images/UX_Architecture/paulsfashion.png";
import kfc from "@/assets/Images/UX_Architecture/kfc.jpg";
import aariwork from "@/assets/Images/UX_Architecture/aari-work.jpg";
import proglint from "@/assets/Images/UX_Architecture/proglint.jpg";
import ancita from "@/assets/Images/UX_Architecture/anciat.png";
import vip from "@/assets/Images/UX_Architecture/VIP.png";
import medReport from "@/assets/Images/UX_Architecture/MedReport.png";
import { WorkGalleryPage } from "@/components/WorkGalleryPage";

export const Route = createFileRoute("/ux-architecture")({
  head: () => ({
    meta: [
      { title: "UX Architecture — Thomas Sathish" },
      { name: "description", content: "UX architecture and product experience projects by Thomas Sathish." },
    ],
  }),
  component: UXArchitecturePage,
});

function UXArchitecturePage() {
  return (
    <WorkGalleryPage
      eyebrow="UX Architecture"
      title="Thoughtful flows for complex products."
      description="Selected work focused on clear information architecture, intuitive user journeys, and scalable product experiences."
      items={[
        {
          title: "AKAL",
          image: Akal,
          description: "A fashion shopping experience for discovering curated collections and exploring new styles.",
          href: "https://www.figma.com/proto/Q1gBtyfqMJyB7cBYFiJCWO/AKAL?node-id=3067-96&t=q0BDvoLVTIKe4TJu-1",
        },
        {
          title: "VIP",
          image: vip,
          description: "A mobile experience for accessing invoices, purchase records, referrals, promotions, and vouchers.",
          href: "https://www.figma.com/design/UG7FdQvaVVQVg0wCdMFOWo/VIP?node-id=0-1&m=dev&t=NOpEOlxI3SnPQc6w-1",
        },
        {
          title: "MedReport",
          image: medReport,
          description: "A mobile health experience for reviewing medical reports and tracking report history.",
          href: "https://www.figma.com/design/GaidpjEHczyPZYnSK5NFZ9/UntSketch-Brahmaitled?node-id=15-2054&m=dev&t=sPbh8bBRLXMarNHR-1",
        },
        
        {
          title: "FreshBite",
          image: freshbite,
          description: "A food ordering experience for exploring meals, planning menus, and discovering fresh food options.",
          href: "https://www.figma.com/proto/M6pmkTvgcLofeXX50eKyFv/freshbite?node-id=68-581&t=B7KxIOd9pW6ssjAv-1&starting-point-node-id=68%3A581",
        },
        {
          title: "KFC",
          image: kfc,
          description: "A restaurant operations dashboard designed to make store performance and key metrics easier to monitor.",
          href: "https://www.figma.com/proto/v9EZZR3QQBdHmtnY0GzQ6I/kfc?node-id=207-1805&t=sem1q1lUNkPEiHah-1&starting-point-node-id=207%3A1805",
        },
        {
          title: "Proglint",
          image: proglint,
          description: "A business website experience showcasing Proglint's digital services and focused industries.",
          href: "https://www.figma.com/proto/RV0bCkO97DRxtm8ki4Ii6J/proglint-v1?node-id=792-532&t=nI2OZxo0ViePZ4IB-1&starting-point-node-id=792%3A532",
        },
        {
          title: "CAI",
          image: cai,
          description: "A streamlined digital product experience that helps users navigate information and complete key tasks.",
          href: "https://www.figma.com/proto/OgFZi1a43erhsziUusOGhg/CVI?node-id=1201-94532&t=ipBZeJuExiCr48T0-1",
        },
        
        {
          title: "Aariwork",
          image: aariwork,
          description: "Aariwork website experience presenting handcrafted blouse designs, services, and recent work.",
          href: "https://www.figma.com/proto/Jla1B9tn88cbopF8NMRddo/aari-work?node-id=16-156&t=4XYeYzL7bVDecl7F-1&starting-point-node-id=16%3A156",
        },
        
        {
          title: "Ancita",
          image: ancita,
          description: "A digital experience designed around clear navigation and intuitive user flows.",
          href: "https://www.figma.com/proto/En0GqL9rzJWJOM8VB9ukyV/Ancita?node-id=0-1&t=89ZXQWTRmbHPJviL-1",
        },
        {
          title: "Live Agent",
          image: liveAgent,
          description: "A customer support experience that connects users with live agents to resolve issues efficiently.",
          href: "https://www.figma.com/proto/NDmWiFU7E2hjAg702gDwW1/live-agent?node-id=1-2&t=VtsQXlfn6hhepeoK-1",
        },
      ]}
    />
  );
}
