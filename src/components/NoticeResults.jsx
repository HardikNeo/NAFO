import { districts } from "../lib/progress.js";
import {
  PENDING_RESULTS_MESSAGE,
  getResultsMeta,
  getStaticRows,
} from "../lib/resultsData.js";

const LIST_SECTIONS = [
  { key: "selected", label: "Selected" },
  { key: "waitlisted", label: "Waitlisted" },
];

function orderByMarks(rows) {
  return [...rows].sort(
    (a, b) => (b.marks ?? -Infinity) - (a.marks ?? -Infinity),
  );
}

export default function NoticeResults() {
  return (
    <section className="reveal mt-20 border-t border-brand-navy/15 pt-14">
      <header className="max-w-3xl">
        <span className="kicker">Pre-National Round</span>
        <h2 className="mt-5 text-3xl font-black tracking-tight text-brand-navy sm:text-4xl">
          Selected &amp; Waitlisted Candidates
        </h2>
        <p className="mt-4 leading-relaxed text-brand-navy/75">
          Complete selected and waitlisted candidate lists for all districts.
        </p>
      </header>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {districts.map((district) => {
          const meta = getResultsMeta(district.slug);
          const selected = orderByMarks(
            getStaticRows(district.slug, "selected") ?? [],
          );
          const waitlisted = orderByMarks(
            getStaticRows(district.slug, "waitlisted") ?? [],
          );
          const pending =
            meta.pending || (selected.length === 0 && waitlisted.length === 0);

          return (
            <article
              key={district.slug}
              className="border border-brand-navy/15 bg-white p-8"
            >
              <header className="border-b border-brand-navy/15 pb-5">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-sienna">
                  {district.province}
                </p>
                <h3 className="mt-3 text-2xl font-extrabold leading-snug text-brand-navy">
                  {district.name}
                </h3>
              </header>

              {meta.note ? (
                <p className="mt-5 border-l-2 border-brand-sienna bg-brand-cream px-4 py-3 text-sm font-semibold leading-relaxed text-brand-navy">
                  {meta.note}
                </p>
              ) : null}

              {pending ? (
                <div className="mt-6 border border-dashed border-brand-navy/25 px-5 py-8 text-center">
                  <p className="text-sm font-semibold leading-relaxed text-brand-navy">
                    {PENDING_RESULTS_MESSAGE}
                  </p>
                </div>
              ) : (
                <div className="mt-6 grid gap-8 sm:grid-cols-2">
                  {LIST_SECTIONS.map(({ key, label }) => {
                    const rows = key === "selected" ? selected : waitlisted;

                    return (
                      <div key={key}>
                        <div className="flex items-center justify-between gap-3 border-b border-brand-navy/10 pb-2">
                          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
                            {label}
                          </h4>
                          <span className="text-xs font-bold text-brand-slate">
                            {rows.length}
                          </span>
                        </div>
                        {rows.length > 0 ? (
                          <ol className="mt-4 space-y-3">
                            {rows.map((row, index) => (
                              <li
                                key={`${key}-${row.name}-${index}`}
                                className="flex gap-3"
                              >
                                <span className="font-serif text-base font-bold leading-6 text-brand-navy/35">
                                  {String(index + 1).padStart(2, "0")}
                                </span>
                                <div>
                                  <p className="text-sm font-bold leading-6 text-brand-navy">
                                    {row.name}
                                  </p>
                                  {row.school ? (
                                    <p className="text-xs leading-relaxed text-brand-navy/65">
                                      {row.school}
                                    </p>
                                  ) : null}
                                </div>
                              </li>
                            ))}
                          </ol>
                        ) : (
                          <p className="mt-4 text-sm leading-relaxed text-brand-navy/60">
                            No candidates in this list.
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
