import {
  ELECTIVE_DEFERRAL_LIMIT_2027,
  runPub15TSimulation,
  SOCIAL_SECURITY_MAX_TAX_2027,
  SOCIAL_SECURITY_WAGE_BASE_2027,
} from '../../simulation/pub15t2027';

export interface W2Box12Slot {
  code: string;
  amount: string;
}

export interface W2Box14Entry {
  id: string;
  label: string;
  amount: string;
}

export interface W2StateLocalRow {
  state: string;
  stateId: string;
  stateWages: string;
  stateTax: string;
  localWages: string;
  localTax: string;
  locality: string;
}

export interface W2EditableValues {
  grossAnnualPay: string;
  preTaxHealthHsaAnnual: string;
  boxA: string;
  boxB: string;
  boxC: string;
  boxD: string;
  boxEFirst: string;
  boxELast: string;
  boxESuff: string;
  boxF: string;
  box1: string;
  box2: string;
  box3: string;
  box4: string;
  box5: string;
  box6: string;
  box7: string;
  box8: string;
  box10: string;
  box11: string;
  box12a: W2Box12Slot;
  box12b: W2Box12Slot;
  box12c: W2Box12Slot;
  box12d: W2Box12Slot;
  box13Statutory: boolean;
  box13Retirement: boolean;
  box13SickPay: boolean;
  box14: W2Box14Entry[];
  stateRow1: W2StateLocalRow;
  stateRow2: W2StateLocalRow;
}

export const US_STATE_CODES = [
  '', 'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'DC', 'FL', 'GA', 'HI', 'ID',
  'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT',
  'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY', 'PR',
];

const NO_INCOME_TAX_STATES = new Set(['AK', 'FL', 'NV', 'NH', 'SD', 'TN', 'TX', 'WA', 'WY']);

// Sample synced cleanly with 2027 IRS Pub 15-T Single Biweekly ($96k gross, $3k Sec. 125, $7.2k 401k -> $9,765.60 fed tax)
export const SAMPLE_W2_VALUES: W2EditableValues = {
  grossAnnualPay: '96000.00',
  preTaxHealthHsaAnnual: '3000.00',
  boxA: 'XXX-XX-4821',
  boxB: '47-2819405',
  boxC: 'HARBORLINE DESIGN SYSTEMS INC.\n245 HUDSON STREET, FLOOR 6\nNEW YORK, NY 10013',
  boxD: 'HDS-2027-0842',
  boxEFirst: 'MAYA L.',
  boxELast: 'CHEN',
  boxESuff: '',
  boxF: '318 PACIFIC STREET, APT 3B\nBROOKLYN, NY 11201',
  box1: '85800.00',
  box2: '9765.60',
  box3: '93000.00',
  box4: '5766.00',
  box5: '93000.00',
  box6: '1348.50',
  box7: '',
  box8: '',
  box10: '',
  box11: '',
  box12a: {code: 'D', amount: '7200.00'},
  box12b: {code: 'W', amount: '1500.00'},
  box12c: {code: 'DD', amount: '9840.00'},
  box12d: {code: '', amount: ''},
  box13Statutory: false,
  box13Retirement: true,
  box13SickPay: false,
  box14: [
    {id: 'item-1', label: 'NYPFL', amount: '354.53'},
    {id: 'item-2', label: 'NYSDI', amount: '31.20'},
  ],
  stateRow1: {
    state: 'NY',
    stateId: '47-2819405-01',
    stateWages: '85800.00',
    stateTax: '4485.00',
    localWages: '85800.00',
    localTax: '3012.00',
    locality: 'NYC',
  },
  stateRow2: {
    state: '',
    stateId: '',
    stateWages: '',
    stateTax: '',
    localWages: '',
    localTax: '',
    locality: '',
  },
};

export const BLANK_W2_VALUES: W2EditableValues = {
  grossAnnualPay: '',
  preTaxHealthHsaAnnual: '',
  boxA: '',
  boxB: '',
  boxC: '',
  boxD: '',
  boxEFirst: '',
  boxELast: '',
  boxESuff: '',
  boxF: '',
  box1: '',
  box2: '',
  box3: '',
  box4: '',
  box5: '',
  box6: '',
  box7: '',
  box8: '',
  box10: '',
  box11: '',
  box12a: {code: '', amount: ''},
  box12b: {code: '', amount: ''},
  box12c: {code: '', amount: ''},
  box12d: {code: '', amount: ''},
  box13Statutory: false,
  box13Retirement: false,
  box13SickPay: false,
  box14: [
    {id: 'item-1', label: '', amount: ''},
    {id: 'item-2', label: '', amount: ''},
  ],
  stateRow1: {
    state: '',
    stateId: '',
    stateWages: '',
    stateTax: '',
    localWages: '',
    localTax: '',
    locality: '',
  },
  stateRow2: {
    state: '',
    stateId: '',
    stateWages: '',
    stateTax: '',
    localWages: '',
    localTax: '',
    locality: '',
  },
};

export function parseAmount(val: string): number {
  const cleaned = val.replace(/[^0-9.-]/g, '');
  const num = Number(cleaned);
  return Number.isFinite(num) && num >= 0 ? num : 0;
}

export function formatMoneyRaw(n: number): string {
  return n.toFixed(2);
}

const PRETAX_RETIREMENT_CODES = new Set(['D', 'E', 'G', 'S']);
const ALL_RETIREMENT_PLAN_CODES = new Set(['D', 'E', 'F', 'G', 'H', 'S', 'AA', 'BB', 'EE']);

export function sumPreTaxRetirementDeferrals(v: W2EditableValues): number {
  const slots = [v.box12a, v.box12b, v.box12c, v.box12d];
  return slots.reduce((sum, s) => {
    if (PRETAX_RETIREMENT_CODES.has(s.code.toUpperCase())) {
      return sum + parseAmount(s.amount);
    }
    return sum;
  }, 0);
}

export function hasAnyRetirementCode(v: W2EditableValues): boolean {
  return [v.box12a, v.box12b, v.box12c, v.box12d].some((s) =>
    ALL_RETIREMENT_PLAN_CODES.has(s.code.toUpperCase())
  );
}

export interface W2DependencyUpdateResult {
  values: W2EditableValues;
  autoUpdatedFieldIds: string[];
}

function estimateBox2Withholding2027(box1Taxable: number): number {
  if (box1Taxable <= 0) return 0;
  const sim = runPub15TSimulation({
    grossAnnualSalary: box1Taxable,
    payFrequency: 'biweekly',
    preTaxRetirementAnnual: 0,
    preTaxBenefitsAnnual: 0,
    filingStatus: 'single',
    step2Checkbox: false,
    qualifyingChildrenUnder17: 0,
    otherDependents: 0,
    otherCreditsAnnual: 0,
    step4aOtherIncomeAnnual: 0,
    step4bDeductionsAnnual: 0,
    step4cExtraWithholdingPerPay: 0,
  });
  return sim.federalWithholdingAnnual;
}

/**
 * Dynamically propagates changes across dependent W-2 boxes under 2027 IRS rules,
 * while honoring any downstream boxes the user has explicitly overridden, and reports
 * which field IDs automatically recalculated so the UI can animate them.
 */
export function applyW2DependencyUpdate(
  prev: W2EditableValues,
  changedKey: string,
  nextDraft: W2EditableValues,
  autoCalc: boolean,
  manualOverrides: Set<string>
): W2DependencyUpdateResult {
  if (!autoCalc) {
    return {values: nextDraft, autoUpdatedFieldIds: []};
  }

  const out: W2EditableValues = {
    ...nextDraft,
    stateRow1: {...nextDraft.stateRow1},
    stateRow2: {...nextDraft.stateRow2},
  };

  const retirementDeferrals = sumPreTaxRetirementDeferrals(out);
  const tips = parseAmount(out.box7);
  const gross = parseAmount(out.grossAnnualPay);
  const preTaxBenefits = parseAmount(out.preTaxHealthHsaAnnual);
  const ssCap = SOCIAL_SECURITY_WAGE_BASE_2027;

  const grossOrBenefitsChanged =
    changedKey === 'grossAnnualPay' ||
    changedKey === 'preTaxHealthHsaAnnual' ||
    changedKey.startsWith('box12');

  // 1) Upstream Gross / Benefits / Box 12 changes cascade through Box 5, Box 3, and Box 1
  if (grossOrBenefitsChanged) {
    if (gross > 0) {
      const ficaTotal = Math.max(0, gross - preTaxBenefits);
      const ssCapRemaining = Math.max(0, ssCap - tips);

      if (!manualOverrides.has('box5')) {
        out.box5 = formatMoneyRaw(ficaTotal);
      }
      if (!manualOverrides.has('box3')) {
        out.box3 = formatMoneyRaw(Math.min(ssCapRemaining, Math.max(0, ficaTotal - tips)));
      }
      if (!manualOverrides.has('box1')) {
        out.box1 = formatMoneyRaw(Math.max(0, ficaTotal - retirementDeferrals));
      }
    } else if (changedKey.startsWith('box12')) {
      // Even without Gross Pay filled, changing Box 12 401(k) updates Box 1 from Box 5 (or Box 3)
      const baseFica = parseAmount(out.box5) || parseAmount(out.box3) + tips;
      if (baseFica > 0 && !manualOverrides.has('box1')) {
        out.box1 = formatMoneyRaw(Math.max(0, baseFica - retirementDeferrals));
      }
    }
  } else if (changedKey === 'box1') {
    const b1 = parseAmount(out.box1);
    const impliedFica = b1 + retirementDeferrals;
    if (!manualOverrides.has('box5')) {
      out.box5 = b1 > 0 || retirementDeferrals > 0 ? formatMoneyRaw(impliedFica) : '';
    }
    if (!manualOverrides.has('box3')) {
      out.box3 =
        b1 > 0 || retirementDeferrals > 0
          ? formatMoneyRaw(Math.min(Math.max(0, ssCap - tips), Math.max(0, impliedFica - tips)))
          : '';
    }
  } else if (changedKey === 'box3' || changedKey === 'box7') {
    const b3 = parseAmount(out.box3);
    const impliedMedicare = b3 + tips;
    if (!manualOverrides.has('box5') && b3 < ssCap) {
      out.box5 = impliedMedicare > 0 ? formatMoneyRaw(impliedMedicare) : '';
    }
    if (!manualOverrides.has('box1') && gross === 0 && b3 < ssCap) {
      out.box1 =
        impliedMedicare > 0 ? formatMoneyRaw(Math.max(0, impliedMedicare - retirementDeferrals)) : '';
    }
  } else if (changedKey === 'box5') {
    const b5 = parseAmount(out.box5);
    if (!manualOverrides.has('box3')) {
      out.box3 = b5 > 0 ? formatMoneyRaw(Math.min(Math.max(0, ssCap - tips), Math.max(0, b5 - tips))) : '';
    }
    if (!manualOverrides.has('box1') && gross === 0) {
      out.box1 = b5 > 0 ? formatMoneyRaw(Math.max(0, b5 - retirementDeferrals)) : '';
    }
  }

  // 2) Recompute Box 2 (2027 Pub 15-T Single standard estimate) if not manually overridden
  if (
    !manualOverrides.has('box2') &&
    changedKey !== 'box2' &&
    (changedKey === 'box1' ||
      changedKey === 'box5' ||
      changedKey === 'box3' ||
      grossOrBenefitsChanged)
  ) {
    const b1 = parseAmount(out.box1);
    out.box2 = b1 > 0 ? formatMoneyRaw(estimateBox2Withholding2027(b1)) : '';
  }

  // 3) Recompute Box 4 (6.2% Social Security tax, capped at $192,300 -> $11,922.60 in 2027)
  if (
    !manualOverrides.has('box4') &&
    changedKey !== 'box4' &&
    (changedKey === 'box3' ||
      changedKey === 'box5' ||
      changedKey === 'box7' ||
      changedKey === 'box1' ||
      grossOrBenefitsChanged)
  ) {
    const ssWagesPlusTips = Math.min(ssCap, parseAmount(out.box3) + parseAmount(out.box7));
    out.box4 = ssWagesPlusTips > 0 ? formatMoneyRaw(ssWagesPlusTips * 0.062) : '';
  }

  // 4) Recompute Box 6 (1.45% Medicare + 0.9% Additional Medicare over $200,000)
  if (
    !manualOverrides.has('box6') &&
    changedKey !== 'box6' &&
    (changedKey === 'box5' ||
      changedKey === 'box3' ||
      changedKey === 'box7' ||
      changedKey === 'box1' ||
      grossOrBenefitsChanged)
  ) {
    const medWages = parseAmount(out.box5);
    if (medWages > 0) {
      const medTax = medWages * 0.0145 + Math.max(0, medWages - 200000) * 0.009;
      out.box6 = formatMoneyRaw(medTax);
    } else {
      out.box6 = '';
    }
  }

  // 5) Auto-sync Box 13 Retirement Plan checkbox
  if (changedKey.startsWith('box12') && !manualOverrides.has('box13Retirement')) {
    out.box13Retirement = hasAnyRetirementCode(out);
  }

  // 6) Sync State Row 1 Box 16 and Local Box 18
  if (changedKey === 'stateRow1.state' && NO_INCOME_TAX_STATES.has(out.stateRow1.state)) {
    if (!manualOverrides.has('stateRow1.stateWages')) {
      out.stateRow1.stateWages = '';
    }
    if (!manualOverrides.has('stateRow1.stateTax')) {
      out.stateRow1.stateTax = '';
    }
  } else if (
    (changedKey === 'box1' ||
      changedKey === 'box5' ||
      changedKey === 'box3' ||
      grossOrBenefitsChanged ||
      changedKey === 'stateRow1.state') &&
    out.stateRow1.state &&
    !NO_INCOME_TAX_STATES.has(out.stateRow1.state) &&
    !manualOverrides.has('stateRow1.stateWages')
  ) {
    out.stateRow1.stateWages = out.box1;
  }

  if (
    (changedKey === 'box1' ||
      changedKey === 'box5' ||
      changedKey === 'box3' ||
      grossOrBenefitsChanged ||
      changedKey === 'stateRow1.locality') &&
    out.stateRow1.locality &&
    !manualOverrides.has('stateRow1.localWages')
  ) {
    out.stateRow1.localWages = out.box1;
  }

  // Track which visible W-2 box IDs auto-changed as a consequence of this edit
  const autoUpdatedFieldIds: string[] = [];
  if (out.box1 !== nextDraft.box1 && changedKey !== 'box1') autoUpdatedFieldIds.push('w2-box-1');
  if (out.box2 !== nextDraft.box2 && changedKey !== 'box2') autoUpdatedFieldIds.push('w2-box-2');
  if (out.box3 !== nextDraft.box3 && changedKey !== 'box3') autoUpdatedFieldIds.push('w2-box-3');
  if (out.box4 !== nextDraft.box4 && changedKey !== 'box4') autoUpdatedFieldIds.push('w2-box-4');
  if (out.box5 !== nextDraft.box5 && changedKey !== 'box5') autoUpdatedFieldIds.push('w2-box-5');
  if (out.box6 !== nextDraft.box6 && changedKey !== 'box6') autoUpdatedFieldIds.push('w2-box-6');
  if (out.box13Retirement !== nextDraft.box13Retirement) {
    autoUpdatedFieldIds.push('w2-box-13-retirement');
  }
  if (
    out.stateRow1.stateWages !== nextDraft.stateRow1.stateWages &&
    changedKey !== 'stateRow1.stateWages'
  ) {
    autoUpdatedFieldIds.push('w2-box-16');
  }
  if (
    out.stateRow1.stateTax !== nextDraft.stateRow1.stateTax &&
    changedKey !== 'stateRow1.stateTax'
  ) {
    autoUpdatedFieldIds.push('w2-box-17');
  }
  if (
    out.stateRow1.localWages !== nextDraft.stateRow1.localWages &&
    changedKey !== 'stateRow1.localWages'
  ) {
    autoUpdatedFieldIds.push('w2-box-18');
  }

  void prev;
  return {values: out, autoUpdatedFieldIds};
}

export interface W2LiveAnalysis {
  box1: number;
  box2: number;
  box3: number;
  box4: number;
  box5: number;
  box6: number;
  expectedBox4: number;
  expectedBox6: number;
  box4MatchesFormula: boolean;
  box6MatchesFormula: boolean;
  retirementDeferrals: number;
  totalFicaWithheld: number;
  totalIncomeTaxWithheld: number;
  effectiveFedWithholdingPct: number;
  notes: string[];
}

export function computeW2LiveAnalysis(v: W2EditableValues): W2LiveAnalysis {
  const box1 = parseAmount(v.box1);
  const box2 = parseAmount(v.box2);
  const box3 = parseAmount(v.box3);
  const box4 = parseAmount(v.box4);
  const box5 = parseAmount(v.box5);
  const box6 = parseAmount(v.box6);
  const box7 = parseAmount(v.box7);
  const box17 = parseAmount(v.stateRow1.stateTax) + parseAmount(v.stateRow2.stateTax);
  const box19 = parseAmount(v.stateRow1.localTax) + parseAmount(v.stateRow2.localTax);

  const ssTaxable = Math.min(SOCIAL_SECURITY_WAGE_BASE_2027, box3 + box7);
  const expectedBox4 = Math.round(ssTaxable * 0.062 * 100) / 100;
  const expectedBox6 =
    Math.round((box5 * 0.0145 + Math.max(0, box5 - 200000) * 0.009) * 100) / 100;

  const box4MatchesFormula = box3 === 0 || Math.abs(box4 - expectedBox4) <= 1.0;
  const box6MatchesFormula = box5 === 0 || Math.abs(box6 - expectedBox6) <= 1.0;

  const retirementDeferrals = sumPreTaxRetirementDeferrals(v);
  const totalFicaWithheld = box4 + box6;
  const totalIncomeTaxWithheld = box2 + box17 + box19;
  const effectiveFedWithholdingPct = box1 > 0 ? (box2 / box1) * 100 : 0;

  const notes: string[] = [];

  if (box3 > 0 && box1 > 0 && retirementDeferrals > 0 && Math.abs(box3 - box1 - retirementDeferrals) <= 5) {
    notes.push(
      `Your Social Security wages (Box 3: $${box3.toLocaleString()}) exceed Box 1 ($${box1.toLocaleString()}) by $${retirementDeferrals.toLocaleString()}, matching your Box 12 pre-tax retirement deferrals.`
    );
  }
  if (!box4MatchesFormula && box3 > 0) {
    notes.push(
      `Notice: Box 4 ($${box4.toFixed(2)}) differs from 6.2% of Box 3 + Box 7 ($${expectedBox4.toFixed(2)}; 2027 max $${SOCIAL_SECURITY_MAX_TAX_2027.toLocaleString()}). Check whether you had exempt wages or a payroll discrepancy.`
    );
  }
  if (!box6MatchesFormula && box5 > 0) {
    notes.push(
      `Notice: Box 6 ($${box6.toFixed(2)}) differs from 1.45% of Box 5 (+ 0.9% above $200k = $${expectedBox6.toFixed(2)}).`
    );
  }
  if (box5 >= SOCIAL_SECURITY_WAGE_BASE_2027 && box3 === SOCIAL_SECURITY_WAGE_BASE_2027) {
    notes.push(
      `Your wages reached the 2027 Social Security wage cap ($${SOCIAL_SECURITY_WAGE_BASE_2027.toLocaleString()}), so Box 3 stops at $${SOCIAL_SECURITY_WAGE_BASE_2027.toLocaleString()} while Box 5 Medicare wages continue uncapped.`
    );
  }
  if (retirementDeferrals > ELECTIVE_DEFERRAL_LIMIT_2027) {
    notes.push(
      `Notice: Pre-tax retirement deferrals ($${retirementDeferrals.toLocaleString()}) exceed the standard 2027 under-50 limit ($${ELECTIVE_DEFERRAL_LIMIT_2027.toLocaleString()}). Catch-up limits apply if age 50+ ($34,000) or ages 60–63 ($37,250).`
    );
  }

  return {
    box1,
    box2,
    box3,
    box4,
    box5,
    box6,
    expectedBox4,
    expectedBox6,
    box4MatchesFormula,
    box6MatchesFormula,
    retirementDeferrals,
    totalFicaWithheld,
    totalIncomeTaxWithheld,
    effectiveFedWithholdingPct,
    notes,
  };
}
