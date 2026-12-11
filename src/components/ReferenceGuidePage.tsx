import {useMemo, useState} from 'react';
import {ArrowRight, Calculator, FileText, Search} from 'lucide-react';
import {
  IRS_2027_BOX_12_CODES,
  W2_COPY_DESIGNATIONS,
} from '../documents/us-w2-2025/box12Codes';
import {
  CHILD_TAX_CREDIT_2027,
  ELECTIVE_DEFERRAL_LIMIT_2027,
  FILING_STATUS_OPTIONS,
  SOCIAL_SECURITY_MAX_TAX_2027,
  SOCIAL_SECURITY_WAGE_BASE_2027,
  STATUTORY_BRACKETS_2027,
  type FilingStatus,
} from '../simulation/pub15t2027';

function fmtUsdWhole(n: number): string {
  return `$${n.toLocaleString('en-US')}`;
}

export function ReferenceGuidePage({
  onOpenW2,
  onOpen1099,
  onOpenSimulator,
}: {
  onOpenW2: () => void;
  onOpen1099?: () => void;
  onOpenSimulator: () => void;
}) {
  const [box12Query, setBox12Query] = useState('');
  const [bracketStatus, setBracketStatus] = useState<FilingStatus>('single');

  const filteredCodes = useMemo(() => {
    const q = box12Query.trim().toLowerCase();
    if (!q) return IRS_2027_BOX_12_CODES;
    return IRS_2027_BOX_12_CODES.filter(
      (entry) =>
        entry.code.toLowerCase().includes(q) ||
        entry.title.toLowerCase().includes(q) ||
        entry.plainEnglish.toLowerCase().includes(q) ||
        entry.whereItGoes.toLowerCase().includes(q)
    );
  }, [box12Query]);

  const stdDeductionForStatus = (status: FilingStatus): number =>
    FILING_STATUS_OPTIONS.find((s) => s.id === status)?.standardDeduction2027 ?? 16600;

  const activeBrackets = STATUTORY_BRACKETS_2027[bracketStatus];
  const activeStdDed = stdDeductionForStatus(bracketStatus);

  return (
    <div className="mx-auto w-full max-w-[1040px] space-y-8 pb-10">
      {/* Top 2027 Key Thresholds Strip */}
      <section aria-label="2027 IRS Key Limits">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <h2 className="font-display text-lg font-bold text-slate-950">
            2027 IRS Statutory Numbers at a Glance
          </h2>
          <span className="font-mono text-xs text-slate-500">
            Rev. Proc. 2026-35 · 2027 Pub. 15-T · OBBBA (P.L. 119-21)
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            {
              label: 'Std Deduction (Single)',
              value: fmtUsdWhole(stdDeductionForStatus('single')),
            },
            {
              label: 'Std Deduction (Joint)',
              value: fmtUsdWhole(stdDeductionForStatus('married_joint')),
            },
            {
              label: 'Std Deduction (HoH)',
              value: fmtUsdWhole(stdDeductionForStatus('head_of_household')),
            },
            {
              label: 'SS Wage Base (6.2%)',
              value: fmtUsdWhole(SOCIAL_SECURITY_WAGE_BASE_2027),
              sub: `Max $${SOCIAL_SECURITY_MAX_TAX_2027.toLocaleString()}`,
            },
            {
              label: '401(k) / 403(b) Cap',
              value: fmtUsdWhole(ELECTIVE_DEFERRAL_LIMIT_2027),
              sub: 'Catch-up $8.5k / $11.75k',
            },
            {
              label: 'Child Tax Credit (<17)',
              value: fmtUsdWhole(CHILD_TAX_CREDIT_2027),
              sub: 'W-4 Step 3 per child',
            },
          ].map((item) => (
            <div key={item.label} className="border border-slate-300 bg-white p-3.5">
              <span className="block text-[11px] font-medium text-slate-500 leading-tight">
                {item.label}
              </span>
              <span className="mt-1.5 block font-mono text-lg font-bold text-slate-950 tabular-nums">
                {item.value}
              </span>
              {item.sub && (
                <span className="mt-0.5 block font-mono text-[10.5px] text-slate-500 tabular-nums">
                  {item.sub}
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 2027 Marginal Tax Brackets */}
      <section
        aria-label="2027 Federal Income Tax Brackets"
        className="border border-slate-300 bg-white p-5 sm:p-6"
      >
        <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-950">
              2027 Federal Income Tax Brackets
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              Applied after subtracting your 2027 Standard Deduction (Rev. Proc. 2026-35 &amp; Pub.
              15-T).
            </p>
          </div>

          <div
            role="group"
            aria-label="Filing status bracket table"
            className="inline-flex border border-slate-300 bg-white p-0.5 self-start sm:self-auto"
          >
            {FILING_STATUS_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setBracketStatus(opt.id)}
                className={[
                  'px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap',
                  bracketStatus === opt.id
                    ? 'bg-slate-950 text-white'
                    : 'text-slate-600 hover:text-slate-950',
                ].join(' ')}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-300 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-2 pr-4">Marginal Rate</th>
                <th className="py-2 pr-4">Taxable Income Range (After Std Deduction)</th>
                <th className="py-2 text-right">Approx. Gross Salary Equivalent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {activeBrackets.map((bracket, idx) => {
                const nextBracket = activeBrackets[idx + 1];
                const start = bracket.start;
                const end = nextBracket ? nextBracket.start : null;
                return (
                  <tr key={bracket.rate} className="hover:bg-slate-50/80">
                    <td className="py-2.5 pr-4 font-mono font-bold text-blue-700 tabular-nums">
                      {Math.round(bracket.rate * 100)}%
                    </td>
                    <td className="py-2.5 pr-4 font-mono text-slate-900 tabular-nums">
                      {fmtUsdWhole(start)} &ndash;{' '}
                      {end !== null ? fmtUsdWhole(end) : 'and above'}
                    </td>
                    <td className="py-2.5 text-right font-mono text-slate-600 tabular-nums">
                      {fmtUsdWhole(start + activeStdDed)} &ndash;{' '}
                      {end !== null ? fmtUsdWhole(end + activeStdDed) : 'and above'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Searchable 2027 Box 12 Code Explorer */}
      <section
        aria-label="2027 Form W-2 Box 12 Code Directory"
        className="border border-slate-300 bg-white p-5 sm:p-6"
      >
        <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-950">
              2027 Form W-2 Box 12 Code Directory
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              Includes pre-tax deferrals, HSA (Code W), health cost (Code DD), plus OBBBA codes{' '}
              <strong className="font-mono text-slate-900">TP</strong>,{' '}
              <strong className="font-mono text-slate-900">TT</strong>, and{' '}
              <strong className="font-mono text-slate-900">TA</strong>.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={box12Query}
              onChange={(e) => setBox12Query(e.target.value)}
              placeholder="Search code or keyword (D, W, TP, TT...)"
              aria-label="Search 2027 Box 12 codes"
              className="w-full border border-slate-300 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {filteredCodes.map((entry) => {
            const isObbba = entry.code === 'TP' || entry.code === 'TT' || entry.code === 'TA';
            return (
              <div
                key={entry.code}
                className={[
                  'border p-3.5',
                  isObbba ? 'border-blue-300 bg-blue-50/35' : 'border-slate-200 bg-slate-50/50',
                ].join(' ')}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="bg-slate-950 px-2 py-0.5 font-mono text-xs font-bold text-white">
                      {entry.code}
                    </span>
                    {isObbba && (
                      <span className="border border-blue-700/30 bg-blue-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-blue-900">
                        OBBBA
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-medium text-slate-500">
                    {entry.taxTreatment}
                  </span>
                </div>
                <p className="mt-2 text-xs font-bold text-slate-950">{entry.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">{entry.plainEnglish}</p>
                <p className="mt-1.5 text-[11px] text-slate-500">
                  <strong className="text-slate-700">Where it goes:</strong> {entry.whereItGoes}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* The 6 Official Form W-2 Copies */}
      <section
        aria-label="Form W-2 Six Copy Designations"
        className="border border-slate-300 bg-white p-5 sm:p-6"
      >
        <div className="border-b border-slate-200 pb-3.5">
          <h2 className="font-display text-lg font-bold text-slate-950">
            All 6 Form W-2 Copies Explained
          </h2>
          <p className="mt-0.5 text-xs text-slate-600">
            Receiving Copies B, C, and 2 in one packet is normal—each serves a different filing
            purpose for the same income.
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {W2_COPY_DESIGNATIONS.map((copy) => (
            <div
              key={copy.copy}
              className={[
                'border p-3.5',
                copy.copy === 'Copy B'
                  ? 'border-blue-700 bg-blue-50/40'
                  : 'border-slate-200 bg-white',
              ].join(' ')}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-sm font-bold text-slate-950">{copy.copy}</span>
                <span className="text-[11px] font-medium text-slate-500">{copy.recipient}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{copy.purpose}</p>
            </div>
          ))}
        </div>

        {/* Cross-page CTAs */}
        <div className="mt-5 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={onOpenW2}
            className="inline-flex items-center gap-1.5 border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-900 hover:border-slate-950 cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" />
            Explore Interactive W-2
          </button>
          {onOpen1099 && (
            <button
              type="button"
              onClick={onOpen1099}
              className="inline-flex items-center gap-1.5 border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-900 hover:border-slate-950 cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" />
              Explore Form 1099-NEC ($2,100 Rule)
            </button>
          )}
          <button
            type="button"
            onClick={onOpenSimulator}
            className="inline-flex items-center gap-1.5 bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 cursor-pointer"
          >
            <Calculator className="h-3.5 w-3.5" />
            Open 2027 Pub 15-T Simulator
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
}
