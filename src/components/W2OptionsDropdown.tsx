import {useEffect, useRef, useState} from 'react';
import {
  BookOpen,
  Calculator,
  Check,
  ChevronDown,
  Compass,
  FileText,
  GitBranch,
  Layers,
  Scale,
} from 'lucide-react';
import {
  useDocumentEngine,
  type SpotlightSectionId,
} from './engine/DocumentEngineContext';

const SPOTLIGHT_OPTIONS: Array<{id: SpotlightSectionId; label: string}> = [
  {id: 'all', label: 'All Boxes'},
  {id: 'identity', label: 'Identity (a–f)'},
  {id: 'wages-taxes', label: 'Wages & Taxes (1–11)'},
  {id: 'benefits-adjustments', label: 'Benefits & Codes (12–14)'},
  {id: 'state-local', label: 'State & Local (15–20)'},
];

export function W2OptionsDropdown({
  onSwitchSide,
  onOpenWageBridge,
  onOpenPub15T,
  onOpenReference,
}: {
  onSwitchSide: (side: 'front' | 'back') => void;
  onOpenWageBridge: () => void;
  onOpenPub15T: () => void;
  onOpenReference: () => void;
}) {
  const {
    document,
    activeSide,
    activeSpotlight,
    setActiveSpotlight,
    showRelationships,
    setShowRelationships,
    selectField,
    getField,
    isGuidedTour,
    startGuidedTour,
    stopGuidedTour,
  } = useDocumentEngine();

  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const activeFocusLabel =
    SPOTLIGHT_OPTIONS.find((opt) => opt.id === activeSpotlight)?.label ?? 'All Boxes';

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((v) => !v)}
        className={[
          'inline-flex items-center gap-2 border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer',
          open
            ? 'border-slate-950 bg-slate-950 text-white'
            : 'border-slate-300 bg-white text-slate-800 hover:border-slate-900',
        ].join(' ')}
      >
        <span>
          Form Options
          {activeSide === 'back'
            ? ' · Back'
            : activeSpotlight !== 'all'
              ? ` · ${activeFocusLabel}`
              : ''}
        </span>
        <ChevronDown
          className={['h-3.5 w-3.5 transition-transform', open ? 'rotate-180' : ''].join(' ')}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-40 mt-1.5 w-72 border-[1.5px] border-slate-900 bg-white text-slate-900 shadow-[0_18px_40px_-12px_rgba(15,23,42,0.28)]"
        >
          {/* Section 1: Side of Form */}
          <div className="border-b border-slate-200 p-2">
            <div className="px-2 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
              Document Side
            </div>
            <button
              type="button"
              role="menuitemradio"
              aria-checked={activeSide === 'front'}
              onClick={() => {
                onSwitchSide('front');
                setOpen(false);
              }}
              className="flex w-full items-center justify-between px-2 py-1.5 text-left text-xs font-medium hover:bg-slate-100 cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <FileText className="h-3.5 w-3.5 text-slate-500" />
                Front of Form (Copy B)
              </span>
              {activeSide === 'front' && <Check className="h-3.5 w-3.5 text-blue-700" />}
            </button>
            <button
              type="button"
              role="menuitemradio"
              aria-checked={activeSide === 'back'}
              onClick={() => {
                onSwitchSide('back');
                setOpen(false);
              }}
              className="flex w-full items-center justify-between px-2 py-1.5 text-left text-xs font-medium hover:bg-slate-100 cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <FileText className="h-3.5 w-3.5 text-slate-500" />
                Notice to Employee (Back)
              </span>
              {activeSide === 'back' && <Check className="h-3.5 w-3.5 text-blue-700" />}
            </button>
          </div>

          {/* Section 2: Focus Filter (replaces 5 tabs) */}
          {activeSide === 'front' && (
            <div className="border-b border-slate-200 p-2">
              <div className="px-2 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
                Focus Section
              </div>
              {SPOTLIGHT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={activeSpotlight === opt.id}
                  onClick={() => {
                    setActiveSpotlight(opt.id);
                    setOpen(false);
                  }}
                  className="flex w-full items-center justify-between px-2 py-1.5 text-left text-xs font-medium hover:bg-slate-100 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Layers className="h-3.5 w-3.5 text-slate-400" />
                    {opt.label}
                  </span>
                  {activeSpotlight === opt.id && (
                    <Check className="h-3.5 w-3.5 text-blue-700" />
                  )}
                </button>
              ))}
            </div>
          )}

          {/* Section 3: Jump to Box */}
          <div className="border-b border-slate-200 p-2.5">
            <label
              htmlFor="w2-dropdown-jump"
              className="block text-[10.5px] font-semibold uppercase tracking-wider text-slate-400"
            >
              Jump to Box or Clause
            </label>
            <select
              id="w2-dropdown-jump"
              value=""
              onChange={(e) => {
                if (e.target.value) {
                  const target = getField(e.target.value);
                  if (target) {
                    const sec = document.sections.find((s) => s.id === target.sectionId);
                    onSwitchSide(sec?.side === 'back' ? 'back' : 'front');
                  }
                  selectField(e.target.value);
                  setOpen(false);
                }
              }}
              className="mt-1.5 w-full border border-slate-300 bg-white px-2 py-1.5 text-xs font-medium text-slate-800 focus:border-blue-700 focus:outline-none cursor-pointer"
            >
              <option value="" disabled>
                Select any W-2 field...
              </option>
              {document.sections.map((section) => (
                <optgroup key={section.id} label={section.title}>
                  {section.fieldIds.map((fid) => {
                    const fld = getField(fid);
                    if (!fld) return null;
                    return (
                      <option key={fid} value={fid}>
                        {fld.code ? `${fld.code} — ` : ''}
                        {fld.displayLabel}
                      </option>
                    );
                  })}
                </optgroup>
              ))}
            </select>
          </div>

          {/* Section 4: Tools & Views */}
          <div className="p-2">
            <div className="px-2 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
              Tools
            </div>

            <button
              type="button"
              role="menuitemcheckbox"
              aria-checked={showRelationships}
              onClick={() => setShowRelationships(!showRelationships)}
              className="flex w-full items-center justify-between px-2 py-1.5 text-left text-xs font-medium hover:bg-slate-100 cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <GitBranch className="h-3.5 w-3.5 text-emerald-700" />
                Highlight Linked Boxes
              </span>
              <span className="font-mono text-[11px] font-semibold text-slate-500">
                {showRelationships ? 'ON' : 'OFF'}
              </span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                onOpenWageBridge();
                setOpen(false);
              }}
              className="flex w-full items-center gap-2 px-2 py-1.5 text-left text-xs font-medium hover:bg-slate-100 cursor-pointer"
            >
              <Scale className="h-3.5 w-3.5 text-slate-500" />
              Wage Bridge (Box 1 vs 3 vs 5)
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                onOpenPub15T();
                setOpen(false);
              }}
              className="flex w-full items-center gap-2 px-2 py-1.5 text-left text-xs font-medium hover:bg-slate-100 cursor-pointer"
            >
              <Calculator className="h-3.5 w-3.5 text-blue-700" />
              2027 Pub 15-T &amp; W-4 Simulator
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                onOpenReference();
                setOpen(false);
              }}
              className="flex w-full items-center gap-2 px-2 py-1.5 text-left text-xs font-medium hover:bg-slate-100 cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5 text-slate-600" />
              2027 Codes &amp; Tax Tables
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                if (isGuidedTour) {
                  stopGuidedTour();
                } else {
                  onSwitchSide('front');
                  startGuidedTour();
                }
                setOpen(false);
              }}
              className="flex w-full items-center justify-between px-2 py-1.5 text-left text-xs font-medium hover:bg-slate-100 cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <Compass className="h-3.5 w-3.5 text-slate-500" />
                {isGuidedTour ? 'Exit Guided Tour' : 'Start Guided Tour'}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
