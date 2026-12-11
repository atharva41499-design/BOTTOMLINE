export type FilingStatus = 'single' | 'married_joint' | 'head_of_household';

export type PayFrequencyId =
  | 'weekly'
  | 'biweekly'
  | 'semimonthly'
  | 'monthly'
  | 'quarterly'
  | 'semiannually'
  | 'annually';

export interface PayFrequencyOption {
  id: PayFrequencyId;
  label: string;
  periodsPerYear: number;
  description: string;
}

export const PAY_FREQUENCIES: PayFrequencyOption[] = [
  {id: 'weekly', label: 'Weekly', periodsPerYear: 52, description: '52 paychecks / year'},
  {id: 'biweekly', label: 'Biweekly', periodsPerYear: 26, description: 'Every 2 weeks (26 / year)'},
  {
    id: 'semimonthly',
    label: 'Semimonthly',
    periodsPerYear: 24,
    description: 'Twice a month (24 / year)',
  },
  {id: 'monthly', label: 'Monthly', periodsPerYear: 12, description: '12 paychecks / year'},
  {id: 'quarterly', label: 'Quarterly', periodsPerYear: 4, description: '4 paychecks / year'},
  {
    id: 'semiannually',
    label: 'Semiannually',
    periodsPerYear: 2,
    description: '2 paychecks / year',
  },
  {id: 'annually', label: 'Annually', periodsPerYear: 1, description: '1 paycheck / year'},
];

// IRS Rev. Proc. 2026-35 (Tax Year 2027 Standard Deductions)
export const FILING_STATUS_OPTIONS: Array<{
  id: FilingStatus;
  label: string;
  w4Label: string;
  standardDeduction2027: number;
}> = [
  {
    id: 'single',
    label: 'Single / MFS',
    w4Label: 'Single or Married filing separately',
    standardDeduction2027: 16600,
  },
  {
    id: 'married_joint',
    label: 'Married Filing Jointly',
    w4Label: 'Married filing jointly or Qualifying surviving spouse',
    standardDeduction2027: 33200,
  },
  {
    id: 'head_of_household',
    label: 'Head of Household',
    w4Label: 'Head of household',
    standardDeduction2027: 24925,
  },
];

export interface Pub15TSimulationInput {
  grossAnnualSalary: number;
  payFrequency: PayFrequencyId;
  preTaxRetirementAnnual: number;
  preTaxBenefitsAnnual: number;
  filingStatus: FilingStatus;
  step2Checkbox: boolean;
  qualifyingChildrenUnder17: number;
  otherDependents: number;
  otherCreditsAnnual: number;
  step4aOtherIncomeAnnual: number;
  step4bDeductionsAnnual: number;
  step4cExtraWithholdingPerPay: number;
}

export interface RateBracketRow {
  rate: number;
  min: number;
  max: number | null;
  baseTax: number;
}

export interface BracketSliceResult {
  rate: number;
  label: string;
  rangeMin: number;
  rangeMax: number | null;
  taxableDollarsInSlice: number;
  taxInSlice: number;
}

export interface Worksheet1ALines {
  line1a_periodTaxableWages: number;
  line1b_periodsPerYear: number;
  line1c_annualizedWages: number;
  line1d_step4aOtherIncome: number;
  line1e_totalWithOtherIncome: number;
  line1f_step4bDeductions: number;
  line1g_standardAdjustment: number;
  line1h_totalDeductionAdjustment: number;
  line1i_adjustedAnnualWage: number;
  line2c_tentativeAnnualTax: number;
  line3a_tentativePeriodTax: number;
  line3b_step3CreditsAnnual: number;
  line3c_periodCreditReduction: number;
  line3d_afterCreditsPerPay: number;
  line3e_step4cExtraPerPay: number;
  line3f_finalFederalWithholdingPerPay: number;
}

export interface Pub15TSimulationResult {
  periodsPerYear: number;
  scheduleName: string;
  grossPerPay: number;
  preTaxPerPay: number;
  ficaWagesPerPay: number;
  ficaWagesAnnual: number;
  federalTaxableWagesPerPay: number;
  federalTaxableWagesAnnual: number;
  socialSecurityPerPay: number;
  medicarePerPay: number;
  federalWithholdingPerPay: number;
  federalWithholdingAnnual: number;
  estimatedNetFederalTakeHomePerPay: number;
  effectiveFederalRateOnGross: number;
  topMarginalRate: number;
  worksheet: Worksheet1ALines;
  scheduleTable: RateBracketRow[];
  bracketSlices: BracketSliceResult[];
  diagnosticBullets: string[];
}

// 2027 IRS statutory marginal brackets (Rev. Proc. 2026-35)
export const STATUTORY_BRACKETS_2027: Record<
  FilingStatus,
  Array<{rate: number; start: number}>
> = {
  single: [
    {rate: 0.1, start: 0},
    {rate: 0.12, start: 12800},
    {rate: 0.22, start: 52025},
    {rate: 0.24, start: 109125},
    {rate: 0.32, start: 208325},
    {rate: 0.35, start: 264550},
    {rate: 0.37, start: 661375},
  ],
  married_joint: [
    {rate: 0.1, start: 0},
    {rate: 0.12, start: 25600},
    {rate: 0.22, start: 104050},
    {rate: 0.24, start: 218250},
    {rate: 0.32, start: 416650},
    {rate: 0.35, start: 529100},
    {rate: 0.37, start: 793650},
  ],
  head_of_household: [
    {rate: 0.1, start: 0},
    {rate: 0.12, start: 18250},
    {rate: 0.22, start: 69650},
    {rate: 0.24, start: 109100},
    {rate: 0.32, start: 208300},
    {rate: 0.35, start: 264550},
    {rate: 0.37, start: 661350},
  ],
};

// IRS Pub 15-T (2027) Worksheet 1A line 1g amounts when Step 2(c) is NOT checked
export const LINE_1G_STANDARD_ADJUSTMENT_2027: Record<FilingStatus, number> = {
  single: 8600,
  head_of_household: 8600,
  married_joint: 12900,
};

export const SOCIAL_SECURITY_WAGE_BASE_2027 = 192300;
export const SOCIAL_SECURITY_MAX_TAX_2027 = 11922.6;
export const ELECTIVE_DEFERRAL_LIMIT_2027 = 25500;
export const CHILD_TAX_CREDIT_2027 = 2200;

export function getPub15TSchedule2027(
  filingStatus: FilingStatus,
  step2Checkbox: boolean
): RateBracketRow[] {
  const statusInfo = FILING_STATUS_OPTIONS.find((s) => s.id === filingStatus)!;
  const statutory = STATUTORY_BRACKETS_2027[filingStatus];

  const zeroBase = step2Checkbox
    ? statusInfo.standardDeduction2027 / 2
    : statusInfo.standardDeduction2027 - LINE_1G_STANDARD_ADJUSTMENT_2027[filingStatus];

  const divisor = step2Checkbox ? 2 : 1;

  const rows: RateBracketRow[] = [];
  const firstStart = zeroBase;
  rows.push({
    rate: 0,
    min: 0,
    max: firstStart,
    baseTax: 0,
  });

  let cumulativeTax = 0;
  for (let i = 0; i < statutory.length; i++) {
    const curr = statutory[i];
    const next = statutory[i + 1];
    const min = zeroBase + curr.start / divisor;
    const max = next ? zeroBase + next.start / divisor : null;

    rows.push({
      rate: curr.rate,
      min,
      max,
      baseTax: cumulativeTax,
    });

    if (max !== null) {
      cumulativeTax += (max - min) * curr.rate;
    }
  }

  return rows;
}

export function evaluateTentativeAnnualTax(
  adjustedAnnualWage: number,
  table: RateBracketRow[]
): {annualTax: number; topRate: number; slices: BracketSliceResult[]} {
  const wage = Math.max(0, adjustedAnnualWage);
  let annualTax = 0;
  let topRate = 0;
  const slices: BracketSliceResult[] = [];

  for (const row of table) {
    if (wage <= row.min && row.min > 0) {
      slices.push({
        rate: row.rate,
        label: row.rate === 0 ? '0% Base' : `${Math.round(row.rate * 100)}%`,
        rangeMin: row.min,
        rangeMax: row.max,
        taxableDollarsInSlice: 0,
        taxInSlice: 0,
      });
      continue;
    }

    const upper = row.max === null ? wage : Math.min(wage, row.max);
    const dollarsInSlice = Math.max(0, upper - row.min);
    const taxInSlice = dollarsInSlice * row.rate;

    if (dollarsInSlice > 0) {
      topRate = row.rate;
    }

    slices.push({
      rate: row.rate,
      label: row.rate === 0 ? '0% Base' : `${Math.round(row.rate * 100)}%`,
      rangeMin: row.min,
      rangeMax: row.max,
      taxableDollarsInSlice: dollarsInSlice,
      taxInSlice,
    });

    if (row.max === null || wage <= row.max) {
      if (wage >= row.min) {
        annualTax = row.baseTax + (wage - row.min) * row.rate;
      }
    }
  }

  return {annualTax, topRate, slices};
}

export function runPub15TSimulation(input: Pub15TSimulationInput): Pub15TSimulationResult {
  const freq =
    PAY_FREQUENCIES.find((f) => f.id === input.payFrequency) ?? PAY_FREQUENCIES[1];
  const periods = freq.periodsPerYear;

  const grossAnnual = Math.max(0, input.grossAnnualSalary);
  const preTaxBenefits = Math.min(grossAnnual, Math.max(0, input.preTaxBenefitsAnnual));
  const ficaWagesAnnual = Math.max(0, grossAnnual - preTaxBenefits);
  const preTaxRetirement = Math.min(
    ficaWagesAnnual,
    Math.max(0, input.preTaxRetirementAnnual)
  );
  const federalTaxableWagesAnnual = Math.max(0, ficaWagesAnnual - preTaxRetirement);

  const grossPerPay = grossAnnual / periods;
  const preTaxPerPay = (preTaxBenefits + preTaxRetirement) / periods;
  const ficaWagesPerPay = ficaWagesAnnual / periods;

  // Worksheet 1A Step 1 (2027 Pub 15-T)
  const line1a = federalTaxableWagesAnnual / periods;
  const line1b = periods;
  const line1c = line1a * line1b;
  const line1d = Math.max(0, input.step4aOtherIncomeAnnual);
  const line1e = line1c + line1d;
  const line1f = Math.max(0, input.step4bDeductionsAnnual);
  const line1g = input.step2Checkbox
    ? 0
    : LINE_1G_STANDARD_ADJUSTMENT_2027[input.filingStatus];
  const line1h = line1f + line1g;
  const line1i = Math.max(0, line1e - line1h);

  // Worksheet 1A Step 2
  const scheduleTable = getPub15TSchedule2027(input.filingStatus, input.step2Checkbox);
  const {annualTax: line2c, topRate, slices} = evaluateTentativeAnnualTax(
    line1i,
    scheduleTable
  );

  // Worksheet 1A Step 3 (2027 Form W-4 Step 3: $2,200/child under 17 + $500/other dependent)
  const line3a = line2c / periods;
  const step3Total =
    Math.max(0, input.qualifyingChildrenUnder17) * CHILD_TAX_CREDIT_2027 +
    Math.max(0, input.otherDependents) * 500 +
    Math.max(0, input.otherCreditsAnnual);
  const line3b = step3Total;
  const line3c = line3b / periods;
  const line3d = Math.max(0, line3a - line3c);
  const line3e = Math.max(0, input.step4cExtraWithholdingPerPay);
  const line3f = line3d + line3e;

  const federalWithholdingPerPay = Math.round(line3f * 100) / 100;
  const federalWithholdingAnnual = federalWithholdingPerPay * periods;

  // FICA Payroll Taxes (2027 OASDI cap $192,300)
  const socialSecurityAnnual =
    Math.min(ficaWagesAnnual, SOCIAL_SECURITY_WAGE_BASE_2027) * 0.062;
  const medicareAnnual =
    ficaWagesAnnual * 0.0145 + Math.max(0, ficaWagesAnnual - 200000) * 0.009;
  const socialSecurityPerPay = socialSecurityAnnual / periods;
  const medicarePerPay = medicareAnnual / periods;

  const estimatedNetFederalTakeHomePerPay = Math.max(
    0,
    grossPerPay - preTaxPerPay - federalWithholdingPerPay - socialSecurityPerPay - medicarePerPay
  );

  const effectiveFederalRateOnGross =
    grossAnnual > 0 ? (federalWithholdingAnnual / grossAnnual) * 100 : 0;

  const statusObj = FILING_STATUS_OPTIONS.find((s) => s.id === input.filingStatus)!;
  const scheduleName = `${statusObj.label} · ${
    input.step2Checkbox ? 'Form W-4 Step 2 Checkbox Table' : 'Standard Withholding Table'
  }`;

  const diagnosticBullets: string[] = [];

  diagnosticBullets.push(
    `Your ${freq.label.toLowerCase()} pay (${periods} checks/year) turns $${Math.round(
      line1a
    ).toLocaleString()} of taxable pay per check into $${Math.round(line1c).toLocaleString()} annualized wages (2027 Worksheet 1A, Line 1c).`
  );

  if (input.step2Checkbox) {
    diagnosticBullets.push(
      `Because W-4 Step 2(c) is checked, 2027 Publication 15-T removes the Line 1g deduction ($0) and cuts every tax bracket width in half—withholding significantly more per paycheck so two jobs don't leave you owing tax in April.`
    );
  } else {
    diagnosticBullets.push(
      `With Step 2(c) unchecked, 2027 Publication 15-T shields the full $${statusObj.standardDeduction2027.toLocaleString()} 2027 standard deduction for ${statusObj.label} ($${line1g.toLocaleString()} on Line 1g + $${(
        statusObj.standardDeduction2027 - line1g
      ).toLocaleString()} in the 0% schedule tier) before applying 10%, 12%, 22%+ brackets.`
    );
  }

  if (preTaxBenefits + preTaxRetirement > 0) {
    diagnosticBullets.push(
      `Your $${(preTaxBenefits + preTaxRetirement).toLocaleString()} in annual pre-tax deductions lowers your taxable pay before 2027 Pub 15-T brackets run.`
    );
  }

  if (line3b > 0) {
    diagnosticBullets.push(
      `2027 Form W-4 Step 3 dependent and other credits ($${line3b.toLocaleString()}/year) reduce your federal tax withheld by $${line3c.toFixed(
        2
      )} on every paycheck.`
    );
  }

  if (line3e > 0) {
    diagnosticBullets.push(
      `W-4 Step 4(c) adds $${line3e.toFixed(2)} of extra federal withholding directly onto each check.`
    );
  }

  return {
    periodsPerYear: periods,
    scheduleName,
    grossPerPay,
    preTaxPerPay,
    ficaWagesPerPay,
    ficaWagesAnnual,
    federalTaxableWagesPerPay: line1a,
    federalTaxableWagesAnnual,
    socialSecurityPerPay,
    medicarePerPay,
    federalWithholdingPerPay,
    federalWithholdingAnnual,
    estimatedNetFederalTakeHomePerPay,
    effectiveFederalRateOnGross,
    topMarginalRate: topRate,
    worksheet: {
      line1a_periodTaxableWages: line1a,
      line1b_periodsPerYear: line1b,
      line1c_annualizedWages: line1c,
      line1d_step4aOtherIncome: line1d,
      line1e_totalWithOtherIncome: line1e,
      line1f_step4bDeductions: line1f,
      line1g_standardAdjustment: line1g,
      line1h_totalDeductionAdjustment: line1h,
      line1i_adjustedAnnualWage: line1i,
      line2c_tentativeAnnualTax: line2c,
      line3a_tentativePeriodTax: line3a,
      line3b_step3CreditsAnnual: line3b,
      line3c_periodCreditReduction: line3c,
      line3d_afterCreditsPerPay: line3d,
      line3e_step4cExtraPerPay: line3e,
      line3f_finalFederalWithholdingPerPay: line3f,
    },
    scheduleTable,
    bracketSlices: slices,
    diagnosticBullets,
  };
}
