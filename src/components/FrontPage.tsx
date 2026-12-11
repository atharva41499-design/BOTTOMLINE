import {motion, useReducedMotion} from 'motion/react';
import {ArrowRight, BookOpen, Calculator} from 'lucide-react';

const UPCOMING_REPORTS = [
  {
    code: 'Form W-4',
    title: "Employee's Withholding Certificate",
    summary: 'How your filing status, dependents, and extra withholding instruct payroll.',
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

export function FrontPage({
  onOpenUSW2,
  onOpenUS1099,
  onOpenSimulator,
  onOpenReference,
}: {
  onOpenUSW2: () => void;
  onOpenUS1099: () => void;
  onOpenSimulator: () => void;
  onOpenReference: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mx-auto flex w-full max-w-[960px] flex-1 flex-col justify-center px-4 py-10 sm:px-6 sm:py-14">
      {/* Editorial Hero */}
      <motion.header
        initial={prefersReducedMotion ? false : {opacity: 0, y: 10}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
        className="border-b border-slate-300 pb-7"
      >
        <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
          BOTTOMLINE · 2027 IRS Edition (Rev. Proc. 2026-35 &amp; Pub. 15-T)
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.08]">
          Bottom line: You owe Uncle Sam.
        </h1>
        <p className="mt-3 text-lg text-slate-600 sm:text-xl">
          Or maybe he owes you? Let&apos;s find out.
        </p>
      </motion.header>

      {/* Primary Live IRS Document Links: US W-2 & US 1099-NEC */}
      <motion.section
        aria-label="Published interactive IRS forms"
        initial={prefersReducedMotion ? false : {opacity: 0, y: 12}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.32, delay: 0.05, ease: [0.16, 1, 0.3, 1]}}
        className="mt-7 space-y-3"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {/* US Form W-2 */}
          <button
            type="button"
            onClick={onOpenUSW2}
            className="group flex flex-col justify-between gap-5 border-[1.5px] border-slate-900 bg-white px-6 py-6 text-left transition-all hover:border-blue-700 hover:bg-blue-50/25 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-mono font-bold text-blue-700">IRS FORM W-2</span>
                <span aria-hidden="true">·</span>
                <span>2027 Employees</span>
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-950 group-hover:text-blue-800">
                US W-2
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Explore every box on your 2027 Wage and Tax Statement, enter your own salary and
                401(k) codes, and watch FICA and federal withholding ripple live.
              </p>
            </div>

            <span className="inline-flex w-fit items-center gap-1.5 bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white transition-colors group-hover:bg-blue-700 whitespace-nowrap">
              Open US W-2
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </button>

          {/* US Form 1099-NEC (Newly Published!) */}
          <button
            type="button"
            onClick={onOpenUS1099}
            className="group flex flex-col justify-between gap-5 border-[1.5px] border-slate-900 bg-white px-6 py-6 text-left transition-all hover:border-blue-700 hover:bg-blue-50/25 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-mono font-bold text-blue-700">IRS FORM 1099-NEC</span>
                <span aria-hidden="true">·</span>
                <span>2027 Contractors ($2,100+)</span>
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-950 group-hover:text-blue-800">
                US 1099-NEC
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Decode Copy B boxes 1a–1d and backup withholding, enter your freelance earnings and
                Schedule C expenses, and estimate 15.3% SE tax + quarterly 1040-ES.
              </p>
            </div>

            <span className="inline-flex w-fit items-center gap-1.5 bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white transition-colors group-hover:bg-blue-700 whitespace-nowrap">
              Open US 1099-NEC
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </button>
        </div>

        {/* Dedicated Companion Pages */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={onOpenSimulator}
            className="group flex items-start justify-between gap-4 border border-slate-300 bg-white px-5 py-4 text-left transition-colors hover:border-blue-700 hover:bg-blue-50/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-blue-700">
                <Calculator className="h-3.5 w-3.5" />
                <span>2027 PUB 15-T &amp; W-4</span>
              </div>
              <h3 className="mt-1 font-display text-base font-bold text-slate-950 group-hover:text-blue-800">
                Paycheck Withholding Simulator
              </h3>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                Calculate 2027 per-paycheck federal withholding ($16,600 / $33,200 std deduction,
                $2,200 child credit) with the marginal bracket curve.
              </p>
            </div>
            <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-700" />
          </button>

          <button
            type="button"
            onClick={onOpenReference}
            className="group flex items-start justify-between gap-4 border border-slate-300 bg-white px-5 py-4 text-left transition-colors hover:border-blue-700 hover:bg-blue-50/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-slate-700">
                <BookOpen className="h-3.5 w-3.5" />
                <span>2027 REFERENCE DIRECTORY</span>
              </div>
              <h3 className="mt-1 font-display text-base font-bold text-slate-950 group-hover:text-blue-800">
                Box 12 Codes, Tax Tables &amp; Copies
              </h3>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                Look up 2027 Box 12 codes (including OBBBA TP, TT, TA), Rev. Proc. 2026-35 brackets,
                $192,300 SS cap, and all 6 W-2 copies.
              </p>
            </div>
            <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-700" />
          </button>
        </div>
      </motion.section>

      {/* Coming Soon Section */}
      <motion.section
        aria-label="Upcoming reports"
        initial={prefersReducedMotion ? false : {opacity: 0, y: 12}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.34, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
        className="mt-9 border-t border-slate-200 pt-7"
      >
        <h2 className="font-display text-base font-bold text-slate-900">
          New reports coming soon
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Additional interactive tax, payroll, and employment documents are in development.
        </p>

        <div className="mt-4 divide-y divide-slate-200 border border-slate-200 bg-white/80">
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
      </motion.section>
    </div>
  );
}
