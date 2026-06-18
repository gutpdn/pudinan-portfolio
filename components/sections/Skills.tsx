import { site } from "@/data/site";
import { RevealText } from "@/components/ui/RevealText";

export function Skills() {
  const groups = Object.entries(site.skills);

  return (
    <section className="border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          ✦ Capabilities
        </p>
        <h2 className="mb-14 font-display text-3xl font-semibold md:text-5xl">
          <RevealText text="What I bring to a team" />
        </h2>
        <div className="grid gap-10 md:grid-cols-3">
          {groups.map(([label, items]) => (
            <div key={label}>
              <h3 className="mb-5 font-mono text-xs uppercase tracking-widest text-faint">
                {label}
              </h3>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li
                    key={item}
                    className="border-b border-line pb-3 text-lg text-fg"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
