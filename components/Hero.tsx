import { profile } from "@/lib/resume";

export default function Hero() {
  return (
    <section id="top" className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-20 sm:py-28">
        <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
          {profile.title}
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          {profile.name}
        </h1>
        <p className="max-w-2xl text-lg text-slate-600">{profile.tagline}</p>
        <div className="flex flex-wrap gap-3 text-sm text-slate-500">
          <span>{profile.location}</span>
          <span aria-hidden="true">•</span>
          <span>{profile.phone}</span>
          <span aria-hidden="true">•</span>
          <a href={`mailto:${profile.email}`} className="text-teal-700 hover:underline">
            {profile.email}
          </a>
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href="#experience"
            className="rounded-full bg-teal-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-800"
          >
            View experience
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-teal-700 hover:text-teal-700"
          >
            {profile.linkedin}
          </a>
        </div>
      </div>
    </section>
  );
}
