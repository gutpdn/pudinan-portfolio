import { site } from "@/data/site";
import { RevealText } from "@/components/ui/RevealText";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-12 md:px-10">
        <div className="md:col-span-4">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
            ✦ About
          </p>
          <h2 className="font-display text-3xl font-semibold md:text-5xl">
            <RevealText text="Designer & maker" />
          </h2>
        </div>
        <div className="space-y-6 md:col-span-7 md:col-start-6">
          {site.about.map((p, i) => (
            <p key={i} className="text-lg leading-relaxed text-muted md:text-xl">
              {p}
            </p>
          ))}
          <div className="flex gap-10 pt-4">
            <div>
              <div className="font-display text-3xl font-semibold text-fg">
                5+
              </div>
              <div className="mt-1 text-sm text-faint">years designing</div>
            </div>
            <div>
              <div className="font-display text-3xl font-semibold text-fg">
                40+
              </div>
              <div className="mt-1 text-sm text-faint">products shipped</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
