import type {DocumentFieldDefinition} from '../../engine/types';

const DOC_ID = 'us-irs-1099-nec-2027';
const YEAR = 2027;
const VERSION = 'Copy B (Rev. Dec. 2026 / TY 2027)';

const IRS_1099_ABOUT = 'https://www.irs.gov/forms-pubs/about-form-1099-nec';
const IRS_1099_INST = 'https://www.irs.gov/instructions/i1099mec';
const IRS_SE_TAX = 'https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes';

export const FORM_1099_NEC_FIELDS: Record<string, DocumentFieldDefinition> = {
  // META & HEADER
  '1099-corrected': {
    id: '1099-corrected',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'CORRECTED',
    displayLabel: 'CORRECTED checkbox',
    printedLabel: 'CORRECTED (if checked)',
    fieldType: 'checkbox',
    sampleValue: false,
    sectionId: 'meta',
    layoutSlot: 'corrected',
    explanation: {
      whatIsThis:
        'A checkbox at the top center of Form 1099-NEC that the payer marks only when replacing an earlier Form 1099-NEC that contained an error (such as wrong dollar amount, wrong TIN, or wrong box).',
      whyIsItHere:
        'The IRS tracks original and corrected information returns separately. Checking CORRECTED instructs the IRS to supersede the prior return for that TIN and tax year.',
      whatDoesItMean:
        'Unchecked means this is the original 2027 Form 1099-NEC issued by the payer. If checked, compare it carefully against the first copy you received.',
      whyShouldICare:
        'If you already filed your Form 1040 before receiving a CORRECTED 1099-NEC with a higher or lower Box 1a amount, you may need to file Form 1040-X (Amended Return) so your return matches IRS records.',
      whereDoesItGo:
        'Guides how you update Schedule C or Form 1040-X; it does not enter a dollar line itself.',
      circumstancesNote:
        'On Copy A (for IRS), payers must not check VOID and CORRECTED together. If you see a wrong amount on your 1099-NEC, ask the payer to issue a CORRECTED form before you file.',
    },
    relatedFieldIds: ['1099-box-1a', '1099-recipient-tin', '1099-inst-recipient'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Instructions for Forms 1099-MISC and 1099-NEC — Corrected Returns',
        url: IRS_1099_INST,
      },
    ],
  },

  '1099-year': {
    id: '1099-year',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Calendar Year',
    displayLabel: 'For calendar year 2027',
    printedLabel: 'For calendar year 2027',
    fieldType: 'header',
    sampleValue: '2027',
    sectionId: 'meta',
    layoutSlot: 'year',
    explanation: {
      whatIsThis:
        'Identifies the exact calendar tax year in which payments were constructively paid to you by the client or business.',
      whyIsItHere:
        'Cash-basis contractors report income in the calendar year they actually receive payment, regardless of when an invoice was dated.',
      whatDoesItMean:
        'Reflects payments settled between January 1, 2027 and December 31, 2027. Under OBBBA & IRS Rev. Proc. 2026-35, payers file 2027 Form 1099-NEC when nonemployee payments total $2,100 or more (or any amount with backup withholding).',
      whyShouldICare:
        'Do not accidentally include a 2027 form on a prior-year tax return, or forget that December work paid in January moves to the next tax year.',
      whereDoesItGo: 'Determines which Form 1040 tax year you attach this income to.',
      circumstancesNote:
        'Even if a client paid you less than $2,100 in 2027 and is exempt from sending Form 1099-NEC, federal law still requires you to report all self-employment income on your tax return.',
    },
    relatedFieldIds: ['1099-omb', '1099-header-form', '1099-box-1a'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'About Form 1099-NEC & Rev. Proc. 2026-35 Inflation Adjustments',
        url: IRS_1099_ABOUT,
      },
    ],
  },

  '1099-omb': {
    id: '1099-omb',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'OMB 1545-0116',
    displayLabel: 'OMB No. 1545-0116',
    printedLabel: 'OMB No. 1545-0116',
    fieldType: 'header',
    sampleValue: '1545-0116',
    sectionId: 'meta',
    layoutSlot: 'omb',
    explanation: {
      whatIsThis:
        'The Office of Management and Budget (OMB) control number authorizing IRS Form 1099-NEC under the Paperwork Reduction Act.',
      whyIsItHere:
        'Confirms this is an authorized federal information return rather than an informal invoice or internal contractor summary.',
      whyShouldICare:
        'Genuine Form 1099-NEC statements carry OMB No. 1545-0116 (note: Form W-2 carries 1545-0029 and 1099-MISC carries 1545-0115).',
      whereDoesItGo: 'Verification identifier only; not entered on your return.',
    },
    relatedFieldIds: ['1099-header-form', '1099-year'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'About Form 1099-NEC',
        url: IRS_1099_ABOUT,
      },
    ],
  },

  '1099-header-form': {
    id: '1099-header-form',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Form 1099-NEC',
    displayLabel: 'Form 1099-NEC · Nonemployee Compensation',
    printedLabel: 'Form 1099-NEC Nonemployee Compensation',
    fieldType: 'text',
    sampleValue: 'Form 1099-NEC (2027)',
    sectionId: 'meta',
    layoutSlot: 'header-form',
    explanation: {
      whatIsThis:
        'The official IRS information return used to report payments made to independent contractors, freelancers, gig workers, and sole proprietors who are not on the payer’s W-2 payroll.',
      whyIsItHere:
        'Businesses use Form 1099-NEC instead of Form W-2 whenever they pay a non-employee $2,100 or more in 2027 ($2,000 in 2026 under OBBBA) for services in the course of a trade or business.',
      whatDoesItMean:
        'Unlike a W-2 employee, taxes were generally NOT withheld from these payments. You report gross receipts and deduct ordinary business expenses on Schedule C, then pay 15.3% self-employment tax plus income tax.',
      whyShouldICare:
        'Also note credit/debit card or third-party payment app transactions (Stripe, PayPal, Venmo Business) are reported by processors on Form 1099-K—not duplicated on 1099-NEC.',
      whereDoesItGo: 'Schedule C (Form 1040) for business/freelance work, or Schedule F / Schedule 1.',
      circumstancesNote:
        'If your client controlled how, when, and where you worked like a regular employee, you may have been misclassified; see Form SS-8 and Form 8919 rules.',
    },
    relatedFieldIds: ['1099-box-1a', '1099-copy-b', '1099-inst-se-tax'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'About Form 1099-NEC (Nonemployee Compensation)',
        url: IRS_1099_ABOUT,
      },
    ],
  },

  '1099-copy-b': {
    id: '1099-copy-b',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Copy B',
    displayLabel: 'Copy B — For Recipient',
    printedLabel: 'Copy B For Recipient',
    fieldType: 'text',
    sampleValue: 'Copy B — Keep for your tax records',
    sectionId: 'meta',
    layoutSlot: 'copy-b',
    explanation: {
      whatIsThis:
        'Copy B is your personal taxpayer copy of Form 1099-NEC, furnished by payers on or before January 31 (extended to next business day if on a weekend).',
      whyIsItHere:
        'Unlike Copy A (sent to the IRS) and Copy 1 (sent to the state tax agency), Copy B stays with you to prepare your return unless Box 4 shows federal tax withheld.',
      whatDoesItMean:
        'Keep Copy B for at least three years with your receipts and business expense logs.',
      whyShouldICare:
        'Even if a payer sends your 1099-NEC electronically in a contractor portal, Copy B contains identical figures to the Copy A the IRS already has.',
      whereDoesItGo: 'Retain with your 2027 tax records (attach copy to paper Form 1040 only if Box 4 > $0).',
    },
    relatedFieldIds: ['1099-important-notice', '1099-box-4', '1099-inst-recipient'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Instructions for Recipient — Form 1099-NEC Copy B',
        url: IRS_1099_INST,
      },
    ],
  },

  '1099-important-notice': {
    id: '1099-important-notice',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'IRS Notice',
    displayLabel: 'Important Tax Return Document Notice',
    printedLabel: 'This is important tax information and is being furnished to the IRS...',
    fieldType: 'text',
    sampleValue: 'Furnished to the IRS',
    sectionId: 'meta',
    layoutSlot: 'important-notice',
    explanation: {
      whatIsThis:
        'The mandatory statutory notice reminding you that the exact numbers printed here have already been transmitted to the IRS Automated Underreporter (AUR) system.',
      whyIsItHere:
        'The IRS cross-checks every Schedule C and Form 1040 against submitted Copy A forms by Taxpayer Identification Number.',
      whyShouldICare:
        'Leaving a Form 1099-NEC off your tax return almost always triggers an automated IRS CP2000 notice months later proposing extra tax, interest, and negligence penalties.',
      whereDoesItGo: 'Applies to all taxable amounts in Boxes 1a and 3.',
    },
    relatedFieldIds: ['1099-copy-b', '1099-recipient-tin', '1099-box-1a'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'General Instructions for Certain Information Returns',
        url: IRS_1099_INST,
      },
    ],
  },

  // PAYER & RECIPIENT IDENTITY
  '1099-payer-info': {
    id: '1099-payer-info',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Payer Info',
    displayLabel: "Payer's name, street address, city/state/ZIP, and phone no.",
    printedLabel: "PAYER'S name, street address, city or town, state or province, country, ZIP or foreign postal code, and telephone no.",
    fieldType: 'text',
    sampleValue: 'NORTHBRIDGE STUDIO LLC\n410 CONGRESS AVENUE, SUITE 900\nAUSTIN, TX 78701\n(512) 555-0194',
    sectionId: 'identity',
    layoutSlot: 'payer-info',
    explanation: {
      whatIsThis:
        'The legal business name, mailing address, and telephone number of the client, company, or agency that paid you for services.',
      whyIsItHere:
        'Identifies who issued the form and gives you a direct contact phone number if Box 1a or your TIN is wrong and needs correction.',
      whatDoesItMean:
        'If you worked through a staffing platform or marketplace, the payer listed here may be the platform or payment entity rather than the end client.',
      whyShouldICare:
        'Check that you recognize this payer and match the total against your bank deposits and invoices before filing.',
      whereDoesItGo: 'Used to reconcile your business bookkeeping ledger; not separately re-typed on Schedule C unless claiming Form 8919 or checking payer details.',
      circumstancesNote:
        'Always subtract refunded client payments or verify whether a client double-counted card payments already reported on a 1099-K.',
    },
    relatedFieldIds: ['1099-payer-tin', '1099-box-1a'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Instructions for Form 1099-NEC — Payer Information',
        url: IRS_1099_INST,
      },
    ],
  },

  '1099-payer-tin': {
    id: '1099-payer-tin',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: "Payer's TIN",
    displayLabel: "Payer's TIN (Employer Identification Number)",
    printedLabel: "PAYER'S TIN",
    fieldType: 'identifier',
    sampleValue: '84-3910274',
    sectionId: 'identity',
    layoutSlot: 'payer-tin',
    explanation: {
      whatIsThis:
        'The payer’s 9-digit federal Taxpayer Identification Number—almost always an Employer Identification Number (EIN, formatted XX-XXXXXXX), or occasionally an SSN for an individual sole-proprietor payer.',
      whyIsItHere:
        'Tax software uses the Payer’s TIN to distinguish multiple 1099-NEC forms and link any federal withholding in Box 4.',
      whyShouldICare:
        'If federal or state tax was withheld (Box 4 or Box 5), the IRS verifies the credit claim against this Payer TIN.',
      whereDoesItGo: 'Entered in tax software when logging each Form 1099-NEC.',
    },
    relatedFieldIds: ['1099-payer-info', '1099-box-4', '1099-box-6'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Employer Identification Numbers (EIN)',
        url: IRS_1099_INST,
      },
    ],
  },

  '1099-recipient-tin': {
    id: '1099-recipient-tin',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: "Recipient's TIN",
    displayLabel: "Recipient's TIN (SSN / ITIN / EIN)",
    printedLabel: "RECIPIENT'S TIN",
    fieldType: 'identifier',
    sampleValue: 'XXX-XX-7194',
    sectionId: 'identity',
    layoutSlot: 'recipient-tin',
    explanation: {
      whatIsThis:
        'Your Social Security Number (SSN), Individual Taxpayer Identification Number (ITIN), or business EIN furnished to the payer on Form W-9. Payers are allowed to truncate the first five digits on Copy B (showing XXX-XX-7194) for identity theft protection.',
      whyIsItHere:
        'This is the key identifier linking the income reported by the payer to your Form 1040 return.',
      whatDoesItMean:
        'The last four digits must match your personal SSN/ITIN (if sole proprietor / single-member LLC) or your business EIN if operating as a taxed entity.',
      whyShouldICare:
        'If you leave TIN blank or give a mismatched name/TIN combination on Form W-9, the IRS can force the payer to withhold 24% Backup Withholding (Box 4) from all future payments.',
      whereDoesItGo: 'Matches your Form 1040 primary SSN or Schedule C business EIN.',
      circumstancesNote:
        'If your last 4 digits are wrong—or if payments to an S-Corp/LLC using an EIN were mistakenly sent under your personal SSN—request a corrected 1099-NEC immediately.',
    },
    relatedFieldIds: ['1099-recipient-name', '1099-box-4', '1099-inst-backup'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Truncated Taxpayer Identification Numbers on Copy B',
        url: IRS_1099_INST,
      },
    ],
  },

  '1099-recipient-name': {
    id: '1099-recipient-name',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: "Recipient's Name",
    displayLabel: "Recipient's legal name",
    printedLabel: "RECIPIENT'S name",
    fieldType: 'text',
    sampleValue: 'JORDAN R. RIVERA',
    sectionId: 'identity',
    layoutSlot: 'recipient-name',
    explanation: {
      whatIsThis:
        'Your full legal name (or business entity name) matching Line 1 of the Form W-9 you gave the payer.',
      whyIsItHere:
        'IRS matching checks both the Recipient TIN and the first four characters of the surname / business name.',
      whyShouldICare:
        'A misspelled surname or old maiden name can trigger a B-Notice from the IRS, risking 24% backup withholding on your next invoice.',
      whereDoesItGo: 'Must align with your Form 1040 or entity return.',
    },
    relatedFieldIds: ['1099-recipient-tin', '1099-recipient-address'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Form W-9 & Name/TIN Matching Rules',
        url: IRS_1099_INST,
      },
    ],
  },

  '1099-recipient-address': {
    id: '1099-recipient-address',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Recipient Address',
    displayLabel: "Recipient's street address, city, state, and ZIP code",
    printedLabel: 'Street address (including apt. no.) / City or town, state or province, country, and ZIP or foreign postal code',
    fieldType: 'text',
    sampleValue: '1920 S. LAMAR BLVD, APT 204\nAUSTIN, TX 78704',
    sectionId: 'identity',
    layoutSlot: 'recipient-address',
    explanation: {
      whatIsThis:
        'The mailing address where the payer sent your Copy B.',
      whyIsItHere:
        'Helps ensure timely delivery and indicates which state(s) might expect nonresident or resident income reporting if you worked remotely or moved mid-year.',
      whyShouldICare:
        'Updating your address on Form W-9 when you move prevents missing tax forms in January—and missing forms never excuse unreported income.',
      whereDoesItGo: 'Recordkeeping / state residency context; Form 1040 uses your current filing address.',
    },
    relatedFieldIds: ['1099-recipient-name', '1099-box-6', '1099-box-7'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Instructions for Form 1099-NEC',
        url: IRS_1099_INST,
      },
    ],
  },

  '1099-account': {
    id: '1099-account',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Account No.',
    displayLabel: 'Account number (optional payer reference)',
    printedLabel: 'Account number (see instructions)',
    fieldType: 'identifier',
    sampleValue: 'VND-2027-409',
    sectionId: 'identity',
    layoutSlot: 'account',
    explanation: {
      whatIsThis:
        'An optional vendor ID or contractor account number assigned by the payer.',
      whyIsItHere:
        'Required by IRS rules when a payer submits multiple Form 1099-NEC filings for the same recipient, or if the payer checked the 2nd TIN Notice box.',
      whyShouldICare:
        'Helps your bookkeeper match this form to a specific vendor portal account or contract.',
      whereDoesItGo: 'Optional reference field in tax software.',
    },
    relatedFieldIds: ['1099-payer-info'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Account Number Instructions (Form 1099-NEC)',
        url: IRS_1099_INST,
      },
    ],
  },

  // COMPENSATION & TAX BOXES (1a - 4)
  '1099-box-1a': {
    id: '1099-box-1a',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 1a',
    displayLabel: 'Nonemployee compensation',
    printedLabel: '1a Nonemployee compensation',
    fieldType: 'currency',
    sampleValue: '48500.00',
    sectionId: 'compensation',
    layoutSlot: 'box-1a',
    explanation: {
      whatIsThis:
        'Your total gross payments received in 2027 from this client for independent contractor, freelance, consulting, gig, commission, or director services (formerly single Box 1, expanded to Box 1a to pair with OBBBA sub-boxes 1b–1d).',
      whyIsItHere:
        'This is the headline income number reported to the IRS. For 2027, payers file Form 1099-NEC whenever Box 1a reaches $2,100 or more (indexed from the $2,000 OBBBA threshold under Rev. Proc. 2026-35).',
      whatDoesItMean:
        'Box 1a is GROSS receipts—before subtracting any of your business expenses AND without any taxes withheld. It already INCLUDES any cash tips shown in Box 1b or overtime shown in Box 1d.',
      whyShouldICare:
        'You do NOT pay tax on raw Box 1a if you had ordinary and necessary business expenses! After deducting expenses on Schedule C, net profit is subject to both federal income tax AND 15.3% Self-Employment tax (though half of SE tax and up to 20% Sec. 199A QBI are deductible).',
      whereDoesItGo:
        'Reported on Schedule C (Form 1040), Line 1 ("Gross receipts or sales"), which flows to Form 1040 Schedule 1 and Schedule SE (or Form 8919 if misclassified).',
      circumstancesNote:
        'Income below $2,100 won’t generate a mandatory 1099-NEC, but it is still legally taxable self-employment income if your net business earnings from all sources total $400 or more.',
    },
    relatedFieldIds: ['1099-box-1b', '1099-box-1d', '1099-box-4', '1099-box-7', '1099-inst-se-tax', '1099-inst-qbi'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Instructions for Form 1099-NEC — Box 1a Nonemployee Compensation',
        url: IRS_1099_INST,
      },
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'IRS Self-Employment Tax & Schedule C Center',
        url: IRS_SE_TAX,
      },
    ],
  },

  '1099-box-1b': {
    id: '1099-box-1b',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 1b',
    displayLabel: 'Cash tips (OBBBA Qualified Tips)',
    printedLabel: '1b Cash tips',
    fieldType: 'currency',
    sampleValue: null,
    sectionId: 'compensation',
    layoutSlot: 'box-1b',
    explanation: {
      whatIsThis:
        'Total cash, charged, or pooled tips included inside your Box 1a nonemployee compensation that qualify under the OBBBA "No Tax on Tips" deduction rules.',
      whyIsItHere:
        'Added when IRS redesigned Form 1099-NEC (alongside W-2 Code TP) so gig couriers, rideshare drivers, salon stylists, and tipped contractors can verify how much of Box 1a qualifies for the above-the-line/Schedule 1-A tip deduction.',
      whatDoesItMean:
        'Box 1b is ALREADY INCLUDED inside Box 1a—never add Box 1b on top of Box 1a! When blank, no separate qualifying tips were tracked by this payer.',
      whyShouldICare:
        'If you work in an eligible Treasury Tipped Occupation (shown in Box 1c), qualifying tips reported here can reduce your federal taxable income (up to $25,000 cap, subject to MAGI phaseouts; tips remain subject to Self-Employment tax).',
      whereDoesItGo: 'Used on Schedule 1-A (Form 1040) to calculate the qualified tips deduction.',
      circumstancesNote:
        'Only applies to specified service trades/occupations on the Treasury Tipped Occupation list and is limited to net Schedule C income from the tipped business.',
    },
    relatedFieldIds: ['1099-box-1a', '1099-box-1c'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2027 Form 1099-NEC Instructions — Boxes 1b & 1c',
        url: IRS_1099_INST,
      },
    ],
  },

  '1099-box-1c': {
    id: '1099-box-1c',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 1c',
    displayLabel: 'Treasury Tipped Occupation Code(s) (TTOC)',
    printedLabel: '1c TTOC',
    fieldType: 'identifier',
    sampleValue: null,
    sectionId: 'compensation',
    layoutSlot: 'box-1c',
    explanation: {
      whatIsThis:
        'Up to two official 3-digit Treasury Tipped Occupation Codes identifying the tipped trade or profession tied to the tips shown in Box 1b.',
      whyIsItHere:
        'The IRS requires a valid TTOC alongside Box 1b (parallel to Box 14b on Form W-2) to substantiate eligibility for the OBBBA qualified tips deduction.',
      whatDoesItMean:
        'Blank unless you received qualified cash/charged tips in a listed occupation (such as courier delivery, hospitality, beauty, or rideshare).',
      whyShouldICare:
        'Tax software validates this code when claiming the qualified tips deduction on Schedule 1-A.',
      whereDoesItGo: 'Entered alongside Box 1b tips on Schedule 1-A (Form 1040).',
    },
    relatedFieldIds: ['1099-box-1b'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Treasury Tipped Occupation Codes & Form 1099-NEC',
        url: IRS_1099_ABOUT,
      },
    ],
  },

  '1099-box-1d': {
    id: '1099-box-1d',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 1d',
    displayLabel: 'Overtime compensation (OBBBA Qualified Overtime)',
    printedLabel: '1d Overtime compensation',
    fieldType: 'currency',
    sampleValue: null,
    sectionId: 'compensation',
    layoutSlot: 'box-1d',
    explanation: {
      whatIsThis:
        'Qualified FLSA overtime premium compensation paid during 2027 that is already included within your Box 1a nonemployee compensation total.',
      whyIsItHere:
        'Mirrors W-2 Box 12 Code TT on Form 1099-NEC for specific covered engagements where a payer separately tracks FLSA overtime premium amounts.',
      whatDoesItMean:
        'Do NOT add Box 1d on top of Box 1a—it is an informational breakdown of a deductible subset inside Box 1a.',
      whyShouldICare:
        'Qualifying overtime premium pay can reduce federal income tax liability up to $12,500 ($25,000 MFJ) subject to income phaseouts, though it remains subject to Self-Employment tax.',
      whereDoesItGo: 'Schedule 1-A (Form 1040) for qualified overtime deduction.',
    },
    relatedFieldIds: ['1099-box-1a'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Instructions for Form 1099-NEC — Box 1d Overtime',
        url: IRS_1099_INST,
      },
    ],
  },

  '1099-box-2': {
    id: '1099-box-2',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 2',
    displayLabel: 'Direct sales totaling $5,000 or more',
    printedLabel: '2 Payer made direct sales totaling $5,000 or more of consumer products to recipient for resale',
    fieldType: 'checkbox',
    sampleValue: false,
    sectionId: 'compensation',
    layoutSlot: 'box-2',
    explanation: {
      whatIsThis:
        'A checkbox indicating that a supplier sold you at least $5,000 of consumer goods for resale on a buy-sell, deposit-commission, or similar basis (outside a permanent retail store).',
      whyIsItHere:
        'Notice that NO dollar amount appears in Box 2—only an "X" flag alerting the IRS that you operated as a direct reseller/distributor (e.g., direct-sales retail inventory).',
      whatDoesItMean:
        'Unchecked for standard consulting, design, software, or service contractors. Checked if you purchased $5,000+ of resale inventory from this supplier.',
      whyShouldICare:
        'When checked, the IRS expects to see Schedule C reporting your gross customer sales minus Cost of Goods Sold (Schedule C Part III) for the products you resold.',
      whereDoesItGo: 'Alerts you to complete Schedule C gross sales and Cost of Goods Sold.',
    },
    relatedFieldIds: ['1099-box-1a', '1099-inst-se-tax'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Instructions for Form 1099-NEC — Box 2 Direct Sales',
        url: IRS_1099_INST,
      },
    ],
  },

  '1099-box-3': {
    id: '1099-box-3',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 3',
    displayLabel: 'Excess golden parachute payments',
    printedLabel: '3 Excess golden parachute payments',
    fieldType: 'currency',
    sampleValue: null,
    sectionId: 'compensation',
    layoutSlot: 'box-3',
    explanation: {
      whatIsThis:
        'Reports excess golden parachute compensation under IRC Section 280G—typically severance or change-in-control payouts to corporate executives that exceed statutory limits.',
      whyIsItHere:
        'Non-employees receiving change-of-control payouts owe an additional 20% golden parachute excise tax on top of regular income and SE taxes.',
      whatDoesItMean:
        'Blank for 99.9% of freelancers and independent contractors.',
      whyShouldICare:
        'If an amount ever appears in Box 3, you must pay a steep 20% excise tax directly on Form 1040 Schedule 2 (and cannot deduct the excess portion).',
      whereDoesItGo: 'Form 1040 Schedule 2, Line 17k (20% excise tax on excess golden parachute payments).',
    },
    relatedFieldIds: ['1099-box-1a'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Instructions for Form 1099-NEC — Box 3 (IRC Sec. 4999)',
        url: IRS_1099_INST,
      },
    ],
  },

  '1099-box-4': {
    id: '1099-box-4',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 4',
    displayLabel: 'Federal income tax withheld (Backup Withholding)',
    printedLabel: '4 Federal income tax withheld',
    fieldType: 'currency',
    sampleValue: null,
    sectionId: 'taxes',
    layoutSlot: 'box-4',
    explanation: {
      whatIsThis:
        'Federal income tax already withheld from your contractor invoices and remitted to the IRS on your behalf—normally $0.00, unless Backup Withholding applied.',
      whyIsItHere:
        'Under IRC Sec. 3406, payers must withhold a flat 24% backup withholding if you failed to give a valid TIN on Form W-9, had an IRS B-Notice TIN mismatch, or failed to certify exemption from backup withholding.',
      whatDoesItMean:
        'Just like W-2 Box 2, money in Box 4 is NOT an extra tax—it is a dollar-for-dollar prepayment credited against your final Form 1040 tax bill (often generating a refund if 24% exceeded your true rate after Schedule C deductions).',
      whyShouldICare:
        'Any payer who withheld Box 4 MUST send you a Form 1099-NEC regardless of whether your total pay reached the $2,100 threshold. Always attach Copy B to Form 1040 if filing on paper and claim Box 4 on Line 25b!',
      whereDoesItGo: 'Form 1040, Line 25b ("Federal income tax withheld from Forms 1099").',
      circumstancesNote:
        'To stop future 24% backup withholding, submit a verified Form W-9 with your exact matching legal name and SSN/EIN to the payer.',
    },
    relatedFieldIds: ['1099-box-1a', '1099-recipient-tin', '1099-inst-backup'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Backup Withholding (24% Rule) & Form 1099-NEC Box 4',
        url: 'https://www.irs.gov/businesses/small-businesses-self-employed/backup-withholding',
      },
    ],
  },

  // STATE REPORTING (BOXES 5 - 7)
  '1099-box-5': {
    id: '1099-box-5',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 5',
    displayLabel: 'State tax withheld',
    printedLabel: '5 State tax withheld',
    fieldType: 'currency',
    sampleValue: null,
    sectionId: 'state',
    layoutSlot: 'box-5',
    explanation: {
      whatIsThis:
        'State income tax withheld from your contractor payments—rare outside nonresident withholding states (like California 7% on out-of-state contractors) or states with mandatory backup withholding.',
      whyIsItHere:
        'Two horizontal rows allow a payer to report withholding across up to two different states.',
      whatDoesItMean:
        'In Texas or other no-income-tax states—and for most in-state contractors—this box stays blank or $0.00. If an amount is printed here, claim it as a tax credit on that state’s return.',
      whyShouldICare:
        'Forgetting Box 5 leaves real state tax prepayments unclaimed, causing you to double-pay state tax on the same 1099 income.',
      whereDoesItGo: 'Payments/withholding line on your state income tax return.',
    },
    relatedFieldIds: ['1099-box-6', '1099-box-7'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Form 1099-NEC State Boxes (5, 6, and 7)',
        url: IRS_1099_INST,
      },
    ],
  },

  '1099-box-6': {
    id: '1099-box-6',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 6',
    displayLabel: "State / Payer's state no.",
    printedLabel: "6 State/Payer's state no.",
    fieldType: 'jurisdiction',
    sampleValue: 'TX',
    sectionId: 'state',
    layoutSlot: 'box-6',
    explanation: {
      whatIsThis:
        'Shows the 2-letter postal state abbreviation followed by the payer’s state tax identification number.',
      whyIsItHere:
        'Identifies which state revenue department received Copy 1 and any Box 5 state withholding.',
      whatDoesItMean:
        'Many states participate in the IRS Combined Federal/State Filing (CF/SF) Program, automatically sharing Form 1099-NEC filings with state tax agencies.',
      whyShouldICare:
        'If a state with an income tax appears here (even with $0 in Box 5), verify whether you owe a nonresident state return for work performed there.',
      whereDoesItGo: 'Identifies the state jurisdiction on your state income tax return.',
    },
    relatedFieldIds: ['1099-box-5', '1099-box-7', '1099-payer-tin'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Combined Federal/State Filing Program & State Boxes',
        url: IRS_1099_INST,
      },
    ],
  },

  '1099-box-7': {
    id: '1099-box-7',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 7',
    displayLabel: 'State income',
    printedLabel: '7 State income',
    fieldType: 'currency',
    sampleValue: null,
    sectionId: 'state',
    layoutSlot: 'box-7',
    explanation: {
      whatIsThis:
        'Total nonemployee compensation attributable to the state listed in Box 6.',
      whyIsItHere:
        'Allows state tax authorities to compare reported contractor receipts against state Schedule C or nonresident filings.',
      whatDoesItMean:
        'Usually matches Box 1a (unless the state has no personal income tax, like Texas/Florida, or you worked across multiple states).',
      whyShouldICare:
        'Do NOT double-count Box 7 on top of Box 1a—it is a state breakdown of the same money shown in Box 1a.',
      whereDoesItGo: 'State income tax return starting gross receipts.',
    },
    relatedFieldIds: ['1099-box-1a', '1099-box-5', '1099-box-6'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Form 1099-NEC State Boxes 5–7',
        url: IRS_1099_INST,
      },
    ],
  },

  // REVERSE SIDE: INSTRUCTIONS FOR RECIPIENT (COPY B)
  '1099-inst-recipient': {
    id: '1099-inst-recipient',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Recipient Rule',
    displayLabel: 'General Notice & Filing Duty',
    printedLabel: 'Instructions for Recipient — General Notice',
    fieldType: 'text',
    sampleValue: 'Keep Copy B; report all income even under $2,100',
    sectionId: 'instructions-back',
    layoutSlot: 'inst-recipient',
    explanation: {
      whatIsThis:
        'Explains why you received Form 1099-NEC instead of a W-2, and clarifies your reporting obligation if you worked as an independent contractor or small business.',
      whyIsItHere:
        'Printed on the reverse of Copy B so recipients understand they do not automatically owe taxes on gross pay if they had valid business expenses—or what to do if they believe they were misclassified.',
      whyShouldICare:
        'If a client treated you as a contractor when you were really an employee, filing Form SS-8 and Form 8919 lets you pay only your 7.65% employee FICA share instead of all 15.3% self-employment tax.',
      whereDoesItGo: 'Schedule C (Form 1040) for genuine contractors; Form 8919 + Form 1040 Line 1g if misclassified.',
    },
    relatedFieldIds: ['1099-header-form', '1099-box-1a'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Instructions for Recipient — Copy B of Form 1099-NEC',
        url: IRS_1099_INST,
      },
    ],
  },

  '1099-inst-box1': {
    id: '1099-inst-box1',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Boxes 1a–1d',
    displayLabel: 'Reporting Boxes 1a–1d & $2,100 Threshold',
    printedLabel: 'Instructions for Boxes 1a, 1b, 1c, and 1d',
    fieldType: 'text',
    sampleValue: '2027 IRS threshold: $2,100 (Rev. Proc. 2026-35)',
    sectionId: 'instructions-back',
    layoutSlot: 'inst-box1',
    explanation: {
      whatIsThis:
        'Official Copy B guidance detailing how to report Box 1a gross contractor income and how OBBBA Boxes 1b (tips) and 1d (overtime) prevent double taxation.',
      whyIsItHere:
        'Clarifies the jump from the legacy $600 rule to OBBBA’s $2,000 baseline (2026) and Rev. Proc. 2026-35’s $2,100 threshold (2027)—and warns that boxes 1b & 1d are subsets inside 1a, NOT additional income.',
      whyShouldICare:
        'Adding Box 1b or Box 1d to Box 1a would accidentally double-count that income and overpay tax.',
      whereDoesItGo: 'Box 1a -> Schedule C Line 1; Box 1b/1d -> Schedule 1-A deductions.',
    },
    relatedFieldIds: ['1099-box-1a', '1099-box-1b', '1099-box-1d'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Rev. Proc. 2026-35 & Form 1099-NEC Recipient Instructions',
        url: IRS_1099_ABOUT,
      },
    ],
  },

  '1099-inst-se-tax': {
    id: '1099-inst-se-tax',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Schedule SE',
    displayLabel: 'Self-Employment Tax (15.3%) & Quarterly 1040-ES',
    printedLabel: 'Self-Employment Tax & Estimated Tax Payments',
    fieldType: 'text',
    sampleValue: '15.3% on 92.35% net Schedule C earnings',
    sectionId: 'instructions-back',
    layoutSlot: 'inst-se-tax',
    explanation: {
      whatIsThis:
        'Explains why independent contractors pay both the employer and employee portions of Social Security (12.4%) and Medicare (2.9%) = 15.3% via Schedule SE whenever net earnings are $400 or more.',
      whyIsItHere:
        'Unlike a W-2 employer paying half of FICA behind the scenes, self-employed taxpayers calculate both halves on 92.35% of Schedule C net profit—and deduct 50% of SE tax on Form 1040 Schedule 1.',
      whyShouldICare:
        'Because payers do not withhold taxes on Form 1099-NEC, you usually need to pay quarterly estimated taxes (Form 1040-ES: April 15, June 15, September 15, January 15) if you expect to owe $1,000 or more.',
      whereDoesItGo: 'Schedule SE -> Form 1040 Schedule 2 (tax) and Schedule 1 (50% deduction).',
    },
    relatedFieldIds: ['1099-box-1a', '1099-inst-qbi'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Self-Employed Individuals Tax Center',
        url: IRS_SE_TAX,
      },
    ],
  },

  '1099-inst-backup': {
    id: '1099-inst-backup',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box 4 & W-9',
    displayLabel: 'Backup Withholding (24%) & Form W-9 Verification',
    printedLabel: 'Box 4 Backup Withholding & Name/TIN Matching',
    fieldType: 'text',
    sampleValue: '24% withheld if W-9 missing/mismatched',
    sectionId: 'instructions-back',
    layoutSlot: 'inst-backup',
    explanation: {
      whatIsThis:
        'Explains when payers deduct a mandatory 24% from invoices and how to claim that money back on Form 1040.',
      whyIsItHere:
        'Contractors often panic when 24% disappears from a payout. Copy B explains it is simply a prepayment credited on Form 1040 Line 25b.',
      whyShouldICare:
        'Check your Form W-9 TIN and legal name carefully—missing or mismatched TINs trigger backup withholding regardless of invoice size.',
      whereDoesItGo: 'Form 1040 Line 25b.',
    },
    relatedFieldIds: ['1099-box-4', '1099-recipient-tin'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'IRS Backup Withholding Rules',
        url: 'https://www.irs.gov/businesses/small-businesses-self-employed/backup-withholding',
      },
    ],
  },

  '1099-inst-qbi': {
    id: '1099-inst-qbi',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Sec. 199A QBI',
    displayLabel: '20% Qualified Business Income Deduction & 1099-K Distinction',
    printedLabel: 'Section 199A QBI Deduction & Card Payments (1099-K)',
    fieldType: 'text',
    sampleValue: 'Up to 20% QBI deduction on Schedule C net profit',
    sectionId: 'instructions-back',
    layoutSlot: 'inst-qbi',
    explanation: {
      whatIsThis:
        'Most solo freelancers and Schedule C contractors qualify to deduct up to 20% of their qualified business income (less half of SE tax and retirement contributions) on Form 8995 / 8995-A under Section 199A, made permanent by OBBBA.',
      whyIsItHere:
        'Also clarifies that client payments made by credit card, debit card, or payment apps go on Form 1099-K—payers must exclude card payments from 1099-NEC so you are not taxed twice.',
      whyShouldICare:
        'Always verify a client did not put Stripe/PayPal payments onto your 1099-NEC Box 1a if a payment processor is also issuing a 1099-K.',
      whereDoesItGo: 'Form 8995 -> Form 1040 Line 13.',
    },
    relatedFieldIds: ['1099-box-1a', '1099-inst-se-tax'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Qualified Business Income Deduction (Sec. 199A)',
        url: 'https://www.irs.gov/newsroom/qualified-business-income-deduction',
      },
    ],
  },
};
