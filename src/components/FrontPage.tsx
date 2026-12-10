import {ArrowRight} from 'lucide-react';

const UPCOMING_REPORTS = [
  {
    code: 'Form W-4',
    title: "Employee's Withholding Certificate",
    summary: 'How your filing status, dependents, and extra withholding instruct payroll.',
  },
  {
    code: 'Form 1099-NEC',
    title: 'Nonemployee Compensation',
    summary: 'Freelance, contract, and self-employment income reported without tax withheld.',
  },
  {
    code: 'Form 1099-INT / DIV',
    title: 'Interest & Dividend Statements',
    summary: 'Bank interest, ordinary dividends, and qualified capital distributions.',
  },
  {
    code: 'Form 1040',
    title: 'U.S. Individual Income Tax Return',
    summary: 'See where every W-2 and 1099 box lands when settling up with the IRS.',
  },
];

export function FrontPage({onOpenUSW2}: {onOpenUSW2: () => void}) {
  return (
    <div className="mx-auto flex w-full max-w-[820px] flex-1 flex-col justify-center px-4 py-12 sm:px-6 sm:py-16">
      {/* Editorial Hero */}
      <header className="border-b border-slate-300 pb-8">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
          BOTTOMLINE · Interactive Financial Document Guide
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.08]">
          Bottom line: You owe Uncle Sam.
        </h1>
        <p className="mt-3 text-lg text-slate-600 sm:text-xl">
          Or maybe he owes you? Let&apos;s find out.
        </p>
      </header>

      {/* Primary Live Report Link: US W-2 */}
      <section aria-label="Available reports" className="mt-8">
        <button
          type="button"
          onClick={onOpenUSW2}
          className="group flex w-full items-center justify-between gap-6 border-[1.5px] border-slate-900 bg-white px-6 py-6 text-left transition-colors hover:border-blue-700 hover:bg-blue-50/25 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-mono font-bold text-blue-700">IRS FORM W-2</span>
              <span aria-hidden="true">·</span>
              <span>Tax Year 2025</span>
              <span aria-hidden="true">·</span>
              <span>Interactive Copy B &amp; Pub 15-T</span>
            </div>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-950 group-hover:text-blue-800">
              US W-2
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              Explore every box on your Wage and Tax Statement, enter your own numbers with live
              recalculations, and check paycheck withholding against IRS Publication 15-T.
            </p>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white transition-colors group-hover:bg-blue-700 whitespace-nowrap">
            Open US W-2
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </button>
      </section>

      {/* Coming Soon Section */}
      <section aria-label="Upcoming reports" className="mt-10 border-t border-slate-200 pt-7">
        <h2 className="font-display text-base font-bold text-slate-900">
          New reports coming soon
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Additional interactive tax, payroll, and employment documents are in development.
        </p>

        <div className="mt-4 divide-y divide-slate-200 border border-slate-200 bg-white/70">
          {UPCOMING_REPORTS.map((item) => (
            <div
              key={item.code}
              className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-bold text-slate-500 shrink-0">
                  {item.code}
                </span>
                <span className="text-sm font-semibold text-slate-800">{item.title}</span>
              </div>
              <span className="text-xs text-slate-500">{item.summary}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
