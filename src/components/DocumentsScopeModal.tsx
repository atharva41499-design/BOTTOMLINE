import {X} from 'lucide-react';
import {DOCUMENT_CATALOG} from '../engine/registry';

export function DocumentsScopeModal({onClose}: {onClose: () => void}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="documents-scope-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-3xl overflow-y-auto border border-slate-300 bg-white p-6 text-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Document Engine Architecture · Multi-Jurisdiction Scope
            </p>
            <h2
              id="documents-scope-title"
              className="mt-1 font-display text-xl font-bold text-slate-950"
            >
              Supported &amp; Planned Financial Documents
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close documents overview"
            className="border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          BOTTOMLINE models every document from structured field definitions, jurisdictional
          rules, and official source citations—never hardcoded click handlers. Documents across
          countries are never treated as identical equivalents; each follows its own national tax
          and payroll law.
        </p>

        <div className="mt-5 divide-y divide-slate-200 border border-slate-200">
          {DOCUMENT_CATALOG.map((doc) => (
            <div
              key={doc.id}
              className={[
                'flex flex-col justify-between gap-2 px-4 py-3 sm:flex-row sm:items-center',
                doc.status === 'active' ? 'bg-blue-50/55' : 'bg-white',
              ].join(' ')}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-slate-700">
                    {doc.countryCode}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{doc.countryName}</span>
                  <span aria-hidden="true">·</span>
                  <span className="capitalize">{doc.category}</span>
                </div>
                <p className="mt-0.5 text-sm font-semibold text-slate-950">
                  {doc.shortCode} &mdash; {doc.title}
                </p>
                <p className="mt-0.5 text-xs text-slate-600">{doc.summary}</p>
              </div>

              <div className="shrink-0">
                {doc.status === 'active' ? (
                  <button
                    type="button"
                    onClick={onClose}
                    className="bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 cursor-pointer whitespace-nowrap"
                  >
                    Exploring Now
                  </button>
                ) : (
                  <span className="font-mono text-xs text-slate-400 whitespace-nowrap">
                    Planned module
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
