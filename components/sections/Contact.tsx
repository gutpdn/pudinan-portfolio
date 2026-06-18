import { site } from "@/data/site";
import { RevealText } from "@/components/ui/RevealText";
import { Magnetic } from "@/components/ui/Magnetic";

export function Contact() {
  return (
    <section id="contact" className="border-t border-line py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6 text-center md:px-10">
        <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          ✦ Contact
        </p>
        <h2 className="mx-auto max-w-4xl font-display text-4xl font-semibold leading-[1.04] md:text-7xl">
          <RevealText text="Let's make something immersive" />
        </h2>

        <div className="mt-12 flex justify-center">
          <Magnetic>
            <a
              href={`mailto:${site.email}`}
              data-cursor
              className="inline-block rounded-full px-8 py-4 text-base font-medium text-white"
              style={{ background: "linear-gradient(100deg,#7a5cff,#c46cff)" }}
            >
              {site.email} ↗
            </a>
          </Magnetic>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-muted">
          {site.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-fg"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>

      <footer className="mt-24 border-t border-line md:mt-32">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-xs text-faint md:flex-row md:px-10">
          <span>
            © {new Date().getFullYear()} {site.name}. Built with Next.js, R3F
            &amp; Framer Motion.
          </span>
          <span>
            {site.location} · {site.role}
          </span>
        </div>
      </footer>
    </section>
  );
}
