import {useDocumentEngine} from './engine/DocumentEngineContext';

export type AppWorkspaceMode = 'w2-front' | 'w2-back' | 'pub15t-simulator';
export type AppOverlayView = 'none' | 'wage-bridge' | 'roadmap';

export function TopBar({
  isHome,
  workspaceMode,
  activeOverlay,
  onGoHome,
  onChangeWorkspaceMode,
  onSelectOverlay,
  onOpenAssistant,
}: {
  isHome: boolean;
  workspaceMode: AppWorkspaceMode;
  activeOverlay: AppOverlayView;
  onGoHome: () => void;
  onChangeWorkspaceMode: (mode: AppWorkspaceMode) => void;
  onSelectOverlay: (view: AppOverlayView) => void;
  onOpenAssistant: () => void;
}) {
  const {
    setActiveSide,
    isGuidedTour,
    startGuidedTour,
    stopGuidedTour,
  } = useDocumentEngine();

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single wordmark returning to front page */}
        <button
          type="button"
          onClick={onGoHome}
          className="font-display text-lg font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
        >
          BOTTOMLINE
        </button>

        {/* Zone 2: Minimal navigation (only when inside a report workspace) */}
        {!isHome ? (
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={onGoHome}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-950 cursor-pointer"
            >
              All Reports
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectOverlay('none');
                onChangeWorkspaceMode('w2-front');
                setActiveSide('front');
              }}
              className={[
                'whitespace-nowrap shrink-0 transition-colors hover:text-slate-950 cursor-pointer',
                activeOverlay === 'none' && workspaceMode !== 'pub15t-simulator'
                  ? 'text-slate-950 underline decoration-blue-700 decoration-2 underline-offset-4'
                  : '',
              ].join(' ')}
            >
              US W-2
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectOverlay('none');
                onChangeWorkspaceMode('pub15t-simulator');
              }}
              className={[
                'whitespace-nowrap shrink-0 transition-colors hover:text-slate-950 cursor-pointer',
                workspaceMode === 'pub15t-simulator'
                  ? 'text-slate-950 underline decoration-blue-700 decoration-2 underline-offset-4'
                  : '',
              ].join(' ')}
            >
              Pub 15-T &amp; W-4
            </button>

            <button
              type="button"
              onClick={onOpenAssistant}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-blue-700 cursor-pointer"
            >
              Ask Assistant
            </button>
          </nav>
        ) : (
          <div className="hidden md:block" />
        )}

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          {isHome ? (
            <button
              type="button"
              onClick={onOpenAssistant}
              className="border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-900 transition-colors hover:border-slate-950 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
            >
              Ask Assistant
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onSelectOverlay('none');
                onChangeWorkspaceMode('w2-front');
                if (isGuidedTour) {
                  stopGuidedTour();
                } else {
                  startGuidedTour();
                }
              }}
              className={[
                'px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700',
                isGuidedTour
                  ? 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-50'
                  : 'bg-slate-950 text-white hover:bg-slate-800',
              ].join(' ')}
            >
              {isGuidedTour ? 'Exit Tour' : 'Guided Tour'}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
