import Section from "@/components/Section";
import { coreCompetencies } from "@/lib/resume";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Core Competencies" className="bg-slate-50">
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
        {coreCompetencies.map((skill) => (
          <li
            key={skill}
            className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700"
          >
            {skill}
          </li>
        ))}
      </ul>
    </Section>
  );
}
