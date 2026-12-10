import type {DocumentFieldDefinition} from '../../engine/types';

const DOC_ID = 'us-irs-w2-2025';
const YEAR = 2025;
const VERSION = 'Copy B (Rev. 2025)';

const IRS_W2_URL = 'https://www.irs.gov/forms-pubs/about-form-w-2';
const IRS_INST_URL = 'https://www.irs.gov/instructions/iw2w3';

export const W2_IDENTITY_AND_META_FIELDS: Record<string, DocumentFieldDefinition> = {
  'w2-omb': {
    id: 'w2-omb',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'OMB',
    displayLabel: 'OMB No. 1545-0029',
    printedLabel: 'OMB No. 1545-0029',
    fieldType: 'header',
    sampleValue: '1545-0029',
    sectionId: 'meta',
    layoutSlot: 'omb',
    explanation: {
      whatIsThis:
        'An Office of Management and Budget (OMB) control number that proves Form W-2 is an officially authorized U.S. government information collection.',
      whyIsItHere:
        'Under the federal Paperwork Reduction Act, federal agencies cannot require the public or businesses to complete a standardized form without displaying a valid OMB control number.',
      whatDoesItMean:
        '1545-0029 is the permanent OMB number assigned specifically to the IRS Form W-2 and W-3 wage reporting series.',
      whyShouldICare:
        'You do not type this number onto your tax return, but seeing a valid OMB number confirms you are looking at an authentic federal form format rather than an informal company pay summary.',
      whereDoesItGo:
        'Stays on the form for federal compliance; never entered on Form 1040.',
    },
    relatedFieldIds: ['w2-header-form', 'w2-header-agency'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'General Instructions for Forms W-2 and W-3 (2025) — Paperwork Reduction Act Notice',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-safe-fast': {
    id: 'w2-safe-fast',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'e-file',
    displayLabel: 'IRS e-file Notice',
    printedLabel: 'Safe, accurate, FAST! Use IRS e-file',
    fieldType: 'instruction',
    sampleValue: 'Use IRS e-file',
    sectionId: 'meta',
    layoutSlot: 'safe-fast',
    explanation: {
      whatIsThis:
        'A printed IRS notice encouraging taxpayers to submit their federal return electronically rather than mailing paper forms.',
      whyIsItHere:
        'Copy B was originally designed to be stapled to a paper Form 1040. As electronic filing became standard, the IRS added this reminder directly onto employee copies.',
      whatDoesItMean:
        'If you file electronically (e-file), you enter or import the numbers from this W-2 into your tax software instead of physically mailing Copy B.',
      whyShouldICare:
        'If you e-file, you still keep Copy B and Copy C for your records—you do not mail Copy B anywhere. You only attach Copy B if you mail a paper return.',
      whereDoesItGo:
        'Applies to how you submit Form 1040 (electronic vs. paper mail).',
    },
    relatedFieldIds: ['w2-copy-b', 'w2-notice-file'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Form W-2 Copy B (2025)',
        url: IRS_W2_URL,
      },
    ],
  },

  'w2-header-form': {
    id: 'w2-header-form',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'W-2',
    displayLabel: 'Form W-2 · 2025 Tax Year',
    printedLabel: 'Form W-2 Wage and Tax Statement — 2025',
    fieldType: 'header',
    sampleValue: '2025',
    sectionId: 'meta',
    layoutSlot: 'header-form',
    explanation: {
      whatIsThis:
        'The official title and tax year of the document: IRS Form W-2, Wage and Tax Statement, for calendar year 2025.',
      whyIsItHere:
        'Identifies both the exact legal form type and the calendar year in which the wages were actually paid (not necessarily when the work was performed).',
      whatDoesItMean:
        'The large "2025" means these wages were paid between January 1, 2025 and December 31, 2025. Employers must furnish this form to you by January 31, 2026.',
      whyShouldICare:
        'Always verify the year in large bold print before filing! Using a prior year’s W-2 by mistake—or missing a W-2 from a job you left early in 2025—triggers IRS mismatch notices.',
      whereDoesItGo:
        'Reported on your 2025 Form 1040 federal income tax return (typically filed by April 15, 2026).',
      circumstancesNote:
        'If you worked multiple jobs in 2025, you should receive a separate Form W-2 from each employer.',
    },
    relatedFieldIds: ['w2-copy-b', 'w2-header-agency', 'w2-box-1'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'About Form W-2, Wage and Tax Statement',
        url: IRS_W2_URL,
      },
    ],
  },

  'w2-header-agency': {
    id: 'w2-header-agency',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Treasury / IRS',
    displayLabel: 'Issuing Authority',
    printedLabel: 'Department of the Treasury—Internal Revenue Service',
    fieldType: 'header',
    sampleValue: 'IRS',
    sectionId: 'meta',
    layoutSlot: 'header-agency',
    explanation: {
      whatIsThis:
        'Identifies the U.S. federal agency that governs the form’s layout, rules, and legal definitions.',
      whyIsItHere:
        'Although your employer (or their payroll provider) fills in the numbers and sends this form to you, the form itself is standardized by the Internal Revenue Service, a bureau of the U.S. Department of the Treasury.',
      whyShouldICare:
        'Because the IRS sets uniform definitions for every box, Box 1 or Box 12 Code D means the exact same thing regardless of whether you work for a corner cafe or a Fortune 500 company.',
      whereDoesItGo:
        'Your employer transmits wage data first to the Social Security Administration (SSA), which then shares it with the IRS.',
    },
    relatedFieldIds: ['w2-header-form', 'w2-irs-furnish-note', 'w2-omb'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'General Instructions for Forms W-2 and W-3 (2025)',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-copy-b': {
    id: 'w2-copy-b',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Copy B',
    displayLabel: 'Copy Designation (Copy B)',
    printedLabel: "Copy B—To Be Filed With Employee's FEDERAL Tax Return.",
    fieldType: 'copy_notice',
    sampleValue: 'Copy B (Federal Employee Filing Copy)',
    sectionId: 'meta',
    layoutSlot: 'copy-b',
    interactionMode: 'copy_guide',
    explanation: {
      whatIsThis:
        'The copy designation telling you who this specific sheet belongs to and which tax filing it supports.',
      whyIsItHere:
        'A single W-2 filing actually consists of six official copies (Copies A, 1, B, C, 2, and D) routed to the SSA, state agencies, your employer, and you.',
      whatDoesItMean:
        'Copy B is your copy designated for your federal income tax return. You keep Copy C for your personal files and use Copy 2 for state/local returns.',
      whyShouldICare:
        'People often worry when they receive three identical-looking copies together (B, C, and 2). They are not three separate jobs or triple income—they are the same W-2 printed for federal filing, personal records, and state filing.',
      whereDoesItGo:
        'Attach Copy B only if mailing a paper Form 1040; if e-filing, keep Copy B in your tax folder.',
    },
    relatedFieldIds: ['w2-safe-fast', 'w2-irs-furnish-note', 'w2-header-form'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2025 Form W-2 — Copy Designations',
        url: IRS_W2_URL,
      },
    ],
  },

  'w2-irs-furnish-note': {
    id: 'w2-irs-furnish-note',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Notice',
    displayLabel: 'IRS Furnishing Statement',
    printedLabel: 'This information is being furnished to the Internal Revenue Service.',
    fieldType: 'instruction',
    sampleValue: 'Furnished to IRS',
    sectionId: 'meta',
    layoutSlot: 'furnish-note',
    explanation: {
      whatIsThis:
        'A mandatory legal notice informing you that the exact numbers printed here are also reported directly to the federal government.',
      whyIsItHere:
        'Federal tax compliance relies on third-party information matching: your employer reports your wages and withholding to the SSA/IRS independently of your tax return.',
      whyShouldICare:
        'Because the IRS already receives a matching copy, leaving a W-2 off your tax return—or typing a different Box 1 or Box 2 figure—is immediately flagged by automated IRS matching systems (resulting in a CP2000 notice).',
      whereDoesItGo:
        'Cross-checked by the IRS against your filed Form 1040.',
    },
    relatedFieldIds: ['w2-copy-b', 'w2-box-a', 'w2-box-1', 'w2-box-2'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Topic No. 752 — Filing Forms W-2 and W-3',
        url: 'https://www.irs.gov/taxtopics/tc752',
      },
    ],
  },

  'w2-box-a': {
    id: 'w2-box-a',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box a',
    displayLabel: "Employee's Social Security Number",
    printedLabel: "a Employee's social security number",
    fieldType: 'identifier',
    sampleValue: 'XXX-XX-4821',
    sectionId: 'identity',
    layoutSlot: 'box-a',
    explanation: {
      whatIsThis:
        'Your 9-digit U.S. Social Security Number (SSN), which serves as your primary federal taxpayer and Social Security earnings account identifier.',
      whyIsItHere:
        'It links every dollar of wages and taxes withheld on this W-2 to your personal IRS tax account and your lifetime Social Security earnings record.',
      whatDoesItMean:
        'Notice the first five digits are masked as "XXX-XX-4821". Since 2020, IRS rules permit employers to truncate your SSN on employee copies (Copies B, C, and 2) to protect against mail or identity theft—while still sending your complete 9-digit SSN on Copy A to the SSA.',
      whyShouldICare:
        'Check the visible last four digits carefully! If your SSN is wrong on your W-2, your Social Security retirement credits and tax withholding will not match your return.',
      whereDoesItGo:
        'Matches the SSN at the top of your Form 1040 and credits your Social Security Administration (SSA) work history.',
      circumstancesNote:
        'If your SSN is incorrect, ask your employer to issue Form W-2c (Corrected Wage and Tax Statement) and verify your card with the SSA.',
    },
    relatedFieldIds: ['w2-box-e-first', 'w2-box-e-last', 'w2-box-3', 'w2-notice-ssn', 'w2-notice-corrections'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2025 Instructions for Forms W-2 and W-3 — Box a & Truncating SSNs',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-b': {
    id: 'w2-box-b',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box b',
    displayLabel: 'Employer Identification Number (EIN)',
    printedLabel: 'b Employer identification number (EIN)',
    fieldType: 'identifier',
    sampleValue: '47-2819405',
    sectionId: 'identity',
    layoutSlot: 'box-b',
    explanation: {
      whatIsThis:
        'A 9-digit federal tax ID number (formatted XX-XXXXXXX) issued by the IRS to businesses and organizations—essentially a Social Security number for an employer.',
      whyIsItHere:
        'Company names can look similar or change; the EIN uniquely identifies the exact legal entity that paid your wages and deposited your withheld payroll taxes.',
      whatDoesItMean:
        '47-2819405 identifies Harborline Design Systems Inc. as the federal payer responsible for this W-2.',
      whyShouldICare:
        'When you file electronically, tax software uses this EIN to match and import your W-2 accurately. A wrong EIN can cause an e-file rejection or delay a refund.',
      whereDoesItGo:
        'Entered directly into tax software when transcribing your W-2 for Form 1040, and verified against Copy A.',
      circumstancesNote:
        'If your employer uses a Professional Employer Organization (PEO) or payroll agent, the EIN in Box b may belong to the statutory payroll entity rather than the brand name you recognize.',
    },
    relatedFieldIds: ['w2-box-c', 'w2-box-15-id', 'w2-box-d'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: 'Employer ID Numbers (EINs) & Box b Instructions',
        url: 'https://www.irs.gov/businesses/small-businesses-self-employed/employer-id-numbers',
      },
    ],
  },

  'w2-box-c': {
    id: 'w2-box-c',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box c',
    displayLabel: "Employer's Name, Address, and ZIP Code",
    printedLabel: "c Employer's name, address, and ZIP code",
    fieldType: 'party_info',
    sampleValue: 'HARBORLINE DESIGN SYSTEMS INC.\n245 HUDSON STREET, FLOOR 6\nNEW YORK, NY 10013',
    sectionId: 'identity',
    layoutSlot: 'box-c',
    explanation: {
      whatIsThis:
        'The official legal business name and mailing address of the employer issuing this W-2.',
      whyIsItHere:
        'Provides a verifiable business contact if you, the IRS, or a state tax agency need to follow up regarding wage reporting or request a correction.',
      whatDoesItMean:
        'This tells you the legal corporate headquarters (Harborline Design Systems Inc. in New York, NY) that runs payroll—even if you worked remotely from another location or under a DBA ("doing business as") brand.',
      whyShouldICare:
        'Helps you verify who sent the form (especially if you had multiple jobs or your company was acquired) and gives you the exact address to contact if you need a Form W-2c correction.',
      whereDoesItGo:
        'Entered alongside Box b in tax software when reporting W-2 wages on Form 1040.',
    },
    relatedFieldIds: ['w2-box-b', 'w2-box-d', 'w2-box-15-state'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2025 Instructions for Forms W-2 and W-3 — Box c',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-d': {
    id: 'w2-box-d',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box d',
    displayLabel: 'Control Number',
    printedLabel: 'd Control number',
    fieldType: 'identifier',
    sampleValue: 'HDS-2025-0842',
    sectionId: 'identity',
    layoutSlot: 'box-d',
    explanation: {
      whatIsThis:
        'An optional internal tracking code assigned by your employer’s payroll software to identify your specific W-2 record.',
      whyIsItHere:
        'Large payroll processors (such as ADP, Gusto, Workday, or Rippling) use control numbers to locate individual W-2 forms in their databases and support automated W-2 import into tax software.',
      whatDoesItMean:
        'HDS-2025-0842 is Harborline’s internal batch/record ID. On some W-2s, Box d is intentionally blank—that is completely normal.',
      whyShouldICare:
        'It has zero impact on how much tax you owe. However, some tax software asks for Box d (if present) to verify automated W-2 downloads.',
      whereDoesItGo:
        'Used only by payroll providers or optional tax-software import verification; does not affect Form 1040 tax calculations.',
    },
    relatedFieldIds: ['w2-box-b', 'w2-box-c'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2025 Instructions for Forms W-2 and W-3 — Box d',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-e-first': {
    id: 'w2-box-e-first',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box e',
    displayLabel: "Employee's First Name and Initial",
    printedLabel: "e Employee's first name and initial",
    fieldType: 'party_info',
    sampleValue: 'MAYA L.',
    sectionId: 'identity',
    layoutSlot: 'box-e-first',
    explanation: {
      whatIsThis:
        'Your legal first name and middle initial as recorded by your employer’s payroll system.',
      whyIsItHere:
        'The IRS and Social Security Administration match both your SSN (Box a) AND your name (Box e) against official Social Security records.',
      whatDoesItMean:
        'Shows "MAYA L." — matching Maya’s Social Security card.',
      whyShouldICare:
        'If your W-2 uses a nickname instead of your legal first name, or hasn’t been updated after a name change, it can cause mismatches with your SSA earnings record or tax return.',
      whereDoesItGo:
        'Must match the taxpayer name on Form 1040 and your Social Security card.',
      circumstancesNote:
        'Minor middle-initial omissions rarely block filing, but a mismatched last name or first name should be fixed via Form W-2c.',
    },
    relatedFieldIds: ['w2-box-e-last', 'w2-box-e-suff', 'w2-box-a', 'w2-notice-corrections'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2025 Instructions for Forms W-2 and W-3 — Box e',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-e-last': {
    id: 'w2-box-e-last',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box e',
    displayLabel: "Employee's Last Name",
    printedLabel: 'Last name',
    fieldType: 'party_info',
    sampleValue: 'CHEN',
    sectionId: 'identity',
    layoutSlot: 'box-e-last',
    explanation: {
      whatIsThis:
        'Your legal surname (last name) separated into its own field for IRS and SSA automated name-control matching.',
      whyIsItHere:
        'The IRS uses the first four letters of your last name alongside your SSN as a "name control" check when processing returns and W-2 filings.',
      whatDoesItMean:
        'Shows "CHEN", matching Maya’s official Social Security record.',
      whyShouldICare:
        'If you changed your last name (for example after marriage or divorce) and updated it with the SSA, make sure your employer also updates payroll—otherwise your W-2 and tax return could disagree.',
      whereDoesItGo:
        'Checked against your Social Security card and Form 1040 taxpayer header.',
    },
    relatedFieldIds: ['w2-box-e-first', 'w2-box-e-suff', 'w2-box-a', 'w2-notice-corrections'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2025 Instructions for Forms W-2 and W-3 — Box e',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-e-suff': {
    id: 'w2-box-e-suff',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box e',
    displayLabel: 'Name Suffix',
    printedLabel: 'Suff.',
    fieldType: 'party_info',
    sampleValue: null,
    isBlankOnSample: true,
    sectionId: 'identity',
    layoutSlot: 'box-e-suff',
    explanation: {
      whatIsThis:
        'The suffix field for generational or legal name suffixes such as Jr., Sr., II, or III.',
      whyIsItHere:
        'Separating the suffix prevents the IRS computer system from mistaking "Jr." for your last name during automated name-control verification.',
      whatDoesItMean:
        'Blank here because Maya Chen does not have a name suffix.',
      whyShouldICare:
        'If you do share a name with a parent or child (e.g., Jr./Sr.), keeping the suffix cleanly separated helps prevent identity and earnings mix-ups.',
      whereDoesItGo:
        'Matched against Social Security Administration records alongside your last name.',
    },
    relatedFieldIds: ['w2-box-e-first', 'w2-box-e-last', 'w2-box-a'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2025 Instructions for Forms W-2 and W-3 — Box e',
        url: IRS_INST_URL,
      },
    ],
  },

  'w2-box-f': {
    id: 'w2-box-f',
    documentId: DOC_ID,
    taxYear: YEAR,
    version: VERSION,
    code: 'Box f',
    displayLabel: "Employee's Address and ZIP Code",
    printedLabel: "f Employee's address and ZIP code",
    fieldType: 'party_info',
    sampleValue: '318 PACIFIC STREET, APT 3B\nBROOKLYN, NY 11201',
    sectionId: 'identity',
    layoutSlot: 'box-f',
    explanation: {
      whatIsThis:
        'The residential mailing address your employer had on file for you when generating this W-2.',
      whyIsItHere:
        'Used for mailing paper W-2 forms and establishing your home jurisdiction in payroll records.',
      whatDoesItMean:
        'Shows Maya’s Brooklyn, NY residence—which aligns with why New York State (NY) and New York City (NYC) local taxes appear in Boxes 15–20.',
      whyShouldICare:
        'If you moved during 2025 and your W-2 shows an old address, you do NOT usually need a new W-2 just to fix the address on your federal tax return—simply put your current address on Form 1040 (though you should update HR for future mailings).',
      whereDoesItGo:
        'Used by your employer to deliver the form; your current mailing address goes on Form 1040.',
      circumstancesNote:
        'If a wrong address reflects an incorrect state or city tax withholding (e.g., you moved out of NYC), check Boxes 15–20 carefully.',
    },
    relatedFieldIds: ['w2-box-15-state', 'w2-box-20', 'w2-notice-corrections'],
    sources: [
      {
        authority: 'Internal Revenue Service (IRS)',
        title: '2025 Instructions for Form W-2 — Notice to Employee (Corrections)',
        url: IRS_W2_URL,
      },
    ],
  },
};
