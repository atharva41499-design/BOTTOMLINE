import type {DocumentFieldDefinition} from '../../engine/types';

const DOC_ID = 'us-irs-w2-2027';
const YEAR = 2027;
const VERSION = 'Copy B (Rev. 2027)';

const IRS_INST_URL = 'https://www.irs.gov/instructions/iw2w3';
const IRS_TOPIC_751 = 'https://www.irs.gov/taxtopics/tc751';

export const W2_WAGES_AND_TAXES_FIELDS: Record<string, DocumentFieldDefinition> = {
  'w2-box-1': {
    id: 'w2-box-1',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 1',
    displayLabel: 'Wages, tips, other compensation',
    printedLabel: '1 Wages, tips, other compensation',
    fieldType: 'currency',
    sampleValue: '85800.00',
    sectionId: 'wages-taxes',
    layoutSlot: 'box-1',
    explanation: {
      whatIsThis:
        'Your total federal taxable compensation from this employer for 2027—after subtracting qualifying pre-tax payroll deductions like traditional 401(k) contributions, pre-tax health insurance premiums, and pre-tax HSA deductions.',
      whyIsItHere:
        'This is the starting wage figure the IRS uses to calculate your federal income tax on Form 1040. It is NOT your gross salary and does not equal your final tax owed.',
      whatDoesItMean:
        'Maya’s gross salary was $96,000.00. Subtracting $2,400.00 in pre-tax Section 125 health premiums, $600.00 in pre-tax HSA deductions (part of Box 12b Code W), and $7,200.00 in traditional 401(k) deferrals (Box 12a Code D) leaves $85,800.00 in Box 1.',
      whyShouldICare:
        'People are often surprised when Box 1 is smaller than Box 3 or Box 5 (or smaller than their offer-letter salary). That difference is usually a sign that your pre-tax retirement and health benefits lowered your federal taxable income.',
      whereDoesItGo:
        'Goes directly onto Form 1040, Line 1a ("Total amount from Form(s) W-2, box 1").',
      circumstancesNote:
        'Includes taxable fringe benefits (like bonuses or group-term life insurance over $50,000), while excluding pre-tax cafeteria plan benefits and traditional 401(k)/403(b) deferrals.',
    },
    relatedFieldIds: ['w2-box-2', 'w2-box-3', 'w2-box-5', 'w2-box-12a', 'w2-box-12b', 'w2-box-16'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 General Instructions for Forms W-2 and W-3 — Box 1',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-2': {
    id: 'w2-box-2',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 2',
    displayLabel: 'Federal income tax withheld',
    printedLabel: '2 Federal income tax withheld',
    fieldType: 'currency',
    sampleValue: '9765.60',
    sectionId: 'wages-taxes',
    layoutSlot: 'box-2',
    explanation: {
      whatIsThis:
        'The total amount of federal income tax your employer already took out of your paychecks throughout 2027 and sent to the IRS on your behalf.',
      whyIsItHere:
        'Think of Box 2 as a "pre-payment" or deposit toward your annual federal income tax bill—not the final bill itself.',
      whatDoesItMean:
        '$9,765.60 ($375.60 per biweekly paycheck × 26) matches the 2027 IRS Publication 15-T percentage method for a Single filer with $85,800 taxable wages ($16,600 standard deduction). When Maya files Form 1040, she compares her actual tax liability against this $9,765.60.',
      whyShouldICare:
        'If your actual tax liability on Form 1040 is LESS than Box 2, you get the difference back as a refund. If your tax liability is MORE than Box 2, you owe the remaining balance.',
      whereDoesItGo:
        'Form 1040, Line 25a ("Federal income tax withheld from Form(s) W-2").',
      circumstancesNote:
        'Withholding depends on the Form W-4 you gave your employer. Having multiple jobs, side income, or a working spouse can cause withholding to fall short unless W-4 is adjusted.',
    },
    relatedFieldIds: ['w2-box-1', 'w2-box-4', 'w2-box-6', 'w2-box-17'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 General Instructions for Forms W-2 and W-3 & 2027 Pub. 15-T',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-3': {
    id: 'w2-box-3',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 3',
    displayLabel: 'Social security wages',
    printedLabel: '3 Social security wages',
    fieldType: 'currency',
    sampleValue: '93000.00',
    sectionId: 'wages-taxes',
    layoutSlot: 'box-3',
    explanation: {
      whatIsThis:
        'The portion of your 2027 earnings (excluding tips) subject to Social Security payroll tax.',
      whyIsItHere:
        'Social Security tax follows different rules than federal income tax. Pre-tax 401(k) contributions reduce Box 1, but they do NOT reduce Social Security wages in Box 3.',
      whatDoesItMean:
        'Maya’s gross $96,000.00 minus her $2,400.00 Section 125 health premium and $600.00 Section 125 HSA deduction equals $93,000.00. Notice her $7,200.00 401(k) deferral is STILL included here—making Box 3 ($93,000.00) higher than Box 1 ($85,800.00). For 2027, Social Security wages are capped at $192,300.',
      whyShouldICare:
        'Box 3 determines both your 6.2% Social Security tax (Box 4) AND the 2027 earnings credit recorded toward your future Social Security retirement and disability benefits.',
      whereDoesItGo:
        'Reported to the Social Security Administration (SSA). Used on Form 1040 Schedule 3 only if you worked multiple jobs and combined Social Security wages exceeded $192,300 in 2027.',
      circumstancesNote:
        'For 2027, the Social Security wage base limit is $192,300 (combined with Box 7 Social Security tips). Certain government or student-worker positions may be exempt from Social Security tax.',
    },
    relatedFieldIds: ['w2-box-4', 'w2-box-1', 'w2-box-5', 'w2-box-7', 'w2-box-12a'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS) & SSA',
        title: 'Topic No. 751 — Social Security and Medicare Withholding Rates (2027 limit $192,300)',
        url: IRS_TOPIC_751,
      },
    ],
  },

  'w2-box-4': {
    id: 'w2-box-4',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 4',
    displayLabel: 'Social security tax withheld',
    printedLabel: '4 Social security tax withheld',
    fieldType: 'currency',
    sampleValue: '5766.00',
    sectionId: 'wages-taxes',
    layoutSlot: 'box-4',
    explanation: {
      whatIsThis:
        'The flat 6.2% federal payroll tax withheld from your wages and tips to fund the U.S. Social Security system.',
      whyIsItHere:
        'Employers must deduct 6.2% up to the annual wage cap (and match another 6.2% behind the scenes—the employer match does not show on your W-2).',
      whatDoesItMean:
        '$93,000.00 (Box 3) × 6.2% = $5,766.00. Because Maya earned below the 2027 cap of $192,300, this is well below the 2027 maximum withholding of $11,922.60.',
      whyShouldICare:
        'If you had only one employer, Box 4 is settled automatically. If you switched jobs mid-year and earned over $192,300 across TWO employers, too much Social Security tax may have been withheld—and you can claim the excess back on your tax return.',
      whereDoesItGo:
        'Normally not entered separately on Form 1040 unless total Box 4 across multiple employers exceeds $11,922.60 for 2027 (claimed on Schedule 3, Line 11).',
      circumstancesNote:
        'Never confuse Box 4 with Box 2: Social Security tax is separate from federal income tax and is generally not refunded unless over-withheld above the annual wage cap.',
    },
    relatedFieldIds: ['w2-box-3', 'w2-box-6', 'w2-box-2', 'w2-box-7'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 General Instructions for Forms W-2 and W-3 — Box 4 ($11,922.60 max)',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-5': {
    id: 'w2-box-5',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 5',
    displayLabel: 'Medicare wages and tips',
    printedLabel: '5 Medicare wages and tips',
    fieldType: 'currency',
    sampleValue: '93000.00',
    sectionId: 'wages-taxes',
    layoutSlot: 'box-5',
    explanation: {
      whatIsThis:
        'All of your 2027 wages and tips subject to Medicare payroll tax.',
      whyIsItHere:
        'Unlike Social Security (Box 3), Medicare has NO annual wage cap—every dollar of covered wages and tips is subject to Medicare tax, and 401(k)/403(b) contributions are not excluded.',
      whatDoesItMean:
        '$93,000.00 matches Box 3 here because Maya earned less than $192,300 and had no separate tips. For earners above $192,300, Box 5 keeps climbing while Box 3 stops at $192,300.',
      whyShouldICare:
        'Because Box 5 excludes Section 125 health/HSA cafeteria deductions ($3,000 here) while including 401(k) deferrals ($7,200), it is often the clearest measure of your compensation before retirement deferrals.',
      whereDoesItGo:
        'Used on Form 8959 if your total Medicare wages (or joint household wages) exceed Additional Medicare Tax thresholds ($200,000 single / $250,000 married filing jointly).',
    },
    relatedFieldIds: ['w2-box-6', 'w2-box-3', 'w2-box-1', 'w2-box-12a'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 General Instructions for Forms W-2 and W-3 — Box 5',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-6': {
    id: 'w2-box-6',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 6',
    displayLabel: 'Medicare tax withheld',
    printedLabel: '6 Medicare tax withheld',
    fieldType: 'currency',
    sampleValue: '1348.50',
    sectionId: 'wages-taxes',
    layoutSlot: 'box-6',
    explanation: {
      whatIsThis:
        'The Medicare payroll tax withheld from your paychecks (1.45% on all Medicare wages, plus an extra 0.9% employer-withheld Additional Medicare Tax on wages over $200,000).',
      whyIsItHere:
        'Documents your contribution to federal Medicare hospital insurance (Part A). Your employer also pays a matching 1.45% separately.',
      whatDoesItMean:
        '$93,000.00 (Box 5) × 1.45% = $1,348.50.',
      whyShouldICare:
        'If your combined household Medicare wages trigger the 0.9% Additional Medicare Tax (e.g., two spouses each earning $150,000, totaling $300,000), neither employer withholds the extra 0.9%, so you reconcile it using Form 8959.',
      whereDoesItGo:
        'Generally no Form 1040 entry unless Form 8959 (Additional Medicare Tax) applies.',
    },
    relatedFieldIds: ['w2-box-5', 'w2-box-4', 'w2-box-2'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Topic No. 751 — Social Security and Medicare Withholding Rates',
        url: IRS_TOPIC_751,
      },
    ],
  },

  'w2-box-7': {
    id: 'w2-box-7',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 7',
    displayLabel: 'Social security tips',
    printedLabel: '7 Social security tips',
    fieldType: 'currency',
    sampleValue: null,
    isBlankOnSample: true,
    sectionId: 'wages-taxes',
    layoutSlot: 'box-7',
    explanation: {
      whatIsThis:
        'Cash, credit-card, or pooled tips you reported to your employer during 2027 that were subject to Social Security tax.',
      whyIsItHere:
        'The IRS separates regular hourly/salary Social Security wages (Box 3) from tip income (Box 7) for payroll verification, even though both are already combined inside Box 1 (federal wages) and Box 5 (Medicare wages).',
      whatDoesItMean:
        'Blank on this W-2 because Maya works in a salaried role without tip income. (Note: under OBBBA, any qualified deductible tips also appear separately in Box 12 Code TP alongside your occupation code in Box 14b.)',
      whyShouldICare:
        'If you work in hospitality, food service, or personal care and earn tips: do NOT add Box 7 on top of Box 1! Tips reported to your employer are already included in Box 1. Box 3 + Box 7 together cannot exceed the 2027 Social Security cap of $192,300.',
      whereDoesItGo:
        'Already included in Box 1; combined with Box 3 to check the 2027 Social Security wage limit.',
      circumstancesNote:
        'If you earned $20 or more in cash tips in a month and did not report them to your employer, those unreported tips must be reported separately on Form 4137.',
    },
    relatedFieldIds: ['w2-box-3', 'w2-box-4', 'w2-box-8', 'w2-box-1'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 General Instructions for Forms W-2 and W-3 — Box 7',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-8': {
    id: 'w2-box-8',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 8',
    displayLabel: 'Allocated tips',
    printedLabel: '8 Allocated tips',
    fieldType: 'currency',
    sampleValue: null,
    isBlankOnSample: true,
    sectionId: 'wages-taxes',
    layoutSlot: 'box-8',
    explanation: {
      whatIsThis:
        'An estimated tip amount assigned ("allocated") to you by a large food or beverage employer if total reported tips by staff fell below a statutory percentage (typically 8%) of gross sales.',
      whyIsItHere:
        'Unlike Box 7 tips, allocated tips in Box 8 were NOT reported by you to payroll and have NOT had income, Social Security, or Medicare taxes withheld from them.',
      whatDoesItMean:
        'Blank on this W-2 because Harborline is not a tipped food or beverage establishment.',
      whyShouldICare:
        'If you ever see a dollar figure in Box 8, it is NOT included in Boxes 1, 3, 5, or 7. You must generally add it as taxable income on your return and calculate Social Security/Medicare tax on Form 4137—unless you have daily tip records proving you actually received less.',
      whereDoesItGo:
        'Form 1040, Line 1c and Form 4137 (Social Security and Medicare Tax on Unreported Tip Income).',
    },
    relatedFieldIds: ['w2-box-7', 'w2-box-1', 'w2-box-3'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 General Instructions for Forms W-2 and W-3 — Box 8',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-9': {
    id: 'w2-box-9',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 9',
    displayLabel: 'Box 9 (Reserved / Blank)',
    printedLabel: '9',
    fieldType: 'blank_reserved',
    sampleValue: null,
    isBlankOnSample: true,
    sectionId: 'wages-taxes',
    layoutSlot: 'box-9',
    explanation: {
      whatIsThis:
        'A permanently shaded or blank box on the 2027 Form W-2.',
      whyIsItHere:
        'Years ago, Box 9 reported Advance Earned Income Credit payments (repealed after 2010), and from 2016–2018 the IRS piloted a 16-character anti-fraud "Verification Code" here. Keeping the numbered grid slot prevents renumbering Boxes 10–20 across millions of payroll software systems.',
      whatDoesItMean:
        'On 2027 W-2 forms, Box 9 is intentionally shaded/blank.',
      whyShouldICare:
        'If Box 9 is empty or shaded gray on your W-2, nothing is missing and nothing needs to be entered into your tax return.',
      whereDoesItGo:
        'Nowhere — unused on 2027 Form W-2.',
    },
    relatedFieldIds: ['w2-box-10', 'w2-notice-eitc'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 General Instructions for Forms W-2 and W-3 — Box 9',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-10': {
    id: 'w2-box-10',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 10',
    displayLabel: 'Dependent care benefits',
    printedLabel: '10 Dependent care benefits',
    fieldType: 'currency',
    sampleValue: null,
    isBlankOnSample: true,
    sectionId: 'wages-taxes',
    layoutSlot: 'box-10',
    explanation: {
      whatIsThis:
        'Total pre-tax benefits your employer paid or deducted for you through a Dependent Care Flexible Spending Account (DCFSA) or employer-sponsored childcare/adult-care program.',
      whyIsItHere:
        'Under OBBBA (Public Law 119-21), up to $7,500 ($3,750 if married filing separately) of dependent care benefits can be excluded from taxable wages—but only if you prove qualifying care expenses on your return.',
      whatDoesItMean:
        'Blank here because Maya did not participate in a Dependent Care FSA in 2027.',
      whyShouldICare:
        'If you have an amount in Box 10, you MUST complete Form 2441 with your care provider’s name, address, and tax ID/SSN—even if all of it was tax-free. Any portion above $7,500 (or not spent on eligible care) becomes taxable.',
      whereDoesItGo:
        'Form 2441 (Child and Dependent Care Expenses), Part III.',
      circumstancesNote:
        'Amounts over the $7,500 exclusion limit ($3,750 MFS) are already included in Boxes 1, 3, and 5.',
    },
    relatedFieldIds: ['w2-box-1', 'w2-box-12b'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 General Instructions for Forms W-2 and W-3 — Box 10',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-11': {
    id: 'w2-box-11',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 11',
    displayLabel: 'Nonqualified plans',
    printedLabel: '11 Nonqualified plans',
    fieldType: 'currency',
    sampleValue: null,
    isBlankOnSample: true,
    sectionId: 'wages-taxes',
    layoutSlot: 'box-11',
    explanation: {
      whatIsThis:
        'Distributions paid to you from—or certain deferrals becoming taxable under—a nonqualified deferred compensation plan or a nongovernmental Section 457(b) plan.',
      whyIsItHere:
        'The Social Security Administration needs to know if money included in Box 1 was actually earned in an earlier year (so it does not falsely reduce Social Security retirement payments under the earnings test).',
      whatDoesItMean:
        'Blank here because Maya did not participate in an executive or nonqualified deferred compensation plan.',
      whyShouldICare:
        'For most employees, Box 11 stays blank. If a dollar amount appears here, it is normally already included in Box 1 (or Boxes 3 & 5 for certain vesting deferrals)—you do not pay tax on it twice.',
      whereDoesItGo:
        'Reported to the SSA; tax software uses it to avoid double-counting prior-year deferred wages.',
    },
    relatedFieldIds: ['w2-box-1', 'w2-box-3', 'w2-box-12a'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 General Instructions for Forms W-2 and W-3 — Box 11',
        url: IRS_INST_URL,
      },
    ],
  },
};
