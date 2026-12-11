import type {DocumentFieldDefinition} from '../../engine/types';

const DOC_ID = 'us-irs-w2-2027';
const YEAR = 2027;
const VERSION = 'Copy B (Rev. 2027)';

const IRS_INST_URL = 'https://www.irs.gov/instructions/iw2w3';
const IRS_W2_URL = 'https://www.irs.gov/forms-pubs/about-form-w-2';

export const W2_BENEFITS_AND_STATE_FIELDS: Record<string, DocumentFieldDefinition> = {
  'w2-box-12-header': {
    id: 'w2-box-12-header',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 12',
    displayLabel: 'Box 12 — Benefit & Compensation Codes',
    printedLabel: '12a See instructions for box 12',
    fieldType: 'instruction',
    sampleValue: 'Codes D, W, DD',
    sectionId: 'benefits-adjustments',
    layoutSlot: 'box-12-header',
    interactionMode: 'box12_lookup',
    explanation: {
      whatIsThis:
        'A multi-row coded section (slots 12a through 12d) where employers report specialized retirement contributions, health benefits, OBBBA deductions (tips, overtime, Trump accounts), stock-option income, or uncollected taxes using IRS letter codes.',
      whyIsItHere:
        'Rather than adding 30 separate boxes to Form W-2, the IRS uses a compact letter-code system (A through II plus TP, TT, and TA under Public Law 119-21) so each line carries both a rule code and a dollar amount.',
      whatDoesItMean:
        'The letters "a, b, c, d" on the left are just row labels—they are NOT tax codes! The actual IRS meaning comes from the code printed inside the Code column (like D, W, DD, TP, or TT).',
      whyShouldICare:
        'Some Box 12 codes lowered your Box 1 taxable pay (Code D), some unlock new OBBBA deductions on Schedule 1-A (Codes TP and TT), some require Form 8889 (Code W), and some are purely informational (Code DD).',
      whereDoesItGo:
        'Depends entirely on the specific code letter—use the 2027 Box 12 Code Explorer to inspect any code.',
    },
    relatedFieldIds: ['w2-box-12a', 'w2-box-12b', 'w2-box-12c', 'w2-box-12d', 'w2-box-1'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 General Instructions for Forms W-2 and W-3 — Box 12 Codes',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-12a': {
    id: 'w2-box-12a',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: '12a · Code D',
    displayLabel: 'Box 12a (Code D) — 401(k) Elective Deferrals',
    printedLabel: '12a Code D',
    fieldType: 'code_amount',
    sampleValue: '7200.00',
    secondaryValue: 'D',
    sectionId: 'benefits-adjustments',
    layoutSlot: 'box-12a',
    interactionMode: 'box12_lookup',
    explanation: {
      whatIsThis:
        'Code D reports the total pre-tax money you chose to defer from your paychecks into a traditional 401(k) retirement plan during 2027.',
      whyIsItHere:
        'Explains why your federal taxable wages (Box 1) are lower than your Social Security and Medicare wages (Boxes 3 and 5), and verifies you stayed within the 2027 IRS deferral cap.',
      whatDoesItMean:
        'Maya deferred $7,200.00 into her 401(k) (well within the 2027 annual limit of $25,500 for employees under age 50). That $7,200.00 was subtracted before computing Box 1 ($85,800.00) and Box 16 ($85,800.00), while remaining in Boxes 3 and 5 ($93,000.00).',
      whyShouldICare:
        'Do NOT deduct this $7,200.00 a second time on your tax return—it has already been excluded from Box 1! Also check if you qualify for the Saver’s Credit (Form 8880) or if multiple jobs pushed your combined Code D/E/G/AA deferrals over $25,500 ($34,000 if age 50+, or $37,250 if ages 60–63).',
      whereDoesItGo:
        'Entered in tax software as Box 12 Code D; triggers the "Retirement plan" checkbox in Box 13 and checks eligibility for Form 8880.',
      circumstancesNote:
        'Employer matching contributions are NOT included in Code D. Designated Roth 401(k) contributions appear separately under Code AA and do not reduce Box 1.',
    },
    relatedFieldIds: ['w2-box-1', 'w2-box-3', 'w2-box-5', 'w2-box-13-retirement', 'w2-box-16'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 Instructions for Forms W-2 and W-3 — Code D & 401(k) Limit ($25,500)',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-12b': {
    id: 'w2-box-12b',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: '12b · Code W',
    displayLabel: 'Box 12b (Code W) — Employer & Payroll HSA Contributions',
    printedLabel: '12b Code W',
    fieldType: 'code_amount',
    sampleValue: '1500.00',
    secondaryValue: 'W',
    sectionId: 'benefits-adjustments',
    layoutSlot: 'box-12b',
    interactionMode: 'box12_lookup',
    explanation: {
      whatIsThis:
        'Code W reports the total contributions made to your Health Savings Account (HSA) through your employer—combining both employer deposits and your own pre-tax Section 125 paycheck deductions.',
      whyIsItHere:
        'HSA contributions made through payroll are excluded from Boxes 1, 3, and 5. The IRS requires them to be reported here so you can reconcile them against your annual HSA limit.',
      whatDoesItMean:
        'In 2027, Maya’s employer contributed $900.00 and Maya contributed $600.00 pre-tax via payroll, totaling $1,500.00. Notice that $600.00 was excluded from Boxes 1, 3, and 5 (along with her $2,400.00 health premium).',
      whyShouldICare:
        'Because Code W appears on your W-2, you MUST file Form 8889 with your Form 1040 to confirm you were enrolled in an HSA-eligible High-Deductible Health Plan (HDHP) and stayed within the 2027 IRS limit ($4,500 self-only / $9,000 family, +$1,000 if age 55+).',
      whereDoesItGo:
        'Form 8889, Line 9 ("Employer contributions made to your HSAs"). Do NOT claim a second tax deduction on Line 2 for money already reported in Code W.',
      circumstancesNote:
        'If you also deposited extra money directly into your HSA from your personal bank account (not via payroll), that goes separately on Form 8889, Line 2.',
    },
    relatedFieldIds: ['w2-box-1', 'w2-box-3', 'w2-box-5', 'w2-box-12c'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Instructions for Form 8889 & 2027 HSA Limits ($4,500 / $9,000)',
        url: 'https://www.irs.gov/instructions/i8889',
      },
    ],
  },

  'w2-box-12c': {
    id: 'w2-box-12c',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: '12c · Code DD',
    displayLabel: 'Box 12c (Code DD) — Cost of Employer Health Coverage',
    printedLabel: '12c Code DD',
    fieldType: 'code_amount',
    sampleValue: '9840.00',
    secondaryValue: 'DD',
    sectionId: 'benefits-adjustments',
    layoutSlot: 'box-12c',
    interactionMode: 'box12_lookup',
    explanation: {
      whatIsThis:
        'An informational figure showing the combined annual cost (employer share + employee share) of your employer-sponsored health insurance plan.',
      whyIsItHere:
        'Introduced by the Affordable Care Act (ACA) so employees can see the full true value of their employer-provided health coverage.',
      whatDoesItMean:
        '$9,840.00 represents the total annual premium for Maya’s medical plan ($7,440.00 paid by Harborline + $2,400.00 paid pre-tax by Maya).',
      whyShouldICare:
        'This is one of the most commonly misunderstood boxes on the W-2: Code DD is NOT taxable income! It does NOT increase your taxes, and it is not added to Box 1.',
      whereDoesItGo:
        'Nowhere on Form 1040 — purely informational (though tax software often lets you enter it just to verify completeness).',
    },
    relatedFieldIds: ['w2-box-12b', 'w2-box-1', 'w2-box-12-header'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Employer-Provided Health Coverage Informational Reporting (Code DD)',
        url: 'https://www.irs.gov/affordable-care-act/form-w-2-reporting-of-employer-sponsored-health-coverage',
      },
    ],
  },

  'w2-box-12d': {
    id: 'w2-box-12d',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: '12d',
    displayLabel: 'Box 12d (Fourth Benefit Slot)',
    printedLabel: '12d',
    fieldType: 'code_amount',
    sampleValue: null,
    isBlankOnSample: true,
    sectionId: 'benefits-adjustments',
    layoutSlot: 'box-12d',
    interactionMode: 'box12_lookup',
    explanation: {
      whatIsThis:
        'The fourth available slot inside Box 12 for reporting any additional IRS letter codes.',
      whyIsItHere:
        'Form W-2 provides four Box 12 slots (12a–12d) because many employees have 1–4 benefit codes (such as 401(k), HSA, health coverage, or group-term life insurance).',
      whatDoesItMean:
        'Blank here because Maya only had three reportable Box 12 items (D, W, and DD).',
      whyShouldICare:
        'What if an employee has MORE than four Box 12 codes? Employers issue a second Form W-2 containing only the extra Box 12 codes (with Boxes 1–11 left blank so your wages are not double-counted).',
      whereDoesItGo:
        'Only applies if a fourth code is printed.',
    },
    relatedFieldIds: ['w2-box-12-header', 'w2-box-12a', 'w2-box-12b', 'w2-box-12c'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 General Instructions for Forms W-2 and W-3 — Multiple Box 12 Codes',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-13-header': {
    id: 'w2-box-13-header',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 13',
    displayLabel: 'Box 13 — Employment & Plan Indicators',
    printedLabel: '13',
    fieldType: 'instruction',
    sampleValue: 'Retirement plan checked',
    sectionId: 'benefits-adjustments',
    layoutSlot: 'box-13-header',
    explanation: {
      whatIsThis:
        'A cluster of three yes/no checkboxes that signal special employment, retirement, or disability-pay tax rules.',
      whyIsItHere:
        'These three status flags alter which IRS schedules or deduction limits apply to your return—without adding a dollar figure.',
      whyShouldICare:
        'Click each individual checkbox ("Statutory employee", "Retirement plan", or "Third-party sick pay") right on the form to see how each one changes your tax filing rules.',
      whereDoesItGo:
        'Governs Schedule C filing, IRA deduction phase-outs, and sick-pay reporting.',
    },
    relatedFieldIds: ['w2-box-13-statutory', 'w2-box-13-retirement', 'w2-box-13-sickpay'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 General Instructions for Forms W-2 and W-3 — Box 13',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-13-statutory': {
    id: 'w2-box-13-statutory',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: '13 · Statutory',
    displayLabel: 'Box 13 — Statutory employee',
    printedLabel: 'Statutory employee',
    fieldType: 'checkbox',
    sampleValue: false,
    sectionId: 'benefits-adjustments',
    layoutSlot: 'box-13-statutory',
    explanation: {
      whatIsThis:
        'Indicates whether you fall under a specific IRS legal category of worker (such as certain full-time life insurance agents, commission drivers, or traveling salespersons) who receive a W-2 for Social Security/Medicare tax, but file business expenses like an independent contractor.',
      whyIsItHere:
        'Employers do NOT withhold federal income tax (Box 2 is usually $0) for statutory employees, even though they withhold FICA taxes (Boxes 3–6).',
      whatDoesItMean:
        'Unchecked here—Maya is a standard W-2 common-law employee.',
      whyShouldICare:
        'If this box IS checked, you report your Box 1 wages on Schedule C (Profit or Loss from Business) instead of directly on Form 1040 Line 1a, allowing you to deduct valid business expenses.',
      whereDoesItGo:
        'When checked: Form 1040, Schedule C (with the statutory employee box checked).',
    },
    relatedFieldIds: ['w2-box-13-header', 'w2-box-1', 'w2-box-2'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Statutory Employees — IRS Guidance',
        url: 'https://www.irs.gov/businesses/small-businesses-self-employed/statutory-employees',
      },
    ],
  },

  'w2-box-13-retirement': {
    id: 'w2-box-13-retirement',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: '13 · Retirement',
    displayLabel: 'Box 13 — Retirement plan',
    printedLabel: 'Retirement plan',
    fieldType: 'checkbox',
    sampleValue: true,
    sectionId: 'benefits-adjustments',
    layoutSlot: 'box-13-retirement',
    explanation: {
      whatIsThis:
        'Confirms you were an active participant in an employer-sponsored retirement plan (such as a 401(k), 403(b), SEP, SIMPLE, or traditional pension) during any part of 2027.',
      whyIsItHere:
        'The IRS uses this checkbox to enforce income limits on deducting contributions to a separate Traditional IRA.',
      whatDoesItMean:
        'Checked [✕] because Maya contributed $7,200.00 to her 401(k) plan (shown in Box 12a Code D). Even if you only received an employer profit-sharing contribution or pension accrual without contributing yourself, this box is checked.',
      whyShouldICare:
        'Having "Retirement plan" checked does NOT penalize your 401(k)—it only matters if you ALSO contribute to a Traditional IRA and want to deduct that IRA contribution on your taxes (IRS Schedule 1 phase-out rules apply above specific MAGI thresholds).',
      whereDoesItGo:
        'Used when calculating Traditional IRA deductibility on Form 1040 / Form 8606.',
      circumstancesNote:
        'Does NOT restrict Roth IRA eligibility (Roth IRA limits depend solely on income and filing status, not Box 13).',
    },
    relatedFieldIds: ['w2-box-12a', 'w2-box-13-header', 'w2-box-1'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 Instructions for Forms W-2 and W-3 — Retirement Plan Checkbox',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-13-sickpay': {
    id: 'w2-box-13-sickpay',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: '13 · Sick Pay',
    displayLabel: 'Box 13 — Third-party sick pay',
    printedLabel: 'Third-party sick pay',
    fieldType: 'checkbox',
    sampleValue: false,
    sectionId: 'benefits-adjustments',
    layoutSlot: 'box-13-sickpay',
    explanation: {
      whatIsThis:
        'Indicates whether this W-2 includes short-term or long-term disability/sick pay paid by a third-party insurance company rather than directly by your employer.',
      whyIsItHere:
        'Third-party insurers often file a separate W-2 (or send data to your employer to include here) so taxable disability benefits are properly reconciled with Box 12 Code J (nontaxable sick pay).',
      whatDoesItMean:
        'Unchecked here—Maya received no third-party disability/sick pay in 2027.',
      whyShouldICare:
        'If you took medical leave paid by an insurer and received a second W-2 with this box checked, make sure you include it on your tax return—and check Box 12 Code J for any tax-free portion.',
      whereDoesItGo:
        'Any taxable sick pay is already inside Box 1; nontaxable sick pay appears in Box 12 Code J.',
    },
    relatedFieldIds: ['w2-box-13-header', 'w2-box-1'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 General Instructions for Forms W-2 and W-3 — Third-party sick pay',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-14-header': {
    id: 'w2-box-14-header',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 14a / 14b',
    displayLabel: 'Box 14a Other & Box 14b Treasury Tipped Occupation Code',
    printedLabel: '14a Other · 14b Tipped Code',
    fieldType: 'instruction',
    sampleValue: 'NYPFL / NYSDI',
    sectionId: 'benefits-adjustments',
    layoutSlot: 'box-14-header',
    explanation: {
      whatIsThis:
        'Under the updated OBBBA W-2 layout, Box 14 splits into Box 14a ("Other") for employer/state payroll disclosures (like NYPFL, NYSDI, CASDI, or union dues) and Box 14b for your Treasury Tipped Occupation Code(s) when claiming qualified tip deductions.',
      whyIsItHere:
        'State-mandated employee payroll programs require a slot on Form W-2, and starting under OBBBA (Public Law 119-21), tipped workers need a verified occupation code in 14b alongside Box 12 Code TP.',
      whatDoesItMean:
        'Maya has non-tipped state payroll entries (NYPFL and NYSDI) in Box 14a, and Box 14b stays blank.',
      whyShouldICare:
        'If you claim the OBBBA "No Tax on Tips" deduction on Schedule 1-A, verify both Box 12 Code TP and your Treasury Tipped Occupation Code in Box 14b.',
      whereDoesItGo:
        'Box 14a may feed Schedule A (if itemizing SALT) or stay informational; Box 14b validates tip-occupation eligibility on Form 1040 Schedule 1-A.',
    },
    relatedFieldIds: ['w2-box-14-nypfl', 'w2-box-14-nysdi', 'w2-box-17'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 General Instructions for Forms W-2 and W-3 — Box 14a & 14b',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-14-nypfl': {
    id: 'w2-box-14-nypfl',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: '14 · NYPFL',
    displayLabel: 'Box 14 — NYPFL (New York Paid Family Leave)',
    printedLabel: 'NYPFL 354.53',
    fieldType: 'code_amount',
    sampleValue: '354.53',
    secondaryValue: 'NYPFL',
    sectionId: 'benefits-adjustments',
    layoutSlot: 'box-14-nypfl',
    explanation: {
      whatIsThis:
        'Employee payroll deductions for New York State Paid Family Leave (PFL) insurance.',
      whyIsItHere:
        'New York State requires employers to report total annual PFL employee deductions on Form W-2 (typically in Box 14) because PFL is a mandatory state payroll contribution.',
      whatDoesItMean:
        'NY PFL contributions are capped annually by New York State. On $96,000 gross pay, this shows Maya’s full-year employee NYPFL payroll deduction.',
      whyShouldICare:
        'If you switched jobs and your combined NYPFL across two W-2s exceeded the annual NY statutory cap, you can request a refund of the excess from your employers—and NYPFL may count toward state/local taxes if you itemize on Schedule A.',
      whereDoesItGo:
        'Potentially Schedule A (State and Local Taxes, subject to the federal SALT cap) if itemizing; otherwise informational.',
    },
    relatedFieldIds: ['w2-box-14-header', 'w2-box-14-nysdi', 'w2-box-15-state', 'w2-box-17'],
    sources: [
      {
        authority: 'New York State Paid Family Leave / IRS',
        title: 'NY Paid Family Leave Contribution & Box 14 Reporting',
        url: 'https://paidfamilyleave.ny.gov/cost-and-deductions',
      },
    ],
  },

  'w2-box-14-nysdi': {
    id: 'w2-box-14-nysdi',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: '14 · NYSDI',
    displayLabel: 'Box 14 — NYSDI (New York State Disability Insurance)',
    printedLabel: 'NYSDI 31.20',
    fieldType: 'code_amount',
    sampleValue: '31.20',
    secondaryValue: 'NYSDI',
    sectionId: 'benefits-adjustments',
    layoutSlot: 'box-14-nysdi',
    explanation: {
      whatIsThis:
        'Employee contributions toward New York State statutory short-term Disability Benefits Law (DBL / SDI) coverage.',
      whyIsItHere:
        'Employers may deduct up to $0.60 per week from New York employees for statutory disability insurance and report the annual total in Box 14.',
      whatDoesItMean:
        'At the maximum statutory employee rate of $0.60/week × 52 weeks, Maya contributed $31.20 over the full year.',
      whyShouldICare:
        'Under IRS guidance, mandatory employee contributions to state disability funds (including NY SDI) are treated as state income taxes if you itemize deductions on Schedule A—though most taxpayers take the Standard Deduction instead.',
      whereDoesItGo:
        'Informational for most filers taking the Standard Deduction; or Schedule A (SALT) if itemizing.',
    },
    relatedFieldIds: ['w2-box-14-header', 'w2-box-14-nypfl', 'w2-box-15-state'],
    sources: [
      {
        authority: 'New York Workers’ Compensation Board / IRS',
        title: 'NY Disability Benefits Law Employee Contribution ($0.60/week cap)',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-15-state': {
    id: 'w2-box-15-state',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 15',
    displayLabel: 'Box 15 — State Postal Code',
    printedLabel: '15 State',
    fieldType: 'jurisdiction',
    sampleValue: 'NY',
    sectionId: 'state-local',
    layoutSlot: 'box-15-state',
    interactionMode: 'state_local_guide',
    explanation: {
      whatIsThis:
        'The two-letter U.S. postal abbreviation of the state for which your employer reported wages and withheld state income tax.',
      whyIsItHere:
        'Links Boxes 16 and 17 to the correct state tax authority—essential if you live in one state and commute to another, or moved mid-year.',
      whatDoesItMean:
        '"NY" indicates New York State. Because Maya lives in Brooklyn, NY and works in Manhattan, NY, her state tax jurisdiction is New York.',
      whyShouldICare:
        'Always verify this state matches where you actually lived or worked! A payroll mistake here can cause taxes to be sent to the wrong state, requiring a non-resident refund filing.',
      whereDoesItGo:
        'Determines which state income tax return (here, New York Form IT-201) you file.',
    },
    relatedFieldIds: ['w2-box-15-id', 'w2-box-16', 'w2-box-17', 'w2-box-f'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 General Instructions for Forms W-2 and W-3 — Boxes 15–20',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-15-id': {
    id: 'w2-box-15-id',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 15',
    displayLabel: "Box 15 — Employer's State ID Number",
    printedLabel: "Employer's state ID number",
    fieldType: 'identifier',
    sampleValue: '47-2819405-01',
    sectionId: 'state-local',
    layoutSlot: 'box-15-id',
    interactionMode: 'state_local_guide',
    explanation: {
      whatIsThis:
        'The employer’s state-level tax registration number assigned by the state’s department of revenue or taxation.',
      whyIsItHere:
        'Just as Box b identifies your employer to the IRS, this ID identifies your employer to the state tax agency (so New York can match your Box 17 withholding to the deposits Harborline sent).',
      whatDoesItMean:
        'New York State typically bases its employer withholding ID on the company’s federal EIN plus a suffix.',
      whyShouldICare:
        'State tax software asks for this number when e-filing your state return. Entering it accurately prevents delays in receiving a state tax refund.',
      whereDoesItGo:
        'Entered into your state income tax return (Copy 2 is the employee state filing copy).',
    },
    relatedFieldIds: ['w2-box-15-state', 'w2-box-b', 'w2-box-17'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 General Instructions for Forms W-2 and W-3 — Box 15',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-16': {
    id: 'w2-box-16',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 16',
    displayLabel: 'State wages, tips, etc.',
    printedLabel: '16 State wages, tips, etc.',
    fieldType: 'currency',
    sampleValue: '85800.00',
    sectionId: 'state-local',
    layoutSlot: 'box-16',
    interactionMode: 'state_local_guide',
    explanation: {
      whatIsThis:
        'Your taxable wages calculated under the rules of the state listed in Box 15.',
      whyIsItHere:
        'States do not always follow federal tax rules! Some states tax HSA contributions or 401(k) contributions differently, or apportion wages when you work in multiple states.',
      whatDoesItMean:
        'New York conforms to federal Box 1 exclusions for traditional 401(k) (Code D) and HSA payroll deductions (Code W), so Maya’s Box 16 ($85,800.00) equals her Box 1 ($85,800.00). In states like New Jersey or Pennsylvania, Box 16 would be higher because those states tax 401(k) deferrals.',
      whyShouldICare:
        'Never blindly copy Box 1 into your state return—always check Box 16. Also note: if you worked in two states and BOTH rows of Box 16 show your full salary, be careful not to double-tax the same income on your state returns.',
      whereDoesItGo:
        'Your state income tax return (e.g., NY Form IT-201).',
      circumstancesNote:
        'States without a personal income tax (like Texas, Florida, or Washington) typically leave Boxes 15–17 blank.',
    },
    relatedFieldIds: ['w2-box-15-state', 'w2-box-17', 'w2-box-1', 'w2-box-18'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 General Instructions for Forms W-2 and W-3 — Box 16',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-17': {
    id: 'w2-box-17',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 17',
    displayLabel: 'State income tax',
    printedLabel: '17 State income tax',
    fieldType: 'currency',
    sampleValue: '4485.00',
    sectionId: 'state-local',
    layoutSlot: 'box-17',
    interactionMode: 'state_local_guide',
    explanation: {
      whatIsThis:
        'The total state income tax withheld from your paychecks in 2027 and remitted to the state in Box 15.',
      whyIsItHere:
        'Works just like Box 2, except for your state government rather than the IRS.',
      whatDoesItMean:
        '$4,485.00 was pre-paid toward Maya’s 2027 New York State income tax. When she completes her NY return, she will either get a refund or pay any shortfall.',
      whyShouldICare:
        'Also counts toward the federal State and Local Tax (SALT) deduction if you itemize deductions on federal Schedule A instead of taking the Standard Deduction.',
      whereDoesItGo:
        'Your state tax return (withholding credit line) and, if itemizing, federal Schedule A.',
    },
    relatedFieldIds: ['w2-box-16', 'w2-box-15-state', 'w2-box-19', 'w2-box-2'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 General Instructions for Forms W-2 and W-3 — Box 17',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-18': {
    id: 'w2-box-18',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 18',
    displayLabel: 'Local wages, tips, etc.',
    printedLabel: '18 Local wages, tips, etc.',
    fieldType: 'currency',
    sampleValue: '85800.00',
    sectionId: 'state-local',
    layoutSlot: 'box-18',
    interactionMode: 'state_local_guide',
    explanation: {
      whatIsThis:
        'Your wages subject to city, county, school district, or municipal income tax in the locality named in Box 20.',
      whyIsItHere:
        'Several U.S. cities and jurisdictions—including New York City, Philadelphia, Ohio municipalities, and Maryland counties—levy their own local income taxes.',
      whatDoesItMean:
        '$85,800.00 of Maya’s wages are subject to New York City local resident income tax.',
      whyShouldICare:
        'Wait—do NOT add Box 18 on top of Box 16 or Box 1! It is the exact same paycheck dollars being taxed by a local government alongside federal and state taxes.',
      whereDoesItGo:
        'The local/city tax section of your state return (for NYC, directly on NY Form IT-201) or a separate municipal return.',
    },
    relatedFieldIds: ['w2-box-19', 'w2-box-20', 'w2-box-16'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 General Instructions for Forms W-2 and W-3 — Box 18',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-19': {
    id: 'w2-box-19',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 19',
    displayLabel: 'Local income tax',
    printedLabel: '19 Local income tax',
    fieldType: 'currency',
    sampleValue: '3012.00',
    sectionId: 'state-local',
    layoutSlot: 'box-19',
    interactionMode: 'state_local_guide',
    explanation: {
      whatIsThis:
        'Total city or local income tax withheld from your paychecks during 2027.',
      whyIsItHere:
        'Credits you for local taxes already deducted from your pay when you settle your city or county tax return.',
      whatDoesItMean:
        '$3,012.00 was withheld for New York City resident income tax.',
      whyShouldICare:
        'Make sure you claim this credit on your state/local return so you do not pay city tax twice! Like Box 17, local income tax withheld may also count toward SALT if you itemize on Schedule A.',
      whereDoesItGo:
        'Your city/local tax line (for NYC, NY Form IT-201 Line 73) and optionally federal Schedule A.',
    },
    relatedFieldIds: ['w2-box-18', 'w2-box-20', 'w2-box-17'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 General Instructions for Forms W-2 and W-3 — Box 19',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-20': {
    id: 'w2-box-20',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 20',
    displayLabel: 'Locality name',
    printedLabel: '20 Locality name',
    fieldType: 'jurisdiction',
    sampleValue: 'NYC',
    sectionId: 'state-local',
    layoutSlot: 'box-20',
    interactionMode: 'state_local_guide',
    explanation: {
      whatIsThis:
        'The name or official abbreviation of the city, county, or taxing district receiving the local tax in Box 19.',
      whyIsItHere:
        'Identifies which municipal tax agency received the withheld money.',
      whatDoesItMean:
        '"NYC" stands for New York City—which matches Maya’s Brooklyn, NY home address in Box f (only NYC residents pay NYC resident income tax).',
      whyShouldICare:
        'If you moved out of a taxing city (or never lived inside city limits) and still see a locality name in Box 20, you may be owed a refund of local tax—and should update your residence status with HR.',
      whereDoesItGo:
        'Identifies the local jurisdiction on your state/municipal filing.',
    },
    relatedFieldIds: ['w2-box-18', 'w2-box-19', 'w2-box-f'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 General Instructions for Forms W-2 and W-3 — Box 20',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-15-20-row2': {
    id: 'w2-box-15-20-row2',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Boxes 15–20 (Row 2)',
    displayLabel: 'Second State / Locality Row',
    printedLabel: 'Additional state or local jurisdiction row',
    fieldType: 'jurisdiction',
    sampleValue: null,
    isBlankOnSample: true,
    sectionId: 'state-local',
    layoutSlot: 'box-15-20-row2',
    explanation: {
      whatIsThis:
        'A built-in second horizontal row across Boxes 15–20 for reporting a second state or second locality.',
      whyIsItHere:
        'Many employees live in one state and work in another, relocate mid-year, or pay two local taxes (such as a county tax and a city tax). Having two rows keeps everything on one W-2 sheet.',
      whatDoesItMean:
        'Blank here because Maya worked and lived solely in New York State and New York City all year.',
      whyShouldICare:
        'If you ever have TWO states filled in here, check whether your employer split your wages by state or reported full overlapping wages—and file part-year or non-resident state returns carefully so you receive credit for taxes paid to the other state.',
      whereDoesItGo:
        'Respective state and local income tax returns.',
    },
    relatedFieldIds: ['w2-box-15-state', 'w2-box-16', 'w2-box-20'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 General Instructions for Forms W-2 and W-3 — Boxes 15–20',
        url: IRS_INST_URL,
      },
    ],
  },

  // --- Reverse Side of Copy B: Notice to Employee ---
  'w2-notice-file': {
    id: 'w2-notice-file',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Notice · Filing',
    displayLabel: 'Notice to Employee — Do you have to file?',
    printedLabel: 'Do you have to file?',
    fieldType: 'copy_notice',
    sampleValue: 'See Form 1040 instructions',
    sectionId: 'notice-back',
    layoutSlot: 'notice-file',
    explanation: {
      whatIsThis:
        'The official IRS reminder printed on the back of Copy B explaining when you are legally required to file a tax return—and why you may want to file even if you are not required.',
      whyIsItHere:
        'Many lower-income or part-time workers assume they should skip filing if their income is below the standard deduction, unintentionally leaving refund money unclaimed.',
      whyShouldICare:
        'Even if your income is below the legal filing threshold, the ONLY way to recover federal income tax withheld in Box 2—or claim refundable credits like the Earned Income Tax Credit—is by filing Form 1040.',
      whereDoesItGo:
        'Check Form 1040 filing threshold tables or use IRS Free File.',
    },
    relatedFieldIds: ['w2-box-2', 'w2-notice-eitc', 'w2-copy-b'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 Form W-2 Copy B — Notice to Employee',
        url: IRS_W2_URL,
      },
    ],
  },

  'w2-notice-eitc': {
    id: 'w2-notice-eitc',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Notice · EITC',
    displayLabel: 'Notice to Employee — Earned Income Tax Credit (EITC)',
    printedLabel: 'Earned Income Tax Credit (EITC)',
    fieldType: 'copy_notice',
    sampleValue: 'Refundable credit for low-to-moderate earners',
    sectionId: 'notice-back',
    layoutSlot: 'notice-eitc',
    explanation: {
      whatIsThis:
        'An official IRS notice alerting eligible workers that they may qualify for the Earned Income Tax Credit (EITC)—a refundable federal credit that can produce a refund even if you owe $0 in tax.',
      whyIsItHere:
        'By law and IRS outreach policy, every Form W-2 Copy B must notify workers about EITC eligibility each year.',
      whyShouldICare:
        'EITC eligibility depends on your 2027 earned income, adjusted gross income (AGI), investment income limit, filing status, and qualifying children (though workers without children can also qualify within lower income bounds).',
      whereDoesItGo:
        'Claimed on Form 1040, Line 27 (and Schedule EIC if claiming qualifying children).',
    },
    relatedFieldIds: ['w2-box-1', 'w2-notice-file', 'w2-box-a'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Earned Income Tax Credit (EITC) & Publication 596',
        url: 'https://www.irs.gov/credits-deductions/individuals/earned-income-tax-credit-eitc',
      },
    ],
  },

  'w2-notice-ssn': {
    id: 'w2-notice-ssn',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Notice · SSN',
    displayLabel: "Notice to Employee — Employee's SSN Truncation",
    printedLabel: "Employee's social security number (SSN)",
    fieldType: 'copy_notice',
    sampleValue: 'Masked on employee copies for privacy',
    sectionId: 'notice-back',
    layoutSlot: 'notice-ssn',
    explanation: {
      whatIsThis:
        'Explains why Box a on your paper or digital W-2 may hide the first five digits of your Social Security Number (e.g., XXX-XX-4821).',
      whyIsItHere:
        'Reassures employees that a masked SSN on Copy B, C, or 2 is intentional and legal—your full SSN was still transmitted to the IRS and SSA on Copy A.',
      whyShouldICare:
        'Do not call HR thinking your SSN was cut off! Just verify that the last four digits match your card and enter your full SSN on Form 1040.',
      whereDoesItGo:
        'Matches Box a on the front of Copy B.',
    },
    relatedFieldIds: ['w2-box-a', 'w2-notice-corrections'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 Form W-2 Copy B — Notice to Employee',
        url: IRS_W2_URL,
      },
    ],
  },

  'w2-notice-clergy': {
    id: 'w2-notice-clergy',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Notice · Clergy',
    displayLabel: 'Notice to Employee — Clergy and Religious Workers',
    printedLabel: 'Clergy and religious workers',
    fieldType: 'copy_notice',
    sampleValue: 'See IRS Pub. 517',
    sectionId: 'notice-back',
    layoutSlot: 'notice-clergy',
    explanation: {
      whatIsThis:
        'A special note for ordained ministers, members of religious orders, and Christian Science practitioners whose Social Security and Medicare taxes follow self-employment (SECA) rules rather than standard FICA withholding.',
      whyIsItHere:
        'Ministers often have Box 3, 4, 5, and 6 left blank on their W-2 even though they are W-2 employees for income tax purposes.',
      whyShouldICare:
        'If you are clergy and see $0 in Boxes 3–6, it is not an employer mistake—you generally compute Social Security/Medicare tax on Schedule SE instead, unless exempt via Form 4361.',
      whereDoesItGo:
        'IRS Publication 517 and Form 1040 Schedule SE.',
    },
    relatedFieldIds: ['w2-box-3', 'w2-box-5'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Publication 517 — Social Security and Other Information for Members of the Clergy',
        url: 'https://www.irs.gov/publications/p517',
      },
    ],
  },

  'w2-notice-corrections': {
    id: 'w2-notice-corrections',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Notice · Corrections',
    displayLabel: 'Notice to Employee — Corrections & Form W-2c',
    printedLabel: 'Corrections',
    fieldType: 'copy_notice',
    sampleValue: 'Request Form W-2c if inaccurate',
    sectionId: 'notice-back',
    layoutSlot: 'notice-corrections',
    explanation: {
      whatIsThis:
        'Step-by-step instructions on what to do if any wage, tax, name, or SSN detail on your Form W-2 is wrong.',
      whyIsItHere:
        'You should never simply cross out numbers on a W-2 and file different amounts on your own without notifying your employer—doing so creates an IRS mismatch with Copy A.',
      whyShouldICare:
        'If a dollar figure, SSN, or legal name is wrong, ask your employer to file Form W-2c (Corrected Wage and Tax Statement) with the SSA and give you copies. If your employer refuses or is out of business by late February, you can contact the IRS for assistance (or use Form 4852 as a substitute if instructed).',
      whereDoesItGo:
        'Form W-2c issued by employer; if only your mailing address changed, no W-2c is needed.',
    },
    relatedFieldIds: ['w2-box-a', 'w2-box-e-first', 'w2-box-e-last', 'w2-box-f'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'About Form W-2c, Corrected Wage and Tax Statements',
        url: 'https://www.irs.gov/forms-pubs/about-form-w-2-c',
      },
    ],
  },
};
