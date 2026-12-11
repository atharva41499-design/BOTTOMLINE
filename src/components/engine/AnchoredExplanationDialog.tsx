import {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calculator,
  MessageSquare,
  Pencil,
  Search,
  X,
} from 'lucide-react';
import {IRS_2027_BOX_12_CODES, W2_COPY_DESIGNATIONS} from '../../documents/us-w2-2025/box12Codes';
import {useDocumentEngine} from './DocumentEngineContext';

type DialogTab = 'overview' | 'filing' | 'connected' | 'reference';

function formatSampleDisplay(
  value: string | boolean | null | undefined,
  fieldType: string,
  secondaryValue?: string | null
): string | null {
  if (fieldType === 'checkbox') {
    return value ? 'Checked (Yes)' : 'Unchecked (No)';
  }
  if (typeof value !== 'string' || !value) {
    return null;
  }
  if (fieldType === 'currency' || fieldType === 'code_amount') {
    const num = Number(value);
    if (!Number.isNaN(num)) {
      const formatted = `$${num.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
      return secondaryValue ? `${secondaryValue} · ${formatted}` : formatted;
    }
  }
  return value;
}

export function AnchoredExplanationDialog({
  onAskAboutField,
  onOpenSimulator,
}: {
  onAskAboutField: (label: string) => void;
  onOpenSimulator: () => void;
}) {
  const {
    document,
    selectedFieldId,
    selectField,
    getField,
    getFieldElement,
    getRelationshipsForField,
    isGuidedTour,
    stepGuidedTour,
    stopGuidedTour,
    interactionMode,
    setInteractionMode,
    isUsingSample,
    liveAnalysis,
    form1099Analysis,
  } = useDocumentEngine();

  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const [activeTab, setActiveTab] = useState<DialogTab>('overview');
  const [box12Query, setBox12Query] = useState('');
  const [selectedBox12Code, setSelectedBox12Code] = useState('D');
  const [coords, setCoords] = useState<{
    top: number;
    left: number;
    placement: 'below' | 'above' | 'mobile';
    arrowLeft: number;
  } | null>(null);

  const field = selectedFieldId ? getField(selectedFieldId) : undefined;

  // Reset tab smoothly when switching to a newly clicked field
  useEffect(() => {
    setActiveTab('overview');
  }, [selectedFieldId]);

  const relationships = useMemo(() => {
    if (!field) return [];
    const rels = getRelationshipsForField(field.id);
    const seen = new Set<string>();
    const items: Array<{targetId: string; verb: string; note?: string}> = [];

    for (const r of rels) {
      const targetId = r.fromId === field.id ? r.toId : r.fromId;
      if (!seen.has(targetId) && getField(targetId)) {
        seen.add(targetId);
        items.push({targetId, verb: r.label, note: r.description});
      }
    }
    for (const relId of field.relatedFieldIds) {
      if (!seen.has(relId) && getField(relId)) {
        seen.add(relId);
        items.push({targetId: relId, verb: 'Connected'});
      }
    }
    return items;
  }, [field, getField, getRelationshipsForField]);

  const filteredBox12 = useMemo(() => {
    const q = box12Query.trim().toLowerCase();
    if (!q) return IRS_2027_BOX_12_CODES;
    return IRS_2027_BOX_12_CODES.filter(
      (entry) =>
        entry.code.toLowerCase().includes(q) ||
        entry.title.toLowerCase().includes(q) ||
        entry.plainEnglish.toLowerCase().includes(q)
    );
  }, [box12Query]);

  const activeBox12Entry = useMemo(() => {
    const defaultFromField =
      field?.secondaryValue &&
      IRS_2027_BOX_12_CODES.some((c) => c.code === field.secondaryValue)
        ? field.secondaryValue
        : selectedBox12Code;
    return (
      IRS_2027_BOX_12_CODES.find((c) => c.code === defaultFromField) ??
      IRS_2027_BOX_12_CODES[0]
    );
  }, [field?.secondaryValue, selectedBox12Code]);

  // Compute smart viewport-anchored coordinates right beside/over the clicked box
  useLayoutEffect(() => {
    if (!selectedFieldId) {
      setCoords(null);
      return;
    }

    const updatePosition = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      if (vw < 640) {
        setCoords({top: 0, left: 0, placement: 'mobile', arrowLeft: 0});
        return;
      }

      const targetEl = getFieldElement(selectedFieldId);
      if (!targetEl) {
        setCoords({
          top: Math.max(24, vh / 2 - 210),
          left: Math.max(16, vw / 2 - 220),
          placement: 'below',
          arrowLeft: 220,
        });
        return;
      }

      const rect = targetEl.getBoundingClientRect();
      const dialogW = Math.min(440, vw - 32);
      const measuredH = dialogRef.current?.offsetHeight ?? 360;
      const dialogH = Math.min(measuredH, vh - 32);
      const gap = 12;

      const spaceBelow = vh - rect.bottom - 16;
      const spaceAbove = rect.top - 16;

      let placement: 'below' | 'above' = 'below';
      let top = rect.bottom + gap;

      if (spaceBelow < Math.min(300, dialogH) && spaceAbove > spaceBelow) {
        placement = 'above';
        top = Math.max(16, rect.top - dialogH - gap);
      } else {
        top = Math.min(vh - dialogH - 16, Math.max(16, rect.bottom + gap));
      }

      const anchorCenterX = rect.left + rect.width / 2;
      const left = Math.min(vw - dialogW - 16, Math.max(16, anchorCenterX - dialogW / 2));
      const arrowLeft = Math.min(dialogW - 24, Math.max(24, anchorCenterX - left));

      setCoords({top, left, placement, arrowLeft});
    };

    const raf = requestAnimationFrame(updatePosition);
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [selectedFieldId, activeTab, getFieldElement]);

  if (!field || !coords) return null;

  const formattedSample = formatSampleDisplay(
    field.sampleValue,
    field.fieldType,
    field.secondaryValue
  );
  const hasReferenceTab =
    field.interactionMode === 'box12_lookup' || field.interactionMode === 'copy_guide';

  const tourIndex = document.guidedTourOrder.indexOf(field.id);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 pointer-events-none">
        {/* Subtle click-away backdrop on mobile (or transparent click-away on desktop) */}
        <div
          aria-hidden="true"
          onClick={() => selectField(null)}
          className={[
            'pointer-events-auto fixed inset-0',
            coords.placement === 'mobile' ? 'bg-slate-950/45' : 'bg-transparent',
          ].join(' ')}
        />

        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="false"
          aria-label={`Explanation for ${field.displayLabel}`}
          initial={prefersReducedMotion ? {opacity: 1} : {opacity: 0, y: 8, scale: 0.985}}
          animate={{opacity: 1, y: 0, scale: 1}}
          exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, y: 6, scale: 0.985}}
          transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
          style={
            coords.placement === 'mobile'
              ? undefined
              : {
                  top: `${coords.top}px`,
                  left: `${coords.left}px`,
                  width: 'min(440px, calc(100vw - 32px))',
                }
          }
          className={[
            'pointer-events-auto flex flex-col border-[1.5px] border-slate-900 bg-white text-slate-900 shadow-[0_20px_50px_-12px_rgba(15,23,42,0.32)]',
            coords.placement === 'mobile'
              ? 'fixed inset-x-3 bottom-3 max-h-[82vh]'
              : 'fixed max-h-[min(500px,calc(100vh-32px))]',
          ].join(' ')}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Directional Pointer Caret pointing straight to the clicked W-2 box */}
          {coords.placement !== 'mobile' && (
            <div
              aria-hidden="true"
              style={{left: `${coords.arrowLeft - 7}px`}}
              className={[
                'absolute h-3.5 w-3.5 rotate-45 border-slate-900 bg-white',
                coords.placement === 'below'
                  ? '-top-[8px] border-l-[1.5px] border-t-[1.5px]'
                  : '-bottom-[8px] border-b-[1.5px] border-r-[1.5px]',
              ].join(' ')}
            />
          )}

          {/* Dialog Header */}
          <div className="relative border-b border-slate-200 px-4 pt-3.5 pb-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                  <span className="font-mono font-bold text-blue-700">
                    {field.code ?? 'Field'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {document.shortCode} ({document.taxYear})
                  </span>
                  {isGuidedTour && tourIndex >= 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-slate-700">
                        Tour {tourIndex + 1}/{document.guidedTourOrder.length}
                      </span>
                    </>
                  )}
                </div>
                <h2 className="mt-0.5 font-display text-base font-bold leading-snug text-slate-950">
                  {field.displayLabel}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => {
                  selectField(null);
                  if (isGuidedTour) stopGuidedTour();
                }}
                aria-label="Close explanation"
                className="shrink-0 border border-slate-200 p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-950 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {formattedSample ? (
              <div className="mt-2 border-t border-slate-100 pt-2">
                <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                  {isUsingSample ? 'Sample Value' : 'Your Entered Value'}
                </span>
                <div className="mt-0.5 whitespace-pre-line font-mono text-xs font-semibold text-slate-900 tabular-nums">
                  {formattedSample}
                </div>
              </div>
            ) : (
              <div className="mt-2 border-t border-slate-100 pt-2 font-mono text-[11px] text-slate-400">
                Currently blank
              </div>
            )}

            {/* Compact Dialog Tabs — keeps every insight accessible without long scrolling */}
            <div className="mt-3 flex flex-wrap gap-1 border-t border-slate-100 pt-2.5">
              {[
                {id: 'overview', label: 'What & Why'},
                {id: 'filing', label: 'Filing Impact'},
                {id: 'connected', label: `Connected (${relationships.length})`},
                ...(hasReferenceTab
                  ? [
                      {
                        id: 'reference' as const,
                        label:
                          field.interactionMode === 'box12_lookup'
                            ? 'Box 12 Codes'
                            : 'All 6 Copies',
                      },
                    ]
                  : []),
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as DialogTab)}
                  className={[
                    'px-2.5 py-1 text-[11.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap',
                    activeTab === tab.id
                      ? 'bg-slate-950 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-950',
                  ].join(' ')}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Scrollable Inner Content Area */}
          <div className="thin-scroll flex-1 space-y-3.5 overflow-y-auto px-4 py-3.5 text-[13.5px] leading-relaxed">
            {activeTab === 'overview' && (
              <>
                {field.id === 'w2-box-4' && !liveAnalysis.box4MatchesFormula && liveAnalysis.box3 > 0 && (
                  <div className="border border-amber-300 bg-amber-50 p-2.5 text-xs text-amber-950">
                    <span className="font-semibold">Live W-2 Check:</span> Your entered Box 4 ($
                    {liveAnalysis.box4.toFixed(2)}) differs from 6.2% of Box 3 + Box 7 ($
                    {liveAnalysis.expectedBox4.toFixed(2)}).
                  </div>
                )}
                {field.id === 'w2-box-6' && !liveAnalysis.box6MatchesFormula && liveAnalysis.box5 > 0 && (
                  <div className="border border-amber-300 bg-amber-50 p-2.5 text-xs text-amber-950">
                    <span className="font-semibold">Live W-2 Check:</span> Your entered Box 6 ($
                    {liveAnalysis.box6.toFixed(2)}) differs from 1.45% of Box 5 (+ 0.9% over $200k = $
                    {liveAnalysis.expectedBox6.toFixed(2)}).
                  </div>
                )}
                {field.id === '1099-box-4' &&
                  form1099Analysis.box4FedWithheld > 0 &&
                  !form1099Analysis.backupWithholdingMatches24 &&
                  form1099Analysis.box1a > 0 && (
                    <div className="border border-amber-300 bg-amber-50 p-2.5 text-xs text-amber-950">
                      <span className="font-semibold">Live 1099-NEC Check:</span> Your entered Box
                      4 (${form1099Analysis.box4FedWithheld.toFixed(2)}) differs from standard 24%
                      backup withholding on Box 1a (${form1099Analysis.expectedBackupWithholding24.toFixed(2)}
                      ).
                    </div>
                  )}

                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    What is this?
                  </h3>
                  <p className="mt-1 text-slate-900">{field.explanation.whatIsThis}</p>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Why is it here?
                  </h3>
                  <p className="mt-1 text-slate-700">{field.explanation.whyIsItHere}</p>
                </div>

                {field.explanation.whatDoesItMean && (
                  <div className="border-t border-slate-100 pt-3">
                    <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      What does this value mean?
                    </h3>
                    <p className="mt-1 text-slate-700">{field.explanation.whatDoesItMean}</p>
                  </div>
                )}
              </>
            )}

            {activeTab === 'filing' && (
              <>
                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Why should I care?
                  </h3>
                  <p className="mt-1 text-slate-900">{field.explanation.whyShouldICare}</p>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Where does this go?
                  </h3>
                  <p className="mt-1 text-slate-700">{field.explanation.whereDoesItGo}</p>
                </div>

                {field.explanation.circumstancesNote && (
                  <div className="border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
                    <span className="font-semibold text-slate-900">Depends on your situation: </span>
                    {field.explanation.circumstancesNote}
                  </div>
                )}

                {field.sources.length > 0 && (
                  <div className="border-t border-slate-100 pt-3">
                    <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      Official IRS Source
                    </h3>
                    <ul className="mt-1.5 space-y-1">
                      {field.sources.map((src) => (
                        <li key={src.title}>
                          <a
                            href={src.url}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:underline"
                          >
                            <span>{src.title}</span>
                            <ArrowUpRight className="h-3 w-3 shrink-0" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}

            {activeTab === 'connected' && (
              <div className="space-y-2">
                {relationships.length === 0 ? (
                  <p className="text-xs text-slate-500">
                    No direct cross-box links for this element.
                  </p>
                ) : (
                  relationships.map((rel) => {
                    const target = getField(rel.targetId);
                    if (!target) return null;
                    return (
                      <button
                        key={rel.targetId}
                        type="button"
                        onClick={() => selectField(rel.targetId)}
                        className="group flex w-full items-start justify-between gap-3 border border-slate-200 px-3 py-2.5 text-left transition-colors hover:border-emerald-700 hover:bg-emerald-50/50 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                            <span className="font-mono font-bold text-emerald-800">
                              {target.code}
                            </span>
                            <span aria-hidden="true" className="text-slate-300">
                              ·
                            </span>
                            <span className="font-medium text-slate-600">{rel.verb}</span>
                          </div>
                          <p className="mt-0.5 text-xs font-semibold text-slate-950">
                            {target.displayLabel}
                          </p>
                          {rel.note && (
                            <p className="mt-0.5 text-[11.5px] leading-snug text-slate-600">
                              {rel.note}
                            </p>
                          )}
                        </div>
                        <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:translate-x-0.5 group-hover:text-emerald-800" />
                      </button>
                    );
                  })
                )}
              </div>
            )}

            {activeTab === 'reference' && field.interactionMode === 'box12_lookup' && (
              <div>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={box12Query}
                    onChange={(e) => setBox12Query(e.target.value)}
                    placeholder="Filter Box 12 code (D, W, DD, TP, TT...)"
                    aria-label="Filter Box 12 codes"
                    className="w-full border border-slate-300 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                  />
                </div>

                <div className="mt-2.5 flex flex-wrap gap-1">
                  {filteredBox12.map((entry) => (
                    <button
                      key={entry.code}
                      type="button"
                      onClick={() => setSelectedBox12Code(entry.code)}
                      className={[
                        'px-2 py-1 font-mono text-xs font-semibold cursor-pointer',
                        activeBox12Entry.code === entry.code
                          ? 'bg-blue-700 text-white'
                          : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-400',
                      ].join(' ')}
                    >
                      {entry.code}
                    </button>
                  ))}
                </div>

                {activeBox12Entry && (
                  <div className="mt-3 border border-slate-200 bg-slate-50 p-3 text-xs">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono font-bold text-blue-700">
                        Code {activeBox12Entry.code}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {activeBox12Entry.taxTreatment}
                      </span>
                    </div>
                    <p className="mt-1 font-semibold text-slate-950">{activeBox12Entry.title}</p>
                    <p className="mt-1 leading-relaxed text-slate-700">
                      {activeBox12Entry.plainEnglish}
                    </p>
                    <p className="mt-1.5 text-[11px] text-slate-500">
                      <strong className="text-slate-700">Where it goes:</strong>{' '}
                      {activeBox12Entry.whereItGoes}
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'reference' && field.interactionMode === 'copy_guide' && (
              <div className="divide-y divide-slate-200 border border-slate-200">
                {W2_COPY_DESIGNATIONS.map((item) => (
                  <div
                    key={item.copy}
                    className={[
                      'px-3 py-2 text-xs',
                      item.copy === 'Copy B' ? 'bg-blue-50/70' : 'bg-white',
                    ].join(' ')}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono font-bold text-slate-950">{item.copy}</span>
                      <span className="text-[11px] text-slate-500">{item.recipient}</span>
                    </div>
                    <p className="mt-0.5 text-slate-700">{item.purpose}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Dialog Action Footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => stepGuidedTour('prev')}
                className="inline-flex items-center gap-1 border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <ArrowLeft className="h-3 w-3" />
                Prev
              </button>
              <button
                type="button"
                onClick={() => stepGuidedTour('next')}
                className="inline-flex items-center gap-1 border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Next
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              {interactionMode === 'explore' &&
                !field.id.startsWith('w2-notice-') &&
                !field.id.startsWith('1099-inst-') &&
                field.interactionMode !== 'copy_guide' &&
                ![
                  'w2-safe-fast',
                  'w2-omb',
                  'w2-header-form',
                  'w2-header-agency',
                  'w2-copy-b',
                  'w2-irs-furnish-note',
                  'w2-box-13-header',
                  'w2-box-14-header',
                  '1099-omb',
                  '1099-year',
                  '1099-header-form',
                  '1099-copy-b',
                  '1099-important-notice',
                ].includes(field.id) && (
                  <button
                    type="button"
                    onClick={() => {
                      setInteractionMode('edit');
                      selectField(null);
                    }}
                    className="inline-flex items-center gap-1 border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 hover:border-blue-700 hover:text-blue-700 cursor-pointer"
                  >
                    <Pencil className="h-3 w-3" />
                    {document.id === 'us-irs-1099-nec-2027' ? 'Fill My 1099' : 'Fill My W-2'}
                  </button>
                )}
              {(field.id === 'w2-box-1' || field.id === 'w2-box-2') && (
                <button
                  type="button"
                  onClick={onOpenSimulator}
                  className="inline-flex items-center gap-1 bg-blue-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-blue-800 cursor-pointer"
                >
                  <Calculator className="h-3 w-3" />
                  Pub 15-T Sim
                </button>
              )}
              <button
                type="button"
                onClick={() => onAskAboutField(field.displayLabel)}
                className="inline-flex items-center gap-1 bg-slate-950 px-2.5 py-1 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                <MessageSquare className="h-3 w-3" />
                Ask AI
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
