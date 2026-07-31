import Section from "@/components/Section";
import { experience } from "@/lib/resume";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Professional Experience">
      <div className="space-y-10">
        {experience.map((role) => (
          <article key={role.title + role.dates} className="grid gap-4 sm:grid-cols-[200px_1fr]">
            <div>
              <p className="text-sm font-semibold text-teal-700">{role.dates}</p>
              <p className="mt-1 text-sm text-slate-500">
                {role.company}
                <br />
                {role.location}
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">{role.title}</h3>
              <ul className="mt-3 space-y-2">
                {role.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2 text-sm leading-relaxed text-slate-600">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-teal-700" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
