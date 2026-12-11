import {useCallback, useEffect, useMemo, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  Calculator,
  CheckCircle2,
  Eye,
  MessageSquare,
  Pencil,
} from 'lucide-react';
import {AnchoredExplanationDialog} from './components/engine/AnchoredExplanationDialog';
import {
  DocumentEngineProvider,
  useDocumentEngine,
} from './components/engine/DocumentEngineContext';
import {DocumentsScopeModal} from './components/DocumentsScopeModal';
import {Form1099OptionsDropdown} from './components/Form1099OptionsDropdown';
import {FrontPage} from './components/FrontPage';
import {Pub15TSimulator} from './components/Pub15TSimulator';
import {ReferenceGuidePage} from './components/ReferenceGuidePage';
import {TaxAssistantDrawer} from './components/TaxAssistantDrawer';
import {TopBar, type AppOverlayView} from './components/TopBar';
import {W2OptionsDropdown} from './components/W2OptionsDropdown';
import {WageBridgePanel} from './components/WageBridgePanel';
import {US_1099_NEC_2027_DOCUMENT} from './documents/us-1099-nec-2027';
import {Form1099InstructionsBackRenderer} from './documents/us-1099-nec-2027/Form1099InstructionsBackRenderer';
import {Form1099SheetRenderer} from './documents/us-1099-nec-2027/Form1099SheetRenderer';
import {US_W2_2025_DOCUMENT} from './documents/us-w2-2025';
import {W2NoticeBackRenderer} from './documents/us-w2-2025/W2NoticeBackRenderer';
import {W2SheetRenderer} from './documents/us-w2-2025/W2SheetRenderer';
import {parseAmount} from './documents/us-w2-2025/w2LiveState';
import {useAppRoute, type AppRoute} from './hooks/useAppRoute';
import type {Pub15TSimulationInput, Pub15TSimulationResult} from './simulation/pub15t2027';

const SPOTLIGHT_LABELS: Record<string, string> = {
  identity: 'Identity & Party Details',
  'wages-taxes': 'Wages & Taxes (1–11)',
  'benefits-adjustments': 'Benefits & Codes (12–14)',
  'state-local': 'State & Local (15–20)',
  compensation: 'Compensation (1a–3)',
  taxes: 'Backup Withholding (4)',
  state: 'State Tax (5–7)',
};

function fmtUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function WorkspaceContent({
  route,
  navigate,
}: {
  route: AppRoute;
  navigate: (nextRoute: AppRoute) => void;
}) {
  const {
    document,
    selectedFieldId,
    selectField,
    setActiveSide,
    activeSpotlight,
    setActiveSpotlight,
    interactionMode,
    setInteractionMode,
    isUsingSample,
    w2Values,
    liveAnalysis,
    form1099Values,
    form1099Analysis,
    isGuidedTour,
    stepGuidedTour,
    stopGuidedTour,
    exploredFieldIds,
    getField,
  } = useDocumentEngine();

  const prefersReducedMotion = useReducedMotion();

  const [activeOverlay, setActiveOverlay] = useState<AppOverlayView>('none');
  const [assistantOpen, setAssistantOpen] = useState<boolean>(false);
  const [assistantPrefill, setAssistantPrefill] = useState<string | null>(null);
  const [simSnapshot, setSimSnapshot] = useState<string | undefined>(undefined);
  const [w2SeedTrigger, setW2SeedTrigger] = useState<number>(0);

  const totalFields = useMemo(() => Object.keys(document.fields).length, [document.fields]);
  const selectedField = selectedFieldId ? getField(selectedFieldId) : undefined;
  const isW2Route = route === '/w2' || route === '/w2/notice';
  const is1099Route = route === '/1099' || route === '/1099/instructions';
  const isDocRoute = isW2Route || is1099Route;
  const activeSide =
    route === '/w2/notice' || route === '/1099/instructions' ? 'back' : 'front';

  // Keep DocumentEngineContext activeSide synced with URL route
  useEffect(() => {
    setActiveSide(
      route === '/w2/notice' || route === '/1099/instructions' ? 'back' : 'front'
    );
  }, [route, setActiveSide]);

  const navigateClean = useCallback(
    (nextRoute: AppRoute) => {
      const targetIsDoc =
        nextRoute === '/w2' ||
        nextRoute === '/w2/notice' ||
        nextRoute === '/1099' ||
        nextRoute === '/1099/instructions';
      if (!targetIsDoc) {
        selectField(null);
        stopGuidedTour();
      }
      setActiveOverlay('none');
      navigate(nextRoute);
    },
    [navigate, selectField, stopGuidedTour]
  );

  const handleSwitchW2Side = useCallback(
    (side: 'front' | 'back') => {
      setActiveOverlay('none');
      if (side === 'back') {
        navigate('/w2/notice');
        if (!selectedFieldId || !selectedFieldId.startsWith('w2-notice-')) {
          selectField('w2-notice-file');
        }
      } else {
        navigate('/w2');
      }
    },
    [navigate, selectField, selectedFieldId]
  );

  const handleSwitch1099Side = useCallback(
    (side: 'front' | 'back') => {
      setActiveOverlay('none');
      if (side === 'back') {
        navigate('/1099/instructions');
        if (!selectedFieldId || !selectedFieldId.startsWith('1099-inst-')) {
          selectField('1099-inst-recipient');
        }
      } else {
        navigate('/1099');
      }
    },
    [navigate, selectField, selectedFieldId]
  );

  const openSimulatorFromW2 = useCallback(() => {
    selectField(null);
    stopGuidedTour();
    setActiveOverlay('none');
    setW2SeedTrigger((n) => n + 1);
    navigate('/simulator');
  }, [navigate, selectField, stopGuidedTour]);

  const handleSimulationChange = useCallback(
    (simInput: Pub15TSimulationInput, simResult: Pub15TSimulationResult) => {
      setSimSnapshot(
        `2027 Pub 15-T: Gross $${simInput.grossAnnualSalary.toLocaleString()}/yr, ${
          simInput.payFrequency
        } (${simResult.periodsPerYear} pay periods), Pre-tax $${(
          simInput.preTaxRetirementAnnual + simInput.preTaxBenefitsAnnual
        ).toLocaleString()}/yr, W-4 Filing Status: ${simInput.filingStatus}, Step 2(c) checked: ${
          simInput.step2Checkbox ? 'Yes' : 'No'
        }, Children <17 ($2,200 each): ${simInput.qualifyingChildrenUnder17}, Other dependents: ${
          simInput.otherDependents
        }, Step 4(a)/4(b)/4(c): $${simInput.step4aOtherIncomeAnnual}/$${
          simInput.step4bDeductionsAnnual
        }/$${simInput.step4cExtraWithholdingPerPay}. Federal tax withheld/check = $${simResult.federalWithholdingPerPay.toFixed(
          2
        )} ($${simResult.federalWithholdingAnnual.toFixed(2)}/yr, top marginal ${Math.round(
          simResult.topMarginalRate * 100
        )}%).`
      );
    },
    []
  );

  const handleAskAboutField = useCallback(
    (label: string) => {
      const formLabel = is1099Route ? '2027 Form 1099-NEC' : '2027 W-2';
      setAssistantPrefill(
        `Explain "${label}" on my ${formLabel} in simple terms and how it affects my taxes.`
      );
      setAssistantOpen(true);
    },
    [is1099Route]
  );

  const handleAskFromSimulator = useCallback((summary: string) => {
    setSimSnapshot(summary);
    setAssistantPrefill(
      'Looking at my current 2027 Form W-4 and Publication 15-T calculation, why is this exact amount of federal income tax being withheld per paycheck?'
    );
    setAssistantOpen(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (assistantOpen) {
          setAssistantOpen(false);
          return;
        }
        if (activeOverlay !== 'none') {
          setActiveOverlay('none');
          return;
        }
        if (selectedFieldId) {
          selectField(null);
          return;
        }
      }
      if (
        isDocRoute &&
        (isGuidedTour || selectedFieldId) &&
        !(
          e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLTextAreaElement ||
          e.target instanceof HTMLSelectElement
        )
      ) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepGuidedTour('next');
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepGuidedTour('prev');
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activeOverlay,
    assistantOpen,
    isDocRoute,
    isGuidedTour,
    selectedFieldId,
    selectField,
    stepGuidedTour,
  ]);

  const assistantContextLabel =
    route === '/'
      ? 'BOTTOMLINE · Report Index (2027)'
      : route === '/simulator'
        ? '2027 Publication 15-T & Form W-4 Simulator'
        : route === '/reference'
          ? '2027 IRS Box 12 Codes & Tax Tables'
          : selectedField
            ? `${selectedField.code ?? document.shortCode} · ${selectedField.displayLabel}`
            : is1099Route
              ? isUsingSample
                ? '2027 IRS Form 1099-NEC (Sample)'
                : 'Your Entered 2027 Form 1099-NEC'
              : isUsingSample
                ? '2027 IRS Form W-2 (Sample)'
                : 'Your Entered 2027 Form W-2';

  const assistantContextPayload = useMemo(() => {
    const box12Codes = [w2Values.box12a, w2Values.box12b, w2Values.box12c, w2Values.box12d]
      .filter((s) => s.code || s.amount)
      .map((s) => `${s.code || '?'}=$${s.amount || '0'}`)
      .join(', ');
    const liveW2Summary = `${isUsingSample ? 'Sample' : 'User-entered'} 2027 W-2: Box 1 Wages=$${
      w2Values.box1 || '0'
    }, Box 2 Fed Withheld=$${w2Values.box2 || '0'}, Box 3 SS Wages=$${
      w2Values.box3 || '0'
    }, Box 4 SS Tax=$${w2Values.box4 || '0'}, Box 5 Medicare Wages=$${
      w2Values.box5 || '0'
    }, Box 6 Medicare Tax=$${w2Values.box6 || '0'}${
      box12Codes ? `, Box 12: ${box12Codes}` : ''
    }${w2Values.stateRow1.state ? `, State=${w2Values.stateRow1.state} ($${w2Values.stateRow1.stateTax || '0'} tax)` : ''}.`;

    const live1099Summary = `${isUsingSample ? 'Sample' : 'User-entered'} 2027 Form 1099-NEC: Box 1a Nonemployee Comp=$${
      form1099Values.box1a || '0'
    }, Est. Schedule C Expenses=$${form1099Values.estimatedExpenses || '0'}, Net Profit=$${form1099Analysis.netScheduleCProfit.toFixed(
      2
    )}, Est. SE Tax (15.3%)=$${form1099Analysis.totalSelfEmploymentTax.toFixed(
      2
    )}, Est. 20% QBI Deduction=$${form1099Analysis.estimatedQbiDeduction.toFixed(
      2
    )}, Box 4 Backup Withholding=$${form1099Values.box4 || '0'}, Quarterly 1040-ES=$${form1099Analysis.recommendedQuarterly1040ES.toFixed(
      2
    )}.`;

    const fieldDetail = selectedField
      ? `${selectedField.code ?? ''} ${selectedField.displayLabel} (Value: ${String(
          selectedField.sampleValue ?? 'Blank'
        )}) — ${selectedField.explanation.whatIsThis} | `
      : '';

    return {
      activeView:
        route === '/'
          ? 'BOTTOMLINE Front Page (2027 US Forms W-2 & 1099-NEC directory)'
          : route === '/simulator'
            ? '2027 IRS Publication 15-T & Form W-4 Withholding Simulator'
            : route === '/reference'
              ? '2027 IRS Box 12 Codes, Tax Brackets & W-2 Copies Reference'
              : route === '/1099/instructions'
                ? '2027 IRS Form 1099-NEC Copy B — Reverse Side (Instructions for Recipient)'
                : route === '/1099'
                  ? '2027 IRS Form 1099-NEC Copy B — Interactive Document'
                  : activeSide === 'back'
                    ? '2027 IRS Form W-2 Copy B — Reverse Side (Notice to Employee)'
                    : '2027 IRS Form W-2 Copy B — Interactive Document',
      selectedFieldSummary: `${fieldDetail}${is1099Route ? live1099Summary : liveW2Summary}`,
      simulatorSummary: simSnapshot,
    };
  }, [
    activeSide,
    form1099Analysis.estimatedQbiDeduction,
    form1099Analysis.netScheduleCProfit,
    form1099Analysis.recommendedQuarterly1040ES,
    form1099Analysis.totalSelfEmploymentTax,
    form1099Values.box1a,
    form1099Values.box4,
    form1099Values.estimatedExpenses,
    is1099Route,
    isUsingSample,
    route,
    selectedField,
    simSnapshot,
    w2Values,
  ]);

  const pageMeta =
    route === '/simulator'
      ? {
          title: 'IRS Publication 15-T & Form W-4 Simulator, 2027',
          subtitle:
            'Model how your salary, pay frequency, and 2027 W-4 setup determine federal income tax withheld per paycheck.',
        }
      : route === '/reference'
        ? {
            title: '2027 IRS Codes, Tax Brackets & W-2 Copies',
            subtitle:
              'Official 2027 Box 12 codes (including OBBBA TP, TT, TA), Rev. Proc. 2026-35 brackets, and all six W-2 copies.',
          }
        : route === '/1099/instructions'
          ? {
              title: 'Form 1099-NEC · Instructions for Recipient (2027)',
              subtitle:
                'Click any paragraph printed on the back of Copy B to understand Schedule C, 15.3% SE tax, Sec. 199A QBI, and backup withholding.',
            }
          : route === '/1099'
            ? {
                title: `IRS Form 1099-NEC, ${document.taxYear}`,
                subtitle:
                  interactionMode === 'edit'
                    ? 'Enter your Box 1a freelance pay and Schedule C expenses—Self-Employment tax, QBI, and quarterly 1040-ES update live.'
                    : 'Click any box, TIN, OBBBA tip/overtime sub-box, or notice on Copy B—or switch to Fill My 1099.',
              }
            : route === '/w2/notice'
              ? {
                  title: 'Form W-2 · Reverse Side Notice (2027)',
                  subtitle:
                    'Click any IRS paragraph printed on the back of Copy B to understand filing rules, EITC, SSN masking, and Form W-2c.',
                }
              : {
                  title: `IRS Form W-2, ${document.taxYear}`,
                  subtitle:
                    interactionMode === 'edit'
                      ? 'Type your own W-2 numbers, state, and codes directly into the boxes—linked taxes ripple and recalculate dynamically.'
                      : 'Click any box, code, checkbox, or heading on the form to open its explanation—or switch to Fill My W-2.',
                };

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-slate-900 flex flex-col">
      <TopBar
        route={route}
        onNavigate={navigateClean}
        onClearOverlay={() => setActiveOverlay('none')}
        onOpenAssistant={() => setAssistantOpen(true)}
      />

      <AnimatePresence mode="wait">
        {route === '/' ? (
          <motion.main
            key="page-home"
            initial={prefersReducedMotion ? false : {opacity: 0, y: 8}}
            animate={{opacity: 1, y: 0}}
            exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, y: -6}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-1 flex-col"
          >
            <FrontPage
              onOpenUSW2={() => navigateClean('/w2')}
              onOpenUS1099={() => navigateClean('/1099')}
              onOpenSimulator={() => navigateClean('/simulator')}
              onOpenReference={() => navigateClean('/reference')}
            />
          </motion.main>
        ) : (
          <motion.main
            key={
              route === '/w2/notice'
                ? 'page-w2-back'
                : route === '/1099/instructions'
                  ? 'page-1099-back'
                  : `page-${route}`
            }
            initial={prefersReducedMotion ? false : {opacity: 0, y: 8}}
            animate={{opacity: 1, y: 0}}
            exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, y: -6}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-5 sm:px-6 lg:px-8"
          >
            {/* Clean Multi-Page Header & Toolbar */}
            <div className="mx-auto mb-5 flex max-w-[1040px] flex-col gap-3 border-b border-slate-200/90 pb-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <button
                    type="button"
                    onClick={() => navigateClean('/')}
                    className="inline-flex items-center gap-1 font-medium text-slate-700 hover:text-blue-700 cursor-pointer"
                  >
                    <ArrowLeft className="h-3 w-3" />
                    All Reports
                  </button>
                  <span aria-hidden="true">·</span>
                  <span>United States</span>
                  <span aria-hidden="true">·</span>
                  <span>Tax Year {document.taxYear}</span>
                  {isDocRoute && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {exploredFieldIds.size} of {totalFields} explored
                      </span>
                      {!isUsingSample && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-blue-700">
                            {is1099Route ? 'Custom 1099-NEC Active' : 'Custom W-2 Active'}
                          </span>
                        </>
                      )}
                    </>
                  )}
                </div>
                <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-[26px]">
                  {pageMeta.title}
                </h1>
                <p className="mt-0.5 text-sm text-slate-600">{pageMeta.subtitle}</p>
              </div>

              {/* Clean Action Controls */}
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {route === '/simulator' || route === '/reference' ? (
                  <button
                    type="button"
                    onClick={() => navigateClean('/w2')}
                    className="inline-flex items-center gap-1.5 border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:border-slate-950 cursor-pointer whitespace-nowrap"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back to Form W-2
                  </button>
                ) : (
                  <>
                    {activeSide === 'front' && (
                      <div
                        role="group"
                        aria-label={`${document.shortCode} interaction mode`}
                        className="inline-flex border border-slate-300 bg-white p-0.5"
                      >
                        <button
                          type="button"
                          onClick={() => setInteractionMode('explore')}
                          className={[
                            'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer',
                            interactionMode === 'explore'
                              ? 'bg-slate-950 text-white'
                              : 'text-slate-600 hover:text-slate-950',
                          ].join(' ')}
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Explore
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            selectField(null);
                            setInteractionMode('edit');
                          }}
                          className={[
                            'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer',
                            interactionMode === 'edit'
                              ? 'bg-blue-700 text-white'
                              : 'text-slate-600 hover:text-slate-950',
                          ].join(' ')}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          {is1099Route ? 'Fill My 1099' : 'Fill My W-2'}
                        </button>
                      </div>
                    )}

                    {is1099Route ? (
                      <Form1099OptionsDropdown
                        onSwitchSide={handleSwitch1099Side}
                        onOpenReference={() => navigateClean('/reference')}
                      />
                    ) : (
                      <W2OptionsDropdown
                        onSwitchSide={handleSwitchW2Side}
                        onOpenWageBridge={() => {
                          if (route !== '/w2') navigate('/w2');
                          setActiveOverlay(
                            activeOverlay === 'wage-bridge' ? 'none' : 'wage-bridge'
                          );
                        }}
                        onOpenPub15T={openSimulatorFromW2}
                        onOpenReference={() => navigateClean('/reference')}
                      />
                    )}
                  </>
                )}

                <button
                  type="button"
                  onClick={() => setAssistantOpen(true)}
                  className="inline-flex items-center gap-1.5 border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 hover:border-blue-700 hover:text-blue-700 whitespace-nowrap cursor-pointer md:hidden"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  Ask AI
                </button>
              </div>
            </div>

            {route === '/simulator' ? (
              <Pub15TSimulator
                onAskAssistant={handleAskFromSimulator}
                onSimulationChange={handleSimulationChange}
                w2SeedTrigger={w2SeedTrigger}
              />
            ) : route === '/reference' ? (
              <ReferenceGuidePage
                onOpenW2={() => navigateClean('/w2')}
                onOpen1099={() => navigateClean('/1099')}
                onOpenSimulator={openSimulatorFromW2}
              />
            ) : is1099Route ? (
              <div className="mx-auto max-w-[1040px]">
                {activeSide === 'front' && activeSpotlight !== 'all' && (
                  <div className="mb-3 flex items-center justify-between text-xs text-slate-600">
                    <span>
                      Focused on{' '}
                      <strong className="text-slate-950">
                        {SPOTLIGHT_LABELS[activeSpotlight] ?? activeSpotlight}
                      </strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveSpotlight('all')}
                      className="font-medium text-blue-700 hover:underline cursor-pointer"
                    >
                      Show all boxes
                    </button>
                  </div>
                )}

                {activeSide === 'front' ? (
                  <Form1099SheetRenderer />
                ) : (
                  <Form1099InstructionsBackRenderer />
                )}

                {/* Live 2027 Form 1099-NEC Schedule C / SE / Sec. 199A QBI & 1040-ES Summary Strip */}
                {activeSide === 'front' && (
                  <section
                    aria-label="Live 1099-NEC Schedule SE and quarterly tax summary"
                    className="mt-4 border border-slate-300 bg-white p-4"
                  >
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                      <div className="grid flex-1 grid-cols-2 gap-4 sm:grid-cols-4">
                        <div>
                          <span className="text-[11px] font-medium text-slate-500">
                            Net Schedule C Profit
                          </span>
                          <p className="mt-0.5 font-mono text-sm font-bold text-slate-950 tabular-nums">
                            {fmtUsd(form1099Analysis.netScheduleCProfit)}
                          </p>
                          <span className="block font-mono text-[10.5px] text-slate-500 tabular-nums">
                            Box 1a − {fmtUsd(form1099Analysis.estimatedExpenses)} exp
                          </span>
                        </div>
                        <div>
                          <span className="text-[11px] font-medium text-slate-500">
                            15.3% Self-Employment Tax
                          </span>
                          <div className="mt-0.5 flex items-center gap-1.5">
                            <span className="font-mono text-sm font-bold text-blue-700 tabular-nums">
                              {fmtUsd(form1099Analysis.totalSelfEmploymentTax)}
                            </span>
                            {form1099Analysis.box1a > 0 && (
                              <CheckCircle2
                                aria-label="Calculated on 92.35% of net Schedule C earnings"
                                className="h-3.5 w-3.5 shrink-0 text-emerald-700"
                              />
                            )}
                          </div>
                          <span className="block font-mono text-[10.5px] text-slate-500 tabular-nums">
                            50% ded: {fmtUsd(form1099Analysis.deductibleHalfSETax)}
                          </span>
                        </div>
                        <div>
                          <span className="text-[11px] font-medium text-slate-500">
                            Sec. 199A QBI Deduction (20%)
                          </span>
                          <p className="mt-0.5 font-mono text-sm font-bold text-slate-950 tabular-nums">
                            {fmtUsd(form1099Analysis.estimatedQbiDeduction)}
                          </p>
                          <span className="block font-mono text-[10.5px] text-slate-500 tabular-nums">
                            Std ded: {fmtUsd(form1099Analysis.standardDeduction2027)}
                          </span>
                        </div>
                        <div>
                          <span className="text-[11px] font-medium text-slate-500">
                            Est. Quarterly 1040-ES
                          </span>
                          <p className="mt-0.5 font-mono text-sm font-bold text-slate-950 tabular-nums">
                            {fmtUsd(form1099Analysis.recommendedQuarterly1040ES)}
                            <span className="ml-1 text-[11px] font-normal text-slate-500">
                              /qtr
                            </span>
                          </p>
                          <span className="block font-mono text-[10.5px] text-slate-500 tabular-nums">
                            Fed net due: {fmtUsd(form1099Analysis.remainingFederalBalanceDue)}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleSwitch1099Side('back')}
                          className="inline-flex items-center gap-1.5 border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:border-slate-950 cursor-pointer whitespace-nowrap"
                        >
                          Read Recipient Instructions
                        </button>
                      </div>
                    </div>

                    {form1099Analysis.notes.length > 0 && (
                      <div className="mt-3 space-y-1 border-t border-slate-100 pt-2.5 text-xs text-slate-600">
                        {form1099Analysis.notes.map((note) => (
                          <p key={note}>{note}</p>
                        ))}
                      </div>
                    )}
                  </section>
                )}

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500">
                  <span>
                    {isUsingSample
                      ? `Sample: ${document.sampleScenario.taxpayerName} · ${document.sampleScenario.employerName} (${document.sampleScenario.location})`
                      : 'Showing your entered 2027 Form 1099-NEC figures (saved locally in this browser)'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveOverlay('roadmap')}
                    className="font-medium text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-blue-700 cursor-pointer"
                  >
                    Supported documents &amp; global roadmap
                  </button>
                </div>
              </div>
            ) : (
              <div className="mx-auto max-w-[1040px]">
                {/* Quiet 1-line note if user filtered to a specific W-2 section */}
                {activeSide === 'front' && activeSpotlight !== 'all' && (
                  <div className="mb-3 flex items-center justify-between text-xs text-slate-600">
                    <span>
                      Focused on{' '}
                      <strong className="text-slate-950">
                        {SPOTLIGHT_LABELS[activeSpotlight] ?? activeSpotlight}
                      </strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveSpotlight('all')}
                      className="font-medium text-blue-700 hover:underline cursor-pointer"
                    >
                      Show all boxes
                    </button>
                  </div>
                )}

                {/* Optional Wage Bridge Drawer */}
                <AnimatePresence>
                  {activeOverlay === 'wage-bridge' && (
                    <motion.div
                      initial={prefersReducedMotion ? false : {opacity: 0, y: -8}}
                      animate={{opacity: 1, y: 0}}
                      exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, y: -8}}
                      transition={{duration: 0.18}}
                    >
                      <WageBridgePanel onClose={() => setActiveOverlay('none')} />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Full-Canvas Interactive W-2 Document Sheet */}
                {activeSide === 'front' ? <W2SheetRenderer /> : <W2NoticeBackRenderer />}

                {/* Live W-2 Calculation & Verification Summary Strip */}
                {activeSide === 'front' && (
                  <section
                    aria-label="Live W-2 calculation summary"
                    className="mt-4 border border-slate-300 bg-white p-4"
                  >
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                      <div className="grid flex-1 grid-cols-2 gap-4 sm:grid-cols-4">
                        <div>
                          <span className="text-[11px] font-medium text-slate-500">
                            Box 1 Federal Taxable
                          </span>
                          <p className="mt-0.5 font-mono text-sm font-bold text-slate-950 tabular-nums">
                            {fmtUsd(liveAnalysis.box1)}
                          </p>
                        </div>
                        <div>
                          <span className="text-[11px] font-medium text-slate-500">
                            Box 2 Fed Tax Withheld
                          </span>
                          <p className="mt-0.5 font-mono text-sm font-bold text-blue-700 tabular-nums">
                            {fmtUsd(liveAnalysis.box2)}
                            {liveAnalysis.box1 > 0 && (
                              <span className="ml-1.5 text-[11px] font-normal text-slate-500">
                                ({liveAnalysis.effectiveFedWithholdingPct.toFixed(1)}%)
                              </span>
                            )}
                          </p>
                        </div>
                        <div>
                          <span className="text-[11px] font-medium text-slate-500">
                            FICA Withheld (4 + 6)
                          </span>
                          <div className="mt-0.5 flex items-center gap-1.5">
                            <span className="font-mono text-sm font-bold text-slate-950 tabular-nums">
                              {fmtUsd(liveAnalysis.totalFicaWithheld)}
                            </span>
                            {liveAnalysis.box3 > 0 || liveAnalysis.box5 > 0 ? (
                              liveAnalysis.box4MatchesFormula && liveAnalysis.box6MatchesFormula ? (
                                <CheckCircle2
                                  aria-label="Matches 6.2% Social Security and 1.45% Medicare formula"
                                  className="h-3.5 w-3.5 shrink-0 text-emerald-700"
                                />
                              ) : (
                                <AlertTriangle
                                  aria-label="Differs from standard 6.2% / 1.45% FICA calculation"
                                  className="h-3.5 w-3.5 shrink-0 text-amber-600"
                                />
                              )
                            ) : null}
                          </div>
                        </div>
                        <div>
                          <span className="text-[11px] font-medium text-slate-500">
                            State &amp; Local Tax (17 + 19)
                          </span>
                          <p className="mt-0.5 font-mono text-sm font-bold text-slate-950 tabular-nums">
                            {fmtUsd(
                              parseAmount(w2Values.stateRow1.stateTax) +
                                parseAmount(w2Values.stateRow2.stateTax) +
                                parseAmount(w2Values.stateRow1.localTax) +
                                parseAmount(w2Values.stateRow2.localTax)
                            )}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={openSimulatorFromW2}
                          className="inline-flex items-center gap-1.5 bg-blue-700 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-800 cursor-pointer whitespace-nowrap"
                        >
                          <Calculator className="h-3.5 w-3.5" />
                          Check Box 2 in 2027 Pub 15-T
                        </button>
                      </div>
                    </div>

                    {liveAnalysis.notes.length > 0 && (
                      <div className="mt-3 space-y-1 border-t border-slate-100 pt-2.5 text-xs text-slate-600">
                        {liveAnalysis.notes.map((note) => (
                          <p key={note}>{note}</p>
                        ))}
                      </div>
                    )}
                  </section>
                )}

                {/* Quiet Sample Context & Document Roadmap Footer */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500">
                  <span>
                    {isUsingSample
                      ? `Sample: ${document.sampleScenario.taxpayerName} · ${document.sampleScenario.employerName} (${document.sampleScenario.location})`
                      : 'Showing your entered W-2 figures (saved locally in this browser)'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveOverlay('roadmap')}
                    className="font-medium text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-blue-700 cursor-pointer"
                  >
                    Supported documents &amp; global roadmap
                  </button>
                </div>
              </div>
            )}
          </motion.main>
        )}
      </AnimatePresence>

      {/* In-Place Anchored Explanation Dialog popping straight out of the clicked box */}
      {isDocRoute && (
        <AnchoredExplanationDialog
          onAskAboutField={handleAskAboutField}
          onOpenSimulator={openSimulatorFromW2}
        />
      )}

      {/* Docked Quick-Ask Button when Drawer Closed */}
      {!assistantOpen && (
        <button
          type="button"
          onClick={() => setAssistantOpen(true)}
          className="fixed bottom-5 right-5 z-40 hidden lg:inline-flex items-center gap-2 border border-slate-800 bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-blue-700 hover:border-blue-700 cursor-pointer"
        >
          <MessageSquare className="h-3.5 w-3.5" />
          Ask Assistant
        </button>
      )}

      {/* Gemini Tax & Document Assistant Drawer */}
      <TaxAssistantDrawer
        isOpen={assistantOpen}
        onClose={() => setAssistantOpen(false)}
        contextLabel={assistantContextLabel}
        contextPayload={assistantContextPayload}
        prefillPrompt={assistantPrefill}
        onClearPrefill={() => setAssistantPrefill(null)}
      />

      {/* Future Documents & Scope Modal */}
      {activeOverlay === 'roadmap' && (
        <DocumentsScopeModal onClose={() => setActiveOverlay('none')} />
      )}
    </div>
  );
}

export default function App() {
  const {route, navigate} = useAppRoute();
  const activeDocument =
    route === '/1099' || route === '/1099/instructions'
      ? US_1099_NEC_2027_DOCUMENT
      : US_W2_2025_DOCUMENT;

  return (
    <DocumentEngineProvider document={activeDocument}>
      <WorkspaceContent route={route} navigate={navigate} />
    </DocumentEngineProvider>
  );
}
