import {useCallback, useEffect, useMemo, useState} from 'react';
import {MessageSquare, RotateCcw} from 'lucide-react';
import {useDocumentEngine} from './engine/DocumentEngineContext';
import {parseAmount} from '../documents/us-w2-2025/w2LiveState';
import {
  CHILD_TAX_CREDIT_2027,
  FILING_STATUS_OPTIONS,
  PAY_FREQUENCIES,
  runPub15TSimulation,
  type FilingStatus,
  type PayFrequencyId,
  type Pub15TSimulationInput,
  type Pub15TSimulationResult,
} from '../simulation/pub15t2027';
import {Pub15TGraph} from './Pub15TGraph';

const DEFAULT_INPUT: Pub15TSimulationInput = {
  grossAnnualSalary: 96000,
  payFrequency: 'biweekly',
  preTaxRetirementAnnual: 7200,
  preTaxBenefitsAnnual: 3000,
  filingStatus: 'single',
  step2Checkbox: false,
  qualifyingChildrenUnder17: 0,
  otherDependents: 0,
  otherCreditsAnnual: 0,
  step4aOtherIncomeAnnual: 0,
  step4bDeductionsAnnual: 0,
  step4cExtraWithholdingPerPay: 0,
};

const PRESETS: Array<{label: string; input: Pub15TSimulationInput}> = [
  {
    label: 'Maya Chen W-2 Sample ($96k)',
    input: DEFAULT_INPUT,
  },
  {
    label: 'Single · Two Jobs (Step 2 Checked)',
    input: {
      ...DEFAULT_INPUT,
      grossAnnualSalary: 85000,
      preTaxRetirementAnnual: 4000,
      preTaxBenefitsAnnual: 1800,
      filingStatus: 'single',
      step2Checkbox: true,
    },
  },
  {
    label: 'Married Jointly · 2 Children ($140k)',
    input: {
      ...DEFAULT_INPUT,
      grossAnnualSalary: 140000,
      preTaxRetirementAnnual: 10000,
      preTaxBenefitsAnnual: 4200,
      filingStatus: 'married_joint',
      step2Checkbox: false,
      qualifyingChildrenUnder17: 2,
    },
  },
];

function fmtMoney(val: number): string {
  return `$${val.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function Pub15TSimulator({
  onAskAssistant,
  onSimulationChange,
  w2SeedTrigger = 0,
}: {
  onAskAssistant: (summary: string) => void;
  onSimulationChange?: (input: Pub15TSimulationInput, result: Pub15TSimulationResult) => void;
  w2SeedTrigger?: number;
}) {
  const {w2Values, liveAnalysis, isUsingSample} = useDocumentEngine();

  const buildInputFromW2 = useCallback((): Pub15TSimulationInput => {
    const benefits = parseAmount(w2Values.preTaxHealthHsaAnnual);
    const grossFromHelper = parseAmount(w2Values.grossAnnualPay);
    const inferredGross =
      grossFromHelper > 0
        ? grossFromHelper
        : liveAnalysis.box5 > 0
          ? liveAnalysis.box5 + benefits
          : liveAnalysis.box1 + liveAnalysis.retirementDeferrals + benefits;

    return {
      ...DEFAULT_INPUT,
      grossAnnualSalary: Math.round(inferredGross > 0 ? inferredGross : DEFAULT_INPUT.grossAnnualSalary),
      preTaxRetirementAnnual: Math.round(liveAnalysis.retirementDeferrals),
      preTaxBenefitsAnnual: Math.round(benefits),
    };
  }, [liveAnalysis.box1, liveAnalysis.box5, liveAnalysis.retirementDeferrals, w2Values.grossAnnualPay, w2Values.preTaxHealthHsaAnnual]);

  const [input, setInput] = useState<Pub15TSimulationInput>(() =>
    w2SeedTrigger > 0 ? buildInputFromW2() : DEFAULT_INPUT
  );
  const [showWorksheet, setShowWorksheet] = useState<boolean>(true);

  useEffect(() => {
    if (w2SeedTrigger > 0) {
      setInput(buildInputFromW2());
    }
  }, [buildInputFromW2, w2SeedTrigger]);

  const result = useMemo(() => runPub15TSimulation(input), [input]);

  useEffect(() => {
    onSimulationChange?.(input, result);
  }, [input, onSimulationChange, result]);

  const update = <K extends keyof Pub15TSimulationInput>(
    key: K,
    value: Pub15TSimulationInput[K]
  ) => {
    setInput((prev) => ({...prev, [key]: value}));
  };

  const payTotal = Math.max(1, result.grossPerPay);
  const pctTakeHome = (result.estimatedNetFederalTakeHomePerPay / payTotal) * 100;
  const pctFed = (result.federalWithholdingPerPay / payTotal) * 100;
  const pctFica =
    ((result.socialSecurityPerPay + result.medicarePerPay) / payTotal) * 100;
  const pctPreTax = (result.preTaxPerPay / payTotal) * 100;

  const summaryForChat = `Gross $${input.grossAnnualSalary.toLocaleString()}/yr, ${
    input.payFrequency
  } (${result.periodsPerYear} pay periods), Pre-tax deductions $${(
    input.preTaxRetirementAnnual + input.preTaxBenefitsAnnual
  ).toLocaleString()}/yr, W-4 Filing Status: ${input.filingStatus}, Step 2(c) Multiple Jobs checked: ${
    input.step2Checkbox ? 'Yes' : 'No'
  }, Children under 17: ${input.qualifyingChildrenUnder17}, Other dependents: ${
    input.otherDependents
  }, Step 4(a) other income: $${input.step4aOtherIncomeAnnual}, Step 4(b) deductions: $${
    input.step4bDeductionsAnnual
  }, Step 4(c) extra withholding: $${input.step4cExtraWithholdingPerPay}/paycheck. Result: Federal income tax withheld = ${fmtMoney(
    result.federalWithholdingPerPay
  )} per paycheck (${fmtMoney(result.federalWithholdingAnnual)}/yr, effective ${result.effectiveFederalRateOnGross.toFixed(
    1
  )}%, top bracket ${Math.round(result.topMarginalRate * 100)}%).`;

  const w2Box2Gap = liveAnalysis.box2 - result.federalWithholdingAnnual;

  return (
    <div className="space-y-5">
      {/* Header & Presets Strip */}
      <div className="flex flex-col gap-3 border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>IRS Publication 15-T (2027)</span>
            <span aria-hidden="true">·</span>
            <span>Worksheet 1A Automated Payroll Method</span>
            <span aria-hidden="true">·</span>
            <span>2027 Form W-4</span>
          </div>
          <h2 className="mt-1 font-display text-xl font-bold text-slate-950">
            2027 Paycheck Federal Withholding Simulator
          </h2>
          <p className="mt-0.5 text-sm text-slate-600">
            Enter your pay details and 2027 Form W-4 elections to see exactly how much federal
            income tax is withheld each paycheck&mdash;and why.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!isUsingSample && (liveAnalysis.box1 > 0 || parseAmount(w2Values.grossAnnualPay) > 0) && (
            <button
              type="button"
              onClick={() => setInput(buildInputFromW2())}
              className="border border-blue-700 bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-900 hover:bg-blue-100 cursor-pointer whitespace-nowrap"
            >
              Load From My W-2
            </button>
          )}
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setInput(preset.input)}
              className="border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-blue-700 hover:bg-blue-50/50 cursor-pointer whitespace-nowrap"
            >
              {preset.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setInput(DEFAULT_INPUT)}
            className="inline-flex items-center gap-1 border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-950 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* LEFT COLUMN: Pay Setup + Authentic Form W-4 Controls */}
        <div className="space-y-4 lg:col-span-5">
          {/* Compensation & Pay Frequency */}
          <section className="border border-slate-300 bg-white p-5">
            <h3 className="font-display text-sm font-bold text-slate-950">
              1. Pay &amp; Pre-Tax Payroll Deductions
            </h3>

            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="sim-gross-salary"
                    className="text-xs font-semibold text-slate-700"
                  >
                    Gross Annual Salary
                  </label>
                  <div className="flex items-center border border-slate-300 bg-white px-2 py-1">
                    <span className="font-mono text-xs text-slate-500">$</span>
                    <input
                      id="sim-gross-salary"
                      type="number"
                      min={0}
                      max={1000000}
                      step={500}
                      value={input.grossAnnualSalary}
                      onChange={(e) =>
                        update('grossAnnualSalary', Math.max(0, Number(e.target.value) || 0))
                      }
                      className="w-24 text-right font-mono text-xs font-semibold text-slate-950 focus:outline-none tabular-nums"
                    />
                  </div>
                </div>
                <input
                  aria-label="Gross annual salary slider"
                  type="range"
                  min={15000}
                  max={350000}
                  step={1000}
                  value={Math.min(350000, input.grossAnnualSalary)}
                  onChange={(e) => update('grossAnnualSalary', Number(e.target.value))}
                  className="mt-2 w-full accent-blue-700 cursor-pointer"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-400">
                  <span>$15k</span>
                  <span>$100k</span>
                  <span>$200k</span>
                  <span>$350k</span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="sim-pay-freq"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Pay Frequency (Pay Periods per Year)
                </label>
                <select
                  id="sim-pay-freq"
                  value={input.payFrequency}
                  onChange={(e) => update('payFrequency', e.target.value as PayFrequencyId)}
                  className="mt-1.5 w-full border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-blue-700 focus:outline-none cursor-pointer"
                >
                  {PAY_FREQUENCIES.map((freq) => (
                    <option key={freq.id} value={freq.id}>
                      {freq.label} &mdash; {freq.description}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-3 border-t border-slate-100 pt-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="sim-401k"
                    className="block text-[11.5px] font-semibold text-slate-700"
                  >
                    Pre-Tax 401(k) / 403(b) ($/yr)
                  </label>
                  <input
                    id="sim-401k"
                    type="number"
                    min={0}
                    max={50000}
                    step={250}
                    value={input.preTaxRetirementAnnual}
                    onChange={(e) =>
                      update(
                        'preTaxRetirementAnnual',
                        Math.max(0, Number(e.target.value) || 0)
                      )
                    }
                    className="mt-1 w-full border border-slate-300 px-2.5 py-1.5 font-mono text-xs text-slate-950 focus:border-blue-700 focus:outline-none tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="sim-sec125"
                    className="block text-[11.5px] font-semibold text-slate-700"
                  >
                    Pre-Tax Health / HSA ($/yr)
                  </label>
                  <input
                    id="sim-sec125"
                    type="number"
                    min={0}
                    max={30000}
                    step={100}
                    value={input.preTaxBenefitsAnnual}
                    onChange={(e) =>
                      update('preTaxBenefitsAnnual', Math.max(0, Number(e.target.value) || 0))
                    }
                    className="mt-1 w-full border border-slate-300 px-2.5 py-1.5 font-mono text-xs text-slate-950 focus:border-blue-700 focus:outline-none tabular-nums"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Authentic Interactive Form W-4 Replica */}
          <section className="paper-sheet border-[1.5px] border-slate-900 bg-white">
            <div className="flex items-baseline justify-between border-b-[1.5px] border-slate-900 px-4 py-3">
              <div>
                <p className="text-[10px] font-medium text-slate-600">
                  Department of the Treasury · Internal Revenue Service
                </p>
                <h3 className="font-display text-base font-bold text-slate-950">
                  Form W-4 (2027) &mdash; Employee&apos;s Withholding Certificate
                </h3>
              </div>
              <span className="font-mono text-sm font-bold text-slate-900">2027</span>
            </div>

            {/* Step 1(c) Filing Status */}
            <div className="border-b border-slate-900 p-4">
              <p className="text-xs font-bold text-slate-950">
                Step 1(c): Filing Status
              </p>
              <div className="mt-2.5 space-y-2">
                {FILING_STATUS_OPTIONS.map((opt) => (
                  <label
                    key={opt.id}
                    className={[
                      'flex cursor-pointer items-start gap-2.5 border px-3 py-2 text-xs transition-colors',
                      input.filingStatus === opt.id
                        ? 'border-blue-700 bg-blue-50/70 text-slate-950'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700',
                    ].join(' ')}
                  >
                    <input
                      type="radio"
                      name="w4-filing-status"
                      checked={input.filingStatus === opt.id}
                      onChange={() => update('filingStatus', opt.id as FilingStatus)}
                      className="mt-0.5 accent-blue-700"
                    />
                    <span>
                      <span className="font-semibold">{opt.w4Label}</span>
                      <span className="block text-[11px] text-slate-500">
                        2027 Standard Deduction: ${opt.standardDeduction2027.toLocaleString()}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Step 2(c) Multiple Jobs Checkbox */}
            <div className="border-b border-slate-900 p-4">
              <p className="text-xs font-bold text-slate-950">
                Step 2: Multiple Jobs or Spouse Works
              </p>
              <label className="mt-2 flex cursor-pointer items-start gap-2.5 border border-slate-200 bg-slate-50/60 p-3 text-xs hover:border-slate-400">
                <input
                  type="checkbox"
                  checked={input.step2Checkbox}
                  onChange={(e) => update('step2Checkbox', e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-blue-700"
                />
                <span>
                  <span className="font-semibold text-slate-900">
                    Step 2(c) Checkbox: Two jobs total (or married filing jointly where spouse
                    works)
                  </span>
                  <span className="mt-1 block text-[11px] leading-relaxed text-slate-600">
                    Checking this switches payroll to Pub 15-T&apos;s higher withholding table
                    (halving the standard deduction &amp; brackets on this job).
                  </span>
                </span>
              </label>
            </div>

            {/* Step 3 Dependents */}
            <div className="border-b border-slate-900 p-4">
              <p className="text-xs font-bold text-slate-950">
                Step 3: Claim Dependent and Other Credits
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                Applies if total income is $200,000 or less ($400,000 or less if married filing
                jointly).
              </p>

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="w4-children"
                    className="block text-[11px] font-semibold text-slate-700"
                  >
                    Children &lt; 17 (&times; ${CHILD_TAX_CREDIT_2027.toLocaleString()})
                  </label>
                  <input
                    id="w4-children"
                    type="number"
                    min={0}
                    max={15}
                    value={input.qualifyingChildrenUnder17}
                    onChange={(e) =>
                      update(
                        'qualifyingChildrenUnder17',
                        Math.max(0, Math.floor(Number(e.target.value) || 0))
                      )
                    }
                    className="mt-1 w-full border border-slate-300 px-2.5 py-1.5 font-mono text-xs text-slate-950 focus:border-blue-700 focus:outline-none tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="w4-other-deps"
                    className="block text-[11px] font-semibold text-slate-700"
                  >
                    Other Dependents (&times; $500)
                  </label>
                  <input
                    id="w4-other-deps"
                    type="number"
                    min={0}
                    max={15}
                    value={input.otherDependents}
                    onChange={(e) =>
                      update(
                        'otherDependents',
                        Math.max(0, Math.floor(Number(e.target.value) || 0))
                      )
                    }
                    className="mt-1 w-full border border-slate-300 px-2.5 py-1.5 font-mono text-xs text-slate-950 focus:border-blue-700 focus:outline-none tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="w4-other-credits"
                    className="block text-[11px] font-semibold text-slate-700"
                  >
                    Other Credits ($/yr)
                  </label>
                  <input
                    id="w4-other-credits"
                    type="number"
                    min={0}
                    step={100}
                    value={input.otherCreditsAnnual}
                    onChange={(e) =>
                      update('otherCreditsAnnual', Math.max(0, Number(e.target.value) || 0))
                    }
                    className="mt-1 w-full border border-slate-300 px-2.5 py-1.5 font-mono text-xs text-slate-950 focus:border-blue-700 focus:outline-none tabular-nums"
                  />
                </div>
              </div>
            </div>

            {/* Step 4 Optional Adjustments */}
            <div className="p-4">
              <p className="text-xs font-bold text-slate-950">
                Step 4 (Optional): Other Adjustments
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="w4-4a"
                    className="block text-[11px] font-semibold text-slate-700"
                  >
                    4(a) Other Income ($/yr)
                  </label>
                  <input
                    id="w4-4a"
                    type="number"
                    min={0}
                    step={500}
                    value={input.step4aOtherIncomeAnnual}
                    onChange={(e) =>
                      update(
                        'step4aOtherIncomeAnnual',
                        Math.max(0, Number(e.target.value) || 0)
                      )
                    }
                    className="mt-1 w-full border border-slate-300 px-2.5 py-1.5 font-mono text-xs text-slate-950 focus:border-blue-700 focus:outline-none tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="w4-4b"
                    className="block text-[11px] font-semibold text-slate-700"
                  >
                    4(b) Extra Deductions ($/yr)
                  </label>
                  <input
                    id="w4-4b"
                    type="number"
                    min={0}
                    step={500}
                    value={input.step4bDeductionsAnnual}
                    onChange={(e) =>
                      update(
                        'step4bDeductionsAnnual',
                        Math.max(0, Number(e.target.value) || 0)
                      )
                    }
                    className="mt-1 w-full border border-slate-300 px-2.5 py-1.5 font-mono text-xs text-slate-950 focus:border-blue-700 focus:outline-none tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="w4-4c"
                    className="block text-[11px] font-semibold text-slate-700"
                  >
                    4(c) Extra Tax ($/paycheck)
                  </label>
                  <input
                    id="w4-4c"
                    type="number"
                    min={0}
                    step={10}
                    value={input.step4cExtraWithholdingPerPay}
                    onChange={(e) =>
                      update(
                        'step4cExtraWithholdingPerPay',
                        Math.max(0, Number(e.target.value) || 0)
                      )
                    }
                    className="mt-1 w-full border border-slate-300 px-2.5 py-1.5 font-mono text-xs text-slate-950 focus:border-blue-700 focus:outline-none tabular-nums"
                  />
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: Per-Paycheck Results, Graph, Diagnostic, Worksheet 1A */}
        <div className="space-y-4 lg:col-span-7">
          {/* Primary Per-Paycheck Outcome Card */}
          <section className="border border-slate-300 bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-medium text-slate-500">{result.scheduleName}</p>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <span className="font-mono text-3xl font-bold tracking-tight text-blue-700 tabular-nums">
                    {fmtMoney(result.federalWithholdingPerPay)}
                  </span>
                  <span className="text-sm font-medium text-slate-600">
                    Federal Income Tax / Paycheck
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs text-slate-500 tabular-nums">
                  {fmtMoney(result.federalWithholdingAnnual)} / year across{' '}
                  {result.periodsPerYear} pay periods · Effective rate:{' '}
                  {result.effectiveFederalRateOnGross.toFixed(1)}% of gross · Top marginal
                  bracket: {Math.round(result.topMarginalRate * 100)}%
                </p>
                {liveAnalysis.box2 > 0 && (
                  <p className="mt-1.5 border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-[11.5px] text-slate-700 tabular-nums">
                    {isUsingSample ? 'Sample W-2' : 'Your W-2'} Box 2:{' '}
                    <strong className="text-slate-950">{fmtMoney(liveAnalysis.box2)}</strong>/yr ·{' '}
                    {Math.abs(w2Box2Gap) <= 50
                      ? 'Closely matches this W-4 calculation'
                      : w2Box2Gap > 0
                        ? `Withheld ${fmtMoney(w2Box2Gap)} MORE than this W-4 setup`
                        : `Withheld ${fmtMoney(Math.abs(w2Box2Gap))} LESS than this W-4 setup`}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => onAskAssistant(summaryForChat)}
                className="inline-flex items-center gap-1.5 bg-slate-950 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 cursor-pointer whitespace-nowrap"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                Ask Assistant Why
              </button>
            </div>

            {/* Per-Paycheck Anatomy Bar */}
            <div className="mt-4">
              <div className="flex h-3 w-full overflow-hidden bg-slate-100">
                <div
                  style={{width: `${pctTakeHome}%`}}
                  className="bg-emerald-600"
                  title="Estimated Federal Net Take-Home"
                />
                <div
                  style={{width: `${pctFed}%`}}
                  className="bg-blue-700"
                  title="Federal Income Tax Withheld"
                />
                <div
                  style={{width: `${pctFica}%`}}
                  className="bg-amber-600"
                  title="Social Security & Medicare (FICA)"
                />
                <div
                  style={{width: `${pctPreTax}%`}}
                  className="bg-slate-400"
                  title="Pre-Tax 401(k) & Benefits"
                />
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-5">
                <div>
                  <span className="text-slate-500">Gross / Check</span>
                  <p className="mt-0.5 font-mono font-semibold text-slate-950 tabular-nums">
                    {fmtMoney(result.grossPerPay)}
                  </p>
                </div>
                <div>
                  <span className="text-slate-500">Pre-Tax Deductions</span>
                  <p className="mt-0.5 font-mono font-semibold text-slate-700 tabular-nums">
                    -{fmtMoney(result.preTaxPerPay)}
                  </p>
                </div>
                <div>
                  <span className="font-medium text-blue-700">Fed Income Tax</span>
                  <p className="mt-0.5 font-mono font-bold text-blue-700 tabular-nums">
                    -{fmtMoney(result.federalWithholdingPerPay)}
                  </p>
                </div>
                <div>
                  <span className="font-medium text-amber-800">FICA (SS + Med)</span>
                  <p className="mt-0.5 font-mono font-semibold text-amber-900 tabular-nums">
                    -{fmtMoney(result.socialSecurityPerPay + result.medicarePerPay)}
                  </p>
                </div>
                <div>
                  <span className="font-medium text-emerald-700">Before State Tax</span>
                  <p className="mt-0.5 font-mono font-bold text-emerald-800 tabular-nums">
                    {fmtMoney(result.estimatedNetFederalTakeHomePerPay)}
                  </p>
                </div>
              </div>
            </div>

            {/* Plain-English Diagnostic */}
            <div className="mt-4 border-t border-slate-200 pt-4">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Why Was This Amount Deducted?
              </h3>
              <ul className="mt-2 space-y-1.5 text-[13px] leading-relaxed text-slate-700">
                {result.diagnosticBullets.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-blue-700" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Interactive Tax Bracket Graph */}
          <Pub15TGraph
            adjustedAnnualWage={result.worksheet.line1i_adjustedAnnualWage}
            scheduleTable={result.scheduleTable}
            bracketSlices={result.bracketSlices}
            periodsPerYear={result.periodsPerYear}
            step3CreditsAnnual={result.worksheet.line3b_step3CreditsAnnual}
            step4cExtraPerPay={result.worksheet.line3e_step4cExtraPerPay}
          />

          {/* Official IRS Publication 15-T Worksheet 1A Audit Trail */}
          <section className="border border-slate-200 bg-white">
            <button
              type="button"
              onClick={() => setShowWorksheet((v) => !v)}
              className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-semibold text-slate-900 hover:bg-slate-50 cursor-pointer"
            >
              <span>
                IRS Publication 15-T (2027) &mdash; Worksheet 1A Step-by-Step Calculation
              </span>
              <span className="font-mono text-slate-500">
                {showWorksheet ? 'Hide' : 'Show'}
              </span>
            </button>

            {showWorksheet && (
              <div className="border-t border-slate-200 divide-y divide-slate-100 text-xs">
                {[
                  ['1a', 'Federal taxable wages for this pay period (after 401(k) & Sec. 125)', fmtMoney(result.worksheet.line1a_periodTaxableWages)],
                  ['1b', 'Number of pay periods in the year', String(result.worksheet.line1b_periodsPerYear)],
                  ['1c', 'Annualized taxable wages (1a × 1b)', fmtMoney(result.worksheet.line1c_annualizedWages)],
                  ['1d', 'Form W-4 Step 4(a) other income', fmtMoney(result.worksheet.line1d_step4aOtherIncome)],
                  ['1e', 'Combined annual total (1c + 1d)', fmtMoney(result.worksheet.line1e_totalWithOtherIncome)],
                  ['1f', 'Form W-4 Step 4(b) extra deductions', fmtMoney(result.worksheet.line1f_step4bDeductions)],
                  ['1g', '2027 Pub 15-T standard adjustment ($0 if Step 2(c) checked)', fmtMoney(result.worksheet.line1g_standardAdjustment)],
                  ['1h', 'Total deduction adjustment (1f + 1g)', fmtMoney(result.worksheet.line1h_totalDeductionAdjustment)],
                  ['1i', 'Adjusted Annual Wage Amount (1e − 1h, min $0)', fmtMoney(result.worksheet.line1i_adjustedAnnualWage)],
                  ['2c', 'Tentative annual withholding from 2027 Pub 15-T rate table', fmtMoney(result.worksheet.line2c_tentativeAnnualTax)],
                  ['3a', 'Tentative withholding per pay period (2c ÷ 1b)', fmtMoney(result.worksheet.line3a_tentativePeriodTax)],
                  ['3b–3c', 'Form W-4 Step 3 dependent & other credits per pay period', `-${fmtMoney(result.worksheet.line3c_periodCreditReduction)}`],
                  ['3e', 'Form W-4 Step 4(c) extra withholding per pay period', `+${fmtMoney(result.worksheet.line3e_step4cExtraPerPay)}`],
                  ['3f', 'Final Federal Income Tax Withheld Per Paycheck', fmtMoney(result.worksheet.line3f_finalFederalWithholdingPerPay)],
                ].map(([code, desc, val], idx, arr) => (
                  <div
                    key={code}
                    className={[
                      'flex items-center justify-between gap-4 px-4 py-2',
                      idx === arr.length - 1 ? 'bg-blue-50/70 font-bold text-slate-950' : '',
                    ].join(' ')}
                  >
                    <div className="min-w-0">
                      <span className="mr-2 font-mono font-semibold text-blue-700">{code}</span>
                      <span className="text-slate-700">{desc}</span>
                    </div>
                    <span className="shrink-0 font-mono tabular-nums text-slate-950">{val}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
