export type DocumentCategory = 'tax' | 'payroll' | 'employment' | 'benefits';

export type FieldType =
  | 'header'
  | 'identifier'
  | 'party_info'
  | 'currency'
  | 'code_amount'
  | 'checkbox'
  | 'text'
  | 'jurisdiction'
  | 'instruction'
  | 'copy_notice'
  | 'blank_reserved';

export type RelationshipKind =
  | 'withheld_from'
  | 'reduces'
  | 'determines'
  | 'matches'
  | 'informs'
  | 'part_of'
  | 'paired_with';

export interface OfficialSourceReference {
  title: string;
  section?: string;
  url: string;
  authority: string;
}

export interface FieldExplanation {
  whatIsThis: string;
  whyIsItHere: string;
  whatDoesItMean?: string;
  whyShouldICare: string;
  whereDoesItGo: string;
  circumstancesNote?: string;
}

export interface FieldRelationship {
  fromId: string;
  toId: string;
  kind: RelationshipKind;
  label: string;
  description: string;
}

export interface DocumentFieldDefinition {
  id: string;
  documentId: string;
  taxYear: number;
  version: string;
  code?: string;
  displayLabel: string;
  printedLabel: string;
  fieldType: FieldType;
  sampleValue: string | boolean | null;
  secondaryValue?: string | null;
  sectionId: string;
  layoutSlot: string;
  isBlankOnSample?: boolean;
  explanation: FieldExplanation;
  relatedFieldIds: string[];
  sources: OfficialSourceReference[];
  interactionMode?: 'standard' | 'box12_lookup' | 'copy_guide' | 'state_local_guide';
}

export interface DocumentSectionDefinition {
  id: string;
  title: string;
  subtitle: string;
  side: 'front' | 'back';
  fieldIds: string[];
}

export interface SampleScenarioSummary {
  taxpayerName: string;
  employerName: string;
  location: string;
  grossSalaryNote: string;
  filingContext: string;
}

export interface WageBridgeStep {
  id: string;
  label: string;
  amount: string;
  delta?: string;
  fieldId?: string;
  note: string;
}

export interface DocumentDefinition {
  id: string;
  countryCode: string;
  countryName: string;
  category: DocumentCategory;
  shortCode: string;
  title: string;
  taxYear: number;
  version: string;
  issuingAuthority: string;
  officialUrl: string;
  educationalDisclaimer: string;
  sampleScenario: SampleScenarioSummary;
  wageBridgeSteps?: WageBridgeStep[];
  sections: DocumentSectionDefinition[];
  fields: Record<string, DocumentFieldDefinition>;
  relationships: FieldRelationship[];
  guidedTourOrder: string[];
}

export interface PlannedDocumentEntry {
  id: string;
  countryCode: string;
  countryName: string;
  category: DocumentCategory;
  shortCode: string;
  title: string;
  status: 'active' | 'planned';
  summary: string;
}
