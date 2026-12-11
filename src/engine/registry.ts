import type {DocumentDefinition, PlannedDocumentEntry} from './types';

export const DOCUMENT_CATALOG: PlannedDocumentEntry[] = [
  {
    id: 'us-irs-w2-2027',
    countryCode: 'US',
    countryName: 'United States',
    category: 'tax',
    shortCode: 'Form W-2',
    title: 'Wage and Tax Statement (Copy B · 2027)',
    status: 'active',
    summary:
      'Annual statement issued by employers reporting 2027 wages, tips, pre-tax & OBBBA benefit codes, and federal, state, and local taxes withheld.',
  },
  {
    id: 'us-irs-1099-nec-2027',
    countryCode: 'US',
    countryName: 'United States',
    category: 'tax',
    shortCode: 'Form 1099-NEC',
    title: 'Nonemployee Compensation (Copy B · 2027)',
    status: 'active',
    summary:
      'Independent contractor & freelance compensation ($2,100+ 2027 threshold), OBBBA Boxes 1a–1d, 24% backup withholding, and Schedule SE / QBI calculator.',
  },
  {
    id: 'us-irs-w4',
    countryCode: 'US',
    countryName: 'United States',
    category: 'payroll',
    shortCode: 'Form W-4',
    title: "Employee's Withholding Certificate",
    status: 'planned',
    summary: 'Payroll instruction form determining federal income tax withholding.',
  },
  {
    id: 'in-form-16',
    countryCode: 'IN',
    countryName: 'India',
    category: 'tax',
    shortCode: 'Form 16',
    title: 'Certificate of Deduction of Tax at Source (Salary)',
    status: 'planned',
    summary: 'Part A & Part B TDS certificate issued under Section 203 of the Income-tax Act.',
  },
  {
    id: 'in-ais',
    countryCode: 'IN',
    countryName: 'India',
    category: 'tax',
    shortCode: 'AIS / Form 26AS',
    title: 'Annual Information Statement',
    status: 'planned',
    summary: 'Comprehensive taxpayer financial and tax-credit statement.',
  },
  {
    id: 'uk-p60',
    countryCode: 'GB',
    countryName: 'United Kingdom',
    category: 'tax',
    shortCode: 'P60',
    title: 'End of Year Certificate',
    status: 'planned',
    summary: 'Annual summary of pay, Income Tax, and National Insurance contributions.',
  },
  {
    id: 'ca-t4',
    countryCode: 'CA',
    countryName: 'Canada',
    category: 'tax',
    shortCode: 'T4',
    title: 'Statement of Remuneration Paid',
    status: 'planned',
    summary: 'Employment income, CPP/QPP, EI premiums, and income tax deducted.',
  },
  {
    id: 'au-income-statement',
    countryCode: 'AU',
    countryName: 'Australia',
    category: 'tax',
    shortCode: 'STP Income Statement',
    title: 'Single Touch Payroll Income Statement',
    status: 'planned',
    summary: 'Year-to-date salary, PAYG withholding, and super contributions.',
  },
  {
    id: 'de-lohnsteuer',
    countryCode: 'DE',
    countryName: 'Germany',
    category: 'tax',
    shortCode: 'Lohnsteuerbescheinigung',
    title: 'Ausdruck der elektronischen Lohnsteuerbescheinigung',
    status: 'planned',
    summary: 'Annual German wage tax and social security contribution statement.',
  },
  {
    id: 'nl-jaaropgaaf',
    countryCode: 'NL',
    countryName: 'Netherlands',
    category: 'payroll',
    shortCode: 'Jaaropgaaf',
    title: 'Annual Wage and Tax Overview',
    status: 'planned',
    summary: 'Dutch annual summary of taxable wage, payroll tax, and labor tax credit.',
  },
  {
    id: 'sg-ir8a',
    countryCode: 'SG',
    countryName: 'Singapore',
    category: 'tax',
    shortCode: 'Form IR8A',
    title: 'Return of Employee’s Remuneration',
    status: 'planned',
    summary: 'Annual employment remuneration and CPF contribution statement for IRAS.',
  },
];

const registeredDocuments = new Map<string, DocumentDefinition>();

export function registerDocument(doc: DocumentDefinition): void {
  registeredDocuments.set(doc.id, doc);
}

export function getDocumentById(id: string): DocumentDefinition | undefined {
  return registeredDocuments.get(id);
}

export function getAllRegisteredDocuments(): DocumentDefinition[] {
  return Array.from(registeredDocuments.values());
}
