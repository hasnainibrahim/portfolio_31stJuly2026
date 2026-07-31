import { profile } from "@/lib/resume";

export default function Contact() {
  return (
    <section id="contact" className="bg-slate-900">
      <div className="mx-auto max-w-5xl px-6 py-16 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-teal-400">
          Contact
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Let&apos;s talk about your books.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-300">
          Open to new opportunities in accounts payable/receivable, reconciliations, and
          financial reporting.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-500"
          >
            {profile.email}
          </a>
          <a
            href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
            className="rounded-full border border-slate-600 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-teal-500 hover:text-teal-400"
          >
            {profile.phone}
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-slate-600 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-teal-500 hover:text-teal-400"
          >
            LinkedIn
          </a>
        </div>
      </div>
      <footer className="border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {profile.name}. {profile.location}.
      </footer>
    </section>
  );
}
