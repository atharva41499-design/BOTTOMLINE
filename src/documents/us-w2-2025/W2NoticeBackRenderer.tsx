import {InteractiveField} from '../../components/engine/InteractiveField';

export function W2NoticeBackRenderer() {
  return (
    <div
      className="paper-sheet mx-auto w-full max-w-[1040px] border border-slate-300 bg-white px-5 py-6 text-slate-900 sm:px-8 sm:py-7"
      role="region"
      aria-label="Reverse side of 2025 Form W-2 Copy B: Notice to Employee"
    >
      <div className="border-b-[1.5px] border-slate-900 pb-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-lg font-bold tracking-tight text-slate-950">
            Notice to Employee
          </h2>
          <span className="font-mono text-xs text-slate-600">
            Reverse of Form W-2 · Copy B (2025)
          </span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          Every section printed on the back of Copy B is selectable. Click any paragraph below to
          explore why the IRS includes it.
        </p>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        <InteractiveField
          fieldId="w2-notice-file"
          className="border border-slate-200 p-3.5"
        >
          <h3 className="text-xs font-bold text-slate-950">Do you have to file?</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
            Refer to the Form 1040 instructions to determine if you are required to file a tax
            return. Even if you don&apos;t have to file a tax return, you should file to get money
            back if Box 2 shows an amount or if you can claim a refundable credit.
          </p>
        </InteractiveField>

        <InteractiveField
          fieldId="w2-notice-eitc"
          className="border border-slate-200 p-3.5"
        >
          <h3 className="text-xs font-bold text-slate-950">
            Earned Income Tax Credit (EITC)
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
            You may be eligible to claim the EITC for 2025 if your adjusted gross income is below
            the annual limit based on filing status and qualifying children. You and any qualifying
            children must have valid SSNs. See IRS.gov/EITC or Pub. 596.
          </p>
        </InteractiveField>

        <InteractiveField
          fieldId="w2-notice-ssn"
          className="border border-slate-200 p-3.5"
        >
          <h3 className="text-xs font-bold text-slate-950">
            Employee&apos;s social security number (SSN)
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
            For your protection, this form may show only the last four digits of your SSN (for
            example, XXX-XX-4821). However, your employer has reported your complete SSN to the
            IRS and the Social Security Administration (SSA).
          </p>
        </InteractiveField>

        <InteractiveField
          fieldId="w2-notice-clergy"
          className="border border-slate-200 p-3.5"
        >
          <h3 className="text-xs font-bold text-slate-950">Clergy and religious workers</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
            If you aren&apos;t subject to social security and Medicare taxes, see Pub. 517, Social
            Security and Other Information for Members of the Clergy and Religious Workers.
          </p>
        </InteractiveField>

        <InteractiveField
          fieldId="w2-notice-corrections"
          className="border border-slate-200 p-3.5 md:col-span-2"
        >
          <h3 className="text-xs font-bold text-slate-950">Corrections</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
            If your name, SSN, or address is incorrect, correct Copies B, C, and 2 and ask your
            employer to correct your employment record. Be sure to ask the employer to file Form
            W-2c, Corrected Wage and Tax Statement, with the SSA to fix any name, SSN, or dollar
            reporting errors, and obtain a copy of Form W-2c for your records.
          </p>
        </InteractiveField>
      </div>
    </div>
  );
}
