import {InteractiveField} from '../../components/engine/InteractiveField';

export function Form1099InstructionsBackRenderer() {
  return (
    <div
      className="paper-sheet mx-auto w-full max-w-[1040px] border border-slate-300 bg-white px-5 py-6 text-slate-900 sm:px-8 sm:py-7"
      role="region"
      aria-label="Reverse side of 2027 Form 1099-NEC Copy B: Instructions for Recipient"
    >
      <div className="border-b-[1.5px] border-slate-900 pb-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-lg font-bold tracking-tight text-slate-950">
            Instructions for Recipient
          </h2>
          <span className="font-mono text-xs text-slate-600">
            Reverse of Form 1099-NEC · Copy B (2027)
          </span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          Every instruction block printed on the back of Copy B is interactive. Click any paragraph
          below to explore how 2027 self-employment, QBI, and backup withholding rules apply.
        </p>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        <InteractiveField
          fieldId="1099-inst-recipient"
          className="border border-slate-200 p-3.5"
        >
          <h3 className="text-xs font-bold text-slate-950">General Recipient Notice</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
            You received this form instead of a Form W-2 because the payer did not consider you an
            employee and did not withhold income tax or social security and Medicare tax. If you
            believe you are an employee and cannot get the payer to correct this form, report the
            amount on Form 1040 with Form 8919 (Uncollected Social Security and Medicare Tax on
            Wages).
          </p>
        </InteractiveField>

        <InteractiveField
          fieldId="1099-inst-box1"
          className="border border-slate-200 p-3.5"
        >
          <h3 className="text-xs font-bold text-slate-950">
            Boxes 1a–1d &amp; 2027 Reporting Threshold ($2,100)
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
            Report Box 1a nonemployee compensation on Schedule C (Form 1040) if you are in a trade or
            business (or Schedule F for farming). Under Rev. Proc. 2026-35, payers file Form
            1099-NEC when 2027 payments reach $2,100 or more—but all self-employment earnings must
            be reported even under $2,100. Cash tips (1b) and overtime (1d) are subsets already
            included inside Box 1a.
          </p>
        </InteractiveField>

        <InteractiveField
          fieldId="1099-inst-se-tax"
          className="border border-slate-200 p-3.5"
        >
          <h3 className="text-xs font-bold text-slate-950">
            Self-Employment Tax (Schedule SE) &amp; Quarterly 1040-ES
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
            If your net earnings from self-employment after Schedule C business expenses total $400
            or more, complete Schedule SE (Form 1040) to calculate 15.3% Social Security and Medicare
            tax on 92.35% of net profit. You deduct half of SE tax on Schedule 1 and may need to send
            quarterly estimated payments via Form 1040-ES.
          </p>
        </InteractiveField>

        <InteractiveField
          fieldId="1099-inst-backup"
          className="border border-slate-200 p-3.5"
        >
          <h3 className="text-xs font-bold text-slate-950">
            Box 4 Backup Withholding (24%) &amp; Form W-9
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
            Shows backup withholding. A payer must withhold 24% of payments if you did not provide
            your correct Taxpayer Identification Number (TIN) on Form W-9 or failed to certify
            exemption. Report any Box 4 withholding as income tax paid on Form 1040 Line 25b.
          </p>
        </InteractiveField>

        <InteractiveField
          fieldId="1099-inst-qbi"
          className="border border-slate-200 p-3.5 md:col-span-2"
        >
          <h3 className="text-xs font-bold text-slate-950">
            20% QBI Deduction (Section 199A) &amp; Payment Card Exclusion (Form 1099-K)
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
            Eligible sole proprietors and freelancers may deduct up to 20% of Qualified Business
            Income using Form 8995 or 8995-A. Note that payments settled by credit card, debit card,
            or third-party payment networks are reported separately on Form 1099-K by the payment
            processor and should not also be included in Box 1a here.
          </p>
        </InteractiveField>
      </div>
    </div>
  );
}
