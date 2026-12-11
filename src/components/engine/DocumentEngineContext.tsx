import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  apply1099DependencyUpdate,
  BLANK_1099_VALUES,
  compute1099LiveAnalysis,
  SAMPLE_1099_VALUES,
  type Form1099EditableValues,
  type Form1099LiveAnalysis,
} from '../../documents/us-1099-nec-2027/form1099LiveState';
import {
  applyW2DependencyUpdate,
  BLANK_W2_VALUES,
  computeW2LiveAnalysis,
  SAMPLE_W2_VALUES,
  type W2EditableValues,
  type W2LiveAnalysis,
} from '../../documents/us-w2-2025/w2LiveState';
import type {DocumentDefinition, DocumentFieldDefinition, FieldRelationship} from '../../engine/types';

export type SpotlightSectionId =
  | 'all'
  | 'identity'
  | 'wages-taxes'
  | 'benefits-adjustments'
  | 'state-local'
  | 'compensation'
  | 'taxes'
  | 'state';

export type W2InteractionMode = 'explore' | 'edit';

const W2_STORAGE_KEY = 'bottomline_w2_2027_v1';
const FORM_1099_STORAGE_KEY = 'bottomline_1099nec_2027_v1';

interface DocumentEngineContextValue {
  document: DocumentDefinition;
  selectedFieldId: string | null;
  hoveredFieldId: string | null;
  showRelationships: boolean;
  activeSide: 'front' | 'back';
  activeSpotlight: SpotlightSectionId;
  interactionMode: W2InteractionMode;
  autoCalcEnabled: boolean;
  isUsingSample: boolean;
  w2Values: W2EditableValues;
  liveAnalysis: W2LiveAnalysis;
  form1099Values: Form1099EditableValues;
  form1099Analysis: Form1099LiveAnalysis;
  recentlyUpdatedIds: Set<string>;
  overrideCount: number;
  form1099OverrideCount: number;
  isGuidedTour: boolean;
  selectField: (fieldId: string | null) => void;
  setHoveredField: (fieldId: string | null) => void;
  setShowRelationships: (show: boolean) => void;
  setActiveSide: (side: 'front' | 'back') => void;
  setActiveSpotlight: (section: SpotlightSectionId) => void;
  setInteractionMode: (mode: W2InteractionMode) => void;
  setAutoCalcEnabled: (enabled: boolean) => void;
  updateW2Field: (
    changedKey: string,
    updater: (prev: W2EditableValues) => W2EditableValues,
    markManualOverride?: string
  ) => void;
  clearManualOverrides: () => void;
  loadSampleW2: () => void;
  clearBlankW2: () => void;
  update1099Field: (
    changedKey: string,
    updater: (prev: Form1099EditableValues) => Form1099EditableValues,
    markManualOverride?: string
  ) => void;
  clear1099ManualOverrides: () => void;
  loadSample1099: () => void;
  clearBlank1099: () => void;
  startGuidedTour: () => void;
  stopGuidedTour: () => void;
  stepGuidedTour: (direction: 'next' | 'prev') => void;
  registerFieldElement: (fieldId: string, element: HTMLElement | null) => void;
  getFieldElement: (fieldId: string) => HTMLElement | null;
  getField: (fieldId: string) => DocumentFieldDefinition | undefined;
  isRelatedToSelected: (fieldId: string) => boolean;
  getRelationshipLabelFor: (fieldId: string) => string | null;
  getRelationshipsForField: (fieldId: string) => FieldRelationship[];
  exploredFieldIds: Set<string>;
}

const DocumentEngineContext = createContext<DocumentEngineContextValue | null>(null);

function loadInitialW2Values(): W2EditableValues {
  try {
    const raw = localStorage.getItem(W2_STORAGE_KEY);
    if (!raw) return SAMPLE_W2_VALUES;
    const parsed = JSON.parse(raw) as Partial<W2EditableValues>;
    return {
      ...SAMPLE_W2_VALUES,
      ...parsed,
      box12a: {...SAMPLE_W2_VALUES.box12a, ...(parsed.box12a ?? {})},
      box12b: {...SAMPLE_W2_VALUES.box12b, ...(parsed.box12b ?? {})},
      box12c: {...SAMPLE_W2_VALUES.box12c, ...(parsed.box12c ?? {})},
      box12d: {...SAMPLE_W2_VALUES.box12d, ...(parsed.box12d ?? {})},
      box14: Array.isArray(parsed.box14) ? parsed.box14 : SAMPLE_W2_VALUES.box14,
      stateRow1: {...SAMPLE_W2_VALUES.stateRow1, ...(parsed.stateRow1 ?? {})},
      stateRow2: {...SAMPLE_W2_VALUES.stateRow2, ...(parsed.stateRow2 ?? {})},
    };
  } catch {
    return SAMPLE_W2_VALUES;
  }
}

function loadInitial1099Values(): Form1099EditableValues {
  try {
    const raw = localStorage.getItem(FORM_1099_STORAGE_KEY);
    if (!raw) return SAMPLE_1099_VALUES;
    const parsed = JSON.parse(raw) as Partial<Form1099EditableValues>;
    return {
      ...SAMPLE_1099_VALUES,
      ...parsed,
      stateRow1: {...SAMPLE_1099_VALUES.stateRow1, ...(parsed.stateRow1 ?? {})},
      stateRow2: {...SAMPLE_1099_VALUES.stateRow2, ...(parsed.stateRow2 ?? {})},
    };
  } catch {
    return SAMPLE_1099_VALUES;
  }
}

export function DocumentEngineProvider({
  document,
  children,
}: {
  document: DocumentDefinition;
  children: React.ReactNode;
}) {
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null);
  const [hoveredFieldId, setHoveredFieldId] = useState<string | null>(null);
  const [showRelationships, setShowRelationships] = useState<boolean>(true);
  const [activeSide, setActiveSide] = useState<'front' | 'back'>('front');
  const [activeSpotlight, setActiveSpotlight] = useState<SpotlightSectionId>('all');
  const [interactionMode, setInteractionMode] = useState<W2InteractionMode>('explore');
  const [autoCalcEnabled, setAutoCalcEnabled] = useState<boolean>(true);
  const [w2Values, setW2Values] = useState<W2EditableValues>(loadInitialW2Values);
  const [form1099Values, setForm1099Values] = useState<Form1099EditableValues>(loadInitial1099Values);
  const [isGuidedTour, setIsGuidedTour] = useState<boolean>(false);
  const [exploredFieldIds, setExploredFieldIds] = useState<Set<string>>(() => new Set());
  const [recentlyUpdatedIds, setRecentlyUpdatedIds] = useState<Set<string>>(() => new Set());
  const [overrideCount, setOverrideCount] = useState<number>(0);
  const [form1099OverrideCount, setForm1099OverrideCount] = useState<number>(0);

  const manualOverridesRef = useRef<Set<string>>(new Set());
  const form1099OverridesRef = useRef<Set<string>>(new Set());
  const elementMapRef = useRef<Map<string, HTMLElement>>(new Map());
  const pulseTimerRef = useRef<number | null>(null);

  // Clear active field & spotlight when switching documents (e.g., W-2 <-> 1099-NEC)
  useEffect(() => {
    setSelectedFieldId(null);
    setHoveredFieldId(null);
    setIsGuidedTour(false);
    setActiveSpotlight('all');
  }, [document.id]);

  useEffect(() => {
    try {
      localStorage.setItem(W2_STORAGE_KEY, JSON.stringify(w2Values));
    } catch {
      // Ignore storage quota issues
    }
  }, [w2Values]);

  useEffect(() => {
    try {
      localStorage.setItem(FORM_1099_STORAGE_KEY, JSON.stringify(form1099Values));
    } catch {
      // Ignore storage quota issues
    }
  }, [form1099Values]);

  useEffect(() => {
    return () => {
      if (pulseTimerRef.current !== null) {
        window.clearTimeout(pulseTimerRef.current);
      }
    };
  }, []);

  const triggerAutoPulse = useCallback((ids: string[]) => {
    if (ids.length === 0) return;
    if (pulseTimerRef.current !== null) {
      window.clearTimeout(pulseTimerRef.current);
    }
    setRecentlyUpdatedIds(new Set(ids));
    pulseTimerRef.current = window.setTimeout(() => {
      setRecentlyUpdatedIds(new Set());
      pulseTimerRef.current = null;
    }, 1150);
  }, []);

  const isUsingSampleW2 = useMemo(
    () => JSON.stringify(w2Values) === JSON.stringify(SAMPLE_W2_VALUES),
    [w2Values]
  );

  const isUsingSample1099 = useMemo(
    () => JSON.stringify(form1099Values) === JSON.stringify(SAMPLE_1099_VALUES),
    [form1099Values]
  );

  const isUsingSample =
    document.id === 'us-irs-1099-nec-2027' ? isUsingSample1099 : isUsingSampleW2;

  const liveAnalysis = useMemo(() => computeW2LiveAnalysis(w2Values), [w2Values]);
  const form1099Analysis = useMemo(
    () => compute1099LiveAnalysis(form1099Values),
    [form1099Values]
  );

  const updateW2Field = useCallback(
    (
      changedKey: string,
      updater: (prev: W2EditableValues) => W2EditableValues,
      markManualOverride?: string
    ) => {
      if (markManualOverride) {
        manualOverridesRef.current.add(markManualOverride);
        setOverrideCount(manualOverridesRef.current.size);
      }
      setW2Values((prev) => {
        const draft = updater(prev);
        const {values, autoUpdatedFieldIds} = applyW2DependencyUpdate(
          prev,
          changedKey,
          draft,
          autoCalcEnabled,
          manualOverridesRef.current
        );
        if (autoUpdatedFieldIds.length > 0) {
          queueMicrotask(() => triggerAutoPulse(autoUpdatedFieldIds));
        }
        return values;
      });
    },
    [autoCalcEnabled, triggerAutoPulse]
  );

  const clearManualOverrides = useCallback(() => {
    manualOverridesRef.current.clear();
    setOverrideCount(0);
    setW2Values((prev) => {
      const driverKey = prev.grossAnnualPay.trim() ? 'grossAnnualPay' : 'box1';
      const {values, autoUpdatedFieldIds} = applyW2DependencyUpdate(
        prev,
        driverKey,
        prev,
        true,
        manualOverridesRef.current
      );
      if (autoUpdatedFieldIds.length > 0) {
        queueMicrotask(() => triggerAutoPulse(autoUpdatedFieldIds));
      }
      return values;
    });
  }, [triggerAutoPulse]);

  const loadSampleW2 = useCallback(() => {
    manualOverridesRef.current.clear();
    setOverrideCount(0);
    setRecentlyUpdatedIds(new Set());
    setW2Values(SAMPLE_W2_VALUES);
  }, []);

  const clearBlankW2 = useCallback(() => {
    manualOverridesRef.current.clear();
    setOverrideCount(0);
    setRecentlyUpdatedIds(new Set());
    setW2Values(BLANK_W2_VALUES);
  }, []);

  // Form 1099-NEC Handlers
  const update1099Field = useCallback(
    (
      changedKey: string,
      updater: (prev: Form1099EditableValues) => Form1099EditableValues,
      markManualOverride?: string
    ) => {
      if (markManualOverride) {
        form1099OverridesRef.current.add(markManualOverride);
        setForm1099OverrideCount(form1099OverridesRef.current.size);
      }
      setForm1099Values((prev) => {
        const draft = updater(prev);
        const {values, autoUpdatedFieldIds} = apply1099DependencyUpdate(
          prev,
          changedKey,
          draft,
          autoCalcEnabled,
          form1099OverridesRef.current
        );
        if (autoUpdatedFieldIds.length > 0) {
          queueMicrotask(() => triggerAutoPulse(autoUpdatedFieldIds));
        }
        return values;
      });
    },
    [autoCalcEnabled, triggerAutoPulse]
  );

  const clear1099ManualOverrides = useCallback(() => {
    form1099OverridesRef.current.clear();
    setForm1099OverrideCount(0);
    setForm1099Values((prev) => {
      const {values, autoUpdatedFieldIds} = apply1099DependencyUpdate(
        prev,
        'box1a',
        prev,
        true,
        form1099OverridesRef.current
      );
      if (autoUpdatedFieldIds.length > 0) {
        queueMicrotask(() => triggerAutoPulse(autoUpdatedFieldIds));
      }
      return values;
    });
  }, [triggerAutoPulse]);

  const loadSample1099 = useCallback(() => {
    form1099OverridesRef.current.clear();
    setForm1099OverrideCount(0);
    setRecentlyUpdatedIds(new Set());
    setForm1099Values(SAMPLE_1099_VALUES);
  }, []);

  const clearBlank1099 = useCallback(() => {
    form1099OverridesRef.current.clear();
    setForm1099OverrideCount(0);
    setRecentlyUpdatedIds(new Set());
    setForm1099Values(BLANK_1099_VALUES);
  }, []);

  const registerFieldElement = useCallback((fieldId: string, element: HTMLElement | null) => {
    if (element) {
      elementMapRef.current.set(fieldId, element);
    } else {
      elementMapRef.current.delete(fieldId);
    }
  }, []);

  const getFieldElement = useCallback((fieldId: string) => {
    return elementMapRef.current.get(fieldId) ?? null;
  }, []);

  const getField = useCallback(
    (fieldId: string): DocumentFieldDefinition | undefined => {
      const base = document.fields[fieldId];
      if (!base) return undefined;

      const overrides: Record<
        string,
        {sampleValue: string | boolean | null; secondaryValue?: string | null}
      > =
        document.id === 'us-irs-1099-nec-2027'
          ? {
              '1099-corrected': {sampleValue: form1099Values.corrected},
              '1099-payer-info': {sampleValue: form1099Values.payerInfo || null},
              '1099-payer-tin': {sampleValue: form1099Values.payerTin || null},
              '1099-recipient-tin': {sampleValue: form1099Values.recipientTin || null},
              '1099-recipient-name': {sampleValue: form1099Values.recipientName || null},
              '1099-recipient-address': {sampleValue: form1099Values.recipientAddress || null},
              '1099-account': {sampleValue: form1099Values.accountNumber || null},
              '1099-box-1a': {sampleValue: form1099Values.box1a || null},
              '1099-box-1b': {sampleValue: form1099Values.box1b || null},
              '1099-box-1c': {sampleValue: form1099Values.box1c || null},
              '1099-box-1d': {sampleValue: form1099Values.box1d || null},
              '1099-box-2': {sampleValue: form1099Values.box2DirectSales},
              '1099-box-3': {sampleValue: form1099Values.box3 || null},
              '1099-box-4': {sampleValue: form1099Values.box4 || null},
              '1099-box-5': {sampleValue: form1099Values.stateRow1.stateTaxWithheld || null},
              '1099-box-6': {
                sampleValue:
                  [form1099Values.stateRow1.state, form1099Values.stateRow1.payerStateNo]
                    .filter(Boolean)
                    .join(' / ') || null,
              },
              '1099-box-7': {sampleValue: form1099Values.stateRow1.stateIncome || null},
            }
          : {
              'w2-box-a': {sampleValue: w2Values.boxA || null},
              'w2-box-b': {sampleValue: w2Values.boxB || null},
              'w2-box-c': {sampleValue: w2Values.boxC || null},
              'w2-box-d': {sampleValue: w2Values.boxD || null},
              'w2-box-e-first': {sampleValue: w2Values.boxEFirst || null},
              'w2-box-e-last': {sampleValue: w2Values.boxELast || null},
              'w2-box-e-suff': {sampleValue: w2Values.boxESuff || null},
              'w2-box-f': {sampleValue: w2Values.boxF || null},
              'w2-box-1': {sampleValue: w2Values.box1 || null},
              'w2-box-2': {sampleValue: w2Values.box2 || null},
              'w2-box-3': {sampleValue: w2Values.box3 || null},
              'w2-box-4': {sampleValue: w2Values.box4 || null},
              'w2-box-5': {sampleValue: w2Values.box5 || null},
              'w2-box-6': {sampleValue: w2Values.box6 || null},
              'w2-box-7': {sampleValue: w2Values.box7 || null},
              'w2-box-8': {sampleValue: w2Values.box8 || null},
              'w2-box-10': {sampleValue: w2Values.box10 || null},
              'w2-box-11': {sampleValue: w2Values.box11 || null},
              'w2-box-12a': {
                sampleValue: w2Values.box12a.amount || null,
                secondaryValue: w2Values.box12a.code || null,
              },
              'w2-box-12b': {
                sampleValue: w2Values.box12b.amount || null,
                secondaryValue: w2Values.box12b.code || null,
              },
              'w2-box-12c': {
                sampleValue: w2Values.box12c.amount || null,
                secondaryValue: w2Values.box12c.code || null,
              },
              'w2-box-12d': {
                sampleValue: w2Values.box12d.amount || null,
                secondaryValue: w2Values.box12d.code || null,
              },
              'w2-box-13-statutory': {sampleValue: w2Values.box13Statutory},
              'w2-box-13-retirement': {sampleValue: w2Values.box13Retirement},
              'w2-box-13-sickpay': {sampleValue: w2Values.box13SickPay},
              'w2-box-14-nypfl': {
                sampleValue: w2Values.box14[0]?.amount || null,
                secondaryValue: w2Values.box14[0]?.label || null,
              },
              'w2-box-14-nysdi': {
                sampleValue: w2Values.box14[1]?.amount || null,
                secondaryValue: w2Values.box14[1]?.label || null,
              },
              'w2-box-15-state': {sampleValue: w2Values.stateRow1.state || null},
              'w2-box-15-id': {sampleValue: w2Values.stateRow1.stateId || null},
              'w2-box-16': {sampleValue: w2Values.stateRow1.stateWages || null},
              'w2-box-17': {sampleValue: w2Values.stateRow1.stateTax || null},
              'w2-box-18': {sampleValue: w2Values.stateRow1.localWages || null},
              'w2-box-19': {sampleValue: w2Values.stateRow1.localTax || null},
              'w2-box-20': {sampleValue: w2Values.stateRow1.locality || null},
            };

      const ov = overrides[fieldId];
      if (!ov) return base;

      return {
        ...base,
        sampleValue: ov.sampleValue,
        secondaryValue: ov.secondaryValue ?? base.secondaryValue,
        isBlankOnSample: ov.sampleValue === null || ov.sampleValue === '',
      };
    },
    [document.fields, document.id, form1099Values, w2Values]
  );

  const selectField = useCallback(
    (fieldId: string | null) => {
      setSelectedFieldId(fieldId);
      if (fieldId) {
        setExploredFieldIds((prev) => {
          if (prev.has(fieldId)) return prev;
          const next = new Set(prev);
          next.add(fieldId);
          return next;
        });

        const field = document.fields[fieldId];
        if (field) {
          const targetSection = document.sections.find((s) => s.id === field.sectionId);
          if (targetSection && targetSection.side !== activeSide) {
            setActiveSide(targetSection.side);
          }
          requestAnimationFrame(() => {
            const el = elementMapRef.current.get(fieldId);
            if (el) {
              el.scrollIntoView({behavior: 'smooth', block: 'center', inline: 'nearest'});
            }
          });
        }
      }
    },
    [activeSide, document.fields, document.sections]
  );

  const startGuidedTour = useCallback(() => {
    setInteractionMode('explore');
    setIsGuidedTour(true);
    setActiveSide('front');
    setActiveSpotlight('all');
    const first = document.guidedTourOrder[0] ?? null;
    if (first) {
      selectField(first);
    }
  }, [document.guidedTourOrder, selectField]);

  const stopGuidedTour = useCallback(() => {
    setIsGuidedTour(false);
  }, []);

  const stepGuidedTour = useCallback(
    (direction: 'next' | 'prev') => {
      const order = document.guidedTourOrder;
      if (order.length === 0) return;
      const currentIdx = selectedFieldId ? order.indexOf(selectedFieldId) : -1;
      let nextIdx = 0;
      if (currentIdx === -1) {
        nextIdx = 0;
      } else if (direction === 'next') {
        nextIdx = (currentIdx + 1) % order.length;
      } else {
        nextIdx = (currentIdx - 1 + order.length) % order.length;
      }
      selectField(order[nextIdx]);
    },
    [document.guidedTourOrder, selectedFieldId, selectField]
  );

  const relatedMap = useMemo(() => {
    const map = new Map<string, string>();
    if (!selectedFieldId) return map;
    const field = document.fields[selectedFieldId];
    if (!field) return map;

    for (const relId of field.relatedFieldIds) {
      map.set(relId, 'Connected');
    }
    for (const r of document.relationships) {
      if (r.fromId === selectedFieldId) {
        map.set(r.toId, r.label);
      } else if (r.toId === selectedFieldId) {
        map.set(r.fromId, r.label);
      }
    }
    map.delete(selectedFieldId);
    return map;
  }, [document.fields, document.relationships, selectedFieldId]);

  const isRelatedToSelected = useCallback(
    (fieldId: string) => relatedMap.has(fieldId),
    [relatedMap]
  );

  const getRelationshipLabelFor = useCallback(
    (fieldId: string) => relatedMap.get(fieldId) ?? null,
    [relatedMap]
  );

  const getRelationshipsForField = useCallback(
    (fieldId: string) =>
      document.relationships.filter((r) => r.fromId === fieldId || r.toId === fieldId),
    [document.relationships]
  );

  const value: DocumentEngineContextValue = {
    document,
    selectedFieldId,
    hoveredFieldId,
    showRelationships,
    activeSide,
    activeSpotlight,
    interactionMode,
    autoCalcEnabled,
    isUsingSample,
    w2Values,
    liveAnalysis,
    form1099Values,
    form1099Analysis,
    recentlyUpdatedIds,
    overrideCount,
    form1099OverrideCount,
    isGuidedTour,
    selectField,
    setHoveredField: setHoveredFieldId,
    setShowRelationships,
    setActiveSide,
    setActiveSpotlight,
    setInteractionMode,
    setAutoCalcEnabled,
    updateW2Field,
    clearManualOverrides,
    loadSampleW2,
    clearBlankW2,
    update1099Field,
    clear1099ManualOverrides,
    loadSample1099,
    clearBlank1099,
    startGuidedTour,
    stopGuidedTour,
    stepGuidedTour,
    registerFieldElement,
    getFieldElement,
    getField,
    isRelatedToSelected,
    getRelationshipLabelFor,
    getRelationshipsForField,
    exploredFieldIds,
  };

  return (
    <DocumentEngineContext.Provider value={value}>{children}</DocumentEngineContext.Provider>
  );
}

export function useDocumentEngine() {
  const ctx = useContext(DocumentEngineContext);
  if (!ctx) {
    throw new Error('useDocumentEngine must be used inside DocumentEngineProvider');
  }
  return ctx;
}
