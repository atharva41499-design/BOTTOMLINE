import React, {useCallback} from 'react';
import {HelpCircle} from 'lucide-react';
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
    selectField,
    setHoveredField,
    registerFieldElement,
    getField,
    isRelatedToSelected,
    getRelationshipLabelFor,
  } = useDocumentEngine();

  const field = getField(fieldId);
  const isSelected = selectedFieldId === fieldId;
  const isRelated = showRelationships && isRelatedToSelected(fieldId);
  const relationLabel = isRelated ? getRelationshipLabelFor(fieldId) : null;
  const isHovered = hoveredFieldId === fieldId;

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
    'group relative w-full text-left transition-all duration-150',
    isDimmedBySpotlight ? 'opacity-35' : 'opacity-100',
    isSelected
      ? 'bg-blue-50 ring-2 ring-inset ring-blue-700 shadow-sm z-20'
      : isRelated
        ? 'bg-emerald-50/85 ring-1 ring-inset ring-emerald-700/70 z-10'
        : isHovered
          ? 'bg-blue-50/45 ring-1 ring-inset ring-blue-400/60 z-10'
          : 'hover:bg-blue-50/35',
    className,
  ]
    .filter(Boolean)
    .join(' ');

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
        {children}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            selectField(isSelected ? null : fieldId);
          }}
          aria-label={`Explain ${field.displayLabel}`}
          title={`Explain ${field.displayLabel}`}
          className={[
            'absolute right-1 top-1 z-20 inline-flex items-center justify-center p-0.5 transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700',
            isSelected
              ? 'text-blue-700 opacity-100'
              : 'text-slate-400 opacity-65 hover:text-blue-700 hover:opacity-100',
          ].join(' ')}
        >
          <HelpCircle className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  return (
    <button
      ref={btnRefCallback}
      type="button"
      data-field-id={fieldId}
      aria-pressed={isSelected}
      aria-label={`${field.displayLabel}${
        typeof field.sampleValue === 'string' && field.sampleValue
          ? `: ${field.sampleValue.replace(/\n/g, ', ')}`
          : ''
      }`}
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
      {children}

      {badgePosition !== 'none' && (isSelected || isRelated) && (
        <span
          aria-hidden="true"
          className={[
            'pointer-events-none absolute right-1 px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-tight leading-none',
            badgePosition === 'bottom-right' ? 'bottom-1' : 'top-1',
            isSelected
              ? 'bg-blue-700 text-white'
              : 'border border-emerald-700/50 bg-emerald-100 text-emerald-950',
          ].join(' ')}
        >
          {isSelected ? 'Inspecting' : relationLabel ?? 'Connected'}
        </span>
      )}
    </button>
  );
}
