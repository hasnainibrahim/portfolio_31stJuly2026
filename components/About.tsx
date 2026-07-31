import Section from "@/components/Section";
import { summary, languages, availability } from "@/lib/resume";

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="Professional Summary">
      <p className="max-w-3xl text-base leading-relaxed text-slate-600">{summary}</p>
      <div className="mt-8 flex flex-wrap gap-8 text-sm text-slate-600">
        <div>
          <p className="font-semibold text-slate-900">Languages</p>
          <p className="mt-1">
            {languages.map((l) => `${l.name} (${l.level})`).join(" · ")}
          </p>
        </div>
        <div>
          <p className="font-semibold text-slate-900">Availability</p>
          <p className="mt-1">{availability}</p>
        </div>
      </div>
    </Section>
  );
}
