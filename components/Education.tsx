import Section from "@/components/Section";
import { education, certifications } from "@/lib/resume";

export default function Education() {
  return (
    <Section id="education" eyebrow="Background" title="Education & Certifications" className="bg-slate-50">
      <div className="grid gap-10 sm:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Education
          </h3>
          <div className="mt-4">
            <p className="font-semibold text-slate-900">{education.degree}</p>
            <p className="text-sm text-slate-500">{education.dates}</p>
            <p className="mt-1 text-sm text-slate-600">{education.school}</p>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Certifications
          </h3>
          <ul className="mt-4 space-y-4">
            {certifications.map((cert) => (
              <li key={cert.name}>
                <p className="font-semibold text-slate-900">{cert.name}</p>
                <p className="text-sm text-slate-600">
                  {cert.issuer} — {cert.year}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
