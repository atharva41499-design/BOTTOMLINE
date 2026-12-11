import {
  FILING_STATUS_OPTIONS,
  SOCIAL_SECURITY_WAGE_BASE_2027,
  STATUTORY_BRACKETS_2027,
  type FilingStatus,
} from '../../simulation/pub15t2027';

export const FORM_1099_NEC_THRESHOLD_2027 = 2100; // Rev. Proc. 2026-35 inflation-indexed OBBBA threshold ($2,000 in 2026 -> $2,100 in 2027)
export const BACKUP_WITHHOLDING_RATE = 0.24;
export const SE_NET_EARNINGS_FACTOR = 0.9235;
export const SE_OASDI_RATE = 0.124;
export const SE_MEDICARE_RATE = 0.029;
export const SE_TOTAL_RATE = 0.153;

const NO_INCOME_TAX_STATES = new Set(['AK', 'FL', 'NV', 'NH', 'SD', 'TN', 'TX', 'WA', 'WY']);

export interface Form1099StateRow {
  state: string;
  payerStateNo: string;
  stateTaxWithheld: string;
  stateIncome: string;
}

export interface Form1099EditableValues {
  corrected: boolean;
  payerInfo: string;
  payerTin: string;
  recipientTin: string;
  recipientName: string;
  recipientAddress: string;
  accountNumber: string;
  box1a: string; // Nonemployee compensation
  box1b: string; // Cash tips (OBBBA, included in 1a)
  box1c: string; // TTOC
  box1d: string; // Overtime compensation (OBBBA, included in 1a)
  box2DirectSales: boolean;
  box3: string; // Excess golden parachute payments
  box4: string; // Federal income tax withheld (24% backup)
  stateRow1: Form1099StateRow;
  stateRow2: Form1099StateRow;
  // Interactive Contractor Planning Helpers (off-form)
  estimatedExpenses: string;
  otherW2SocialSecurityWages: string;
  filingStatus: FilingStatus;
  backupWithholdingEnabled: boolean;
}

export const SAMPLE_1099_VALUES: Form1099EditableValues = {
  corrected: false,
  payerInfo: 'NORTHBRIDGE STUDIO LLC\n410 CONGRESS AVENUE, SUITE 900\nAUSTIN, TX 78701\n(512) 555-0194',
  payerTin: '84-3910274',
  recipientTin: 'XXX-XX-7194',
  recipientName: 'JORDAN R. RIVERA',
  recipientAddress: '1920 S. LAMAR BLVD, APT 204\nAUSTIN, TX 78704',
  accountNumber: 'VND-2027-409',
  box1a: '48500.00',
  box1b: '',
  box1c: '',
  box1d: '',
  box2DirectSales: false,
  box3: '',
  box4: '',
  stateRow1: {
    state: 'TX',
    payerStateNo: '',
    stateTaxWithheld: '',
    stateIncome: '',
  },
  stateRow2: {
    state: '',
    payerStateNo: '',
    stateTaxWithheld: '',
    stateIncome: '',
  },
  estimatedExpenses: '6500.00',
  otherW2SocialSecurityWages: '0.00',
  filingStatus: 'single',
  backupWithholdingEnabled: false,
};

export const BLANK_1099_VALUES: Form1099EditableValues = {
  corrected: false,
  payerInfo: '',
  payerTin: '',
  recipientTin: '',
  recipientName: '',
  recipientAddress: '',
  accountNumber: '',
  box1a: '',
  box1b: '',
  box1c: '',
  box1d: '',
  box2DirectSales: false,
  box3: '',
  box4: '',
  stateRow1: {
    state: '',
    payerStateNo: '',
    stateTaxWithheld: '',
    stateIncome: '',
  },
  stateRow2: {
    state: '',
    payerStateNo: '',
    stateTaxWithheld: '',
    stateIncome: '',
  },
  estimatedExpenses: '',
  otherW2SocialSecurityWages: '0.00',
  filingStatus: 'single',
  backupWithholdingEnabled: false,
};

function parseNum(val: string): number {
  const cleaned = val.replace(/[^0-9.-]/g, '');
  const n = Number(cleaned);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

function fmtRaw(n: number): string {
  return n.toFixed(2);
}

export interface Form1099DependencyUpdateResult {
  values: Form1099EditableValues;
  autoUpdatedFieldIds: string[];
}

export function apply1099DependencyUpdate(
  _prev: Form1099EditableValues,
  changedKey: string,
  nextDraft: Form1099EditableValues,
  autoCalc: boolean,
  manualOverrides: Set<string>
): Form1099DependencyUpdateResult {
  if (!autoCalc) {
    return {values: nextDraft, autoUpdatedFieldIds: []};
  }

  const out: Form1099EditableValues = {
    ...nextDraft,
    stateRow1: {...nextDraft.stateRow1},
    stateRow2: {...nextDraft.stateRow2},
  };

  const b1a = parseNum(out.box1a);

  // 1) Sync Box 4 Backup Withholding when enabled OR toggled
  if (changedKey === 'backupWithholdingEnabled') {
    if (out.backupWithholdingEnabled) {
      out.box4 = b1a > 0 ? fmtRaw(b1a * BACKUP_WITHHOLDING_RATE) : '';
    } else if (!manualOverrides.has('box4')) {
      out.box4 = '';
    }
  } else if (
    changedKey === 'box1a' &&
    out.backupWithholdingEnabled &&
    !manualOverrides.has('box4')
  ) {
    out.box4 = b1a > 0 ? fmtRaw(b1a * BACKUP_WITHHOLDING_RATE) : '';
  }

  // 2) Sync State Row 1 Box 7 State Income
  const st1 = out.stateRow1.state.trim().toUpperCase();
  if (changedKey === 'stateRow1.state' && NO_INCOME_TAX_STATES.has(st1)) {
    if (!manualOverrides.has('stateRow1.stateIncome')) {
      out.stateRow1.stateIncome = '';
    }
    if (!manualOverrides.has('stateRow1.stateTaxWithheld')) {
      out.stateRow1.stateTaxWithheld = '';
    }
  } else if (
    (changedKey === 'box1a' || changedKey === 'stateRow1.state') &&
    st1 &&
    !NO_INCOME_TAX_STATES.has(st1) &&
    !manualOverrides.has('stateRow1.stateIncome')
  ) {
    out.stateRow1.stateIncome = out.box1a;
  }

  const autoUpdatedFieldIds: string[] = [];
  if (out.box4 !== nextDraft.box4 && changedKey !== 'box4') {
    autoUpdatedFieldIds.push('1099-box-4');
  }
  if (
    out.stateRow1.stateIncome !== nextDraft.stateRow1.stateIncome &&
    changedKey !== 'stateRow1.stateIncome'
  ) {
    autoUpdatedFieldIds.push('1099-box-7');
  }

  return {values: out, autoUpdatedFieldIds};
}

function computeFederalIncomeTax2027(taxableIncome: number, status: FilingStatus): number {
  if (taxableIncome <= 0) return 0;
  const brackets = STATUTORY_BRACKETS_2027[status];
  let tax = 0;
  for (let i = 0; i < brackets.length; i++) {
    const start = brackets[i].start;
    const end = i + 1 < brackets.length ? brackets[i + 1].start : Infinity;
    if (taxableIncome > start) {
      tax += (Math.min(taxableIncome, end) - start) * brackets[i].rate;
    }
  }
  return Math.round(tax * 100) / 100;
}

export interface Form1099LiveAnalysis {
  box1a: number;
  box1bTips: number;
  box1dOvertime: number;
  box4FedWithheld: number;
  box5StateWithheld: number;
  estimatedExpenses: number;
  netScheduleCProfit: number;
  netEarningsSubjectToSE: number; // 92.35% of Schedule C net profit
  seTaxSocialSecurity: number;
  seTaxMedicare: number;
  additionalMedicareTax: number;
  totalSelfEmploymentTax: number;
  deductibleHalfSETax: number;
  estimatedQbiDeduction: number; // 20% Sec. 199A
  obbbaTipsAndOvertimeDeduction: number;
  adjustedGrossIncomeApprox: number;
  standardDeduction2027: number;
  taxableIncomeAfterDeductions: number;
  estimatedFederalIncomeTax: number;
  totalFederalTaxLiability: number;
  remainingFederalBalanceDue: number;
  recommendedQuarterly1040ES: number;
  expectedBackupWithholding24: number;
  backupWithholdingMatches24: boolean;
  isBelow2027Threshold: boolean;
  notes: string[];
}

export function compute1099LiveAnalysis(v: Form1099EditableValues): Form1099LiveAnalysis {
  const box1a = parseNum(v.box1a);
  const box1bTips = parseNum(v.box1b);
  const box1dOvertime = parseNum(v.box1d);
  const box4FedWithheld = parseNum(v.box4);
  const box5StateWithheld =
    parseNum(v.stateRow1.stateTaxWithheld) + parseNum(v.stateRow2.stateTaxWithheld);
  const estimatedExpenses = parseNum(v.estimatedExpenses);
  const otherW2SS = parseNum(v.otherW2SocialSecurityWages);

  const netScheduleCProfit = Math.max(0, box1a - estimatedExpenses);
  const netEarningsSubjectToSE =
    netScheduleCProfit >= 400
      ? Math.round(netScheduleCProfit * SE_NET_EARNINGS_FACTOR * 100) / 100
      : 0;

  // Social Security 12.4% on remaining 2027 OASDI cap ($192,300 minus any W-2 Box 3 wages)
  const remainingSSCap = Math.max(0, SOCIAL_SECURITY_WAGE_BASE_2027 - otherW2SS);
  const taxableSEForSS = Math.min(remainingSSCap, netEarningsSubjectToSE);
  const seTaxSocialSecurity = Math.round(taxableSEForSS * SE_OASDI_RATE * 100) / 100;

  // Medicare 2.9% uncapped
  const seTaxMedicare = Math.round(netEarningsSubjectToSE * SE_MEDICARE_RATE * 100) / 100;

  // 0.9% Additional Medicare over $200,000 ($250,000 MFJ)
  const addMedThreshold = v.filingStatus === 'married_joint' ? 250000 : 200000;
  const combinedMedEarnings = netEarningsSubjectToSE + otherW2SS;
  const additionalMedicareTax =
    combinedMedEarnings > addMedThreshold
      ? Math.round((combinedMedEarnings - addMedThreshold) * 0.009 * 100) / 100
      : 0;

  const totalSelfEmploymentTax =
    Math.round((seTaxSocialSecurity + seTaxMedicare + additionalMedicareTax) * 100) / 100;
  const deductibleHalfSETax =
    Math.round(((seTaxSocialSecurity + seTaxMedicare) * 0.5) * 100) / 100;

  const adjustedGrossIncomeApprox = Math.max(0, netScheduleCProfit - deductibleHalfSETax);
  const standardDeduction2027 =
    FILING_STATUS_OPTIONS.find((f) => f.id === v.filingStatus)?.standardDeduction2027 ?? 16600;

  // Sec. 199A QBI Deduction: lesser of 20% of (Net Schedule C - 1/2 SE Tax) OR 20% of taxable income before QBI
  const preQbiTaxable = Math.max(0, adjustedGrossIncomeApprox - standardDeduction2027);
  const qbiBase = Math.max(0, netScheduleCProfit - deductibleHalfSETax);
  const estimatedQbiDeduction =
    Math.round(Math.min(qbiBase * 0.2, preQbiTaxable * 0.2) * 100) / 100;

  // OBBBA Qualified Tips (up to $25k) + Qualified Overtime (up to $12.5k single / $25k MFJ) capped to net Schedule C
  const cappedTips = Math.min(25000, box1bTips);
  const cappedOvertime = Math.min(v.filingStatus === 'married_joint' ? 25000 : 12500, box1dOvertime);
  const obbbaTipsAndOvertimeDeduction = Math.min(netScheduleCProfit, cappedTips + cappedOvertime);

  const taxableIncomeAfterDeductions = Math.max(
    0,
    adjustedGrossIncomeApprox -
      standardDeduction2027 -
      estimatedQbiDeduction -
      obbbaTipsAndOvertimeDeduction
  );

  const estimatedFederalIncomeTax = computeFederalIncomeTax2027(
    taxableIncomeAfterDeductions,
    v.filingStatus
  );

  const totalFederalTaxLiability =
    Math.round((totalSelfEmploymentTax + estimatedFederalIncomeTax) * 100) / 100;
  const remainingFederalBalanceDue =
    Math.round((totalFederalTaxLiability - box4FedWithheld) * 100) / 100;
  const recommendedQuarterly1040ES = Math.max(
    0,
    Math.round((remainingFederalBalanceDue / 4) * 100) / 100
  );

  const expectedBackupWithholding24 = Math.round(box1a * BACKUP_WITHHOLDING_RATE * 100) / 100;
  const backupWithholdingMatches24 =
    box4FedWithheld === 0 || Math.abs(box4FedWithheld - expectedBackupWithholding24) <= 1.0;

  const isBelow2027Threshold = box1a > 0 && box1a < FORM_1099_NEC_THRESHOLD_2027;

  const notes: string[] = [];

  if (box1a > 0) {
    if (isBelow2027Threshold) {
      notes.push(
        `Box 1a ($${box1a.toLocaleString('en-US', {minimumFractionDigits: 2})}) is below the 2027 mandatory filing threshold ($${FORM_1099_NEC_THRESHOLD_2027.toLocaleString()} under Rev. Proc. 2026-35), though the payer can still issue Copy B voluntarily or if backup withholding applied.`
      );
    }
    if (box1bTips + box1dOvertime > box1a) {
      notes.push(
        'Note: Box 1b (tips) and Box 1d (overtime) are subsets already included in Box 1a—their combined value cannot exceed Box 1a.'
      );
    }
    if (netScheduleCProfit > 0 && netScheduleCProfit < 400) {
      notes.push(
        'Because net Schedule C profit is under $400, Self-Employment tax ($0.00) does not apply—though regular income tax may still apply if total household income exceeds your standard deduction.'
      );
    }
    if (!v.recipientTin.trim()) {
      notes.push(
        'Missing Recipient TIN: Submitting a Form W-9 prevents mandatory 24% Backup Withholding (Box 4) on future contractor invoices.'
      );
    }
    if (box4FedWithheld > 0 && !backupWithholdingMatches24) {
      notes.push(
        `Box 4 ($${box4FedWithheld.toFixed(2)}) differs from standard 24% backup withholding ($${expectedBackupWithholding24.toFixed(2)}). Both amounts are still credited on Form 1040 Line 25b.`
      );
    }
  }

  return {
    box1a,
    box1bTips,
    box1dOvertime,
    box4FedWithheld,
    box5StateWithheld,
    estimatedExpenses,
    netScheduleCProfit,
    netEarningsSubjectToSE,
    seTaxSocialSecurity,
    seTaxMedicare,
    additionalMedicareTax,
    totalSelfEmploymentTax,
    deductibleHalfSETax,
    estimatedQbiDeduction,
    obbbaTipsAndOvertimeDeduction,
    adjustedGrossIncomeApprox,
    standardDeduction2027,
    taxableIncomeAfterDeductions,
    estimatedFederalIncomeTax,
    totalFederalTaxLiability,
    remainingFederalBalanceDue,
    recommendedQuarterly1040ES,
    expectedBackupWithholding24,
    backupWithholdingMatches24,
    isBelow2027Threshold,
    notes,
  };
}
