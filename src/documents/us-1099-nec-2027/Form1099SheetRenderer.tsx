import {motion, useReducedMotion} from 'motion/react';
import {RotateCcw} from 'lucide-react';
import {InteractiveField} from '../../components/engine/InteractiveField';
import {useDocumentEngine} from '../../components/engine/DocumentEngineContext';
import {US_STATE_CODES} from '../us-w2-2025/w2LiveState';
import {FILING_STATUS_OPTIONS, type FilingStatus} from '../../simulation/pub15t2027';
import type {Form1099EditableValues} from './form1099LiveState';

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

export function Form1099SheetRenderer() {
  const {
    interactionMode,
    autoCalcEnabled,
    setAutoCalcEnabled,
    form1099Values,
    update1099Field,
    clear1099ManualOverrides,
    form1099OverrideCount,
    loadSample1099,
    clearBlank1099,
    isUsingSample,
  } = useDocumentEngine();

  const isEdit = interactionMode === 'edit';

  const setText = (key: keyof Form1099EditableValues, overrideKey?: string) => (val: string) => {
    update1099Field(
      String(key),
      (prev) => ({...prev, [key]: val}),
      overrideKey
    );
  };

  const setStateRow =
    (
      rowKey: 'stateRow1' | 'stateRow2',
      field: keyof Form1099EditableValues['stateRow1'],
      overrideKey?: string
    ) =>
    (val: string) => {
      update1099Field(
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
      {/* Contractor Schedule C & Backup Withholding Helper Bar in Edit Mode */}
      {isEdit && (
        <div className="mb-3 border border-slate-300 bg-white p-3.5 text-xs">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="f1099-helper-expenses"
                  className="block text-[11px] font-semibold text-slate-700"
                >
                  Est. Schedule C Business Expenses ($/yr)
                </label>
                <div className="mt-1 flex items-center border border-slate-300 bg-white px-2 py-1.5 focus-within:border-blue-700">
                  <span className="font-mono text-xs text-slate-500">$</span>
                  <input
                    id="f1099-helper-expenses"
                    type="text"
                    inputMode="decimal"
                    placeholder="e.g. 6500.00"
                    value={form1099Values.estimatedExpenses}
                    onChange={(e) => setText('estimatedExpenses')(e.target.value)}
                    className="w-full pl-1 font-mono text-xs font-semibold text-slate-950 focus:outline-none tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="f1099-helper-status"
                  className="block text-[11px] font-semibold text-slate-700"
                >
                  Filing Status (for SE &amp; QBI Estimate)
                </label>
                <select
                  id="f1099-helper-status"
                  value={form1099Values.filingStatus}
                  onChange={(e) => setText('filingStatus')(e.target.value as FilingStatus)}
                  className="mt-1 w-full border border-slate-300 bg-white px-2 py-1.5 text-xs font-medium text-slate-950 focus:border-blue-700 focus:outline-none cursor-pointer"
                >
                  {FILING_STATUS_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5 justify-end">
                <label className="flex cursor-pointer items-center gap-2 border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-medium text-slate-800">
                  <input
                    type="checkbox"
                    checked={form1099Values.backupWithholdingEnabled}
                    onChange={(e) =>
                      update1099Field('backupWithholdingEnabled', (prev) => ({
                        ...prev,
                        backupWithholdingEnabled: e.target.checked,
                      }))
                    }
                    className="h-3.5 w-3.5 accent-blue-700"
                  />
                  <span>Simulate 24% Backup Withholding (Box 4)</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2 border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={autoCalcEnabled}
                    onChange={(e) => setAutoCalcEnabled(e.target.checked)}
                    className="h-3.5 w-3.5 accent-blue-700"
                  />
                  <span>Auto-sync Box 7 State Income &amp; Box 4</span>
                </label>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              {form1099OverrideCount > 0 && (
                <button
                  type="button"
                  onClick={clear1099ManualOverrides}
                  className="inline-flex items-center gap-1 border border-amber-400 bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-950 hover:bg-amber-100 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="h-3 w-3" />
                  Re-sync auto boxes ({form1099OverrideCount})
                </button>
              )}
              <button
                type="button"
                onClick={clearBlank1099}
                className="border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
              >
                Start Blank 1099
              </button>
              {!isUsingSample && (
                <button
                  type="button"
                  onClick={loadSample1099}
                  className="border border-slate-300 bg-slate-950 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 cursor-pointer whitespace-nowrap"
                >
                  Load Sample
                </button>
              )}
            </div>
          </div>
          <p className="mt-2 text-[11px] text-slate-500">
            Enter your contractor payments directly into Box 1a to calculate 2027 Schedule SE (15.3%
            self-employment tax), 20% Sec. 199A QBI deduction, and recommended Form 1040-ES quarterly
            payments. Click <span className="font-semibold text-slate-700">?</span> on any box for
            IRS rules.
          </p>
        </div>
      )}

      {/* Authentic 2027 IRS Form 1099-NEC Copy B Paper Sheet */}
      <div
        className="paper-sheet relative w-full border border-slate-300 bg-white px-4 py-4 text-slate-900 sm:px-7 sm:py-6"
        role="region"
        aria-label="Interactive 2027 IRS Form 1099-NEC, Copy B"
      >
        {/* Top Row: CORRECTED checkbox + Void/Official Margin Header */}
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-3">
            <InteractiveField
              fieldId="1099-corrected"
              hasInlineControlsInEditMode
              badgePosition="none"
              className="w-auto! px-2 py-1"
            >
              <div className="flex items-center gap-2">
                {isEdit ? (
                  <input
                    type="checkbox"
                    aria-label="CORRECTED checkbox"
                    checked={form1099Values.corrected}
                    onChange={(e) =>
                      update1099Field('corrected', (prev) => ({
                        ...prev,
                        corrected: e.target.checked,
                      }))
                    }
                    className="h-3.5 w-3.5 accent-blue-700 cursor-pointer"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex h-3.5 w-3.5 items-center justify-center border border-slate-800 bg-white font-mono text-[10px] font-bold text-slate-950"
                  >
                    {form1099Values.corrected ? '✕' : ''}
                  </span>
                )}
                <span className="font-semibold tracking-tight text-slate-800">
                  CORRECTED (if checked)
                </span>
              </div>
            </InteractiveField>
          </div>

          <span className="font-mono text-[10.5px] text-slate-500">
            Rev. Dec. 2026 · Tax Year 2027 ($2,100 IRS Reporting Threshold)
          </span>
        </div>

        {/* Main IRS Form 1099-NEC Outer Frame */}
        <div className="border-[1.5px] border-slate-900 bg-white">
          {/* Upper Grid: Left Party Info Column + Center Compensation Boxes + Right Title & Withholding */}
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* LEFT COLUMN (6 cols): Payer info, TINs, Recipient Name & Address */}
            <div className="flex flex-col border-b border-slate-900 md:col-span-6 md:border-b-0 md:border-r md:border-slate-900">
              {/* Payer Info */}
              <InteractiveField
                fieldId="1099-payer-info"
                hasInlineControlsInEditMode
                className="border-b border-slate-900 px-2.5 py-2 min-h-[118px]"
              >
                <div className="text-[9.5px] font-medium leading-tight text-slate-800 pr-4">
                  PAYER&apos;S name, street address, city or town, state or province, country, ZIP
                  or foreign postal code, and telephone no.
                </div>
                {isEdit ? (
                  <textarea
                    aria-label="Payer name, address, and telephone number"
                    rows={4}
                    placeholder={'COMPANY / CLIENT LLC\nSTREET ADDRESS\nCITY, STATE ZIP\n(555) 000-0000'}
                    value={form1099Values.payerInfo}
                    onChange={(e) => setText('payerInfo')(e.target.value)}
                    className="mt-1.5 w-full resize-none border border-slate-300 bg-slate-50/60 px-2 py-1 font-mono text-[12px] leading-[1.35] text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none"
                  />
                ) : (
                  <div className="mt-2 whitespace-pre-line font-mono text-[12px] leading-[1.45] text-slate-950">
                    {form1099Values.payerInfo || <span className="text-slate-400">&mdash;</span>}
                  </div>
                )}
              </InteractiveField>

              {/* Row: PAYER'S TIN | RECIPIENT'S TIN */}
              <div className="grid grid-cols-2 border-b border-slate-900">
                <InteractiveField
                  fieldId="1099-payer-tin"
                  hasInlineControlsInEditMode
                  className="border-r border-slate-900 px-2.5 py-2 min-h-[58px]"
                >
                  <div className="text-[10px] font-semibold uppercase tracking-tight text-slate-800 pr-4">
                    PAYER&apos;S TIN
                  </div>
                  {isEdit ? (
                    <input
                      aria-label="Payer TIN"
                      type="text"
                      placeholder="XX-XXXXXXX"
                      value={form1099Values.payerTin}
                      onChange={(e) => setText('payerTin')(e.target.value)}
                      className="mt-1.5 w-full border border-slate-300 bg-slate-50/60 px-2 py-1 font-mono text-[12.5px] font-medium text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                    />
                  ) : (
                    <div className="mt-1.5 font-mono text-[13px] font-medium tracking-wide text-slate-950 tabular-nums">
                      {form1099Values.payerTin || <span className="text-slate-400">&mdash;</span>}
                    </div>
                  )}
                </InteractiveField>

                <InteractiveField
                  fieldId="1099-recipient-tin"
                  hasInlineControlsInEditMode
                  className="px-2.5 py-2 min-h-[58px]"
                >
                  <div className="text-[10px] font-semibold uppercase tracking-tight text-slate-800 pr-4">
                    RECIPIENT&apos;S TIN
                  </div>
                  {isEdit ? (
                    <input
                      aria-label="Recipient TIN"
                      type="text"
                      placeholder="XXX-XX-XXXX"
                      value={form1099Values.recipientTin}
                      onChange={(e) => setText('recipientTin')(e.target.value)}
                      className="mt-1.5 w-full border border-slate-300 bg-slate-50/60 px-2 py-1 font-mono text-[12.5px] font-medium text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                    />
                  ) : (
                    <div className="mt-1.5 font-mono text-[13px] font-medium tracking-wider text-slate-950 tabular-nums">
                      {form1099Values.recipientTin || (
                        <span className="text-slate-400">&mdash;</span>
                      )}
                    </div>
                  )}
                </InteractiveField>
              </div>

              {/* RECIPIENT'S name */}
              <InteractiveField
                fieldId="1099-recipient-name"
                hasInlineControlsInEditMode
                className="border-b border-slate-900 px-2.5 py-2 min-h-[58px]"
              >
                <div className="text-[10px] font-medium text-slate-800 pr-4">
                  RECIPIENT&apos;S name
                </div>
                {isEdit ? (
                  <input
                    aria-label="Recipient name"
                    type="text"
                    placeholder="LEGAL NAME OR LLC"
                    value={form1099Values.recipientName}
                    onChange={(e) => setText('recipientName')(e.target.value)}
                    className="mt-1.5 w-full border border-slate-300 bg-slate-50/60 px-2 py-1 font-mono text-[13px] font-semibold text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none"
                  />
                ) : (
                  <div className="mt-1.5 font-mono text-[13px] font-semibold text-slate-950">
                    {form1099Values.recipientName || (
                      <span className="text-slate-400">&mdash;</span>
                    )}
                  </div>
                )}
              </InteractiveField>

              {/* Street Address & City/State/ZIP */}
              <InteractiveField
                fieldId="1099-recipient-address"
                hasInlineControlsInEditMode
                className="border-b border-slate-900 px-2.5 py-2 min-h-[104px]"
              >
                <div className="text-[10px] font-medium text-slate-800 pr-4">
                  Street address (including apt. no.) / City or town, state or province, country,
                  and ZIP or foreign postal code
                </div>
                {isEdit ? (
                  <textarea
                    aria-label="Recipient street address and city, state, ZIP"
                    rows={3}
                    placeholder={'STREET ADDRESS\nCITY, STATE ZIP'}
                    value={form1099Values.recipientAddress}
                    onChange={(e) => setText('recipientAddress')(e.target.value)}
                    className="mt-1.5 w-full resize-none border border-slate-300 bg-slate-50/60 px-2 py-1 font-mono text-[12px] leading-[1.35] text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none"
                  />
                ) : (
                  <div className="mt-2 whitespace-pre-line font-mono text-[12px] leading-[1.45] text-slate-950">
                    {form1099Values.recipientAddress || (
                      <span className="text-slate-400">&mdash;</span>
                    )}
                  </div>
                )}
              </InteractiveField>

              {/* Account number */}
              <InteractiveField
                fieldId="1099-account"
                hasInlineControlsInEditMode
                className="flex-1 px-2.5 py-2 min-h-[52px]"
              >
                <div className="text-[10px] font-medium text-slate-800 pr-4">
                  Account number (see instructions)
                </div>
                {isEdit ? (
                  <input
                    aria-label="Account number"
                    type="text"
                    placeholder="Optional vendor ID"
                    value={form1099Values.accountNumber}
                    onChange={(e) => setText('accountNumber')(e.target.value)}
                    className="mt-1 w-full border border-slate-300 bg-slate-50/60 px-2 py-1 font-mono text-[12px] text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                  />
                ) : (
                  <div className="mt-1 font-mono text-[12.5px] text-slate-950 tabular-nums">
                    {form1099Values.accountNumber || <span className="text-slate-400">&mdash;</span>}
                  </div>
                )}
              </InteractiveField>
            </div>

            {/* RIGHT COLUMN (6 cols): OMB/Year/Form Title Header + Boxes 1a–1d, 2, 3, 4 */}
            <div className="flex flex-col md:col-span-6">
              {/* Top Header Block inside 1099 Frame (Year + Form 1099-NEC + Copy B) */}
              <div className="grid grid-cols-12 border-b border-slate-900">
                {/* Calendar Year + OMB */}
                <div className="col-span-5 flex flex-col justify-between border-r border-slate-900">
                  <InteractiveField
                    fieldId="1099-omb"
                    badgePosition="none"
                    className="border-b border-slate-900 px-2.5 py-1.5 text-center"
                  >
                    <span className="font-mono text-[10.5px] font-medium text-slate-700 tabular-nums">
                      OMB No. 1545-0116
                    </span>
                  </InteractiveField>

                  <InteractiveField
                    fieldId="1099-year"
                    badgePosition="none"
                    className="flex flex-1 flex-col items-center justify-center border-b border-slate-900 px-2 py-2 text-center"
                  >
                    <span className="text-[9.5px] font-medium text-slate-600">
                      For calendar year
                    </span>
                    <span className="mt-0.5 font-display text-2xl font-bold tracking-tight text-slate-950 tabular-nums leading-none">
                      2027
                    </span>
                  </InteractiveField>

                  <InteractiveField
                    fieldId="1099-header-form"
                    badgePosition="none"
                    className="px-2 py-1.5 text-center"
                  >
                    <span className="text-[10px] font-medium text-slate-600">Form </span>
                    <span className="font-display text-sm font-bold text-slate-950">1099-NEC</span>
                  </InteractiveField>
                </div>

                {/* Title + Copy B Designation */}
                <div className="col-span-7 flex flex-col justify-between bg-slate-50/45">
                  <InteractiveField
                    fieldId="1099-header-form"
                    badgePosition="none"
                    className="border-b border-slate-900 px-3 py-2 text-right"
                  >
                    <div className="font-display text-[17px] font-bold leading-tight text-slate-950">
                      Nonemployee Compensation
                    </div>
                  </InteractiveField>

                  <InteractiveField
                    fieldId="1099-copy-b"
                    badgePosition="none"
                    className="border-b border-slate-900 px-3 py-2 text-right"
                  >
                    <div className="font-display text-sm font-bold text-slate-950">Copy B</div>
                    <div className="text-[11px] font-semibold text-slate-700">For Recipient</div>
                  </InteractiveField>

                  <InteractiveField
                    fieldId="1099-important-notice"
                    badgePosition="none"
                    className="flex-1 px-3 py-2 text-right"
                  >
                    <p className="text-[9px] leading-[1.3] text-slate-700">
                      This is important tax information and is being furnished to the IRS. If you
                      are required to file a return, a negligence penalty or other sanction may be
                      imposed on you if this income is taxable and the IRS determines that it has
                      not been reported.
                    </p>
                  </InteractiveField>
                </div>
              </div>

              {/* Box 1a: Nonemployee compensation */}
              <InteractiveField
                fieldId="1099-box-1a"
                hasInlineControlsInEditMode
                className="border-b border-slate-900 px-2.5 py-2.5 min-h-[62px]"
              >
                <div className="flex items-center justify-between pr-4">
                  <div className="text-[10.5px] font-medium text-slate-800">
                    <span className="font-bold">1a</span> Nonemployee compensation
                  </div>
                </div>
                {isEdit ? (
                  <div className="mt-1.5 flex items-center">
                    <span className="font-mono text-xs text-slate-500 mr-1">$</span>
                    <input
                      aria-label="Box 1a Nonemployee compensation"
                      type="text"
                      inputMode="decimal"
                      placeholder="0.00"
                      value={form1099Values.box1a}
                      onChange={(e) => setText('box1a')(e.target.value)}
                      className="w-full border border-slate-300 bg-slate-50/60 px-2 py-1 text-right font-mono text-[14px] font-bold text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                    />
                  </div>
                ) : (
                  <div className="mt-1.5 flex items-baseline justify-between">
                    <span className="font-mono text-xs text-slate-500">$</span>
                    <MoneyDisplay value={form1099Values.box1a} />
                  </div>
                )}
              </InteractiveField>

              {/* Row: Box 1b (Cash tips) | Box 1c (TTOC) */}
              <div className="grid grid-cols-12 border-b border-slate-900">
                <InteractiveField
                  fieldId="1099-box-1b"
                  hasInlineControlsInEditMode
                  className="col-span-7 border-r border-slate-900 px-2.5 py-2 min-h-[52px]"
                >
                  <div className="text-[10px] font-medium leading-tight text-slate-800 pr-4">
                    <span className="font-bold">1b</span> Cash tips{' '}
                    <span className="text-slate-500">(included in 1a)</span>
                  </div>
                  {isEdit ? (
                    <input
                      aria-label="Box 1b Cash tips"
                      type="text"
                      inputMode="decimal"
                      placeholder="0.00"
                      value={form1099Values.box1b}
                      onChange={(e) => setText('box1b')(e.target.value)}
                      className="mt-1 w-full border border-slate-300 bg-slate-50/60 px-2 py-0.5 text-right font-mono text-[12px] text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                    />
                  ) : (
                    <div className="mt-1 flex items-baseline justify-between">
                      <span className="font-mono text-[11px] text-slate-400">$</span>
                      <MoneyDisplay value={form1099Values.box1b} />
                    </div>
                  )}
                </InteractiveField>

                <InteractiveField
                  fieldId="1099-box-1c"
                  hasInlineControlsInEditMode
                  className="col-span-5 px-2.5 py-2 min-h-[52px]"
                >
                  <div className="text-[10px] font-medium leading-tight text-slate-800 pr-4">
                    <span className="font-bold">1c</span> TTOC
                  </div>
                  {isEdit ? (
                    <input
                      aria-label="Box 1c Treasury Tipped Occupation Code"
                      type="text"
                      placeholder="e.g. 412"
                      value={form1099Values.box1c}
                      onChange={(e) => setText('box1c')(e.target.value)}
                      className="mt-1 w-full border border-slate-300 bg-slate-50/60 px-2 py-0.5 font-mono text-[12px] text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                    />
                  ) : (
                    <div className="mt-1 font-mono text-[12.5px] font-semibold text-slate-950 tabular-nums">
                      {form1099Values.box1c || <span className="text-slate-400">&mdash;</span>}
                    </div>
                  )}
                </InteractiveField>
              </div>

              {/* Box 1d: Overtime compensation */}
              <InteractiveField
                fieldId="1099-box-1d"
                hasInlineControlsInEditMode
                className="border-b border-slate-900 px-2.5 py-2 min-h-[50px]"
              >
                <div className="text-[10px] font-medium text-slate-800 pr-4">
                  <span className="font-bold">1d</span> Overtime compensation{' '}
                  <span className="text-slate-500">(included in 1a)</span>
                </div>
                {isEdit ? (
                  <input
                    aria-label="Box 1d Overtime compensation"
                    type="text"
                    inputMode="decimal"
                    placeholder="0.00"
                    value={form1099Values.box1d}
                    onChange={(e) => setText('box1d')(e.target.value)}
                    className="mt-1 w-full border border-slate-300 bg-slate-50/60 px-2 py-0.5 text-right font-mono text-[12px] text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                  />
                ) : (
                  <div className="mt-1 flex items-baseline justify-between">
                    <span className="font-mono text-[11px] text-slate-400">$</span>
                    <MoneyDisplay value={form1099Values.box1d} />
                  </div>
                )}
              </InteractiveField>

              {/* Box 2: Direct sales $5,000+ checkbox */}
              <InteractiveField
                fieldId="1099-box-2"
                hasInlineControlsInEditMode
                className="border-b border-slate-900 px-2.5 py-2 min-h-[48px]"
              >
                <div className="flex items-start justify-between gap-2 pr-4">
                  <span className="text-[9.5px] font-medium leading-snug text-slate-800">
                    <span className="font-bold">2</span> Payer made direct sales totaling $5,000 or
                    more of consumer products to recipient for resale
                  </span>
                  {isEdit ? (
                    <input
                      type="checkbox"
                      aria-label="Box 2 Direct sales $5,000 or more"
                      checked={form1099Values.box2DirectSales}
                      onChange={(e) =>
                        update1099Field('box2DirectSales', (prev) => ({
                          ...prev,
                          box2DirectSales: e.target.checked,
                        }))
                      }
                      className="mt-0.5 h-4 w-4 shrink-0 accent-blue-700 cursor-pointer"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border border-slate-800 bg-white font-mono text-[11px] font-bold text-slate-950"
                    >
                      {form1099Values.box2DirectSales ? '✕' : ''}
                    </span>
                  )}
                </div>
              </InteractiveField>

              {/* Row: Box 3 Excess golden parachute | Box 4 Federal income tax withheld */}
              <div className="grid flex-1 grid-cols-1 sm:grid-cols-2">
                <InteractiveField
                  fieldId="1099-box-3"
                  hasInlineControlsInEditMode
                  className="border-b border-slate-900 px-2.5 py-2 min-h-[56px] sm:border-b-0 sm:border-r sm:border-slate-900"
                >
                  <div className="text-[10px] font-medium leading-tight text-slate-800 pr-4">
                    <span className="font-bold">3</span> Excess golden parachute payments
                  </div>
                  {isEdit ? (
                    <input
                      aria-label="Box 3 Excess golden parachute payments"
                      type="text"
                      inputMode="decimal"
                      placeholder="0.00"
                      value={form1099Values.box3}
                      onChange={(e) => setText('box3')(e.target.value)}
                      className="mt-1.5 w-full border border-slate-300 bg-slate-50/60 px-2 py-1 text-right font-mono text-[12px] text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                    />
                  ) : (
                    <div className="mt-1.5 flex items-baseline justify-between">
                      <span className="font-mono text-[11px] text-slate-400">$</span>
                      <MoneyDisplay value={form1099Values.box3} />
                    </div>
                  )}
                </InteractiveField>

                <InteractiveField
                  fieldId="1099-box-4"
                  hasInlineControlsInEditMode
                  className="px-2.5 py-2 min-h-[56px]"
                >
                  <div className="text-[10px] font-medium leading-tight text-slate-800 pr-4">
                    <span className="font-bold">4</span> Federal income tax withheld
                  </div>
                  {isEdit ? (
                    <input
                      aria-label="Box 4 Federal income tax withheld"
                      type="text"
                      inputMode="decimal"
                      placeholder="0.00"
                      value={form1099Values.box4}
                      onChange={(e) => setText('box4', 'box4')(e.target.value)}
                      className="mt-1.5 w-full border border-slate-300 bg-slate-50/60 px-2 py-1 text-right font-mono text-[12.5px] font-semibold text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                    />
                  ) : (
                    <div className="mt-1.5 flex items-baseline justify-between">
                      <span className="font-mono text-[11px] text-slate-400">$</span>
                      <MoneyDisplay value={form1099Values.box4} />
                    </div>
                  )}
                </InteractiveField>
              </div>
            </div>
          </div>

          {/* BOTTOM STATE BAND: Boxes 5, 6, 7 (2 State Rows) */}
          <div className="grid grid-cols-1 border-t border-slate-900 sm:grid-cols-12">
            {/* Box 5 State tax withheld */}
            <InteractiveField
              fieldId="1099-box-5"
              hasInlineControlsInEditMode
              className="border-b border-slate-900 px-2.5 py-2 sm:col-span-4 sm:border-b-0 sm:border-r sm:border-slate-900"
            >
              <div className="text-[10px] font-medium text-slate-800 pr-4">
                <span className="font-bold">5</span> State tax withheld
              </div>
              {isEdit ? (
                <div className="mt-1.5 space-y-1">
                  <input
                    aria-label="Box 5 Row 1 State tax withheld"
                    type="text"
                    inputMode="decimal"
                    placeholder="0.00"
                    value={form1099Values.stateRow1.stateTaxWithheld}
                    onChange={(e) =>
                      setStateRow('stateRow1', 'stateTaxWithheld', 'stateRow1.stateTaxWithheld')(
                        e.target.value
                      )
                    }
                    className="w-full border border-slate-300 bg-slate-50/60 px-2 py-1 text-right font-mono text-[12px] text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                  />
                  <input
                    aria-label="Box 5 Row 2 State tax withheld"
                    type="text"
                    inputMode="decimal"
                    placeholder="Row 2 (optional)"
                    value={form1099Values.stateRow2.stateTaxWithheld}
                    onChange={(e) => setStateRow('stateRow2', 'stateTaxWithheld')(e.target.value)}
                    className="w-full border border-slate-200 bg-slate-50/40 px-2 py-0.5 text-right font-mono text-[11px] text-slate-700 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                  />
                </div>
              ) : (
                <div className="mt-1.5 space-y-1">
                  <div className="flex items-baseline justify-between border-b border-dashed border-slate-300 pb-1">
                    <span className="font-mono text-[11px] text-slate-400">$</span>
                    <MoneyDisplay value={form1099Values.stateRow1.stateTaxWithheld} />
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[11px] text-slate-400">$</span>
                    <MoneyDisplay value={form1099Values.stateRow2.stateTaxWithheld} />
                  </div>
                </div>
              )}
            </InteractiveField>

            {/* Box 6 State/Payer's state no. */}
            <InteractiveField
              fieldId="1099-box-6"
              hasInlineControlsInEditMode
              className="border-b border-slate-900 px-2.5 py-2 sm:col-span-4 sm:border-b-0 sm:border-r sm:border-slate-900"
            >
              <div className="text-[10px] font-medium text-slate-800 pr-4">
                <span className="font-bold">6</span> State/Payer&apos;s state no.
              </div>
              {isEdit ? (
                <div className="mt-1.5 space-y-1 pr-3">
                  <div className="flex gap-1.5">
                    <select
                      aria-label="Box 6 Row 1 State"
                      value={form1099Values.stateRow1.state}
                      onChange={(e) => setStateRow('stateRow1', 'state')(e.target.value)}
                      className="w-16 border border-slate-300 bg-slate-50 px-1 py-1 font-mono text-xs font-semibold text-slate-950 focus:border-blue-700 focus:outline-none"
                    >
                      {US_STATE_CODES.map((st) => (
                        <option key={st || 'blank'} value={st}>
                          {st || '--'}
                        </option>
                      ))}
                    </select>
                    <input
                      aria-label="Box 6 Row 1 Payer state number"
                      type="text"
                      placeholder="Payer state ID"
                      value={form1099Values.stateRow1.payerStateNo}
                      onChange={(e) => setStateRow('stateRow1', 'payerStateNo')(e.target.value)}
                      className="min-w-0 flex-1 border border-slate-300 bg-slate-50/60 px-2 py-1 font-mono text-[12px] text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                    />
                  </div>
                  <div className="flex gap-1.5">
                    <select
                      aria-label="Box 6 Row 2 State"
                      value={form1099Values.stateRow2.state}
                      onChange={(e) => setStateRow('stateRow2', 'state')(e.target.value)}
                      className="w-16 border border-slate-200 bg-slate-50/60 px-1 py-0.5 font-mono text-[11px] text-slate-700 focus:border-blue-700 focus:outline-none"
                    >
                      {US_STATE_CODES.map((st) => (
                        <option key={`r2-${st || 'blank'}`} value={st}>
                          {st || '--'}
                        </option>
                      ))}
                    </select>
                    <input
                      aria-label="Box 6 Row 2 Payer state number"
                      type="text"
                      placeholder="Row 2 state ID"
                      value={form1099Values.stateRow2.payerStateNo}
                      onChange={(e) => setStateRow('stateRow2', 'payerStateNo')(e.target.value)}
                      className="min-w-0 flex-1 border border-slate-200 bg-slate-50/40 px-2 py-0.5 font-mono text-[11px] text-slate-700 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                    />
                  </div>
                </div>
              ) : (
                <div className="mt-1.5 space-y-1 font-mono text-[12px] text-slate-950 tabular-nums">
                  <div className="border-b border-dashed border-slate-300 pb-1">
                    {form1099Values.stateRow1.state || form1099Values.stateRow1.payerStateNo ? (
                      <span>
                        {[
                          form1099Values.stateRow1.state,
                          form1099Values.stateRow1.payerStateNo,
                        ]
                          .filter(Boolean)
                          .join(' / ')}
                      </span>
                    ) : (
                      <span className="text-slate-400">&mdash;</span>
                    )}
                  </div>
                  <div>
                    {form1099Values.stateRow2.state || form1099Values.stateRow2.payerStateNo ? (
                      <span>
                        {[
                          form1099Values.stateRow2.state,
                          form1099Values.stateRow2.payerStateNo,
                        ]
                          .filter(Boolean)
                          .join(' / ')}
                      </span>
                    ) : (
                      <span className="text-slate-400">&mdash;</span>
                    )}
                  </div>
                </div>
              )}
            </InteractiveField>

            {/* Box 7 State income */}
            <InteractiveField
              fieldId="1099-box-7"
              hasInlineControlsInEditMode
              className="px-2.5 py-2 sm:col-span-4"
            >
              <div className="text-[10px] font-medium text-slate-800 pr-4">
                <span className="font-bold">7</span> State income
              </div>
              {isEdit ? (
                <div className="mt-1.5 space-y-1">
                  <input
                    aria-label="Box 7 Row 1 State income"
                    type="text"
                    inputMode="decimal"
                    placeholder="0.00"
                    value={form1099Values.stateRow1.stateIncome}
                    onChange={(e) =>
                      setStateRow('stateRow1', 'stateIncome', 'stateRow1.stateIncome')(
                        e.target.value
                      )
                    }
                    className="w-full border border-slate-300 bg-slate-50/60 px-2 py-1 text-right font-mono text-[12px] text-slate-950 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                  />
                  <input
                    aria-label="Box 7 Row 2 State income"
                    type="text"
                    inputMode="decimal"
                    placeholder="Row 2 (optional)"
                    value={form1099Values.stateRow2.stateIncome}
                    onChange={(e) => setStateRow('stateRow2', 'stateIncome')(e.target.value)}
                    className="w-full border border-slate-200 bg-slate-50/40 px-2 py-0.5 text-right font-mono text-[11px] text-slate-700 focus:border-blue-700 focus:bg-white focus:outline-none tabular-nums"
                  />
                </div>
              ) : (
                <div className="mt-1.5 space-y-1">
                  <div className="flex items-baseline justify-between border-b border-dashed border-slate-300 pb-1">
                    <span className="font-mono text-[11px] text-slate-400">$</span>
                    <MoneyDisplay value={form1099Values.stateRow1.stateIncome} />
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[11px] text-slate-400">$</span>
                    <MoneyDisplay value={form1099Values.stateRow2.stateIncome} />
                  </div>
                </div>
              )}
            </InteractiveField>
          </div>
        </div>

        {/* Bottom Form Footer Line matching real paper Copy B */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-600">
          <span>
            Form <strong className="text-slate-900">1099-NEC</strong> (Rev. 12-2026)
          </span>
          <span>Department of the Treasury — Internal Revenue Service</span>
        </div>
      </div>
    </div>
  );
}
