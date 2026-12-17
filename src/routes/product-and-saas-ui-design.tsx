import { createFileRoute } from "@tanstack/react-router";

import aariWork from "@/assets/Images/Product_and_SaaS_UI_Design/aari-work.jpg";
import anciat from "@/assets/Images/Product_and_SaaS_UI_Design/anciat.png";
import kfc from "@/assets/Images/Product_and_SaaS_UI_Design/kfc.jpg";
import proglint from "@/assets/Images/Product_and_SaaS_UI_Design/proglint.jpg";
import { WorkGalleryPage } from "@/components/WorkGalleryPage";

export const Route = createFileRoute("/product-and-saas-ui-design")({
  head: () => ({
    meta: [
      { title: "Product & SaaS UI Design — Thomas Sathish" },
      { name: "description", content: "Product and SaaS UI design projects by Thomas Sathish." },
    ],
  }),
  component: ProductAndSaaSUIDesignPage,
});

function ProductAndSaaSUIDesignPage() {
  return (
    <WorkGalleryPage
      eyebrow="Product & SaaS UI Design"
      title="Product interfaces designed to scale."
      description="Selected product and SaaS projects shaped around usable workflows, clear interfaces, and consistent visual systems."
      items={[
        {
          title: "Proglint",
          image: proglint,
          description: "A business website presenting Proglint's digital products, services, and solutions.",
          href: "https://www.proglint.com",
        },
        {
          title: "KFC",
          image: kfc,
          description: "A quick-service restaurant experience for exploring the menu and placing orders.",
          href: "https://dev-qsr.proglint.com",
        },
        {
          title: "Anciat",
          image: anciat,
          description: "A restaurant ordering experience designed to make browsing and selecting items straightforward.",
          href: "https://dev-qsr.proglint.com",
        },
        {
          title: "Aari Work",
          image: aariWork,
          description: "A portfolio showcasing Aari embroidery designs, custom work, and traditional craftsmanship.",
          href: "https://thomassathish-ux.github.io/Thanishaaariwork/index.html",
        },
      ]}
    />
  );
}
