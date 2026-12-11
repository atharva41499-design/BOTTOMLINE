import {ArrowRight, X} from 'lucide-react';
import {useDocumentEngine} from './engine/DocumentEngineContext';

export function WageBridgePanel({onClose}: {onClose: () => void}) {
  const {document, selectField, setActiveSide} = useDocumentEngine();
  const steps = document.wageBridgeSteps ?? [];

  return (
    <section
      aria-label="How Gross Pay Connects to W-2 Boxes"
      className="mb-5 border border-slate-300 bg-white p-5 text-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-3.5">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-950">
            How Your Paycheck Reaches Boxes 1, 3, 5, and 16
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 max-w-2xl">
            Why do Box 1 and Box 3 show different dollar amounts on the same W-2? Different
            taxes exempt different pre-tax benefits. Click any step below to highlight that
            box on the form.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close wage bridge"
          className="inline-flex items-center gap-1 border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
          Close
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step, index) => {
          const isClickable = Boolean(step.fieldId);
          return (
            <button
              key={step.id}
              type="button"
              disabled={!isClickable}
              onClick={() => {
                if (step.fieldId) {
                  setActiveSide('front');
                  selectField(step.fieldId);
                }
              }}
              className={[
                'flex flex-col justify-between border border-slate-200 p-3.5 text-left transition-colors',
                isClickable
                  ? 'hover:border-blue-700 hover:bg-blue-50/45 cursor-pointer'
                  : 'bg-slate-50/70 cursor-default',
              ].join(' ')}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                  <span className="font-mono">0{index + 1}</span>
                  {step.delta && <span className="font-medium text-slate-600">{step.delta}</span>}
                </div>
                <p className="mt-1 text-xs font-semibold text-slate-900">{step.label}</p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-slate-600">{step.note}</p>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2">
                <span className="font-mono text-sm font-bold text-slate-950 tabular-nums">
                  {step.amount}
                </span>
                {isClickable && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-700">
                    Inspect on W-2
                    <ArrowRight className="h-3 w-3" />
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Crucial distinction: wages vs withholding vs liability */}
      <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-200 pt-3.5 text-xs md:grid-cols-3">
        <div>
          <p className="font-semibold text-slate-900">1. Taxable Wages (Boxes 1, 3, 5, 16)</p>
          <p className="mt-0.5 leading-relaxed text-slate-600">
            What you earned subject to each specific tax rule—NOT cash you owe.
          </p>
        </div>
        <div>
          <p className="font-semibold text-slate-900">2. Taxes Withheld (Boxes 2, 4, 6, 17, 19)</p>
          <p className="mt-0.5 leading-relaxed text-slate-600">
            Paycheck pre-payments already sent to tax agencies during 2027 on your behalf.
          </p>
        </div>
        <div>
          <p className="font-semibold text-slate-900">3. Final Tax Liability (Form 1040)</p>
          <p className="mt-0.5 leading-relaxed text-slate-600">
            Calculated when you file your return after deductions and credits; compared against
            Box 2 to find your refund or balance due.
          </p>
        </div>
      </div>
    </section>
  );
}
