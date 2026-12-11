import React, {useCallback} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {HelpCircle, Sparkles} from 'lucide-react';
import {useDocumentEngine} from './DocumentEngineContext';

interface InteractiveFieldProps {
  fieldId: string;
  className?: string;
  children: React.ReactNode;
  badgePosition?: 'top-right' | 'bottom-right' | 'none';
  hasInlineControlsInEditMode?: boolean;
}

export function InteractiveField({
  fieldId,
  className = '',
  children,
  badgePosition = 'top-right',
  hasInlineControlsInEditMode = false,
}: InteractiveFieldProps) {
  const {
    selectedFieldId,
    hoveredFieldId,
    showRelationships,
    activeSpotlight,
    interactionMode,
    recentlyUpdatedIds,
    selectField,
    setHoveredField,
    registerFieldElement,
    getField,
    isRelatedToSelected,
    getRelationshipLabelFor,
  } = useDocumentEngine();

  const prefersReducedMotion = useReducedMotion();
  const field = getField(fieldId);
  const isSelected = selectedFieldId === fieldId;
  const isRelated = showRelationships && isRelatedToSelected(fieldId);
  const relationLabel = isRelated ? getRelationshipLabelFor(fieldId) : null;
  const isHovered = hoveredFieldId === fieldId;
  const isAutoUpdated = recentlyUpdatedIds.has(fieldId);

  const isDimmedBySpotlight =
    activeSpotlight !== 'all' &&
    field &&
    field.sectionId !== activeSpotlight &&
    !isSelected &&
    !isRelated;

  const divRefCallback = useCallback(
    (node: HTMLDivElement | null) => {
      registerFieldElement(fieldId, node);
    },
    [fieldId, registerFieldElement]
  );

  const btnRefCallback = useCallback(
    (node: HTMLButtonElement | null) => {
      registerFieldElement(fieldId, node);
    },
    [fieldId, registerFieldElement]
  );

  if (!field) {
    return <div className={className}>{children}</div>;
  }

  const sharedClasses = [
    'group relative w-full text-left transition-colors duration-150',
    isDimmedBySpotlight ? 'opacity-35' : 'opacity-100',
    isSelected
      ? 'bg-blue-50/90 shadow-sm z-20'
      : isRelated
        ? 'bg-emerald-50/85 z-10'
        : isHovered
          ? 'bg-blue-50/45 z-10'
          : 'hover:bg-blue-50/35',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const visualOverlays = (
    <>
      {/* Animated active selection ring gliding between W-2 boxes */}
      {isSelected && (
        <motion.span
          layoutId={prefersReducedMotion ? undefined : 'w2-active-field-ring'}
          transition={{type: 'spring', stiffness: 460, damping: 34}}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 ring-2 ring-inset ring-blue-700"
        />
      )}

      {/* Animated related-field connector border */}
      {!isSelected && isRelated && (
        <motion.span
          initial={prefersReducedMotion ? false : {opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.18}}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 ring-1 ring-inset ring-emerald-700/75"
        />
      )}

      {/* Animated hover hairline */}
      {!isSelected && !isRelated && isHovered && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 ring-1 ring-inset ring-blue-400/70"
        />
      )}

      {/* Dynamic recalculation cascade pulse when upstream W-2 values change */}
      <AnimatePresence>
        {isAutoUpdated && (
          <motion.span
            key="cascade-pulse"
            initial={prefersReducedMotion ? {opacity: 0.35} : {opacity: 0.75, scale: 0.985}}
            animate={{opacity: 0, scale: 1}}
            exit={{opacity: 0}}
            transition={{duration: 1.05, ease: [0.16, 1, 0.3, 1]}}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-amber-300/35 ring-2 ring-inset ring-amber-500/80"
          />
        )}
      </AnimatePresence>
    </>
  );

  // In Edit mode with inline inputs/selects, render a container div + separate ? inspect button (no nested <button>)
  if (interactionMode === 'edit' && hasInlineControlsInEditMode) {
    return (
      <div
        ref={divRefCallback}
        data-field-id={fieldId}
        onMouseEnter={() => setHoveredField(fieldId)}
        onMouseLeave={() => {
          if (hoveredFieldId === fieldId) setHoveredField(null);
        }}
        className={sharedClasses}
      >
        {visualOverlays}
        {children}

        <AnimatePresence>
          {isAutoUpdated && (
            <motion.span
              initial={prefersReducedMotion ? {opacity: 1} : {opacity: 0, y: -3}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -3}}
              transition={{duration: 0.18}}
              className="pointer-events-none absolute right-6 top-1 z-20 inline-flex items-center gap-0.5 bg-amber-500 px-1.5 py-0.5 font-mono text-[8.5px] font-bold uppercase tracking-wider text-slate-950 leading-none"
            >
              <Sparkles className="h-2.5 w-2.5" />
              Synced
            </motion.span>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            selectField(isSelected ? null : fieldId);
          }}
          aria-label={`Explain ${field.displayLabel}`}
          title={`Explain ${field.displayLabel}`}
          className={[
            'absolute right-1 top-1 z-20 inline-flex items-center justify-center p-0.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700',
            isSelected
              ? 'text-blue-700 opacity-100 scale-110'
              : 'text-slate-400 opacity-65 hover:text-blue-700 hover:opacity-100 hover:scale-110',
          ].join(' ')}
        >
          <HelpCircle className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  return (
    <motion.button
      ref={btnRefCallback}
      type="button"
      data-field-id={fieldId}
      aria-pressed={isSelected}
      aria-label={`${field.displayLabel}${
        typeof field.sampleValue === 'string' && field.sampleValue
          ? `: ${field.sampleValue.replace(/\n/g, ', ')}`
          : ''
      }`}
      whileTap={prefersReducedMotion ? undefined : {scale: 0.992}}
      transition={{duration: 0.1}}
      onClick={(e) => {
        e.stopPropagation();
        selectField(isSelected ? null : fieldId);
      }}
      onMouseEnter={() => setHoveredField(fieldId)}
      onMouseLeave={() => {
        if (hoveredFieldId === fieldId) setHoveredField(null);
      }}
      className={`${sharedClasses} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-inset cursor-pointer`}
    >
      {visualOverlays}
      {children}

      <AnimatePresence>
        {badgePosition !== 'none' && (isSelected || isRelated || isAutoUpdated) && (
          <motion.span
            key={isSelected ? 'selected' : isAutoUpdated ? 'synced' : 'related'}
            initial={prefersReducedMotion ? {opacity: 1} : {opacity: 0, y: -3, scale: 0.95}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, y: -2, scale: 0.95}}
            transition={{duration: 0.15}}
            aria-hidden="true"
            className={[
              'pointer-events-none absolute right-1 z-20 inline-flex items-center gap-0.5 px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-tight leading-none',
              badgePosition === 'bottom-right' ? 'bottom-1' : 'top-1',
              isSelected
                ? 'bg-blue-700 text-white'
                : isAutoUpdated
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'border border-emerald-700/50 bg-emerald-100 text-emerald-950',
            ].join(' ')}
          >
            {isSelected
              ? 'Inspecting'
              : isAutoUpdated
                ? 'Synced'
                : (relationLabel ?? 'Connected')}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
