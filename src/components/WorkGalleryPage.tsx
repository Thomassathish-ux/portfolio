import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { NewsletterFooter } from "@/components/NewsletterFooter";

type WorkGalleryItem = {
  title: string;
  image: string;
  description?: string;
  href?: string;
};

type WorkGalleryPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  items: WorkGalleryItem[];
};

const wrap = "mx-auto w-full max-w-[1350px] px-2";

export function WorkGalleryPage({ eyebrow, title, description, items }: WorkGalleryPageProps) {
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

      <section className={`${wrap} relative z-10 pb-[64px] pt-[100px]`}>
        <p className="font-body text-[12px] uppercase tracking-tight text-[oklch(0.62_0.23_25)]"><span className="opacity-60">// </span>{eyebrow}</p>
        <h1 className="mt-[22px] max-w-[850px] font-heading text-[38px] leading-[1.18] font-normal text-[oklch(0.97_0.01_20)] md:text-[62px]">{title}</h1>
        <p className="mt-[20px] max-w-[660px] text-[16px] font-light leading-[1.7] text-[oklch(0.82_0.01_20)]">{description}</p>
      </section>

      <section className={`${wrap} relative z-10 pb-[110px]`}>
        <div className="grid gap-5 sm:grid-cols-2">
          {items.map((item) => {
            const card = (
              <article className="overflow-hidden rounded-[12px] border border-foreground/10 bg-foreground/[0.03] transition-[border-color,box-shadow] duration-500 ease-in-out hover:border-brand-soft/40 hover:shadow-[var(--shadow-glow)]">
                <div className="relative aspect-[16/10] overflow-hidden bg-black/20">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-[1.04]"
                  />
                  {item.description && (
                    <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#08101f]/95 via-[#08101f]/75 to-transparent p-5 opacity-100 transition-opacity duration-500 ease-in-out md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
                      <h2 className="font-heading text-[20px] font-medium text-foreground">{item.title}</h2>
                      <p className="mt-2 text-[13px] leading-relaxed text-foreground/80">{item.description}</p>
                      {item.href && (
                        <span className="mt-4 inline-flex items-center gap-2 font-display text-[10px] uppercase tracking-[0.12em] text-brand-soft">
                          View Project <ArrowUpRight className="size-4" />
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <h2 className="px-5 py-5 font-heading text-[18px] font-medium text-foreground transition-colors duration-500 group-hover:text-brand-soft">{item.title}</h2>
              </article>
            );

            return item.href ? (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${item.title} project in a new tab`}
                className="group block cursor-pointer"
              >
                {card}
              </a>
            ) : (
              <div key={item.title} className="group">{card}</div>
            );
          })}
        </div>
      </section>

      <NewsletterFooter />
    </main>
  );
}
