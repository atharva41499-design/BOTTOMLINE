import type {AppRoute} from '../hooks/useAppRoute';
import {useDocumentEngine} from './engine/DocumentEngineContext';

export type AppOverlayView = 'none' | 'wage-bridge' | 'roadmap';

export function TopBar({
  route,
  onNavigate,
  onClearOverlay,
  onOpenAssistant,
}: {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onClearOverlay: () => void;
  onOpenAssistant: () => void;
}) {
  const {setActiveSide, isGuidedTour, startGuidedTour, stopGuidedTour} = useDocumentEngine();

  const isHome = route === '/';
  const isW2 = route === '/w2' || route === '/w2/notice';
  const is1099 = route === '/1099' || route === '/1099/instructions';
  const isDocRoute = isW2 || is1099;

  const navItems: Array<{route: AppRoute; label: string; active: boolean}> = [
    {route: '/', label: 'All Reports', active: false},
    {route: '/w2', label: 'US W-2', active: isW2},
    {route: '/1099', label: 'US 1099-NEC', active: is1099},
    {route: '/simulator', label: 'Pub 15-T & W-4', active: route === '/simulator'},
    {route: '/reference', label: '2027 Reference', active: route === '/reference'},
  ];

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single wordmark returning to front page */}
        <button
          type="button"
          onClick={() => {
            onClearOverlay();
            onNavigate('/');
          }}
          className="font-display text-lg font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
        >
          BOTTOMLINE
        </button>

        {/* Zone 2: Multi-page route links (strict 5-link budget) */}
        {!isHome ? (
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {navItems.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => {
                  onClearOverlay();
                  if (item.route === '/w2' || item.route === '/1099') {
                    setActiveSide('front');
                  }
                  onNavigate(item.route);
                }}
                className={[
                  'whitespace-nowrap shrink-0 transition-colors hover:text-slate-950 cursor-pointer',
                  item.active
                    ? 'text-slate-950 underline decoration-blue-700 decoration-2 underline-offset-4'
                    : '',
                ].join(' ')}
              >
                {item.label}
              </button>
            ))}
          </nav>
        ) : (
          <div className="hidden md:block" />
        )}

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          {isDocRoute ? (
            <button
              type="button"
              onClick={() => {
                onClearOverlay();
                onNavigate(is1099 ? '/1099' : '/w2');
                setActiveSide('front');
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
          ) : (
            <button
              type="button"
              onClick={onOpenAssistant}
              className="border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-900 transition-colors hover:border-slate-950 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
            >
              Ask Assistant
            </button>
          )}
        </div>
      </div>

      {/* Compact sub-navigation on mobile inner pages so every route stays one tap away */}
      {!isHome && (
        <nav
          aria-label="Mobile page navigation"
          className="flex items-center gap-4 overflow-x-auto border-t border-slate-100 px-4 py-2 text-xs font-medium text-slate-600 md:hidden"
        >
          {navItems.map((item) => (
            <button
              key={item.route}
              type="button"
              onClick={() => {
                onClearOverlay();
                if (item.route === '/w2' || item.route === '/1099') {
                  setActiveSide('front');
                }
                onNavigate(item.route);
              }}
              className={[
                'whitespace-nowrap shrink-0 cursor-pointer',
                item.active ? 'font-bold text-blue-700' : 'hover:text-slate-950',
              ].join(' ')}
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
