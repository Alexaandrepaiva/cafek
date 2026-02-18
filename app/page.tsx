export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-6 py-14">
        <span className="inline-flex w-fit rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">
          cafek
        </span>
        <section className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Investment analysis workspace for valuation and scenario planning
          </h1>
          <p className="max-w-3xl text-lg text-slate-600">
            This project is bootstrapped with Next.js, Tailwind CSS, and Neon.
            It will ingest investment reports, run company valuation models, and
            score investment scenarios based on your strategy.
          </p>
        </section>
        <section className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-base font-semibold">Neon Connectivity</h2>
            <p className="mt-2 text-sm text-slate-600">
              Set <code>DATABASE_URL</code> in your environment and test:
              <code> /api/db/ping</code>
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-base font-semibold">Next step</h2>
            <p className="mt-2 text-sm text-slate-600">
              Add domain modules for report parsing, valuation engines, and
              strategy-based recommendation scoring.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
