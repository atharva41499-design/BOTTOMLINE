export interface Box12CodeEntry {
  code: string;
  title: string;
  taxTreatment:
    | 'Pre-tax / Excluded'
    | 'Taxable Addition'
    | 'Informational Only'
    | 'Deduction / Credit Tracking'
    | 'Special / Uncollected';
  plainEnglish: string;
  whereItGoes: string;
}

export const IRS_2027_BOX_12_CODES: Box12CodeEntry[] = [
  {
    code: 'A',
    title: 'Uncollected social security or RRTA tax on tips',
    taxTreatment: 'Special / Uncollected',
    plainEnglish:
      'Cash tips you reported were higher than your regular paycheck could cover for Social Security tax withholding. You still owe this Social Security tax when filing your return.',
    whereItGoes: 'Form 1040, Schedule 2 (Additional Taxes)',
  },
  {
    code: 'B',
    title: 'Uncollected Medicare tax on tips',
    taxTreatment: 'Special / Uncollected',
    plainEnglish:
      'Medicare tax owed on your reported tips that could not be collected from your regular paychecks during the year.',
    whereItGoes: 'Form 1040, Schedule 2 (Additional Taxes)',
  },
  {
    code: 'C',
    title: 'Taxable cost of group-term life insurance over $50,000',
    taxTreatment: 'Taxable Addition',
    plainEnglish:
      'If your employer provides more than $50,000 of group-term life insurance, the IRS treats the cost of coverage above $50,000 as a taxable benefit ("imputed income"), already included in Boxes 1, 3, and 5.',
    whereItGoes: 'Already included in Boxes 1, 3, and 5 — no separate entry needed unless uncollected FICA applies.',
  },
  {
    code: 'D',
    title: 'Elective deferrals under a section 401(k) plan',
    taxTreatment: 'Pre-tax / Excluded',
    plainEnglish:
      'Money you chose to put into a traditional pre-tax 401(k) or SIMPLE 401(k) retirement plan. It lowered your Box 1 federal taxable wages, though it still counts toward Social Security (Box 3) and Medicare (Box 5).',
    whereItGoes:
      'Already excluded from Box 1; checked against the 2027 annual limit ($25,500, or $34,000 age 50+ / $37,250 ages 60–63) and Saver’s Credit (Form 8880).',
  },
  {
    code: 'E',
    title: 'Elective deferrals under a section 403(b) plan',
    taxTreatment: 'Pre-tax / Excluded',
    plainEnglish:
      'Pre-tax retirement contributions for employees of public schools, universities, or 501(c)(3) nonprofits.',
    whereItGoes: 'Already excluded from Box 1; checked against 2027 annual deferral limits ($25,500) and Form 8880.',
  },
  {
    code: 'F',
    title: 'Elective deferrals under a section 408(k)(6) SEP (or Roth SEP IRA)',
    taxTreatment: 'Pre-tax / Excluded',
    plainEnglish:
      'Salary reduction contributions to a Simplified Employee Pension (SEP) plan established before 1997 or designated Roth SEP contributions.',
    whereItGoes: 'Checked against annual retirement contribution limits.',
  },
  {
    code: 'G',
    title: 'Elective deferrals and employer contributions to a section 457(b) plan',
    taxTreatment: 'Pre-tax / Excluded',
    plainEnglish:
      'Contributions (yours and your employer’s combined) to a deferred compensation plan typically offered by state/local governments and certain nonprofits.',
    whereItGoes: 'Excluded from Box 1; checked against 2027 457(b) limits ($25,500 standard).',
  },
  {
    code: 'H',
    title: 'Elective deferrals to a section 501(c)(18)(D) tax-exempt plan',
    taxTreatment: 'Pre-tax / Excluded',
    plainEnglish:
      'Contributions to a specific grandfathered pension trust created before June 25, 1959. Unlike Code D, these are included in Box 1 and deducted separately on Schedule 1.',
    whereItGoes: 'Form 1040, Schedule 1 (Adjustments to Income).',
  },
  {
    code: 'J',
    title: 'Nontaxable sick pay',
    taxTreatment: 'Informational Only',
    plainEnglish:
      'Sick pay you received from a third-party insurer that is not taxable because you paid the insurance premiums yourself with after-tax dollars.',
    whereItGoes: 'Not included in Box 1, 3, or 5; informational for your records.',
  },
  {
    code: 'K',
    title: '20% excise tax on excess golden parachute payments',
    taxTreatment: 'Special / Uncollected',
    plainEnglish:
      'A 20% federal excise tax on certain large executive severance payouts triggered by a corporate change in control.',
    whereItGoes: 'Form 1040, Schedule 2.',
  },
  {
    code: 'L',
    title: 'Substantiated employee business expense reimbursements',
    taxTreatment: 'Informational Only',
    plainEnglish:
      'Nontaxable reimbursements paid to you for mileage or travel only up to the federal per-diem/standard rate (primarily relevant if excess was paid separately).',
    whereItGoes: 'Informational; not included in Box 1.',
  },
  {
    code: 'M',
    title: 'Uncollected social security or RRTA tax on group-term life insurance > $50,000',
    taxTreatment: 'Special / Uncollected',
    plainEnglish:
      'Applies to former employees or retirees who received taxable group-term life insurance over $50,000 after leaving payroll, leaving Social Security tax uncollected.',
    whereItGoes: 'Form 1040, Schedule 2.',
  },
  {
    code: 'N',
    title: 'Uncollected Medicare tax on group-term life insurance > $50,000',
    taxTreatment: 'Special / Uncollected',
    plainEnglish:
      'Uncollected Medicare tax on taxable group-term life insurance over $50,000 for former employees.',
    whereItGoes: 'Form 1040, Schedule 2.',
  },
  {
    code: 'P',
    title: 'Excludable moving expense reimbursements (Armed Forces)',
    taxTreatment: 'Informational Only',
    plainEnglish:
      'Nontaxable moving reimbursements paid directly to an active-duty member of the U.S. Armed Forces due to a military order.',
    whereItGoes: 'Informational unless claiming additional unreimbursed military moving expenses on Form 3903.',
  },
  {
    code: 'Q',
    title: 'Nontaxable combat pay',
    taxTreatment: 'Informational Only',
    plainEnglish:
      'Military pay earned in a designated combat zone. It is tax-free, though you can sometimes elect to include it when calculating the Earned Income Tax Credit.',
    whereItGoes: 'Optional election on Form 1040 / EITC calculation.',
  },
  {
    code: 'R',
    title: 'Employer contributions to an Archer MSA',
    taxTreatment: 'Informational Only',
    plainEnglish:
      'Amounts your employer contributed to a legacy Archer Medical Savings Account.',
    whereItGoes: 'Form 8853 (Archer MSAs and Long-Term Care Insurance Contracts).',
  },
  {
    code: 'S',
    title: 'Employee salary reduction contributions to a SIMPLE IRA (or Roth SIMPLE)',
    taxTreatment: 'Pre-tax / Excluded',
    plainEnglish:
      'Money you contributed from your paycheck into a SIMPLE IRA plan offered by a smaller employer.',
    whereItGoes: 'Excluded from Box 1 (unless Roth SIMPLE); checked against annual SIMPLE limits.',
  },
  {
    code: 'T',
    title: 'Adoption benefits',
    taxTreatment: 'Informational Only',
    plainEnglish:
      'Employer-provided adoption assistance payments or expenses paid on your behalf.',
    whereItGoes: 'Form 8839 (Qualified Adoption Expenses) to determine how much is tax-free.',
  },
  {
    code: 'V',
    title: 'Income from exercise of nonstatutory stock options',
    taxTreatment: 'Taxable Addition',
    plainEnglish:
      'The taxable "spread" (market value minus exercise price) when you exercised nonqualified stock options. Already included in Boxes 1, 3, and 5.',
    whereItGoes:
      'Informational — already included in Boxes 1, 3, and 5; helps verify your cost basis on Form 8949 when you later sell shares.',
  },
  {
    code: 'W',
    title: 'Employer contributions (and pre-tax cafeteria deductions) to an HSA',
    taxTreatment: 'Pre-tax / Excluded',
    plainEnglish:
      'Total money added to your Health Savings Account through your employer—combining both employer deposits and your own pre-tax Section 125 payroll deductions.',
    whereItGoes: 'Form 8889 (Health Savings Accounts) to verify you stayed within the 2027 IRS HSA annual limit.',
  },
  {
    code: 'Y',
    title: 'Deferrals under a section 409A nonqualified deferred compensation plan',
    taxTreatment: 'Informational Only',
    plainEnglish:
      'Informational amount deferred under a nonqualified executive compensation arrangement (reported optionally by employers).',
    whereItGoes: 'Informational; does not require a separate Form 1040 entry unless noncompliant (see Code Z).',
  },
  {
    code: 'Z',
    title: 'Income under a section 409A nonqualified deferred compensation plan',
    taxTreatment: 'Taxable Addition',
    plainEnglish:
      'Compensation from a nonqualified deferred plan that failed Section 409A rules, triggering ordinary income tax plus an additional 20% penalty tax.',
    whereItGoes: 'Already in Box 1; additional 20% tax & interest reported on Form 1040, Schedule 2.',
  },
  {
    code: 'AA',
    title: 'Designated Roth contributions under a section 401(k) plan',
    taxTreatment: 'Informational Only',
    plainEnglish:
      'After-tax Roth 401(k) contributions you made. Unlike Code D, these did NOT lower your Box 1 taxable wages.',
    whereItGoes: 'Already included in Box 1, 3, and 5; counted toward your combined 2027 $25,500 401(k) limit.',
  },
  {
    code: 'BB',
    title: 'Designated Roth contributions under a section 403(b) plan',
    taxTreatment: 'Informational Only',
    plainEnglish:
      'After-tax Roth 403(b) contributions deducted from your pay. Already included in Box 1 taxable wages.',
    whereItGoes: 'Already included in Box 1, 3, and 5; counted toward your combined 2027 403(b) limit.',
  },
  {
    code: 'DD',
    title: 'Cost of employer-sponsored health coverage',
    taxTreatment: 'Informational Only',
    plainEnglish:
      'The combined cost (what your employer paid + what you paid) of your employer-sponsored medical plan. Required for ACA transparency, and completely nontaxable.',
    whereItGoes: 'Nowhere on your tax return — strictly informational and does NOT increase your taxes.',
  },
  {
    code: 'EE',
    title: 'Designated Roth contributions under a governmental section 457(b) plan',
    taxTreatment: 'Informational Only',
    plainEnglish:
      'After-tax Roth contributions made to a government 457(b) plan. Already included in Box 1.',
    whereItGoes: 'Already included in Box 1; checked against 2027 457(b) limits.',
  },
  {
    code: 'FF',
    title: 'Permitted benefits under a QSEHRA',
    taxTreatment: 'Informational Only',
    plainEnglish:
      'Maximum reimbursement available to you under a Qualified Small Employer Health Reimbursement Arrangement.',
    whereItGoes: 'Used on Form 8962 if you also received Marketplace Premium Tax Credits.',
  },
  {
    code: 'GG',
    title: 'Income from qualified equity grants under section 83(i)',
    taxTreatment: 'Taxable Addition',
    plainEnglish:
      'Income recognized from startup employee stock options/RSUs where tax was previously deferred under a Section 83(i) election.',
    whereItGoes: 'Already included in Box 1.',
  },
  {
    code: 'HH',
    title: 'Aggregate deferrals under section 83(i) elections',
    taxTreatment: 'Informational Only',
    plainEnglish:
      'Total equity-grant income still deferred under Section 83(i) at year-end.',
    whereItGoes: 'Informational tracking for future tax years.',
  },
  {
    code: 'II',
    title: 'Medicaid waiver payments excluded from gross income',
    taxTreatment: 'Informational Only',
    plainEnglish:
      'Certain home-care payments excluded from Box 1 under IRS Notice 2014-7, though they can sometimes count toward EITC.',
    whereItGoes: 'Informational; optional EITC / Child Tax Credit computation on Form 1040.',
  },
  {
    code: 'TP',
    title: 'Qualified tips eligible for federal tip deduction (OBBBA)',
    taxTreatment: 'Deduction / Credit Tracking',
    plainEnglish:
      'Added under Public Law 119-21 (OBBBA) for 2026–2028 returns: tracks voluntary cash and charged tips you reported in a Treasury-listed tipped occupation (paired with Box 14b occupation code). Does NOT exempt tips from Social Security/Medicare tax.',
    whereItGoes: 'Form 1040 Schedule 1-A (Above-the-line Qualified Tip Deduction); tips remain in Boxes 1, 3, 5, and 7.',
  },
  {
    code: 'TT',
    title: 'Qualified FLSA overtime compensation premium (OBBBA)',
    taxTreatment: 'Deduction / Credit Tracking',
    plainEnglish:
      'Added under Public Law 119-21 (OBBBA): reports ONLY the premium half ("the extra 0.5x") of FLSA time-and-a-half overtime pay—not the regular hourly base—so you can claim the federal qualified overtime deduction.',
    whereItGoes: 'Form 1040 Schedule 1-A (Above-the-line Qualified Overtime Deduction); still included in Boxes 1, 3, and 5.',
  },
  {
    code: 'TA',
    title: 'Employer Trump Account contributions (Section 128)',
    taxTreatment: 'Pre-tax / Excluded',
    plainEnglish:
      'Added under OBBBA: reports qualifying tax-free employer contributions made to a Section 128 Trump Account for you or an eligible dependent.',
    whereItGoes: 'Informational tracking against annual Section 128 contribution limits; excluded from Box 1.',
  },
];

export interface W2CopyEntry {
  copy: string;
  recipient: string;
  purpose: string;
  keyDetail: string;
}

export const W2_COPY_DESIGNATIONS: W2CopyEntry[] = [
  {
    copy: 'Copy A',
    recipient: 'Social Security Administration (SSA)',
    purpose: 'Official government filing copy submitted by your employer.',
    keyDetail: 'Printed in red drop-out ink for paper optical scanning (or filed electronically). Contains your full, unmasked SSN.',
  },
  {
    copy: 'Copy 1',
    recipient: 'State, City, or Local Tax Department',
    purpose: 'Submitted by your employer to state/local tax agencies.',
    keyDetail: 'Matches Boxes 15–20 so state tax agencies can verify your withholding.',
  },
  {
    copy: 'Copy B',
    recipient: 'Employee — To Be Filed With Federal Tax Return',
    purpose: 'The copy shown here: kept for filing your federal Form 1040 (or attached if mailing a paper return).',
    keyDetail: 'May mask the first 5 digits of your SSN (XXX-XX-4821) for identity protection.',
  },
  {
    copy: 'Copy C',
    recipient: "Employee — For Employee's Records",
    purpose: 'Your personal permanent copy.',
    keyDetail: 'IRS recommends keeping copies of tax records and W-2s for at least 3 years (or until retirement for SSA earnings verification).',
  },
  {
    copy: 'Copy 2',
    recipient: 'Employee — To Be Filed With State, City, or Local Tax Return',
    purpose: 'Attached if filing a paper state or municipal income tax return.',
    keyDetail: 'Identical wage/tax data, formatted for state and local departments of revenue.',
  },
  {
    copy: 'Copy D',
    recipient: 'Employer',
    purpose: 'Retained by your employer for payroll audit and recordkeeping.',
    keyDetail: 'Employers must keep payroll tax records for at least 4 years.',
  },
];
