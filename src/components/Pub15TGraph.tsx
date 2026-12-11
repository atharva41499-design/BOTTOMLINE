import {useMemo, useState} from 'react';
import {
  evaluateTentativeAnnualTax,
  type BracketSliceResult,
  type RateBracketRow,
} from '../simulation/pub15t2027';

function fmtCurrency(n: number): string {
  return `$${n.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

function fmtExact(n: number): string {
  return `$${n.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function Pub15TGraph({
  adjustedAnnualWage,
  scheduleTable,
  bracketSlices,
  periodsPerYear,
  step3CreditsAnnual,
  step4cExtraPerPay,
}: {
  adjustedAnnualWage: number;
  scheduleTable: RateBracketRow[];
  bracketSlices: BracketSliceResult[];
  periodsPerYear: number;
  step3CreditsAnnual: number;
  step4cExtraPerPay: number;
}) {
  const [hoverWage, setHoverWage] = useState<number | null>(null);
  const [yMode, setYMode] = useState<'per_pay' | 'annual'>('per_pay');

  const maxWage = useMemo(() => {
    const base = Math.max(160000, Math.ceil((adjustedAnnualWage * 1.35) / 25000) * 25000);
    return Math.min(800000, base);
  }, [adjustedAnnualWage]);

  const width = 640;
  const height = 270;
  const padL = 62;
  const padR = 20;
  const padT = 20;
  const padB = 38;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const computeDisplayedTax = (wage: number) => {
    const {annualTax} = evaluateTentativeAnnualTax(wage, scheduleTable);
    const afterCreditsAnnual = Math.max(0, annualTax - step3CreditsAnnual);
    const finalAnnual = afterCreditsAnnual + step4cExtraPerPay * periodsPerYear;
    return yMode === 'per_pay' ? finalAnnual / periodsPerYear : finalAnnual;
  };

  const maxTaxY = useMemo(() => {
    const top = computeDisplayedTax(maxWage);
    return Math.max(100, top * 1.12);
  }, [maxWage, scheduleTable, yMode, periodsPerYear, step3CreditsAnnual, step4cExtraPerPay]);

  const toX = (wage: number) => padL + (Math.min(maxWage, Math.max(0, wage)) / maxWage) * plotW;
  const toY = (taxVal: number) =>
    padT + plotH - (Math.min(maxTaxY, Math.max(0, taxVal)) / maxTaxY) * plotH;

  const curvePoints = useMemo(() => {
    const knots = new Set<number>([0, maxWage]);
    for (const row of scheduleTable) {
      if (row.min <= maxWage) knots.add(row.min);
      if (row.max !== null && row.max <= maxWage) knots.add(row.max);
    }
    const sorted = Array.from(knots).sort((a, b) => a - b);
    return sorted.map((w) => ({
      wage: w,
      tax: computeDisplayedTax(w),
    }));
  }, [maxWage, scheduleTable, yMode, periodsPerYear, step3CreditsAnnual, step4cExtraPerPay]);

  const linePath = curvePoints
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(pt.wage).toFixed(1)} ${toY(pt.tax).toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${toX(maxWage).toFixed(1)} ${(padT + plotH).toFixed(
    1
  )} L ${toX(0).toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;

  const currentTaxVal = computeDisplayedTax(adjustedAnnualWage);
  const activeWage = hoverWage !== null ? hoverWage : adjustedAnnualWage;
  const activeTaxVal = computeDisplayedTax(activeWage);
  const activeSliceInfo = evaluateTentativeAnnualTax(activeWage, scheduleTable);

  const visibleBracketBands = scheduleTable.filter((row) => row.min < maxWage);

  return (
    <div className="border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          <h3 className="font-display text-sm font-semibold text-slate-950">
            2027 Publication 15-T Withholding Curve &amp; Tax Brackets
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            Move across the chart to inspect how each 2027 marginal bracket bends your withholding.
          </p>
        </div>

        <div
          role="group"
          aria-label="Graph vertical axis unit"
          className="inline-flex border border-slate-300 bg-slate-50 p-0.5"
        >
          <button
            type="button"
            onClick={() => setYMode('per_pay')}
            className={[
              'px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer',
              yMode === 'per_pay' ? 'bg-slate-950 text-white' : 'text-slate-600 hover:text-slate-950',
            ].join(' ')}
          >
            Per Paycheck
          </button>
          <button
            type="button"
            onClick={() => setYMode('annual')}
            className={[
              'px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer',
              yMode === 'annual' ? 'bg-slate-950 text-white' : 'text-slate-600 hover:text-slate-950',
            ].join(' ')}
          >
            Annual Total
          </button>
        </div>
      </div>

      {/* Live readout strip */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 bg-slate-50 px-3 py-2 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium text-slate-500">
            {hoverWage !== null ? 'Inspecting Adjusted Wage:' : 'Your Adjusted Wage (Line 1i):'}
          </span>
          <span className="font-mono font-semibold text-slate-950 tabular-nums">
            {fmtCurrency(activeWage)}
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span className="font-medium text-blue-700">
            Top Bracket: {Math.round(activeSliceInfo.topRate * 100)}%
          </span>
        </div>
        <div className="font-mono font-bold text-slate-950 tabular-nums">
          {fmtExact(activeTaxVal)} {yMode === 'per_pay' ? '/ paycheck' : '/ year'}
        </div>
      </div>

      <div className="mt-2 w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full select-none"
          role="img"
          aria-label="IRS Publication 15-T withholding rate curve by adjusted annual wage"
          onMouseLeave={() => setHoverWage(null)}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const relX = ((e.clientX - rect.left) / rect.width) * width;
            const clamped = Math.max(0, Math.min(plotW, relX - padL));
            setHoverWage(Math.round((clamped / plotW) * maxWage));
          }}
        >
          {/* Bracket background bands */}
          {visibleBracketBands.map((row, idx) => {
            const x1 = toX(row.min);
            const x2 = toX(row.max ?? maxWage);
            const bandW = Math.max(0, x2 - x1);
            const fill =
              row.rate === 0
                ? '#f8fafc'
                : idx % 2 === 1
                  ? '#eff6ff'
                  : '#f1f5f9';
            return (
              <g key={`${row.min}-${row.rate}`}>
                <rect x={x1} y={padT} width={bandW} height={plotH} fill={fill} opacity={0.75} />
                {bandW > 30 && (
                  <text
                    x={x1 + bandW / 2}
                    y={padT + 14}
                    textAnchor="middle"
                    className="fill-slate-500 font-mono text-[9.5px] font-semibold"
                  >
                    {Math.round(row.rate * 100)}%
                  </text>
                )}
              </g>
            );
          })}

          {/* Horizontal Y gridlines */}
          {[0.25, 0.5, 0.75, 1].map((frac) => {
            const val = maxTaxY * frac;
            const y = toY(val);
            return (
              <g key={frac}>
                <line
                  x1={padL}
                  y1={y}
                  x2={padL + plotW}
                  y2={y}
                  stroke="#cbd5e1"
                  strokeDasharray="3 3"
                  strokeWidth={1}
                />
                <text
                  x={padL - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  className="fill-slate-500 font-mono text-[10px]"
                >
                  {fmtCurrency(val)}
                </text>
              </g>
            );
          })}

          {/* Axes */}
          <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#64748b" strokeWidth={1} />
          <line
            x1={padL}
            y1={padT + plotH}
            x2={padL + plotW}
            y2={padT + plotH}
            stroke="#64748b"
            strokeWidth={1}
          />

          {/* X axis labels */}
          {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
            const wageVal = maxWage * frac;
            const x = toX(wageVal);
            return (
              <text
                key={frac}
                x={x}
                y={padT + plotH + 16}
                textAnchor={frac === 1 ? 'end' : frac === 0 ? 'start' : 'middle'}
                className="fill-slate-500 font-mono text-[10px]"
              >
                {wageVal === 0 ? '$0' : `$${Math.round(wageVal / 1000)}k`}
              </text>
            );
          })}
          <text
            x={padL + plotW / 2}
            y={height - 4}
            textAnchor="middle"
            className="fill-slate-500 text-[10px]"
          >
            Adjusted Annual Wage Amount (Worksheet 1A, Line 1i)
          </text>

          {/* Area + Curve */}
          <path d={areaPath} fill="#1d4ed8" opacity={0.12} />
          <path d={linePath} fill="none" stroke="#1d4ed8" strokeWidth={2.25} />

          {/* Hover Crosshair */}
          {hoverWage !== null && (
            <g>
              <line
                x1={toX(hoverWage)}
                y1={padT}
                x2={toX(hoverWage)}
                y2={padT + plotH}
                stroke="#475569"
                strokeDasharray="3 3"
                strokeWidth={1}
              />
              <circle
                cx={toX(hoverWage)}
                cy={toY(activeTaxVal)}
                r={4.5}
                fill="#ffffff"
                stroke="#475569"
                strokeWidth={2}
              />
            </g>
          )}

          {/* User's Current Setup Marker */}
          <line
            x1={toX(adjustedAnnualWage)}
            y1={padT}
            x2={toX(adjustedAnnualWage)}
            y2={padT + plotH}
            stroke="#1d4ed8"
            strokeWidth={1.25}
            strokeDasharray="4 3"
          />
          <circle
            cx={toX(adjustedAnnualWage)}
            cy={toY(currentTaxVal)}
            r={5.5}
            fill="#1d4ed8"
            stroke="#ffffff"
            strokeWidth={2}
          />
        </svg>
      </div>

      {/* Bracket-by-bracket breakdown of where the tax actually comes from */}
      <div className="mt-3 border-t border-slate-100 pt-3">
        <p className="text-xs font-semibold text-slate-800">
          How your Adjusted Annual Wage ({fmtCurrency(adjustedAnnualWage)}) fills each 2027 bracket
        </p>
        <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {bracketSlices
            .filter((s) => s.taxableDollarsInSlice > 0 || s.rate === 0)
            .map((slice) => (
              <div
                key={`${slice.rate}-${slice.rangeMin}`}
                className="border border-slate-200 bg-slate-50/70 px-2.5 py-2 text-[11px]"
              >
                <div className="flex items-center justify-between font-mono">
                  <span className="font-bold text-slate-900">{slice.label}</span>
                  <span className="text-slate-500">
                    {fmtCurrency(slice.taxableDollarsInSlice)}
                  </span>
                </div>
                <div className="mt-1 font-mono font-semibold text-blue-700 tabular-nums">
                  +{fmtExact(slice.taxInSlice / periodsPerYear)}/pay
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
