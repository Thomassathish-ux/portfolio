export function NewsletterFooter() {
  return (
    <section id="newsletter" className="relative mt-[100px] overflow-hidden pt-[100px]">
      <div aria-hidden="true" className="pointer-events-none absolute top-0 left-1/2 z-0 aspect-[2/1] w-[min(calc(100vw_-_16px),1200px)] -translate-x-1/2 overflow-hidden">
        <div className="absolute top-6 left-6 aspect-square w-[calc(100%_-_48px)] rounded-full shadow-[0_-6px_30px_oklch(0.6_0.2_290/0.9),inset_0_10px_40px_oklch(0.55_0.2_290/0.5)]" />
      </div>
      <div className="relative z-10 px-6 text-center">
        <p className="font-body text-[14px] uppercase tracking-tight text-label">I'm excited to hear from you!</p>
        <h2 className="mt-[18px] font-heading text-[30px] leading-[1.35] text-heading md:text-[36px]">
          Let’s work together on your <br />next project
        </h2>
        <div className="mx-auto mt-[34px] flex h-[42px] max-w-[422px] items-center rounded-full border border-foreground/40 bg-foreground/5 p-[3px]">
          <span className="min-w-0 flex-1 truncate px-5 text-left text-[10px] text-muted-foreground sm:text-lg">
            thomassathishuiux@gmail.com
          </span>
          <a
            href="mailto:thomassathishuiux@gmail.com"
            className="inline-flex h-full shrink-0 items-center rounded-full bg-[image:var(--gradient-cta)] px-[26px] text-[12px] font-medium uppercase text-foreground"
          >
            Email
          </a>
        </div>
        <a
          href="tel:+918610541234"
          className="mt-4 inline-block font-body text-md text-label transition-colors hover:text-heading"
        >
          +91 86105 41234
        </a>
      </div>
      <footer className="relative z-10 mx-auto mt-[82px] flex w-[calc(100%-16px)] max-w-[1300px] flex-col justify-between gap-3 border-t border-border py-[24px] px-2 text-[13px] md:flex-row">
        <p>
          Copyright © {new Date().getFullYear()} . All Rights Reserved | Designed by{" "}
          <a href={`${import.meta.env.BASE_URL}#home`} className="underline">
            Thomas Sathish
          </a>
        </p>
        <p className="flex gap-3">
          <a href={`${import.meta.env.BASE_URL}#home`}>Privacy &amp; Policy</a>
          <a href={`${import.meta.env.BASE_URL}#home`}>Terms &amp; Condition</a>
        </p>
      </footer>
    </section>
  );
}
