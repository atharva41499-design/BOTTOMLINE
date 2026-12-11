import {motion, useReducedMotion} from 'motion/react';
import {RotateCcw} from 'lucide-react';
import {InteractiveField} from '../../components/engine/InteractiveField';
import {useDocumentEngine} from '../../components/engine/DocumentEngineContext';
import {IRS_2027_BOX_12_CODES} from './box12Codes';
import {US_STATE_CODES, type W2EditableValues} from './w2LiveState';

function formatMoney(val: string | boolean | null | undefined): string {
  if (typeof val !== 'string' || !val) return '';
  const num = Number(val);
  if (Number.isNaN(num)) return val;
  return num.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function MoneyDisplay({
  value,
  placeholder = '—',
}: {
  value: string;
  placeholder?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  if (!value) {
    return <span className="font-mono text-[12px] text-slate-400">{placeholder}</span>;
  }
  return (
    <motion.span
      key={value}
      initial={prefersReducedMotion ? false : {opacity: 0.45, y: 3}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
      className="inline-block font-mono text-[13.5px] font-semibold text-slate-950 tabular-nums"
    >
      {formatMoney(value)}
    </motion.span>
  );
}

export function W2SheetRenderer() {
  const {
    interactionMode,
    autoCalcEnabled,
    setAutoCalcEnabled,
    w2Values,
    updateW2Field,
    clearManualOverrides,
    overrideCount,
    loadSampleW2,
    clearBlankW2,
    isUsingSample,
  } = useDocumentEngine();

  const isEdit = interactionMode === 'edit';

  const setText = (key: keyof W2EditableValues, overrideKey?: string) => (val: string) => {
    updateW2Field(
      String(key),
      (prev) => ({...prev, [key]: val}),
      overrideKey
    );
  };

  const setBox12 = (slot: 'box12a' | 'box12b' | 'box12c' | 'box12d', part: 'code' | 'amount') => (
    val: string
  ) => {
    updateW2Field(slot, (prev) => ({
      ...prev,
      [slot]: {...prev[slot], [part]: val},
    }));
  };

  const setStateRow = (
    rowKey: 'stateRow1' | 'stateRow2',
    field: keyof W2EditableValues['stateRow1'],
    overrideKey?: string
  ) => (val: string) => {
    updateW2Field(
      `${rowKey}.${field}`,
      (prev) => ({
        ...prev,
        [rowKey]: {...prev[rowKey], [field]: val},
      }),
      overrideKey
    );
  };

  return (
    <div className="mx-auto w-full max-w-[1040px]">
      {/* Compact Gross Pay & Auto-Sync Helper Bar in Edit Mode */}
      {isEdit && (
        <div className="mb-3 border border-slate-300 bg-white p-3.5 text-xs">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="w2-helper-gross"
                  className="block text-[11px] font-semibold text-slate-700"
                >
                  Gross Annual Salary (optional auto-fill)
                </label>
                <div className="mt-1 flex items-center border border-slate-300 bg-white px-2 py-1.5 focus-within:border-blue-700">
                  <span className="font-mono text-xs text-slate-500">$</span>
                  <input
                    id="w2-helper-gross"
                    type="text"
                    inputMode="decimal"
                    placeholder="e.g. 96000.00"
                    value={w2Values.grossAnnualPay}
                    onChange={(e) => setText('grossAnnualPay')(e.target.value)}
                    className="w-full pl-1 font-mono text-xs font-semibold text-slate-950 focus:outline-none tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="w2-helper-pretax"
                  className="block text-[11px] font-semibold text-slate-700"
                >
                  Pre-Tax Health / HSA Sec. 125 ($/yr)
                </label>
                <div className="mt-1 flex items-center border border-slate-300 bg-white px-2 py-1.5 focus-within:border-blue-700">
                  <span className="font-mono text-xs text-slate-500">$</span>
                  <input
                    id="w2-helper-pretax"
                    type="text"
                    inputMode="decimal"
                    placeholder="e.g. 3000.00"
                    value={w2Values.preTaxHealthHsaAnnual}
                    onChange={(e) => setText('preTaxHealthHsaAnnual')(e.target.value)}
                    className="w-full pl-1 font-mono text-xs font-semibold text-slate-950 focus:outline-none tabular-nums"
                  />
                </div>
              </div>

              <div className="flex items-end">
                <label className="flex cursor-pointer items-center gap-2 border border-slate-200 bg-slate-50 px-3 py-1.5 text-[11.5px] font-medium text-slate-800 w-full">
                  <input
                    type="checkbox"
                    checked={autoCalcEnabled}
                    onChange={(e) => setAutoCalcEnabled(e.target.checked)}
                    className="h-3.5 w-3.5 accent-blue-700"
                  />
                  <span>Auto-calculate linked boxes (1, 2, 3, 4, 5, 6, 16, 18)</span>
                </label>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              {overrideCount > 0 && (
                <button
                  type="button"
                  onClick={clearManualOverrides}
                  className="inline-flex items-center gap-1 border border-amber-400 bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-950 hover:bg-amber-100 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="h-3 w-3" />
                  Re-sync auto boxes ({overrideCount})
                </button>
              )}
              <button
                type="button"
                onClick={clearBlankW2}
                className="border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
              >
                Start Blank W-2
              </button>
              {!isUsingSample && (
                <button
                  type="button"
                  onClick={loadSampleW2}
                  className="border border-slate-300 bg-slate-950 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 cursor-pointer whitespace-nowrap"
                >
                  Load Sample
                </button>
              )}
            </div>
          </div>
          <p className="mt-2 text-[11px] text-slate-500">
            Type directly into any box below to mirror your paper W-2—dependent boxes ripple and
            recalculate automatically under 2027 IRS rules. Click{' '}
            <span className="font-semibold text-slate-700">?</span> on any box to open its
            explanation.
          </p>
        </div>
      )}

      {/* Authentic 2027 IRS Form W-2 Sheet */}
      <div
        className="paper-sheet relative w-full border border-slate-300 bg-white px-4 py-4 text-slate-900 sm:px-7 sm:py-6"
        role="region"
        aria-label="Interactive 2027 IRS Form W-2, Copy B"
      >
        {/* Top IRS Header Margin Row */}
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] leading-tight">
          <InteractiveField
            fieldId="w2-safe-fast"
            badgePosition="none"
            className="w-auto! rounded-none px-1.5 py-1"
          >
            <div className="flex items-center gap-1.5 text-slate-700">
              <span className="font-semibold tracking-tight text-slate-900">
                Safe, accurate, FAST!
              </span>
              <span>Use</span>
              <span className="inline-flex items-center gap-0.5 font-bold tracking-tight text-slate-900">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5 text-slate-800"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M2.5 8.5L6.2 12L13.5 4.5" strokeLinecap="square" />
                </svg>
                IRS e-file
              </span>
            </div>
          </InteractiveField>

          <InteractiveField
            fieldId="w2-omb"
            badgePosition="none"
            className="w-auto! rounded-none px-1.5 py-1 text-right"
          >
            <span className="font-mono text-[11px] font-medium text-slate-700 tabular-nums">
              OMB No. 1545-0029
            </span>
          </InteractiveField>
        </div>

        {/* Main IRS Form W-2 Outer Frame */}
        <div className="border-[1.5px] border-slate-900 bg-white">
          {/* Upper Half: Left Identity Column (a–f) + Right Compensation/Taxes Grid (1–14) */}
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* LEFT COLUMN: Boxes a through f */}
            <div className="flex flex-col border-b border-slate-900 md:col-span-6 md:border-b-0 md:border-r md:border-slate-900">
              {/* Box a */}
              <InteractiveField
                fieldId="w2-box-a"
                hasInlineControlsInEditMode
                className="border-b border-slate-900 px-2.5 py-2 min-h-[56px]"
              >
                <div className="text-[10.5px] font-medium leading-tight text-slate-800">
                  <span className="font-bold">a</span> Employee&apos;s social security number
                </div>
                {isEdit ? (
                  <input
                    aria-label="Box a Employee social security number"
                    type="text"
                    placeholder="XXX-XX-XXXX"
                    value={w2Values.boxA}
                    onChange={(e) => setText('boxA')(e.target.value)}
                    className="mt-1.5 w-full border border-slate-300 bg-slate-50/60 px-2 py-1 text-center font-mono text-[13.5px] font-medium tracking-[0.12em] text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                  />
                ) : (
                  <div className="mt-1.5 text-center font-mono text-[14px] font-medium tracking-[0.14em] text-slate-950 tabular-nums">
                    {w2Values.boxA || <span className="text-slate-400">&mdash;</span>}
                  </div>
                )}
              </InteractiveField>

              {/* Box b */}
              <InteractiveField
                fieldId="w2-box-b"
                hasInlineControlsInEditMode
                className="border-b border-slate-900 px-2.5 py-2 min-h-[54px]"
              >
                <div className="text-[10.5px] font-medium leading-tight text-slate-800">
                  <span className="font-bold">b</span> Employer identification number (EIN)
                </div>
                {isEdit ? (
                  <input
                    aria-label="Box b Employer identification number"
                    type="text"
                    placeholder="XX-XXXXXXX"
                    value={w2Values.boxB}
                    onChange={(e) => setText('boxB')(e.target.value)}
                    className="mt-1 w-full border border-slate-300 bg-slate-50/60 px-2 py-1 font-mono text-[13px] font-medium tracking-wide text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                  />
                ) : (
                  <div className="mt-1 font-mono text-[13.5px] font-medium tracking-wide text-slate-950 tabular-nums">
                    {w2Values.boxB || <span className="text-slate-400">&mdash;</span>}
                  </div>
                )}
              </InteractiveField>

              {/* Box c */}
              <InteractiveField
                fieldId="w2-box-c"
                hasInlineControlsInEditMode
                className="border-b border-slate-900 px-2.5 py-2 min-h-[100px]"
              >
                <div className="text-[10.5px] font-medium leading-tight text-slate-800">
                  <span className="font-bold">c</span> Employer&apos;s name, address, and ZIP code
                </div>
                {isEdit ? (
                  <textarea
                    aria-label="Box c Employer name, address, and ZIP code"
                    rows={3}
                    placeholder={'COMPANY NAME\nSTREET ADDRESS\nCITY, STATE ZIP'}
                    value={w2Values.boxC}
                    onChange={(e) => setText('boxC')(e.target.value)}
                    className="mt-1.5 w-full resize-none border border-slate-300 bg-slate-50/60 px-2 py-1 font-mono text-[12px] leading-[1.4] text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none"
                  />
                ) : (
                  <div className="mt-1.5 whitespace-pre-line font-mono text-[12px] leading-[1.45] text-slate-950">
                    {w2Values.boxC || <span className="text-slate-400">&mdash;</span>}
                  </div>
                )}
              </InteractiveField>

              {/* Box d */}
              <InteractiveField
                fieldId="w2-box-d"
                hasInlineControlsInEditMode
                className="border-b border-slate-900 px-2.5 py-2 min-h-[52px]"
              >
                <div className="text-[10.5px] font-medium leading-tight text-slate-800">
                  <span className="font-bold">d</span> Control number
                </div>
                {isEdit ? (
                  <input
                    aria-label="Box d Control number"
                    type="text"
                    placeholder="Optional control code"
                    value={w2Values.boxD}
                    onChange={(e) => setText('boxD')(e.target.value)}
                    className="mt-1 w-full border border-slate-300 bg-slate-50/60 px-2 py-1 font-mono text-[12px] text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                  />
                ) : (
                  <div className="mt-1 font-mono text-[12.5px] text-slate-950 tabular-nums">
                    {w2Values.boxD || <span className="text-slate-400">&mdash;</span>}
                  </div>
                )}
              </InteractiveField>

              {/* Box e (First name + Last name + Suff.) */}
              <div className="grid grid-cols-12 border-b border-dashed border-slate-400">
                <InteractiveField
                  fieldId="w2-box-e-first"
                  hasInlineControlsInEditMode
                  badgePosition="bottom-right"
                  className="col-span-6 border-r border-dashed border-slate-400 px-2.5 py-2 min-h-[58px]"
                >
                  <div className="text-[10px] font-medium leading-tight text-slate-800">
                    <span className="font-bold">e</span> Employee&apos;s first name and initial
                  </div>
                  {isEdit ? (
                    <input
                      aria-label="Box e Employee first name and initial"
                      type="text"
                      placeholder="FIRST M."
                      value={w2Values.boxEFirst}
                      onChange={(e) => setText('boxEFirst')(e.target.value)}
                      className="mt-1 w-full border border-slate-300 bg-slate-50/60 px-1.5 py-1 font-mono text-[12.5px] font-medium text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none"
                    />
                  ) : (
                    <div className="mt-1.5 font-mono text-[13px] font-medium text-slate-950">
                      {w2Values.boxEFirst || <span className="text-slate-400">&mdash;</span>}
                    </div>
                  )}
                </InteractiveField>

                <InteractiveField
                  fieldId="w2-box-e-last"
                  hasInlineControlsInEditMode
                  badgePosition="bottom-right"
                  className="col-span-4 border-r border-dashed border-slate-400 px-2 py-2 min-h-[58px]"
                >
                  <div className="text-[10px] font-medium leading-tight text-slate-800">
                    Last name
                  </div>
                  {isEdit ? (
                    <input
                      aria-label="Box e Employee last name"
                      type="text"
                      placeholder="LAST"
                      value={w2Values.boxELast}
                      onChange={(e) => setText('boxELast')(e.target.value)}
                      className="mt-1 w-full border border-slate-300 bg-slate-50/60 px-1.5 py-1 font-mono text-[12.5px] font-medium text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none"
                    />
                  ) : (
                    <div className="mt-1.5 font-mono text-[13px] font-medium text-slate-950">
                      {w2Values.boxELast || <span className="text-slate-400">&mdash;</span>}
                    </div>
                  )}
                </InteractiveField>

                <InteractiveField
                  fieldId="w2-box-e-suff"
                  hasInlineControlsInEditMode
                  badgePosition="bottom-right"
                  className="col-span-2 px-2 py-2 min-h-[58px]"
                >
                  <div className="text-[10px] font-medium leading-tight text-slate-800">
                    Suff.
                  </div>
                  {isEdit ? (
                    <input
                      aria-label="Box e Name suffix"
                      type="text"
                      placeholder="Jr."
                      value={w2Values.boxESuff}
                      onChange={(e) => setText('boxESuff')(e.target.value)}
                      className="mt-1 w-full border border-slate-300 bg-slate-50/60 px-1 py-1 font-mono text-[12px] text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none"
                    />
                  ) : (
                    <div className="mt-1.5 font-mono text-[12px] text-slate-950">
                      {w2Values.boxESuff || <span className="text-slate-400">&mdash;</span>}
                    </div>
                  )}
                </InteractiveField>
              </div>

              {/* Box f */}
              <InteractiveField
                fieldId="w2-box-f"
                hasInlineControlsInEditMode
                className="flex-1 px-2.5 py-2 min-h-[90px]"
              >
                <div className="text-[10.5px] font-medium leading-tight text-slate-800">
                  <span className="font-bold">f</span> Employee&apos;s address and ZIP code
                </div>
                {isEdit ? (
                  <textarea
                    aria-label="Box f Employee address and ZIP code"
                    rows={3}
                    placeholder={'STREET ADDRESS\nCITY, STATE ZIP'}
                    value={w2Values.boxF}
                    onChange={(e) => setText('boxF')(e.target.value)}
                    className="mt-1.5 w-full resize-none border border-slate-300 bg-slate-50/60 px-2 py-1 font-mono text-[12px] leading-[1.4] text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none"
                  />
                ) : (
                  <div className="mt-1.5 whitespace-pre-line font-mono text-[12px] leading-[1.45] text-slate-950">
                    {w2Values.boxF || <span className="text-slate-400">&mdash;</span>}
                  </div>
                )}
              </InteractiveField>
            </div>

            {/* RIGHT COLUMN: Boxes 1 through 14 */}
            <div className="flex flex-col md:col-span-6">
              {/* Row 1: Box 1 | Box 2 */}
              <div className="grid grid-cols-1 border-b border-slate-900 sm:grid-cols-2">
                <InteractiveField
                  fieldId="w2-box-1"
                  hasInlineControlsInEditMode
                  className="border-b border-slate-900 px-2.5 py-2 min-h-[56px] sm:border-b-0 sm:border-r sm:border-slate-900"
                >
                  <div className="text-[10px] font-medium leading-tight text-slate-800 pr-4">
                    <span className="font-bold">1</span> Wages, tips, other compensation
                  </div>
                  {isEdit ? (
                    <input
                      aria-label="Box 1 Wages, tips, other compensation"
                      type="text"
                      inputMode="decimal"
                      placeholder="0.00"
                      value={w2Values.box1}
                      onChange={(e) => setText('box1', 'box1')(e.target.value)}
                      className="mt-1 w-full border border-slate-300 bg-slate-50/60 px-2 py-1 text-right font-mono text-[13px] font-semibold text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                    />
                  ) : (
                    <div className="mt-1.5 text-right">
                      <MoneyDisplay value={w2Values.box1} />
                    </div>
                  )}
                </InteractiveField>

                <InteractiveField
                  fieldId="w2-box-2"
                  hasInlineControlsInEditMode
                  className="px-2.5 py-2 min-h-[56px]"
                >
                  <div className="text-[10px] font-medium leading-tight text-slate-800 pr-4">
                    <span className="font-bold">2</span> Federal income tax withheld
                  </div>
                  {isEdit ? (
                    <input
                      aria-label="Box 2 Federal income tax withheld"
                      type="text"
                      inputMode="decimal"
                      placeholder="0.00"
                      value={w2Values.box2}
                      onChange={(e) => setText('box2')(e.target.value)}
                      className="mt-1 w-full border border-slate-300 bg-slate-50/60 px-2 py-1 text-right font-mono text-[13px] font-semibold text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                    />
                  ) : (
                    <div className="mt-1.5 text-right">
                      <MoneyDisplay value={w2Values.box2} />
                    </div>
                  )}
                </InteractiveField>
              </div>

              {/* Row 2: Box 3 | Box 4 */}
              <div className="grid grid-cols-1 border-b border-slate-900 sm:grid-cols-2">
                <InteractiveField
                  fieldId="w2-box-3"
                  hasInlineControlsInEditMode
                  className="border-b border-slate-900 px-2.5 py-2 min-h-[54px] sm:border-b-0 sm:border-r sm:border-slate-900"
                >
                  <div className="text-[10px] font-medium leading-tight text-slate-800 pr-4">
                    <span className="font-bold">3</span> Social security wages
                  </div>
                  {isEdit ? (
                    <input
                      aria-label="Box 3 Social security wages"
                      type="text"
                      inputMode="decimal"
                      placeholder="0.00"
                      value={w2Values.box3}
                      onChange={(e) => setText('box3', 'box3')(e.target.value)}
                      className="mt-1 w-full border border-slate-300 bg-slate-50/60 px-2 py-1 text-right font-mono text-[13px] font-semibold text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                    />
                  ) : (
                    <div className="mt-1.5 text-right">
                      <MoneyDisplay value={w2Values.box3} />
                    </div>
                  )}
                </InteractiveField>

                <InteractiveField
                  fieldId="w2-box-4"
                  hasInlineControlsInEditMode
                  className="px-2.5 py-2 min-h-[54px]"
                >
                  <div className="text-[10px] font-medium leading-tight text-slate-800 pr-4">
                    <span className="font-bold">4</span> Social security tax withheld
                  </div>
                  {isEdit ? (
                    <input
                      aria-label="Box 4 Social security tax withheld"
                      type="text"
                      inputMode="decimal"
                      placeholder="0.00"
                      value={w2Values.box4}
                      onChange={(e) => setText('box4', 'box4')(e.target.value)}
                      className="mt-1 w-full border border-slate-300 bg-slate-50/60 px-2 py-1 text-right font-mono text-[13px] font-semibold text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                    />
                  ) : (
                    <div className="mt-1.5 text-right">
                      <MoneyDisplay value={w2Values.box4} />
                    </div>
                  )}
                </InteractiveField>
              </div>

              {/* Row 3: Box 5 | Box 6 */}
              <div className="grid grid-cols-1 border-b border-slate-900 sm:grid-cols-2">
                <InteractiveField
                  fieldId="w2-box-5"
                  hasInlineControlsInEditMode
                  className="border-b border-slate-900 px-2.5 py-2 min-h-[54px] sm:border-b-0 sm:border-r sm:border-slate-900"
                >
                  <div className="text-[10px] font-medium leading-tight text-slate-800 pr-4">
                    <span className="font-bold">5</span> Medicare wages and tips
                  </div>
                  {isEdit ? (
                    <input
                      aria-label="Box 5 Medicare wages and tips"
                      type="text"
                      inputMode="decimal"
                      placeholder="0.00"
                      value={w2Values.box5}
                      onChange={(e) => setText('box5', 'box5')(e.target.value)}
                      className="mt-1 w-full border border-slate-300 bg-slate-50/60 px-2 py-1 text-right font-mono text-[13px] font-semibold text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                    />
                  ) : (
                    <div className="mt-1.5 text-right">
                      <MoneyDisplay value={w2Values.box5} />
                    </div>
                  )}
                </InteractiveField>

                <InteractiveField
                  fieldId="w2-box-6"
                  hasInlineControlsInEditMode
                  className="px-2.5 py-2 min-h-[54px]"
                >
                  <div className="text-[10px] font-medium leading-tight text-slate-800 pr-4">
                    <span className="font-bold">6</span> Medicare tax withheld
                  </div>
                  {isEdit ? (
                    <input
                      aria-label="Box 6 Medicare tax withheld"
                      type="text"
                      inputMode="decimal"
                      placeholder="0.00"
                      value={w2Values.box6}
                      onChange={(e) => setText('box6', 'box6')(e.target.value)}
                      className="mt-1 w-full border border-slate-300 bg-slate-50/60 px-2 py-1 text-right font-mono text-[13px] font-semibold text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                    />
                  ) : (
                    <div className="mt-1.5 text-right">
                      <MoneyDisplay value={w2Values.box6} />
                    </div>
                  )}
                </InteractiveField>
              </div>

              {/* Row 4: Box 7 | Box 8 */}
              <div className="grid grid-cols-1 border-b border-slate-900 sm:grid-cols-2">
                <InteractiveField
                  fieldId="w2-box-7"
                  hasInlineControlsInEditMode
                  className="border-b border-slate-900 px-2.5 py-2 min-h-[50px] sm:border-b-0 sm:border-r sm:border-slate-900"
                >
                  <div className="text-[10px] font-medium leading-tight text-slate-800 pr-4">
                    <span className="font-bold">7</span> Social security tips
                  </div>
                  {isEdit ? (
                    <input
                      aria-label="Box 7 Social security tips"
                      type="text"
                      inputMode="decimal"
                      placeholder="0.00"
                      value={w2Values.box7}
                      onChange={(e) => setText('box7')(e.target.value)}
                      className="mt-1 w-full border border-slate-300 bg-slate-50/60 px-2 py-1 text-right font-mono text-[12.5px] text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                    />
                  ) : (
                    <div className="mt-1 text-right">
                      <MoneyDisplay value={w2Values.box7} />
                    </div>
                  )}
                </InteractiveField>

                <InteractiveField
                  fieldId="w2-box-8"
                  hasInlineControlsInEditMode
                  className="px-2.5 py-2 min-h-[50px]"
                >
                  <div className="text-[10px] font-medium leading-tight text-slate-800 pr-4">
                    <span className="font-bold">8</span> Allocated tips
                  </div>
                  {isEdit ? (
                    <input
                      aria-label="Box 8 Allocated tips"
                      type="text"
                      inputMode="decimal"
                      placeholder="0.00"
                      value={w2Values.box8}
                      onChange={(e) => setText('box8')(e.target.value)}
                      className="mt-1 w-full border border-slate-300 bg-slate-50/60 px-2 py-1 text-right font-mono text-[12.5px] text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                    />
                  ) : (
                    <div className="mt-1 text-right">
                      <MoneyDisplay value={w2Values.box8} />
                    </div>
                  )}
                </InteractiveField>
              </div>

              {/* Row 5: Box 9 (shaded) | Box 10 */}
              <div className="grid grid-cols-1 border-b border-slate-900 sm:grid-cols-2">
                <InteractiveField
                  fieldId="w2-box-9"
                  className="irs-shaded-box border-b border-slate-900 px-2.5 py-2 min-h-[50px] sm:border-b-0 sm:border-r sm:border-slate-900"
                >
                  <div className="text-[10px] font-bold leading-tight text-slate-700">9</div>
                </InteractiveField>

                <InteractiveField
                  fieldId="w2-box-10"
                  hasInlineControlsInEditMode
                  className="px-2.5 py-2 min-h-[50px]"
                >
                  <div className="text-[10px] font-medium leading-tight text-slate-800 pr-4">
                    <span className="font-bold">10</span> Dependent care benefits
                  </div>
                  {isEdit ? (
                    <input
                      aria-label="Box 10 Dependent care benefits"
                      type="text"
                      inputMode="decimal"
                      placeholder="0.00"
                      value={w2Values.box10}
                      onChange={(e) => setText('box10')(e.target.value)}
                      className="mt-1 w-full border border-slate-300 bg-slate-50/60 px-2 py-1 text-right font-mono text-[12.5px] text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                    />
                  ) : (
                    <div className="mt-1 text-right">
                      <MoneyDisplay value={w2Values.box10} />
                    </div>
                  )}
                </InteractiveField>
              </div>

              {/* Row 6: Box 11 | Box 12a (with header) */}
              <div className="grid grid-cols-1 border-b border-slate-900 sm:grid-cols-2">
                <InteractiveField
                  fieldId="w2-box-11"
                  hasInlineControlsInEditMode
                  className="border-b border-slate-900 px-2.5 py-2 min-h-[56px] sm:border-b-0 sm:border-r sm:border-slate-900"
                >
                  <div className="text-[10px] font-medium leading-tight text-slate-800 pr-4">
                    <span className="font-bold">11</span> Nonqualified plans
                  </div>
                  {isEdit ? (
                    <input
                      aria-label="Box 11 Nonqualified plans"
                      type="text"
                      inputMode="decimal"
                      placeholder="0.00"
                      value={w2Values.box11}
                      onChange={(e) => setText('box11')(e.target.value)}
                      className="mt-1 w-full border border-slate-300 bg-slate-50/60 px-2 py-1 text-right font-mono text-[12.5px] text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                    />
                  ) : (
                    <div className="mt-1 text-right">
                      <MoneyDisplay value={w2Values.box11} />
                    </div>
                  )}
                </InteractiveField>

                <div className="flex flex-col">
                  <InteractiveField
                    fieldId="w2-box-12-header"
                    badgePosition="none"
                    className="border-b border-slate-300 px-2 py-1"
                  >
                    <div className="flex items-center justify-between text-[9.5px] font-medium leading-tight text-slate-800">
                      <span>
                        <span className="font-bold">12a</span> See instructions for box 12
                      </span>
                    </div>
                  </InteractiveField>
                  <InteractiveField
                    fieldId="w2-box-12a"
                    hasInlineControlsInEditMode
                    badgePosition="none"
                    className="flex-1 px-2 py-2 min-h-[38px]"
                  >
                    {isEdit ? (
                      <div className="flex items-center gap-1.5 pr-4">
                        <select
                          aria-label="Box 12a code"
                          value={w2Values.box12a.code}
                          onChange={(e) => setBox12('box12a', 'code')(e.target.value)}
                          className="w-16 border border-slate-300 bg-slate-50 px-1 py-1 font-mono text-xs font-bold text-slate-950 focus:border-blue-700 focus:outline-none"
                        >
                          <option value="">--</option>
                          {IRS_2027_BOX_12_CODES.map((c) => (
                            <option key={c.code} value={c.code}>
                              {c.code}
                            </option>
                          ))}
                        </select>
                        <input
                          aria-label="Box 12a amount"
                          type="text"
                          inputMode="decimal"
                          placeholder="0.00"
                          value={w2Values.box12a.amount}
                          onChange={(e) => setBox12('box12a', 'amount')(e.target.value)}
                          className="min-w-0 flex-1 border border-slate-300 bg-slate-50/60 px-2 py-1 text-right font-mono text-xs font-semibold text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                        />
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[8.5px] uppercase tracking-wider text-slate-500">
                            Code
                          </span>
                          <span className="border-r border-dashed border-slate-400 pr-2 font-mono text-[13px] font-bold text-slate-950">
                            {w2Values.box12a.code || '—'}
                          </span>
                        </div>
                        <MoneyDisplay value={w2Values.box12a.amount} />
                      </div>
                    )}
                  </InteractiveField>
                </div>
              </div>

              {/* Rows 7–9: Left (13 checkboxes + 14 Other) | Right (12b, 12c, 12d) */}
              <div className="grid flex-1 grid-cols-1 sm:grid-cols-2">
                {/* Sub-column Left: Box 13 + Box 14 */}
                <div className="flex flex-col border-b border-slate-900 sm:border-b-0 sm:border-r sm:border-slate-900">
                  {/* Box 13 */}
                  <div className="border-b border-slate-900">
                    <InteractiveField
                      fieldId="w2-box-13-header"
                      badgePosition="none"
                      className="px-2.5 pt-1.5 pb-1"
                    >
                      <div className="text-[10px] font-bold leading-none text-slate-800">13</div>
                    </InteractiveField>

                    <div className="grid grid-cols-3 gap-0.5 px-1.5 pb-2">
                      {(
                        [
                          ['w2-box-13-statutory', 'Statutory employee', 'box13Statutory'],
                          ['w2-box-13-retirement', 'Retirement plan', 'box13Retirement'],
                          ['w2-box-13-sickpay', 'Third-party sick pay', 'box13SickPay'],
                        ] as const
                      ).map(([fid, lbl, stateKey]) => (
                        <InteractiveField
                          key={fid}
                          fieldId={fid}
                          hasInlineControlsInEditMode
                          badgePosition="none"
                          className="flex flex-col items-center px-1 py-1 text-center"
                        >
                          <span className="text-[8.5px] leading-[1.15] text-slate-800">
                            {lbl}
                          </span>
                          {isEdit ? (
                            <input
                              type="checkbox"
                              aria-label={`Box 13 ${lbl}`}
                              checked={w2Values[stateKey]}
                              onChange={(e) =>
                                updateW2Field(
                                  stateKey,
                                  (prev) => ({...prev, [stateKey]: e.target.checked}),
                                  stateKey
                                )
                              }
                              className="mt-1.5 h-4 w-4 accent-blue-700 cursor-pointer"
                            />
                          ) : (
                            <span
                              aria-hidden="true"
                              className="mt-1 flex h-3.5 w-3.5 items-center justify-center border border-slate-800 bg-white font-mono text-[11px] font-bold text-slate-950"
                            >
                              {w2Values[stateKey] ? '✕' : ''}
                            </span>
                          )}
                        </InteractiveField>
                      ))}
                    </div>
                  </div>

                  {/* Box 14 */}
                  <div className="flex flex-1 flex-col">
                    <InteractiveField
                      fieldId="w2-box-14-header"
                      badgePosition="none"
                      className="px-2.5 pt-1.5 pb-1"
                    >
                      <div className="text-[10px] font-medium leading-tight text-slate-800">
                        <span className="font-bold">14a</span> Other{' '}
                        <span className="text-slate-500">· 14b Tipped Code</span>
                      </div>
                    </InteractiveField>

                    <div className="flex flex-1 flex-col justify-center gap-1 px-1.5 pb-2">
                      {(
                        [
                          [0, 'w2-box-14-nypfl'],
                          [1, 'w2-box-14-nysdi'],
                        ] as const
                      ).map(([idx, fid]) => {
                        const item = w2Values.box14[idx] ?? {
                          id: `item-${idx + 1}`,
                          label: '',
                          amount: '',
                        };
                        return (
                          <InteractiveField
                            key={fid}
                            fieldId={fid}
                            hasInlineControlsInEditMode
                            badgePosition="none"
                            className="px-1.5 py-1"
                          >
                            {isEdit ? (
                              <div className="flex items-center gap-1 pr-4">
                                <input
                                  aria-label={`Box 14 item ${idx + 1} label`}
                                  type="text"
                                  placeholder="Label (e.g. SDI)"
                                  value={item.label}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    updateW2Field(`box14.${idx}`, (prev) => {
                                      const copy = [...prev.box14];
                                      copy[idx] = {...item, label: val};
                                      return {...prev, box14: copy};
                                    });
                                  }}
                                  className="w-20 border border-slate-300 bg-slate-50/60 px-1.5 py-0.5 font-mono text-[11px] font-medium text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none"
                                />
                                <input
                                  aria-label={`Box 14 item ${idx + 1} amount`}
                                  type="text"
                                  inputMode="decimal"
                                  placeholder="0.00"
                                  value={item.amount}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    updateW2Field(`box14.${idx}`, (prev) => {
                                      const copy = [...prev.box14];
                                      copy[idx] = {...item, amount: val};
                                      return {...prev, box14: copy};
                                    });
                                  }}
                                  className="min-w-0 flex-1 border border-slate-300 bg-slate-50/60 px-1.5 py-0.5 text-right font-mono text-[11px] text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                                />
                              </div>
                            ) : (
                              <div className="flex items-center justify-between font-mono text-[11.5px] text-slate-950 tabular-nums">
                                <span className="font-medium">
                                  {item.label || <span className="text-slate-400">&mdash;</span>}
                                </span>
                                <span>
                                  {item.amount ? (
                                    formatMoney(item.amount)
                                  ) : (
                                    <span className="text-slate-400">&mdash;</span>
                                  )}
                                </span>
                              </div>
                            )}
                          </InteractiveField>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Sub-column Right: Box 12b, 12c, 12d */}
                <div className="flex flex-col">
                  {(
                    [
                      ['w2-box-12b', '12b', 'box12b', true],
                      ['w2-box-12c', '12c', 'box12c', true],
                      ['w2-box-12d', '12d', 'box12d', false],
                    ] as const
                  ).map(([fid, labelCode, slotKey, hasBorder]) => {
                    const slotVal = w2Values[slotKey];
                    return (
                      <InteractiveField
                        key={fid}
                        fieldId={fid}
                        hasInlineControlsInEditMode
                        badgePosition="top-right"
                        className={[
                          'flex-1 px-2 py-2 min-h-[50px]',
                          hasBorder ? 'border-b border-slate-900' : '',
                        ].join(' ')}
                      >
                        <div className="text-[9.5px] font-bold leading-none text-slate-800">
                          {labelCode}
                        </div>
                        {isEdit ? (
                          <div className="mt-1.5 flex items-center gap-1.5 pr-4">
                            <select
                              aria-label={`Box ${labelCode} code`}
                              value={slotVal.code}
                              onChange={(e) => setBox12(slotKey, 'code')(e.target.value)}
                              className="w-16 border border-slate-300 bg-slate-50 px-1 py-1 font-mono text-xs font-bold text-slate-950 focus:border-blue-700 focus:outline-none"
                            >
                              <option value="">--</option>
                              {IRS_2027_BOX_12_CODES.map((c) => (
                                <option key={c.code} value={c.code}>
                                  {c.code}
                                </option>
                              ))}
                            </select>
                            <input
                              aria-label={`Box ${labelCode} amount`}
                              type="text"
                              inputMode="decimal"
                              placeholder="0.00"
                              value={slotVal.amount}
                              onChange={(e) => setBox12(slotKey, 'amount')(e.target.value)}
                              className="min-w-0 flex-1 border border-slate-300 bg-slate-50/60 px-2 py-1 text-right font-mono text-xs font-semibold text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                            />
                          </div>
                        ) : (
                          <div className="mt-1.5 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[8.5px] uppercase tracking-wider text-slate-500">
                                Code
                              </span>
                              <span className="border-r border-dashed border-slate-400 pr-2 font-mono text-[13px] font-bold text-slate-950">
                                {slotVal.code || '—'}
                              </span>
                            </div>
                            <MoneyDisplay value={slotVal.amount} />
                          </div>
                        )}
                      </InteractiveField>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* LOWER FULL-WIDTH SECTION: Boxes 15–20 (State and Local) */}
          <div className="border-t-[1.5px] border-slate-900">
            {/* Row 1 (Primary State / Locality) */}
            <div className="grid grid-cols-2 sm:grid-cols-6 md:grid-cols-12">
              {/* Box 15: State + Employer's State ID */}
              <div className="col-span-2 grid grid-cols-12 border-b border-slate-300 sm:col-span-6 md:col-span-4 md:border-b-0 md:border-r md:border-slate-900">
                <InteractiveField
                  fieldId="w2-box-15-state"
                  hasInlineControlsInEditMode
                  badgePosition="none"
                  className="col-span-3 border-r border-dashed border-slate-400 px-2 py-2 min-h-[54px]"
                >
                  <div className="text-[9.5px] font-medium leading-tight text-slate-800">
                    <span className="font-bold">15</span> State
                  </div>
                  {isEdit ? (
                    <select
                      aria-label="Box 15 State"
                      value={w2Values.stateRow1.state}
                      onChange={(e) => setStateRow('stateRow1', 'state')(e.target.value)}
                      className="mt-1.5 w-full border border-slate-300 bg-slate-50 px-1 py-1 font-mono text-xs font-semibold text-slate-950 focus:border-blue-700 focus:outline-none"
                    >
                      {US_STATE_CODES.map((st) => (
                        <option key={st || 'none'} value={st}>
                          {st || '--'}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <div className="mt-1.5 font-mono text-[13px] font-semibold text-slate-950">
                      {w2Values.stateRow1.state || <span className="text-slate-400">&mdash;</span>}
                    </div>
                  )}
                </InteractiveField>

                <InteractiveField
                  fieldId="w2-box-15-id"
                  hasInlineControlsInEditMode
                  badgePosition="none"
                  className="col-span-9 px-2 py-2 min-h-[54px]"
                >
                  <div className="text-[9.5px] font-medium leading-tight text-slate-800 pr-4">
                    Employer&apos;s state ID number
                  </div>
                  {isEdit ? (
                    <input
                      aria-label="Box 15 Employer state ID number"
                      type="text"
                      placeholder="State ID"
                      value={w2Values.stateRow1.stateId}
                      onChange={(e) => setStateRow('stateRow1', 'stateId')(e.target.value)}
                      className="mt-1.5 w-full border border-slate-300 bg-slate-50/60 px-2 py-1 font-mono text-xs text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                    />
                  ) : (
                    <div className="mt-1.5 font-mono text-[12.5px] text-slate-950 tabular-nums">
                      {w2Values.stateRow1.stateId || (
                        <span className="text-slate-400">&mdash;</span>
                      )}
                    </div>
                  )}
                </InteractiveField>
              </div>

              {/* Box 16 */}
              <InteractiveField
                fieldId="w2-box-16"
                hasInlineControlsInEditMode
                badgePosition="none"
                className="col-span-1 border-b border-r border-slate-300 px-2 py-2 min-h-[54px] sm:col-span-3 md:col-span-2 md:border-b-0 md:border-r md:border-slate-900"
              >
                <div className="text-[9.5px] font-medium leading-tight text-slate-800 pr-4">
                  <span className="font-bold">16</span> State wages, tips, etc.
                </div>
                {isEdit ? (
                  <input
                    aria-label="Box 16 State wages"
                    type="text"
                    inputMode="decimal"
                    placeholder="0.00"
                    value={w2Values.stateRow1.stateWages}
                    onChange={(e) =>
                      setStateRow('stateRow1', 'stateWages', 'stateRow1.stateWages')(
                        e.target.value
                      )
                    }
                    className="mt-1.5 w-full border border-slate-300 bg-slate-50/60 px-1.5 py-1 text-right font-mono text-xs font-semibold text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                  />
                ) : (
                  <div className="mt-1.5 text-right">
                    <MoneyDisplay value={w2Values.stateRow1.stateWages} />
                  </div>
                )}
              </InteractiveField>

              {/* Box 17 */}
              <InteractiveField
                fieldId="w2-box-17"
                hasInlineControlsInEditMode
                badgePosition="none"
                className="col-span-1 border-b border-slate-300 px-2 py-2 min-h-[54px] sm:col-span-3 md:col-span-2 md:border-b-0 md:border-r md:border-slate-900"
              >
                <div className="text-[9.5px] font-medium leading-tight text-slate-800 pr-4">
                  <span className="font-bold">17</span> State income tax
                </div>
                {isEdit ? (
                  <input
                    aria-label="Box 17 State income tax"
                    type="text"
                    inputMode="decimal"
                    placeholder="0.00"
                    value={w2Values.stateRow1.stateTax}
                    onChange={(e) => setStateRow('stateRow1', 'stateTax')(e.target.value)}
                    className="mt-1.5 w-full border border-slate-300 bg-slate-50/60 px-1.5 py-1 text-right font-mono text-xs font-semibold text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                  />
                ) : (
                  <div className="mt-1.5 text-right">
                    <MoneyDisplay value={w2Values.stateRow1.stateTax} />
                  </div>
                )}
              </InteractiveField>

              {/* Box 18 */}
              <InteractiveField
                fieldId="w2-box-18"
                hasInlineControlsInEditMode
                badgePosition="none"
                className="col-span-1 border-r border-slate-300 px-2 py-2 min-h-[54px] sm:col-span-2 md:col-span-2 md:border-r md:border-slate-900"
              >
                <div className="text-[9.5px] font-medium leading-tight text-slate-800 pr-4">
                  <span className="font-bold">18</span> Local wages, tips, etc.
                </div>
                {isEdit ? (
                  <input
                    aria-label="Box 18 Local wages"
                    type="text"
                    inputMode="decimal"
                    placeholder="0.00"
                    value={w2Values.stateRow1.localWages}
                    onChange={(e) =>
                      setStateRow('stateRow1', 'localWages', 'stateRow1.localWages')(
                        e.target.value
                      )
                    }
                    className="mt-1.5 w-full border border-slate-300 bg-slate-50/60 px-1.5 py-1 text-right font-mono text-xs font-semibold text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                  />
                ) : (
                  <div className="mt-1.5 text-right">
                    <MoneyDisplay value={w2Values.stateRow1.localWages} />
                  </div>
                )}
              </InteractiveField>

              {/* Box 19 */}
              <InteractiveField
                fieldId="w2-box-19"
                hasInlineControlsInEditMode
                badgePosition="none"
                className="col-span-1 border-r border-slate-300 px-2 py-2 min-h-[54px] sm:col-span-2 md:col-span-1 md:border-r md:border-slate-900"
              >
                <div className="text-[9.5px] font-medium leading-tight text-slate-800 pr-3">
                  <span className="font-bold">19</span> Local tax
                </div>
                {isEdit ? (
                  <input
                    aria-label="Box 19 Local income tax"
                    type="text"
                    inputMode="decimal"
                    placeholder="0.00"
                    value={w2Values.stateRow1.localTax}
                    onChange={(e) => setStateRow('stateRow1', 'localTax')(e.target.value)}
                    className="mt-1.5 w-full border border-slate-300 bg-slate-50/60 px-1 py-1 text-right font-mono text-[11.5px] font-semibold text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                  />
                ) : (
                  <div className="mt-1.5 text-right">
                    <MoneyDisplay value={w2Values.stateRow1.localTax} />
                  </div>
                )}
              </InteractiveField>

              {/* Box 20 */}
              <InteractiveField
                fieldId="w2-box-20"
                hasInlineControlsInEditMode
                badgePosition="none"
                className="col-span-2 border-t border-slate-300 px-2 py-2 min-h-[54px] sm:col-span-2 sm:border-t-0 md:col-span-1"
              >
                <div className="text-[9.5px] font-medium leading-tight text-slate-800 pr-3">
                  <span className="font-bold">20</span> Locality
                </div>
                {isEdit ? (
                  <input
                    aria-label="Box 20 Locality name"
                    type="text"
                    placeholder="City"
                    value={w2Values.stateRow1.locality}
                    onChange={(e) => setStateRow('stateRow1', 'locality')(e.target.value)}
                    className="mt-1.5 w-full border border-slate-300 bg-slate-50/60 px-1.5 py-1 font-mono text-xs font-semibold text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none"
                  />
                ) : (
                  <div className="mt-1.5 font-mono text-[12.5px] font-semibold text-slate-950">
                    {w2Values.stateRow1.locality || (
                      <span className="text-slate-400">&mdash;</span>
                    )}
                  </div>
                )}
              </InteractiveField>
            </div>

            {/* Row 2 (Secondary State / Locality) */}
            <InteractiveField
              fieldId="w2-box-15-20-row2"
              hasInlineControlsInEditMode
              badgePosition="top-right"
              className="border-t border-dashed border-slate-400"
            >
              <div className="grid grid-cols-2 sm:grid-cols-6 md:grid-cols-12">
                <div className="col-span-2 grid grid-cols-12 md:col-span-4 md:border-r md:border-slate-900">
                  <div className="col-span-3 border-r border-dashed border-slate-300 px-2 py-2 min-h-[38px]">
                    {isEdit ? (
                      <select
                        aria-label="Row 2 State"
                        value={w2Values.stateRow2.state}
                        onChange={(e) => setStateRow('stateRow2', 'state')(e.target.value)}
                        className="w-full border border-slate-200 bg-slate-50 px-1 py-0.5 font-mono text-[11px] text-slate-900 focus:border-blue-700 focus:outline-none"
                      >
                        {US_STATE_CODES.map((st) => (
                          <option key={st || 'none'} value={st}>
                            {st || '--'}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <span className="font-mono text-[12px] text-slate-900">
                        {w2Values.stateRow2.state || (
                          <span className="text-slate-300">&mdash;</span>
                        )}
                      </span>
                    )}
                  </div>
                  <div className="col-span-9 px-2 py-2 min-h-[38px]">
                    {isEdit ? (
                      <input
                        aria-label="Row 2 State ID"
                        type="text"
                        placeholder="2nd State ID (optional)"
                        value={w2Values.stateRow2.stateId}
                        onChange={(e) => setStateRow('stateRow2', 'stateId')(e.target.value)}
                        className="w-full border border-slate-200 bg-slate-50/60 px-1.5 py-0.5 font-mono text-[11px] text-slate-900 focus:border-blue-700 focus:outline-none"
                      />
                    ) : (
                      <span className="font-mono text-[12px] text-slate-900">
                        {w2Values.stateRow2.stateId || (
                          <span className="text-slate-300">&mdash;</span>
                        )}
                      </span>
                    )}
                  </div>
                </div>
                <div className="hidden md:flex md:items-center md:justify-end md:col-span-2 md:border-r md:border-slate-900 px-2 py-2">
                  {isEdit ? (
                    <input
                      aria-label="Row 2 State wages"
                      type="text"
                      inputMode="decimal"
                      placeholder="0.00"
                      value={w2Values.stateRow2.stateWages}
                      onChange={(e) => setStateRow('stateRow2', 'stateWages')(e.target.value)}
                      className="w-full border border-slate-200 bg-slate-50/60 px-1.5 py-0.5 text-right font-mono text-[11px] text-slate-900 focus:border-blue-700 focus:outline-none tabular-nums"
                    />
                  ) : (
                    <span className="font-mono text-[12px] text-slate-900 tabular-nums">
                      {w2Values.stateRow2.stateWages
                        ? formatMoney(w2Values.stateRow2.stateWages)
                        : ''}
                    </span>
                  )}
                </div>
                <div className="hidden md:flex md:items-center md:justify-end md:col-span-2 md:border-r md:border-slate-900 px-2 py-2">
                  {isEdit ? (
                    <input
                      aria-label="Row 2 State tax"
                      type="text"
                      inputMode="decimal"
                      placeholder="0.00"
                      value={w2Values.stateRow2.stateTax}
                      onChange={(e) => setStateRow('stateRow2', 'stateTax')(e.target.value)}
                      className="w-full border border-slate-200 bg-slate-50/60 px-1.5 py-0.5 text-right font-mono text-[11px] text-slate-900 focus:border-blue-700 focus:outline-none tabular-nums"
                    />
                  ) : (
                    <span className="font-mono text-[12px] text-slate-900 tabular-nums">
                      {w2Values.stateRow2.stateTax
                        ? formatMoney(w2Values.stateRow2.stateTax)
                        : ''}
                    </span>
                  )}
                </div>
                <div className="hidden md:flex md:items-center md:justify-end md:col-span-2 md:border-r md:border-slate-900 px-2 py-2">
                  {isEdit ? (
                    <input
                      aria-label="Row 2 Local wages"
                      type="text"
                      inputMode="decimal"
                      placeholder="0.00"
                      value={w2Values.stateRow2.localWages}
                      onChange={(e) => setStateRow('stateRow2', 'localWages')(e.target.value)}
                      className="w-full border border-slate-200 bg-slate-50/60 px-1.5 py-0.5 text-right font-mono text-[11px] text-slate-900 focus:border-blue-700 focus:outline-none tabular-nums"
                    />
                  ) : (
                    <span className="font-mono text-[12px] text-slate-900 tabular-nums">
                      {w2Values.stateRow2.localWages
                        ? formatMoney(w2Values.stateRow2.localWages)
                        : ''}
                    </span>
                  )}
                </div>
                <div className="hidden md:flex md:items-center md:justify-end md:col-span-1 md:border-r md:border-slate-900 px-2 py-2">
                  {isEdit ? (
                    <input
                      aria-label="Row 2 Local tax"
                      type="text"
                      inputMode="decimal"
                      placeholder="0.00"
                      value={w2Values.stateRow2.localTax}
                      onChange={(e) => setStateRow('stateRow2', 'localTax')(e.target.value)}
                      className="w-full border border-slate-200 bg-slate-50/60 px-1 py-0.5 text-right font-mono text-[11px] text-slate-900 focus:border-blue-700 focus:outline-none tabular-nums"
                    />
                  ) : (
                    <span className="font-mono text-[12px] text-slate-900 tabular-nums">
                      {w2Values.stateRow2.localTax
                        ? formatMoney(w2Values.stateRow2.localTax)
                        : ''}
                    </span>
                  )}
                </div>
                <div className="col-span-2 flex items-center px-2 py-2 md:col-span-1">
                  {isEdit ? (
                    <input
                      aria-label="Row 2 Locality"
                      type="text"
                      placeholder="City"
                      value={w2Values.stateRow2.locality}
                      onChange={(e) => setStateRow('stateRow2', 'locality')(e.target.value)}
                      className="w-full border border-slate-200 bg-slate-50/60 px-1 py-0.5 font-mono text-[11px] text-slate-900 focus:border-blue-700 focus:outline-none"
                    />
                  ) : (
                    <span className="font-mono text-[12px] text-slate-900">
                      {w2Values.stateRow2.locality || (
                        <span className="text-[9.5px] text-slate-400 md:sr-only">
                          Row 2: Additional state or locality
                        </span>
                      )}
                    </span>
                  )}
                </div>
              </div>
            </InteractiveField>
          </div>
        </div>

        {/* Bottom Official Title, Year, Agency & Copy Designation Strip */}
        <div className="mt-2 flex flex-col gap-1.5">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <InteractiveField
              fieldId="w2-header-form"
              badgePosition="none"
              className="w-auto! px-1.5 py-1"
            >
              <div className="flex items-baseline gap-2 text-slate-950">
                <span className="text-[11px] font-medium">Form</span>
                <span className="text-[20px] font-bold tracking-tight leading-none">W-2</span>
                <span className="text-[13px] font-bold tracking-tight">
                  Wage and Tax Statement
                </span>
                <span className="ml-2 font-mono text-[20px] font-bold tracking-tight leading-none">
                  2027
                </span>
              </div>
            </InteractiveField>

            <InteractiveField
              fieldId="w2-header-agency"
              badgePosition="none"
              className="w-auto! px-1.5 py-1 text-right"
            >
              <span className="text-[11px] font-medium text-slate-800">
                Department of the Treasury&mdash;Internal Revenue Service
              </span>
            </InteractiveField>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-1.5">
            <InteractiveField
              fieldId="w2-copy-b"
              badgePosition="none"
              className="w-auto! px-1.5 py-1"
            >
              <span className="text-[11.5px] font-bold text-slate-900">
                Copy B&mdash;To Be Filed With Employee&apos;s FEDERAL Tax Return.
              </span>
            </InteractiveField>

            <InteractiveField
              fieldId="w2-irs-furnish-note"
              badgePosition="none"
              className="w-auto! px-1.5 py-1"
            >
              <span className="text-[10.5px] text-slate-700">
                This information is being furnished to the Internal Revenue Service.
              </span>
            </InteractiveField>
          </div>
        </div>
      </div>
    </div>
  );
}
