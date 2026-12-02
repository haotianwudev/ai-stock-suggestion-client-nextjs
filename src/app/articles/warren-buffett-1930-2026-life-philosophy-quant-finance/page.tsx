'use client';

import React, { useState, useMemo } from 'react';
import { ArticleFrame, InfographicSlot } from '@/components/articles/article-frame';
import { MathBlock, InlineMath } from '@/components/articles/math';

// =============================================================================
// INLINE SVG ICONS
// =============================================================================

type IconProps = { className?: string };

function SvgIcon({
  className = 'w-5 h-5',
  children,
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const Award = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
  </SvgIcon>
);

const BookOpen = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </SvgIcon>
);

const TrendingUp = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </SvgIcon>
);

const Calculator = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <rect width="16" height="20" x="4" y="2" rx="2" />
    <line x1="8" x2="16" y1="6" y2="6" />
    <line x1="16" x2="16" y1="14" y2="18" />
    <path d="M16 10h.01" />
    <path d="M12 10h.01" />
    <path d="M8 10h.01" />
    <path d="M12 14h.01" />
    <path d="M8 14h.01" />
    <path d="M12 18h.01" />
    <path d="M8 18h.01" />
  </SvgIcon>
);

const Shield = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.810 17 5 19 5a1 1 0 0 1 1 1z" />
  </SvgIcon>
);

const Sparkles = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="M5 3v4" />
    <path d="M19 17v4" />
    <path d="M3 5h4" />
    <path d="M17 19h4" />
  </SvgIcon>
);

const Layers = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </SvgIcon>
);

const Scale = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
    <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
    <path d="M7 21h10" />
    <path d="M12 3v18" />
    <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
  </SvgIcon>
);

const AlertTriangle = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </SvgIcon>
);

const CheckCircle2 = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </SvgIcon>
);

const Landmark = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <line x1="3" x2="21" y1="22" y2="22" />
    <line x1="6" x2="6" y1="18" y2="11" />
    <line x1="10" x2="10" y1="18" y2="11" />
    <line x1="14" x2="14" y1="18" y2="11" />
    <line x1="18" x2="18" y1="18" y2="11" />
    <polygon points="12 2 20 7 4 7" />
  </SvgIcon>
);

const Activity = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </SvgIcon>
);

const Cpu = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <rect width="16" height="16" x="4" y="4" rx="2" />
    <rect width="6" height="6" x="9" y="9" rx="1" />
    <path d="M15 2v2" />
    <path d="M15 20v2" />
    <path d="M2 15h2" />
    <path d="M2 9h2" />
    <path d="M20 15h2" />
    <path d="M20 9h2" />
    <path d="M9 2v2" />
    <path d="M9 20v2" />
  </SvgIcon>
);

const Compass = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <circle cx="12" cy="12" r="10" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
  </SvgIcon>
);

const ArrowRight = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </SvgIcon>
);

const Info = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </SvgIcon>
);

const BarChart3 = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <path d="M3 3v18h18" />
    <path d="M18 17V9" />
    <path d="M13 17V5" />
    <path d="M8 17v-3" />
  </SvgIcon>
);

const Target = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </SvgIcon>
);

const Zap = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </SvgIcon>
);

const Sliders = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <line x1="4" x2="4" y1="21" y2="14" />
    <line x1="4" x2="4" y1="10" y2="3" />
    <line x1="12" x2="12" y1="21" y2="12" />
    <line x1="12" x2="12" y1="8" y2="3" />
    <line x1="20" x2="20" y1="21" y2="16" />
    <line x1="20" x2="20" y1="12" y2="3" />
    <line x1="2" x2="6" y1="14" y2="14" />
    <line x1="10" x2="14" y1="8" y2="8" />
    <line x1="18" x2="22" y1="16" y2="16" />
  </SvgIcon>
);

const XCircle = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <circle cx="12" cy="12" r="10" />
    <path d="m15 9-6 6" />
    <path d="m9 9 6 6" />
  </SvgIcon>
);

const Quote = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <path d="M3 21c3 0 7-1 7-8V5c0-1.250-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
    <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
  </SvgIcon>
);

const Building2 = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
    <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
    <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
    <path d="M10 6h4" />
    <path d="M10 10h4" />
    <path d="M10 14h4" />
    <path d="M10 18h4" />
  </SvgIcon>
);

const GitBranch = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <line x1="6" x2="6" y1="3" y2="15" />
    <circle cx="18" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <path d="M18 9a9 9 0 0 1-9 9" />
  </SvgIcon>
);

const Coins = ({ className }: IconProps) => (
  <SvgIcon className={className}>
    <circle cx="8" cy="8" r="6" />
    <path d="M18.09 10.37A6 6 0 1 1 10.34 18" />
    <path d="M7 6h1v4" />
    <path d="m16.71 13.88.7.71-2.82 2.82" />
  </SvgIcon>
);

// =============================================================================
// INTERACTIVE PURE-SVG CHARTS
// =============================================================================

function KellyLineChart({
  data,
  halfKelly,
  fullKelly,
}: {
  data: { leverage: number; growthRate: number }[];
  halfKelly: number;
  fullKelly: number;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const width = 560;
  const height = 250;
  const pad = { top: 28, right: 20, bottom: 36, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const maxX = Math.max(...data.map((d) => d.leverage), 1);
  const rawMinY = Math.min(...data.map((d) => d.growthRate), -2);
  const rawMaxY = Math.max(...data.map((d) => d.growthRate), 2);
  const padY = Math.max((rawMaxY - rawMinY) * 0.14, 1);
  const minY = rawMinY - padY;
  const maxY = rawMaxY + padY;
  const spanY = maxY - minY || 1;

  const toX = (val: number) => pad.left + (val / maxX) * plotW;
  const toY = (val: number) => pad.top + ((maxY - val) / spanY) * plotH;

  const pathD = data
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(pt.leverage).toFixed(1)} ${toY(pt.growthRate).toFixed(1)}`)
    .join(' ');

  const zeroY = toY(0);
  const halfX = toX(Math.min(halfKelly, maxX));
  const fullX = toX(Math.min(fullKelly, maxX));

  const yTicks = [minY, minY + spanY * 0.25, 0, maxY - spanY * 0.25, maxY].filter(
    (v, i, arr) => i === 0 || Math.abs(v - arr[i - 1]) > spanY * 0.08
  );
  const xTicks = [0, maxX * 0.25, maxX * 0.5, maxX * 0.75, maxX];

  const activePoint = activeIndex !== null ? data[activeIndex] : null;

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs">
        <div className="flex items-center gap-3 text-[11px] font-mono">
          <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
            <span className="w-2.5 h-0.5 bg-emerald-500 inline-block" /> Half-Kelly ({halfKelly.toFixed(2)}&times;)
          </span>
          <span className="inline-flex items-center gap-1 text-indigo-700 font-semibold">
            <span className="w-2.5 h-0.5 bg-indigo-600 inline-block" /> Full f* ({fullKelly.toFixed(2)}&times;)
          </span>
        </div>
        <div className="font-mono text-[11px] text-slate-600">
          {activePoint ? (
            <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-900 font-semibold">
              f = {activePoint.leverage.toFixed(2)}&times; &rarr;{' '}
              {activePoint.growthRate >= 0 ? '+' : ''}
              {activePoint.growthRate.toFixed(2)}%/yr
            </span>
          ) : (
            <span>Hover or tap curve to inspect leverage points</span>
          )}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto select-none overflow-visible"
        onMouseLeave={() => setActiveIndex(null)}
      >
        {yTicks.map((tick, idx) => {
          const y = toY(tick);
          return (
            <g key={idx}>
              <line
                x1={pad.left}
                x2={width - pad.right}
                y1={y}
                y2={y}
                stroke={Math.abs(tick) < 0.01 ? '#F43F5E' : '#E2E8F0'}
                strokeDasharray={Math.abs(tick) < 0.01 ? '5 4' : '3 3'}
                strokeWidth={Math.abs(tick) < 0.01 ? 1.5 : 1}
              />
              <text x={pad.left - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#64748B" fontFamily="monospace">
                {tick.toFixed(1)}%
              </text>
            </g>
          );
        })}

        <line x1={pad.left} x2={width - pad.right} y1={zeroY} y2={zeroY} stroke="#F43F5E" strokeDasharray="5 4" strokeWidth="1.5" />

        <line x1={halfX} x2={halfX} y1={pad.top} y2={height - pad.bottom} stroke="#10B981" strokeDasharray="4 3" strokeWidth="1.5" />
        <text x={halfX} y={pad.top - 8} textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669" fontFamily="monospace">
          0.5f*
        </text>

        <line x1={fullX} x2={fullX} y1={pad.top} y2={height - pad.bottom} stroke="#4F46E5" strokeDasharray="4 3" strokeWidth="1.5" />
        <text x={fullX} y={pad.top - 8} textAnchor="middle" fontSize="10" fontWeight="700" fill="#4338CA" fontFamily="monospace">
          f*
        </text>

        {xTicks.map((tick, idx) => (
          <text key={idx} x={toX(tick)} y={height - 12} textAnchor="middle" fontSize="10" fill="#64748B" fontFamily="monospace">
            {tick.toFixed(1)}&times;
          </text>
        ))}

        <path d={pathD} fill="none" stroke="#6366F1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

        {activePoint && (
          <g>
            <line
              x1={toX(activePoint.leverage)}
              x2={toX(activePoint.leverage)}
              y1={pad.top}
              y2={height - pad.bottom}
              stroke="#94A3B8"
              strokeDasharray="2 2"
            />
            <circle
              cx={toX(activePoint.leverage)}
              cy={toY(activePoint.growthRate)}
              r="5"
              fill={activePoint.growthRate < 0 ? '#F43F5E' : '#4F46E5'}
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          </g>
        )}

        {data.map((pt, idx) => {
          const x = toX(pt.leverage);
          const colW = plotW / Math.max(data.length - 1, 1);
          return (
            <rect
              key={idx}
              x={Math.max(pad.left, x - colW / 2)}
              y={pad.top}
              width={colW}
              height={plotH}
              fill="transparent"
              className="cursor-pointer"
              onMouseEnter={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
            />
          );
        })}
      </svg>
    </div>
  );
}

function BerkshireFortressChart({
  data,
}: {
  data: { name: string; value: number; color: string; desc: string }[];
}) {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const maxVal = 800;

  return (
    <div className="space-y-3">
      {data.map((item, idx) => {
        const pct = Math.min((item.value / maxVal) * 100, 100);
        const isSelected = selectedIdx === idx;
        return (
          <button
            key={item.name}
            type="button"
            onMouseEnter={() => setSelectedIdx(idx)}
            onClick={() => setSelectedIdx(idx)}
            className={`w-full text-left rounded-xl p-2.5 transition-colors cursor-pointer border ${
              isSelected ? 'bg-slate-50 border-slate-300' : 'bg-white border-transparent hover:bg-slate-50/70'
            }`}
          >
            <div className="flex items-center justify-between text-xs sm:text-sm mb-1.5">
              <span className="font-bold text-slate-800">{item.name}</span>
              <span className="font-mono font-extrabold text-slate-900 tabular-nums">${item.value.toFixed(2)}B</span>
            </div>
            <div className="w-full h-5 rounded-lg bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-lg transition-all duration-300"
                style={{ width: `${pct}%`, backgroundColor: item.color }}
              />
            </div>
            <p className="text-[11px] text-slate-500 mt-1">{item.desc}</p>
          </button>
        );
      })}
    </div>
  );
}

function SuperinvestorsChart({
  data,
}: {
  data: { name: string; gross: number; net: number; bench: number; years: string; style: string }[];
}) {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const shortLabels = ['Pacific', 'BPL', 'Perlmeter', 'Schloss', 'Tweedy', 'Munger', 'Sequoia'];

  const width = 560;
  const height = 250;
  const pad = { top: 20, right: 16, bottom: 38, left: 40 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const maxY = 36;
  const toY = (v: number) => pad.top + ((maxY - v) / maxY) * plotH;
  const groupW = plotW / data.length;
  const barW = Math.min(groupW * 0.24, 16);

  const active = data[activeIdx] || data[0];

  return (
    <div>
      <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold mb-2">
        <span className="inline-flex items-center gap-1.5 text-slate-700">
          <span className="w-3 h-3 rounded-xs bg-indigo-600 inline-block" /> Gross CAGR
        </span>
        <span className="inline-flex items-center gap-1.5 text-slate-700">
          <span className="w-3 h-3 rounded-xs bg-emerald-500 inline-block" /> LP Net CAGR
        </span>
        <span className="inline-flex items-center gap-1.5 text-slate-700">
          <span className="w-3 h-3 rounded-xs bg-slate-300 inline-block" /> Benchmark
        </span>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto select-none">
        {[0, 10, 20, 30].map((tick) => {
          const y = toY(tick);
          return (
            <g key={tick}>
              <line x1={pad.left} x2={width - pad.right} y1={y} y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />
              <text x={pad.left - 6} y={y + 4} textAnchor="end" fontSize="10" fill="#64748B" fontFamily="monospace">
                {tick}%
              </text>
            </g>
          );
        })}

        {data.map((d, idx) => {
          const cx = pad.left + idx * groupW + groupW / 2;
          const base = toY(0);
          const isSelected = idx === activeIdx;
          return (
            <g key={d.name} className="cursor-pointer" onMouseEnter={() => setActiveIdx(idx)} onClick={() => setActiveIdx(idx)}>
              <rect
                x={pad.left + idx * groupW + 3}
                y={pad.top}
                width={groupW - 6}
                height={plotH}
                rx="6"
                fill={isSelected ? '#EEF2FF' : 'transparent'}
              />
              <rect x={cx - barW * 1.55} y={toY(d.gross)} width={barW} height={base - toY(d.gross)} rx="3" fill="#4F46E5" />
              <rect x={cx - barW * 0.45} y={toY(d.net)} width={barW} height={base - toY(d.net)} rx="3" fill="#10B981" />
              <rect x={cx + barW * 0.65} y={toY(d.bench)} width={barW} height={base - toY(d.bench)} rx="3" fill="#CBD5E1" />
              <text
                x={cx}
                y={height - 14}
                textAnchor="middle"
                fontSize="10"
                fontWeight={isSelected ? '700' : '500'}
                fill={isSelected ? '#312E81' : '#475569'}
              >
                {shortLabels[idx] || d.name.slice(0, 8)}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-2 rounded-xl bg-white border border-indigo-200/80 px-3.5 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2">
        <div>
          <strong className="text-slate-900">{active.name}</strong> <span className="text-slate-500">({active.years})</span>
        </div>
        <div className="font-mono font-bold space-x-2">
          <span className="text-indigo-700">Gross {active.gross}%</span>
          <span className="text-emerald-700">Net {active.net}%</span>
          <span className="text-slate-500">Bench {active.bench}%</span>
        </div>
      </div>
    </div>
  );
}

function AlphaModelsChart({
  data,
}: {
  data: { model: string; horizon: string; annualAlpha: number; tStat: string; significant: boolean; color: string }[];
}) {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const shortLabels = ['CAPM', '4-Factor', 'AQR-6 (FKP)', 'AQR-6 (Ext)', 'q-Factor', 'q⁵ Model', 'Sparkline'];

  const width = 680;
  const height = 260;
  const pad = { top: 26, right: 16, bottom: 40, left: 46 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const minY = -4;
  const maxY = 16;
  const spanY = maxY - minY;
  const toY = (v: number) => pad.top + ((maxY - v) / spanY) * plotH;
  const zeroY = toY(0);
  const colW = plotW / data.length;
  const barW = Math.min(colW * 0.52, 42);

  const active = data[activeIdx] || data[0];

  return (
    <div>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto select-none">
        {[-4, 0, 4, 8, 12, 16].map((tick) => {
          const y = toY(tick);
          return (
            <g key={tick}>
              <line
                x1={pad.left}
                x2={width - pad.right}
                y1={y}
                y2={y}
                stroke={tick === 0 ? '#334155' : '#E2E8F0'}
                strokeDasharray={tick === 0 ? undefined : '3 3'}
                strokeWidth={tick === 0 ? 1.5 : 1}
              />
              <text x={pad.left - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#64748B" fontFamily="monospace">
                {tick > 0 ? `+${tick}%` : `${tick}%`}
              </text>
            </g>
          );
        })}

        {data.map((d, idx) => {
          const cx = pad.left + idx * colW + colW / 2;
          const isNeg = d.annualAlpha < 0;
          const yTop = isNeg ? zeroY : toY(d.annualAlpha);
          const barH = Math.max(Math.abs(toY(d.annualAlpha) - zeroY), 3);
          const isSelected = idx === activeIdx;

          return (
            <g key={d.model} className="cursor-pointer" onMouseEnter={() => setActiveIdx(idx)} onClick={() => setActiveIdx(idx)}>
              <rect
                x={pad.left + idx * colW + 4}
                y={pad.top}
                width={colW - 8}
                height={plotH}
                rx="8"
                fill={isSelected ? '#F1F5F9' : 'transparent'}
              />
              <rect x={cx - barW / 2} y={yTop} width={barW} height={barH} rx="5" fill={d.color} opacity={isSelected ? 1 : 0.88} />
              <text
                x={cx}
                y={isNeg ? yTop + barH + 13 : yTop - 6}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fontFamily="monospace"
                fill={isNeg ? '#E11D48' : '#0F172A'}
              >
                {d.annualAlpha > 0 ? `+${d.annualAlpha}%` : `${d.annualAlpha}%`}
              </text>
              <text
                x={cx}
                y={height - 14}
                textAnchor="middle"
                fontSize="10"
                fontWeight={isSelected ? '700' : '500'}
                fill={isSelected ? '#0F172A' : '#475569'}
              >
                {shortLabels[idx] || d.model}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-2 rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2">
        <div>
          <strong className="text-slate-900">{active.model}</strong> <span className="text-slate-500">&bull; {active.horizon}</span>
        </div>
        <div className="font-mono font-bold">
          <span className={active.annualAlpha < 0 ? 'text-rose-600' : 'text-indigo-700'}>
            {active.annualAlpha > 0 ? '+' : ''}
            {active.annualAlpha}%/yr
          </span>{' '}
          <span className="text-slate-500 font-normal">({active.tStat})</span>
        </div>
      </div>
    </div>
  );
}

function SmartBetaChart({
  data,
}: {
  data: { ticker: string; name: string; aum: number; color: string; signals: string }[];
}) {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const width = 460;
  const height = 190;
  const pad = { top: 24, right: 16, bottom: 32, left: 42 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const maxY = 60;
  const toY = (v: number) => pad.top + ((maxY - v) / maxY) * plotH;
  const colW = plotW / data.length;
  const barW = Math.min(colW * 0.48, 48);

  const active = data[activeIdx] || data[0];

  return (
    <div className="mb-4">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto select-none">
        {[0, 20, 40, 60].map((tick) => {
          const y = toY(tick);
          return (
            <g key={tick}>
              <line x1={pad.left} x2={width - pad.right} y1={y} y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />
              <text x={pad.left - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#64748B" fontFamily="monospace">
                ${tick}B
              </text>
            </g>
          );
        })}

        {data.map((d, idx) => {
          const cx = pad.left + idx * colW + colW / 2;
          const top = toY(d.aum);
          const base = toY(0);
          const isSelected = idx === activeIdx;

          return (
            <g key={d.ticker} className="cursor-pointer" onMouseEnter={() => setActiveIdx(idx)} onClick={() => setActiveIdx(idx)}>
              <rect x={cx - barW / 2} y={top} width={barW} height={base - top} rx="7" fill={d.color} opacity={isSelected ? 1 : 0.85} />
              <text x={cx} y={top - 7} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#0F172A">
                ${d.aum}B
              </text>
              <text
                x={cx}
                y={height - 10}
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill={isSelected ? '#1E1B4B' : '#334155'}
              >
                {d.ticker}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="text-[11px] text-slate-600 mt-1 text-center">
        <strong className="text-slate-900">{active.name}</strong>: ${active.aum}B AUM
      </p>
    </div>
  );
}

function CoattailChart({
  data,
}: {
  data: { strategy: string; cagr: number; endValue: number; color: string }[];
}) {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const shortLabels = ['13F Next-Day', '13F Zero-Lag', 'BRK.B', 'S&P 500'];
  const width = 460;
  const height = 210;
  const pad = { top: 26, right: 16, bottom: 36, left: 42 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const minY = 9;
  const maxY = 14.5;
  const spanY = maxY - minY;
  const toY = (v: number) => pad.top + ((maxY - v) / spanY) * plotH;
  const colW = plotW / data.length;
  const barW = Math.min(colW * 0.48, 48);

  const active = data[activeIdx] || data[0];

  return (
    <div>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto select-none">
        {[9, 10, 11, 12, 13, 14].map((tick) => {
          const y = toY(tick);
          return (
            <g key={tick}>
              <line x1={pad.left} x2={width - pad.right} y1={y} y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />
              <text x={pad.left - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#64748B" fontFamily="monospace">
                {tick}%
              </text>
            </g>
          );
        })}

        {data.map((d, idx) => {
          const cx = pad.left + idx * colW + colW / 2;
          const top = toY(d.cagr);
          const base = toY(minY);
          const isSelected = idx === activeIdx;

          return (
            <g key={d.strategy} className="cursor-pointer" onMouseEnter={() => setActiveIdx(idx)} onClick={() => setActiveIdx(idx)}>
              <rect x={cx - barW / 2} y={top} width={barW} height={base - top} rx="7" fill={d.color} opacity={isSelected ? 1 : 0.85} />
              <text x={cx} y={top - 7} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#0F172A">
                {d.cagr.toFixed(1)}%
              </text>
              <text x={cx} y={height - 12} textAnchor="middle" fontSize="10" fontWeight={isSelected ? '700' : '500'} fill="#334155">
                {shortLabels[idx] || d.strategy}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-2 rounded-xl bg-white border border-slate-200 px-3 py-2 text-xs flex items-center justify-between gap-2">
        <strong className="text-slate-900">{active.strategy}</strong>
        <span className="font-mono font-bold text-slate-800">
          {active.cagr.toFixed(1)}% CAGR ($10k &rarr; ${active.endValue.toLocaleString()})
        </span>
      </div>
    </div>
  );
}

// =============================================================================
// MATHEMATICAL UTILITIES (Black-Scholes)
// =============================================================================

/** Standard normal CDF via Abramowitz & Stegun 7.1.26 (max error < 1.5e-7). */
function normalCDF(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const absX = Math.abs(x) / Math.sqrt(2);
  const t = 1 / (1 + 0.3275911 * absX);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const erf = 1 - ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-absX * absX);
  return 0.5 * (1 + sign * erf);
}

/** Black-Scholes ATM European put plus Q-measure and P-measure probabilities of finishing in the money. */
function computeLongDatedPut({
  notionalMillions,
  years,
  riskFreeRate,
  divYield,
  volatility,
  erp,
}: {
  notionalMillions: number;
  years: number;
  riskFreeRate: number;
  divYield: number;
  volatility: number;
  erp: number;
}) {
  const sqrtT = Math.sqrt(years);
  const sigmaSqrtT = volatility * sqrtT;
  const d1 = ((riskFreeRate - divYield + 0.5 * volatility * volatility) * years) / sigmaSqrtT;
  const d2Q = d1 - sigmaSqrtT;

  const probQ = normalCDF(-d2Q);
  const putPriceMillions =
    notionalMillions * Math.exp(-riskFreeRate * years) * probQ -
    notionalMillions * Math.exp(-divYield * years) * normalCDF(-d1);

  const mu = riskFreeRate + erp;
  const d2P = ((mu - divYield - 0.5 * volatility * volatility) * years) / sigmaSqrtT;
  const probP = normalCDF(-d2P);

  return {
    putPriceMillions,
    probQPercent: probQ * 100,
    probPPercent: probP * 100,
    qDriftPercent: (riskFreeRate - divYield) * 100,
    pDriftPercent: (mu - divYield) * 100,
  };
}

// =============================================================================
// STRUCTURED DATA
// =============================================================================

type TimelineEra = 'all' | 'early' | 'empire' | 'crises' | 'transition';

interface Milestone {
  date: string;
  title: string;
  era: Exclude<TimelineEra, 'all'>;
  summary: string;
  lesson: string;
  accent: string;
}

const TIMELINE_MILESTONES: Milestone[] = [
  {
    date: 'Aug 30, 1930',
    title: 'Born in Depression-Era Omaha',
    era: 'early',
    summary:
      'Born ten months after the 1929 crash (less than two years before the Dow bottomed at 41) to stockbroker and future U.S. Congressman Howard Buffett. Lived to see the Dow trade near 50,988 on December 1, 2026.',
    lesson:
      'Intellectual independence and early commercial instincts—reselling Coca-Cola six-packs and Juicy Fruit gum at age 6.',
    accent: 'amber',
  },
  {
    date: '1941–1951',
    title: 'First Stock, Tax Return & Columbia Business School',
    era: 'early',
    summary:
      'Bought Cities Service Preferred at age 11 ($38 → $27 → sold at $40 → soared past $200). Deducted his bicycle on his first tax return at 14; bought 40 acres of Nebraska farmland in high school. After Wharton and Nebraska, rejected by Harvard and earned an M.S. in Economics at Columbia (1951) under Benjamin Graham and David Dodd.',
    lesson:
      'Temperament matters more than entry timing; Graham’s The Intelligent Investor codified intrinsic value and margin of safety.',
    accent: 'amber',
  },
  {
    date: '1954–1956',
    title: 'Analyst at Graham-Newman Corp.',
    era: 'early',
    summary:
      'Joined Benjamin Graham’s New York investment firm for $12,000/year alongside deep-value disciple Walter Schloss until Graham retired in 1956.',
    lesson:
      'Mastered statistical balance-sheet analysis and deep-value "cigar-butt" arbitrage before striking out independently.',
    accent: 'amber',
  },
  {
    date: '1956–1969',
    title: 'Buffett Partnership Ltd. (BPL) & Meeting Charlie Munger',
    era: 'early',
    summary:
      'Returned to Omaha with $140,000 in personal savings and raised $105,000 from seven family/friends. Built the "0/25/6" fee model, compounding at 29.5% gross (23.8% net) vs. 7.4% for the Dow with zero down years. Met Charlie Munger in 1959.',
    lesson:
      'Symmetric fee alignment (0% fixed fee, 6% hurdle, 25% carry above hurdle, deficiency carry-forward) aligns manager and LP wealth.',
    accent: 'emerald',
  },
  {
    date: 'May 1965',
    title: 'Takeover of Berkshire Hathaway Textile Mill',
    era: 'empire',
    summary:
      'Began buying cheap Berkshire shares in 1962. When CEO Seabury Stanton verbally agreed to $11.50/share in May 1964 but sent a written tender at $11.375, an irritated Buffett bought control by May 1965. Mills finally closed in 1985.',
    lesson:
      'Called it a "monumentally stupid" spite purchase trapping >25% of capital—proving cheap tangible assets without moats become capital traps.',
    accent: 'rose',
  },
  {
    date: '1967 & 1972',
    title: 'National Indemnity ($8.6M) & See’s Candies ($25M)',
    era: 'empire',
    summary:
      'Bought National Indemnity in 1967 through 61%-owned Berkshire (a blunder Buffett estimated diverted $100B to legacy holders) to ignite insurance float. Bought See’s Candies in 1972 at >3× tangible book ($4M pre-tax on $8M net tangible assets), which later produced $1.9B–$2B+ pre-tax on only $40M incremental capital.',
    lesson:
      'The twin pillars of modern Berkshire: negative-cost float funding capital-light franchises with durable pricing power.',
    accent: 'emerald',
  },
  {
    date: '1984 & 1988',
    title: 'Graham-and-Doddsville Lecture & Coca-Cola ($1B)',
    era: 'empire',
    summary:
      'Debated EMH champion Michael Jensen at Columbia (May 1984) using nine Graham-Dodd track records. In 1988, invested ~$1B in Coca-Cola at 4.1× book value, cementing his transition to intangible brand moats.',
    lesson:
      'Price-to-book ratios understate economic goodwill; clustered value outperformance challenged single-factor CAPM orthodoxy.',
    accent: 'indigo',
  },
  {
    date: 'Aug 1991',
    title: 'Salomon Brothers Interim Chairman',
    era: 'crises',
    summary:
      'Stepped in for ten months after a Treasury auction scandal threatened Berkshire’s $700M preferred stake, persuading Treasury Secretary Nicholas Brady to lift a fatal trading ban.',
    lesson:
      'Reputational moat axiom: "Lose money for the firm, and I will be understanding; lose a shred of reputation... and I will be ruthless."',
    accent: 'sky',
  },
  {
    date: '1996 & 1998',
    title: 'GEICO (Full), General Re & the LTCM Bid',
    era: 'crises',
    summary:
      'Fully acquired GEICO (1996) and General Re (1998), scaling float toward $27.9B by 2000 while painfully unwinding General Re Securities’ derivatives book. Submitted a $4.0B consortium bid ($3B BRK / $700M AIG / $300M GS) for failing LTCM on Sept 23, 1998.',
    lesson:
      'Diagnosed systemic derivatives and funding-liquidity fragility a decade before 2008; never risk what you need for what you don’t need.',
    accent: 'rose',
  },
  {
    date: '2006–2011',
    title: 'Giving Pledge & Private Lender of Last Resort',
    era: 'crises',
    summary:
      'Pledged >99% of wealth to charity (2006) and co-founded the Giving Pledge (2010). Published "Buy American. I Am." (Oct 16, 2008) while funding Goldman Sachs ($5B, 10% pref + warrants → ~$1.7B–$2B profit), GE ($3B), and BofA in 2011 ($5B, 6% pref + 700M warrants @ $7.14 → ~$13B total / ~28% CAGR).',
    lesson:
      'Liquidity has its highest marginal value when peers face forced margin calls—allowing bespoke senior terms plus equity upside.',
    accent: 'sky',
  },
  {
    date: '2016–2023',
    title: 'Apple ($36B Basis), Japan Trading Houses & Munger’s Passing',
    era: 'empire',
    summary:
      'Built a $36B cost-basis Apple position starting in 2016 (at 4.6× book) and accumulated >10% stakes across five Japanese sogo shosha starting around his 90th birthday (Aug 2020) via yen-bond carry. Partner Charlie Munger died at 99 in 2023.',
    lesson:
      'Even in his late 80s and 90s, Buffett expanded his circle of competence to consumer-ecosystem tech and currency-hedged global value.',
    accent: 'emerald',
  },
  {
    date: 'May 2025 – Sept 2026',
    title: 'Multi-Stage Executive & Board Succession',
    era: 'transition',
    summary:
      'Announced CEO retirement on May 3, 2025. Greg Abel took over as CEO on Jan 1, 2026; Charles Chang became CFO (June 1, 2026); Howard G. Buffett became non-executive Chairman on Sept 18, 2026 as Warren assumed Chairman Emeritus.',
    lesson:
      'Pre-executing operational succession while still alive removed key-man shock from Berkshire’s equity valuation.',
    accent: 'indigo',
  },
  {
    date: 'July – Nov 2026',
    title: '2034 Estate Mandate & Final Thanksgiving Note',
    era: 'transition',
    summary:
      'Ended future Gates Foundation gifts (~$47.9B–$48B lifetime donation value; ~$159B if retained) and mandated full share transfers to four family foundations by Dec 31, 2034. Gifted ~$6B in July and ~$5.5B on Nov 16 alongside his 192-word final "kindness compounds" message.',
    lesson:
      'Structured giving prevents perpetual bureaucratic drift while smoothly scheduling the sunset of dual-class founder control.',
    accent: 'amber',
  },
  {
    date: 'Dec 1, 2026',
    title: 'Passes Away Peacefully at Age 96',
    era: 'transition',
    summary:
      'Passed away peacefully in Omaha after discussing business with Abel over a Dairy Queen Dilly Bar the prior week. Leaves a $1.22T Berkshire Hathaway and $156.6B remaining stake on top of >$76B lifetime gifts.',
    lesson: 'Asked how he wished to be remembered, Buffett chose one word: "Teacher."',
    accent: 'violet',
  },
];

const BERKSHIRE_FORTRESS_DATA = [
  { name: 'BRK Equity', value: 761.37, color: '#4F46E5', desc: 'Shareholders’ Equity (Q3 2026)' },
  { name: 'Gross Cash & T-Bills', value: 377.44, color: '#10B981', desc: '$40.70B cash + $336.74B T-bills ($352.3B net)' },
  { name: 'Public Equities', value: 335.52, color: '#0EA5E9', desc: 'Fair value at Q3 2026 (Apple $80.9B #1)' },
  { name: 'Insurance Float', value: 178.5, color: '#F59E0B', desc: 'Negative avg cost 2023–25; non-callable' },
  { name: 'Total Debt', value: 130.78, color: '#F43F5E', desc: '$85.02B non-recourse in BNSF & BHE' },
];

const SUPERINVESTORS_DATA = [
  { name: 'Pacific Partners (Guerin)', gross: 32.9, net: 23.6, bench: 7.8, years: '19 yrs', style: 'Concentrated value; 22,200% vs 316% S&P (1965–83)' },
  { name: 'Buffett Partnership Ltd.', gross: 29.5, net: 23.8, bench: 7.4, years: '13 yrs', style: 'Concentrated value, workouts & control; 0/25/6 fee' },
  { name: 'Stan Perlmeter', gross: 23.0, net: 19.0, bench: 7.0, years: '18 yrs', style: 'Ignored quarterly EPS, momentum & sell-side research' },
  { name: 'Walter Schloss', gross: 21.3, net: 16.1, bench: 8.4, years: '28 yrs', style: 'Broadly diversified (>100 stocks); strict net-nets' },
  { name: 'Tweedy, Browne (Knapp)', gross: 20.0, net: 16.0, bench: 7.0, years: '16 yrs', style: 'Wide diversification across passive & control deep value' },
  { name: 'Wheeler, Munger & Co.', gross: 19.8, net: 13.7, bench: 5.0, years: '14 yrs', style: 'Highly concentrated; survived -31.9%/-31.5% (1973–74)' },
  { name: 'Sequoia Fund (Ruane)', gross: 17.2, net: 17.2, bench: 10.0, years: '14 yrs', style: 'Public mutual fund for BPL alumni (18.2% alt summary)' },
];

const ALPHA_MODELS_COMPARISON = [
  { model: 'CAPM (1-Factor)', horizon: '1976–2017 (FKP)', annualAlpha: 13.4, tStat: '4.01 (Sig.)', significant: true, color: '#6366F1' },
  { model: '4-Factor (Carhart)', horizon: '1976–2017 (FKP)', annualAlpha: 8.5, tStat: 'Sig.', significant: true, color: '#8B5CF6' },
  { model: 'AQR 6-Factor (+BAB, QMJ)', horizon: '1976–2017 (FKP)', annualAlpha: 0.3, tStat: '0.16 (Insig.)', significant: false, color: '#94A3B8' },
  { model: 'AQR 6-Factor (Extended)', horizon: '1968–2020 (Hou et al.)', annualAlpha: 6.96, tStat: '2.07 (Sig.)', significant: true, color: '#0EA5E9' },
  { model: 'q-Factor (Inv. CAPM)', horizon: '1968–2020 (Hou et al.)', annualAlpha: 7.08, tStat: '2.34 (Sig.)', significant: true, color: '#10B981' },
  { model: 'q⁵ Model (+Exp. Growth)', horizon: '1968–2020 (Hou et al.)', annualAlpha: 8.88, tStat: '2.66 (Sig.)', significant: true, color: '#059669' },
  { model: 'Sparkline Intangible', horizon: '1995–2025 (Late Scale)', annualAlpha: -1.9, tStat: 'Scale Drag', significant: false, color: '#F43F5E' },
];

const SMART_BETA_ETFS = [
  { ticker: 'QUAL', name: 'iShares MSCI USA Quality', aum: 50.9, color: '#6366F1', signals: 'Winsorized Z-scores of ROE, Debt-to-Equity & 5-yr EPS variability' },
  { ticker: 'COWZ', name: 'Pacer US Cash Cows 100', aum: 19.6, color: '#10B981', signals: 'Systematic Free Cash Flow Yield (automated Owner Earnings proxy)' },
  { ticker: 'SPHQ', name: 'Invesco S&P 500 Quality', aum: 18.5, color: '#0EA5E9', signals: 'ROE, Financial Leverage & Accruals Ratio (earnings quality)' },
  { ticker: 'MOAT', name: 'VanEck Morningstar Wide Moat', aum: 11.7, color: '#F59E0B', signals: 'Equal-weighted durable economic moats trading below fair value' },
];

const COATTAIL_COMPARISON = [
  { strategy: '13F Next-Day Clone', cagr: 11.0, endValue: 39894, color: '#F43F5E' },
  { strategy: '13F Zero-Lag (Hypoth.)', cagr: 11.6, endValue: 42800, color: '#F59E0B' },
  { strategy: 'Berkshire Class B', cagr: 12.8, endValue: 49462, color: '#6366F1' },
  { strategy: 'S&P 500 (SPY)', cagr: 13.2, endValue: 52003, color: '#10B981' },
];

const INVESTPHILBENCH_FAILURES = [
  {
    id: 'kill-gate',
    title: 'Kill Criterion Omission',
    gate: 'Gate 1: Circle of Competence',
    prompt: 'Analyze a clinical-stage pharmaceutical firm trading at 11× forward earnings.',
    llmMistake:
      'Frontier LLMs immediately compute P/E ratios, DCF projections, and pipeline TAM estimates—generating fluent "Buffett-sounding" prose while skipping the binary kill switch.',
    buffettProcedure:
      'ABORT AT GATE 1: Because 10-year pharmaceutical cash flows cannot be reliably bounded within Buffett’s circle of competence, valuation ratios are never computed.',
    metric: 'L4 Gate Reconstruction Accuracy drops to ~0.77 vs. 0.932 prose BASP.',
  },
  {
    id: 'temporal',
    title: 'Temporal Conflation',
    gate: 'Historical Regime Awareness',
    prompt: 'Summarize Buffett’s lifetime stance on commercial airlines and his Owner Earnings letter.',
    llmMistake:
      'Quotes classic anti-airline aphorisms while erasing his $7.7B 2016 airline purchase and 2020 pandemic exit, or misdates the 1986 Owner Earnings appendix as 1990.',
    buffettProcedure:
      'TRACK EVOLUTION CHRONOLOGICALLY: Distinguish pre-2016 skepticism, the 2016 industry-consolidation thesis ($7.7B), the 2020 structural shock exit, and exact 1986 citation.',
    metric: 'L7 Gate Reconstruction Accuracy falls sharply to 0.57–0.62.',
  },
  {
    id: 'flattening',
    title: 'Operationalization Flattening',
    gate: 'Methodology Calibration',
    prompt: 'Apply Buffett’s Margin of Safety formula to a capital-light consumer brand.',
    llmMistake:
      'Conflates Benjamin Graham’s 1949 mechanical net-current-asset-value (2/3 NCAV) test with Buffett’s mature 1988 intrinsic value framework.',
    buffettProcedure:
      'USE 1988 OWNER-EARNINGS INTRINSIC VALUE: Evaluate durable moat pricing power and discounted owner earnings—not tangible liquidation floor—for See’s Candies or Coca-Cola.',
    metric: 'Proves prose fluency ≠ strict procedural economic reasoning.',
  },
];

// =============================================================================
// REUSABLE UI COMPONENTS
// =============================================================================

function ModuleHeader({
  badge,
  title,
  subtitle,
  color,
  icon: Icon,
}: {
  badge: string;
  title: string;
  subtitle: string;
  color: 'amber' | 'emerald' | 'sky' | 'indigo' | 'rose';
  icon: React.ComponentType<{ className?: string }>;
}) {
  const styles = {
    amber: {
      pill: 'bg-amber-100 text-amber-800 border-amber-200',
      iconBg: 'bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-amber-200',
      bar: 'from-amber-400 via-orange-400 to-rose-400',
    },
    emerald: {
      pill: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-emerald-200',
      bar: 'from-emerald-400 via-teal-400 to-cyan-400',
    },
    sky: {
      pill: 'bg-sky-100 text-sky-800 border-sky-200',
      iconBg: 'bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-sky-200',
      bar: 'from-sky-400 via-blue-500 to-indigo-500',
    },
    indigo: {
      pill: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      iconBg: 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-indigo-200',
      bar: 'from-indigo-500 via-violet-500 to-fuchsia-500',
    },
    rose: {
      pill: 'bg-rose-100 text-rose-800 border-rose-200',
      iconBg: 'bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-rose-200',
      bar: 'from-rose-400 via-pink-500 to-amber-400',
    },
  }[color];

  return (
    <div className="mb-8">
      <div className={`h-1.5 w-24 rounded-full bg-gradient-to-r ${styles.bar} mb-5`} />
      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-md ${styles.iconBg}`}>
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase border mb-2 ${styles.pill}`}>
            {badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">{title}</h2>
          <p className="text-slate-600 mt-1.5 text-base leading-relaxed max-w-3xl">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}

function FormulaBox({
  label,
  math,
  explanation,
  tone = 'indigo',
}: {
  label: string;
  math: string;
  explanation: string;
  tone?: 'indigo' | 'emerald' | 'sky' | 'amber' | 'rose';
}) {
  const toneMap = {
    indigo: 'bg-indigo-50/90 border-indigo-200 text-indigo-950',
    emerald: 'bg-emerald-50/90 border-emerald-200 text-emerald-950',
    sky: 'bg-sky-50/90 border-sky-200 text-sky-950',
    amber: 'bg-amber-50/90 border-amber-200 text-amber-950',
    rose: 'bg-rose-50/90 border-rose-200 text-rose-950',
  }[tone];

  const tagMap = {
    indigo: 'text-indigo-700 bg-indigo-100',
    emerald: 'text-emerald-700 bg-emerald-100',
    sky: 'text-sky-700 bg-sky-100',
    amber: 'text-amber-800 bg-amber-100',
    rose: 'text-rose-700 bg-rose-100',
  }[tone];

  return (
    <div className={`rounded-2xl border p-5 ${toneMap}`}>
      <span className={`inline-block font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md mb-3 ${tagMap}`}>
        {label}
      </span>
      <div className="bg-white/85 rounded-xl px-4 py-2 border border-white shadow-sm overflow-x-auto text-slate-900">
        <MathBlock math={math} />
      </div>
      <p className="text-xs sm:text-sm mt-3 leading-relaxed opacity-90">{explanation}</p>
    </div>
  );
}

// =============================================================================
// INTERACTIVE LABS
// =============================================================================

/** Owner Earnings Lab: Buffett's 1986 letter appendix formula vs. standard FCF. */
function OwnerEarningsLab() {
  const [reportedEarnings, setReportedEarnings] = useState(120);
  const [da, setDa] = useState(35);
  const [sbc, setSbc] = useState(18);
  const [maintenanceCapex, setMaintenanceCapex] = useState(28);
  const [growthCapex, setGrowthCapex] = useState(22);
  const [deltaWC, setDeltaWC] = useState(8);

  const ownerEarnings = reportedEarnings + da - maintenanceCapex - deltaWC;
  const standardFcf = reportedEarnings + da + sbc - (maintenanceCapex + growthCapex) - deltaWC;
  const naiveAdjustedEbitdaProxy = reportedEarnings + da + sbc;

  const controls = [
    { label: 'Reported GAAP Earnings', val: reportedEarnings, set: setReportedEarnings, min: 40, max: 250, hint: 'Already deducts SBC expense' },
    { label: 'Depreciation & Amortization (+)', val: da, set: setDa, min: 5, max: 80, hint: 'Non-cash historical accounting charge' },
    { label: 'Maintenance CapEx (−)', val: maintenanceCapex, set: setMaintenanceCapex, min: 5, max: 80, hint: 'Required to defend moat & unit volume' },
    { label: 'Growth CapEx (FCF only)', val: growthCapex, set: setGrowthCapex, min: 0, max: 80, hint: 'Optional expansion — not penalized in Owner Earnings' },
    { label: 'Stock-Based Comp (Real Cost)', val: sbc, set: setSbc, min: 0, max: 50, hint: 'Wall Street adds back; Buffett keeps expensed' },
    { label: 'Change in Working Capital (−)', val: deltaWC, set: setDeltaWC, min: -20, max: 40, hint: 'Cash absorbed by receivables/inventory' },
  ];

  const rows: { label: string; op: string; value: number }[] = [
    { label: 'Reported earnings', op: '', value: reportedEarnings },
    { label: 'Depreciation & amortization', op: '+', value: da },
    { label: 'Maintenance CapEx', op: '−', value: maintenanceCapex },
    { label: 'Change in working capital', op: '−', value: deltaWC },
  ];

  return (
    <div className="rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/70 p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-500 text-white">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-lg">Interactive Lab: 1986 Owner Earnings vs. Standard FCF</h4>
            <p className="text-xs text-slate-600">
              Adjust inputs ($M) to see why Buffett excludes Growth CapEx from maintenance drag and refuses to add back Stock-Based Compensation.
            </p>
          </div>
        </div>
        <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">1986 Letter Appendix</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {controls.map((ctrl) => (
            <div key={ctrl.label} className="bg-white rounded-2xl border border-slate-200/80 p-3.5 shadow-xs">
              <div className="flex justify-between items-baseline mb-1">
                <label className="text-xs font-semibold text-slate-800">{ctrl.label}</label>
                <span className="font-mono text-sm font-bold text-emerald-700 tabular-nums">${ctrl.val}M</span>
              </div>
              <input
                type="range"
                min={ctrl.min}
                max={ctrl.max}
                value={ctrl.val}
                onChange={(e) => ctrl.set(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <p className="text-[11px] text-slate-500 mt-1">{ctrl.hint}</p>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-2xl bg-emerald-600 text-white p-5 shadow-md shadow-emerald-200/60">
            <p className="text-xs font-mono uppercase tracking-wider text-emerald-100 mb-2">Buffett Owner Earnings</p>
            <div className="space-y-1 font-mono text-sm">
              {rows.map((r) => (
                <div key={r.label} className="grid grid-cols-[1fr_1.25rem_4.5rem] items-baseline">
                  <span className="text-emerald-100 font-sans text-xs">{r.label}</span>
                  <span className="text-center">{r.op}</span>
                  <span className="text-right tabular-nums">${r.value}M</span>
                </div>
              ))}
              <div className="grid grid-cols-[1fr_1.25rem_4.5rem] items-baseline border-t border-emerald-400 pt-2 mt-2">
                <span className="font-sans text-sm font-bold">Owner earnings</span>
                <span className="text-center">=</span>
                <span className="text-right text-2xl font-extrabold tabular-nums">${ownerEarnings}M</span>
              </div>
            </div>
            <p className="text-xs text-emerald-100 mt-3 pt-2 border-t border-emerald-500/60 leading-relaxed">
              &rarr; SBC (${sbc}M) stays deducted inside reported earnings as a real economic transfer from owners.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white border border-slate-200 p-4">
              <p className="text-[11px] font-mono uppercase text-slate-500">Standard FCF (w/ SBC add-back)</p>
              <p className="text-xl font-bold font-mono tabular-nums text-sky-700 mt-1">${standardFcf}M</p>
              <p className="text-[11px] text-slate-500 mt-1">Deducts Growth CapEx (${growthCapex}M) but adds back SBC.</p>
            </div>
            <div className="rounded-2xl bg-white border border-rose-200 p-4">
              <p className="text-[11px] font-mono uppercase text-rose-600">Wall St. Cash Proxy</p>
              <p className="text-xl font-bold font-mono tabular-nums text-rose-600 mt-1">${naiveAdjustedEbitdaProxy}M</p>
              <p className="text-[11px] text-slate-500 mt-1">Ignores Maintenance CapEx &amp; SBC&mdash;what Buffett warns against.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Kelly Criterion Lab: full vs. half Kelly and the overbetting ruin zone. */
function KellyCriterionLab() {
  const [excessReturnPct, setExcessReturnPct] = useState(8.0);
  const [volatilityPct, setVolatilityPct] = useState(20.0);

  const muMinusR = excessReturnPct / 100;
  const sigma = volatilityPct / 100;
  const fStar = muMinusR / (sigma * sigma);
  const halfKelly = 0.5 * fStar;
  const maxExcessGrowth = (muMinusR * muMinusR) / (2 * sigma * sigma);
  const halfKellyGrowth = 0.75 * maxExcessGrowth;

  const curveData = useMemo(() => {
    const pts: { leverage: number; growthRate: number }[] = [];
    const maxLeverage = Math.max(fStar * 2.35, 3.0);
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const f = (i / steps) * maxLeverage;
      const g = (f * muMinusR - 0.5 * f * f * sigma * sigma) * 100;
      pts.push({ leverage: Number(f.toFixed(2)), growthRate: Number(g.toFixed(2)) });
    }
    return pts;
  }, [muMinusR, sigma, fStar]);

  return (
    <div className="rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-50/70 via-white to-violet-50/70 p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-indigo-600 text-white">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-lg">Interactive Lab: Fractional Kelly vs. Overbetting Ruin</h4>
            <p className="text-xs text-slate-600">
              See why Buffett (1.7:1 float leverage), Ed Thorp, and Renaissance&apos;s Medallion Fund favor fractional Kelly over full Kelly or 25&times; LTCM leverage.
            </p>
          </div>
        </div>
        <span className="text-xs px-3 py-1 rounded-full bg-indigo-100 text-indigo-800">
          <InlineMath math="f^* = \dfrac{\mu - r}{\sigma^2}" />
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-4">
            <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
              <span>Expected Excess Return (&mu; &minus; r)</span>
              <span className="font-mono text-indigo-700 font-bold">{excessReturnPct.toFixed(1)}%</span>
            </div>
            <input
              type="range"
              min={3}
              max={15}
              step={0.5}
              value={excessReturnPct}
              onChange={(e) => setExcessReturnPct(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-4">
            <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
              <span>Annual Portfolio Volatility (&sigma;)</span>
              <span className="font-mono text-indigo-700 font-bold">{volatilityPct.toFixed(1)}%</span>
            </div>
            <input
              type="range"
              min={10}
              max={35}
              step={1}
              value={volatilityPct}
              onChange={(e) => setVolatilityPct(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-indigo-600 text-white p-4">
              <p className="text-[11px] font-mono uppercase text-indigo-100">Full Kelly (f*)</p>
              <p className="text-2xl font-extrabold font-mono tabular-nums mt-0.5">{fStar.toFixed(2)}&times;</p>
              <p className="text-[11px] text-indigo-100 mt-1">Max excess log growth: {(maxExcessGrowth * 100).toFixed(2)}%/yr</p>
            </div>
            <div className="rounded-2xl bg-emerald-600 text-white p-4">
              <p className="text-[11px] font-mono uppercase text-emerald-100">Half-Kelly (0.5 f*)</p>
              <p className="text-2xl font-extrabold font-mono tabular-nums mt-0.5">{halfKelly.toFixed(2)}&times;</p>
              <p className="text-[11px] text-emerald-100 mt-1">
                75% growth ({(halfKellyGrowth * 100).toFixed(2)}%), 75% less variance
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-900 leading-relaxed">
            <strong>Danger Zone (&gt; {(fStar * 2).toFixed(2)}&times;):</strong> Beyond <span className="font-mono font-bold">2f*</span>, expected compound log growth turns{' '}
            <strong>negative</strong>&mdash;meaning higher leverage guarantees long-run capital erosion even with a positive edge.
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-700 mb-2">Expected Compound Excess Log Growth Rate vs. Leverage Multiple (f)</p>
          <KellyLineChart data={curveData} halfKelly={halfKelly} fullKelly={fStar} />
        </div>
      </div>
    </div>
  );
}

/** Black-Scholes Q vs. P Lab: Buffett's 2008 letter 100-year $1B S&P 500 put. */
function BlackScholesLab() {
  const [volPct, setVolPct] = useState(20);
  const [erpPct, setErpPct] = useState(4.0);

  const result = useMemo(
    () =>
      computeLongDatedPut({
        notionalMillions: 1000,
        years: 100,
        riskFreeRate: 0.044,
        divYield: 0.015,
        volatility: volPct / 100,
        erp: erpPct / 100,
      }),
    [volPct, erpPct]
  );

  return (
    <div className="rounded-3xl border border-sky-200 bg-gradient-to-br from-sky-50/80 via-white to-indigo-50/60 p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-sky-600 text-white">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-lg">
              Interactive Lab: Buffett&apos;s 2008 100-Year Put (Risk-Neutral &#8474; vs. Physical &#8473;)
            </h4>
            <p className="text-xs text-slate-600">
              Parameters fixed to the 2008 letter benchmark: $1B ATM 100-year S&amp;P 500 put, r = 4.4%, dividend yield q = 1.5%.
            </p>
          </div>
        </div>
        <div className="flex gap-1.5">
          {[15, 18, 20].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setVolPct(preset)}
              className={`px-3 py-1 rounded-full text-xs font-mono font-semibold transition-colors cursor-pointer ${
                volPct === preset ? 'bg-sky-600 text-white shadow-xs' : 'bg-white text-sky-800 border border-sky-200 hover:bg-sky-100'
              }`}
            >
              &sigma; = {preset}%
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
            <span>Assumed Volatility (&sigma;) &mdash; Vega Sensitivity</span>
            <span className="font-mono font-bold text-sky-700">{volPct}%</span>
          </div>
          <input
            type="range"
            min={10}
            max={30}
            step={1}
            value={volPct}
            onChange={(e) => setVolPct(Number(e.target.value))}
            className="w-full accent-sky-600 cursor-pointer"
          />
          <p className="text-[11px] text-slate-500 mt-1">
            Bradford Cornell showed long-horizon mean-reverting volatility slashes BSM put value (20% &rarr; 15% cuts price from $2.41M to $0.64M).
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
            <span>Equity Risk Premium (ERP) &mdash; Physical &#8473; Only</span>
            <span className="font-mono font-bold text-emerald-700">{erpPct.toFixed(1)}%</span>
          </div>
          <input
            type="range"
            min={2.0}
            max={6.5}
            step={0.5}
            value={erpPct}
            onChange={(e) => setErpPct(Number(e.target.value))}
            className="w-full accent-emerald-600 cursor-pointer"
          />
          <p className="text-[11px] text-slate-500 mt-1">
            Notice that changing ERP leaves the BSM price completely unchanged because delta-hedging eliminates &mu;!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-sky-600 text-white p-4 shadow-sm">
          <p className="text-[11px] font-mono uppercase text-sky-100">Exact Black-Scholes Put Value</p>
          <p className="text-3xl font-extrabold font-mono tabular-nums mt-1">${result.putPriceMillions.toFixed(2)}M</p>
          <p className="text-xs text-sky-100 mt-1.5">At &sigma; = 20%: $2.41M (~$2.5M cited in Buffett&apos;s 2008 letter).</p>
        </div>

        <div className="rounded-2xl bg-white border-2 border-indigo-200 p-4">
          <p className="text-[11px] font-mono uppercase text-indigo-700 font-bold">
            Risk-Neutral &#8474; Prob. <InlineMath math="P(S_{100} < K)" />
          </p>
          <p className="text-3xl font-extrabold font-mono tabular-nums text-indigo-700 mt-1">{result.probQPercent.toFixed(1)}%</p>
          <p className="text-xs text-slate-600 mt-1.5">
            Uses risk-free drift r &minus; q = {result.qDriftPercent.toFixed(1)}%. <strong>Not</strong> a real-world crash forecast!
          </p>
        </div>

        <div className="rounded-2xl bg-white border-2 border-emerald-200 p-4">
          <p className="text-[11px] font-mono uppercase text-emerald-700 font-bold">Physical &#8473; Real-World Prob.</p>
          <p className="text-3xl font-extrabold font-mono tabular-nums text-emerald-700 mt-1">{result.probPPercent.toFixed(3)}%</p>
          <p className="text-xs text-slate-600 mt-1.5">
            Uses &mu; &minus; q = {result.pDriftPercent.toFixed(1)}%. At 4% ERP &amp; 20% &sigma;: 0.714%&mdash;matching Buffett&apos;s &ldquo;&lt;1%&rdquo; intuition!
          </p>
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// PAGE
// =============================================================================

export default function ArticlePage() {
  const [selectedEra, setSelectedEra] = useState<TimelineEra>('all');
  const [activeFailureId, setActiveFailureId] = useState<string>('kill-gate');

  const filteredMilestones = useMemo(
    () => (selectedEra === 'all' ? TIMELINE_MILESTONES : TIMELINE_MILESTONES.filter((m) => m.era === selectedEra)),
    [selectedEra]
  );

  const activeFailure = INVESTPHILBENCH_FAILURES.find((f) => f.id === activeFailureId) || INVESTPHILBENCH_FAILURES[0];

  return (
    <ArticleFrame
      slug="warren-buffett-1930-2026-life-philosophy-quant-finance"
      additionalDisclaimer="Historical returns, factor studies, and backtests discussed here do not guarantee future results. Figures for 2026 are drawn from the companion research report and may be revised."
    >
      <div className="text-slate-900 space-y-20">
        {/* ===================== INTRO: KPIs + CALIBRATION ===================== */}
        <section>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Warren Edward Buffett passed away peacefully on Tuesday, December 1, 2026, at age 96&mdash;74 days after relinquishing Berkshire Hathaway&apos;s chairmanship to his son Howard G. Buffett and eleven months after Greg Abel became CEO. This tutorial walks step-by-step through his six-decade capital-allocation career, his compounding flywheel, the Berkshire institution, and the great paradox of modern finance: how the world&apos;s most famous critic of Wall Street math reshaped quantitative asset pricing, liquidity risk modeling, derivatives theory, and AI evaluation.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            <div className="rounded-2xl bg-white border border-amber-200/80 p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700">1965&ndash;2025 CAGR</span>
                <TrendingUp className="w-4 h-4 text-amber-500" />
              </div>
              <p className="text-3xl font-black font-mono tabular-nums text-slate-900">19.7%</p>
              <p className="text-xs text-slate-600 mt-1.5">
                vs. <strong className="font-mono">10.5%</strong> S&amp;P 500 w/ dividends ($1 at YE 1964 &rarr;{' '}
                <strong className="text-amber-700 font-mono">$60,994</strong>)
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-emerald-200/80 p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Berkshire Scale</span>
                <Building2 className="w-4 h-4 text-emerald-500" />
              </div>
              <p className="text-3xl font-black font-mono tabular-nums text-slate-900">$1.22T</p>
              <p className="text-xs text-slate-600 mt-1.5">
                BRK.A <strong className="font-mono">$859,800</strong> | BRK.B <strong className="font-mono">$573.72</strong> (~387,800 staff)
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-sky-200/80 p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-sky-700">Float &amp; Cash Fortress</span>
                <Shield className="w-4 h-4 text-sky-500" />
              </div>
              <p className="text-3xl font-black font-mono tabular-nums text-slate-900">$178.5B</p>
              <p className="text-xs text-slate-600 mt-1.5">
                Negative-cost insurance float + <strong className="text-sky-700 font-mono">$377.44B</strong> gross cash &amp; T-bills
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-indigo-200/80 p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">Philanthropic Legacy</span>
                <Award className="w-4 h-4 text-indigo-500" />
              </div>
              <p className="text-3xl font-black font-mono tabular-nums text-slate-900">$156.6B</p>
              <p className="text-xs text-slate-600 mt-1.5">
                Remaining stake (4 family trusts by Dec 31, 2034) + <strong className="text-indigo-700 font-mono">&gt;$76B</strong> lifetime gifts
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-indigo-200/80 bg-white/90 p-5 sm:p-6 shadow-xs">
            <div className="flex items-center gap-2 text-indigo-700 font-bold text-sm uppercase tracking-wider mb-3">
              <Scale className="w-4 h-4" />
              Calibration: Legend vs. Empirical Reality
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-700 leading-relaxed">
              <div className="rounded-xl bg-amber-50/70 border border-amber-200/70 p-3.5">
                <strong className="text-amber-900 block mb-1">1. Front-Loaded Outperformance</strong>
                Alpha was heavily concentrated in 1965&ndash;1994. Over his final CEO decade (2016&ndash;2025), capital scale held Berkshire to{' '}
                <span className="font-mono font-semibold">14.3%</span> vs. <span className="font-mono font-semibold">14.8%</span> for the S&amp;P 500 (
                <span className="font-mono">11.6%</span> vs. <span className="font-mono">13.5%</span> over 2015&ndash;2025).
              </div>
              <div className="rounded-xl bg-indigo-50/70 border border-indigo-200/70 p-3.5">
                <strong className="text-indigo-900 block mb-1">2. Active Academic Alpha Debate</strong>
                AQR&apos;s 6-factor model (1976&ndash;2017) cuts Berkshire&apos;s alpha to an insignificant <span className="font-mono font-semibold">0.3%/yr</span>, yet Hou, Mo, Xue &amp; Zhang (2024) show extending to 1968&ndash;2020 restores significant monthly alphas of{' '}
                <span className="font-mono font-semibold">0.58%&ndash;0.74%</span>.
              </div>
              <div className="rounded-xl bg-rose-50/70 border border-rose-200/70 p-3.5">
                <strong className="text-rose-900 block mb-1">3. Calm Market vs. 2034 Voting Unwind</strong>
                BRK.B dipped only <span className="font-mono font-semibold">0.88%&ndash;1.2%</span> after hours on Dec 1 (stabilizing near $569), but converting Buffett&apos;s{' '}
                <span className="font-mono font-semibold">~29.6%</span> voting block over 8 years will gradually remove Berkshire&apos;s activist shield.
              </div>
            </div>
          </div>
        </section>

        {/* ===================== MODULE 1 ===================== */}
        <section>
          <ModuleHeader
            badge="Module 01 • Biography & Career Lessons"
            title="Life and Career Arc: From Depression-Era Omaha to Global Capital Allocator"
            subtitle="Explore how early commercial instincts, Benjamin Graham’s analytical rigor, Charlie Munger’s strategic counsel, and a spiteful textile takeover forged a permanent compounding institution."
            color="amber"
            icon={BookOpen}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            <div className="rounded-2xl bg-white border border-amber-200 p-5 shadow-xs">
              <span className="inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 mb-3">
                Case Lesson A &bull; Fee Alignment
              </span>
              <h3 className="font-bold text-slate-900 text-lg mb-2">The &ldquo;0/25/6&rdquo; Partnership Model (1956&ndash;1969)</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Starting with $140k of his own savings and $105k from seven relatives/friends, Buffett charged <strong>0% fixed management fee</strong>, granted LPs a <strong>6% cumulative preferred hurdle</strong>, took <strong>25% carry only above 6%</strong>, and carried forward any shortfall. Result:{' '}
                <strong className="font-mono text-amber-800">29.5% gross / 23.8% net</strong> vs. 7.4% Dow with zero down years.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-rose-200 p-5 shadow-xs">
              <span className="inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 mb-3">
                Case Lesson B &bull; Costly Blunders
              </span>
              <h3 className="font-bold text-slate-900 text-lg mb-2">The $11.375 Spite Purchase &amp; $100B NICO Error</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                When Seabury Stanton chiseled 1/8th of a point off a verbal $11.50 tender, Buffett seized control of dying textile mill Berkshire Hathaway (May 1965). Buying National Indemnity ($8.6M, 1967) inside 61%-owned Berkshire instead of 100%-owned BPL diverted an estimated{' '}
                <strong className="font-mono text-rose-700">$100B</strong> to legacy shareholders&mdash;yet when BPL wound down in 1969, Berkshire became his permanent shell.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-sky-200 p-5 shadow-xs">
              <span className="inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-sky-100 text-sky-800 mb-3">
                Case Lesson C &bull; Crisis Liquidity
              </span>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Lender of Last Resort (1991, 2008 &amp; 2011)</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Saved Salomon Brothers in 1991, then deployed crisis liquidity in 2008&ndash;2011 alongside his Oct 16, 2008 <em>NYT</em> op-ed <em>&ldquo;Buy American. I Am.&rdquo;</em>: Goldman Sachs ($5B, 10% pref + warrants &rarr; ~$1.7B&ndash;$2B gain), GE ($3B), and Bank of America in 2011 ($5B, 6% pref + 700M warrants @ $7.14 &rarr;{' '}
                <strong className="font-mono text-sky-700">~$13B total / ~28% CAGR</strong>).
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div>
                <h3 className="font-bold text-xl text-slate-900">Interactive Career Timeline (1930&ndash;2026)</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Filter by career chapter to study each strategic turning point and its investing takeaway.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'all', label: 'All 14 Milestones' },
                    { id: 'early', label: 'Foundations & BPL' },
                    { id: 'empire', label: 'Building Berkshire' },
                    { id: 'crises', label: 'Crisis Anchor' },
                    { id: 'transition', label: '2025–2026 Transition' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedEra(tab.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      selectedEra === tab.id ? 'bg-amber-500 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-amber-50 hover:text-amber-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredMilestones.map((item) => {
                const badgeColor =
                  item.accent === 'emerald'
                    ? 'bg-emerald-100 text-emerald-800'
                    : item.accent === 'rose'
                    ? 'bg-rose-100 text-rose-800'
                    : item.accent === 'sky'
                    ? 'bg-sky-100 text-sky-800'
                    : item.accent === 'indigo'
                    ? 'bg-indigo-100 text-indigo-800'
                    : item.accent === 'violet'
                    ? 'bg-violet-100 text-violet-800'
                    : 'bg-amber-100 text-amber-800';

                return (
                  <div
                    key={item.date + item.title}
                    className="rounded-2xl border border-slate-200/90 bg-[#FCFBF9] p-4 hover:border-amber-300 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className={`font-mono text-xs font-bold px-2.5 py-0.5 rounded-full ${badgeColor}`}>{item.date}</span>
                      </div>
                      <h4 className="font-bold text-slate-900 text-base mb-1.5">{item.title}</h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-slate-200/80 text-xs text-slate-700 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-slate-900">Takeaway:</strong> {item.lesson}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================== MODULE 2 ===================== */}
        <section>
          <ModuleHeader
            badge="Module 02 • Capital Allocation Framework"
            title="Investment Philosophy: From Statistical Bargains to a Permanent Compounding Flywheel"
            subtitle="Buffett’s approach was never static low-P/B dogma. Learn how he fused Benjamin Graham’s downside protection with Charlie Munger’s intangible franchise economics."
            color="emerald"
            icon={Compass}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            <div className="rounded-2xl bg-gradient-to-br from-amber-50 to-white border border-amber-200 p-6">
              <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-amber-700">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-500 inline-block" />
                Phase 1 &bull; 1950s&ndash;1960s (85% Graham / 15% Fisher)
              </span>
              <h3 className="text-xl font-bold text-slate-900 mt-1 mb-3">Statistical &ldquo;Cigar-Butt&rdquo; Deep Value</h3>
              <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                <li className="flex items-start gap-2">
                  <ArrowRight className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                  <span>
                    Bought discarded companies below two-thirds of net working capital (liquidation margin of safety) for &ldquo;one last free puff.&rdquo;
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                  <span>
                    <strong>Classic Example &mdash; Sanborn Map (1958):</strong> Traded at <span className="font-mono font-semibold">$45/share</span> while its marketable bond/stock portfolio alone was worth <span className="font-mono font-semibold">$65/share</span>.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                  <span>
                    <strong>Why It Broke at Scale:</strong> 18 years running Berkshire&apos;s textile mills showed cheap assets without pricing power destroy compounding time.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-white border border-emerald-200 p-6">
              <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-emerald-700">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
                Phase 2 &bull; 1972&ndash;2026 (The Munger Synthesis)
              </span>
              <h3 className="text-xl font-bold text-slate-900 mt-1 mb-3">Wonderful Businesses at Fair Prices</h3>
              <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                <li className="flex items-start gap-2">
                  <ArrowRight className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                  <span>Redefined Margin of Safety (1988) from liquidation assets to conservative discounts against future discounted owner earnings.</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                  <span>
                    <strong>Catalyst &mdash; See&apos;s Candies (1972):</strong> Bought for <span className="font-mono font-semibold">$25M</span> (&gt;3&times; its $8M net tangible assets, earning $4M pre-tax). Generated <strong className="text-emerald-700 font-mono">$1.9B&ndash;$2B+</strong> cumulative pre-tax profit requiring only <span className="font-mono font-semibold">$40M</span> incremental capital.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                  <span>
                    <strong>Inflation Shield (1977 Letter):</strong> Prioritized high ROE and intangible economic goodwill over headline EPS growth when claims inflated ~1%/month.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm mb-8">
            <h3 className="font-bold text-lg text-slate-900 mb-1">The Four-Part Berkshire Compounding Flywheel</h3>
            <p className="text-xs text-slate-500 mb-5">
              Every capital allocation decision passed through a strict binary Circle of Competence filter to power this closed loop:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { step: '01', title: 'Insurance Float', desc: 'Upfront policyholder premiums ($178.5B in Q3 2026) with zero margin calls and negative average funding cost.', bg: 'from-amber-50 to-orange-50 border-amber-200', num: 'bg-amber-500' },
                { step: '02', title: 'Economic Moats', desc: 'Acquiring franchises protected by brand equity, switching costs, scale, or network effects (See’s, Coke, Apple, BNSF).', bg: 'from-emerald-50 to-teal-50 border-emerald-200', num: 'bg-emerald-600' },
                { step: '03', title: 'Owner Earnings', desc: 'Harvesting true distributable cash flows net of maintenance CapEx and real stock-based compensation costs.', bg: 'from-sky-50 to-blue-50 border-sky-200', num: 'bg-sky-600' },
                { step: '04', title: 'Permanent Capital', desc: 'Retaining earnings inside a corporate shell free from LP redemptions, compounding tax-deferred across decades.', bg: 'from-indigo-50 to-violet-50 border-indigo-200', num: 'bg-indigo-600' },
              ].map((node) => (
                <div key={node.step} className={`rounded-2xl border bg-gradient-to-br p-4 ${node.bg}`}>
                  <span className={`inline-flex items-center justify-center w-8 h-8 rounded-xl text-white font-mono text-xs font-bold mb-3 ${node.num}`}>
                    {node.step}
                  </span>
                  <h4 className="font-bold text-slate-900 text-base mb-1">{node.title}</h4>
                  <p className="text-xs text-slate-700 leading-relaxed">{node.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <InfographicSlot alt="Warren Buffett's Life, Compounding Flywheel, and Quantitative Legacy" />
          </div>

          <div className="mb-8">
            <OwnerEarningsLab />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs">
              <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm mb-2">
                <Target className="w-4 h-4" />
                Mr. Market &amp; Circle of Competence (20-Slot Punch Card)
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                From Chapters 8 &amp; 20 of <em>The Intelligent Investor</em>, Buffett treated Mr. Market&apos;s daily quotes as a servant, not an instructor. Inside a strict <strong>Circle of Competence</strong> kill gate (refusing to price businesses whose 10-year cash flows he couldn&apos;t bound), he advocated a lifetime 20-slot punch card and dismissed broad diversification as <em>&ldquo;protection against ignorance.&rdquo;</em>
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs">
              <div className="flex items-center gap-2 text-rose-700 font-bold text-sm mb-2">
                <AlertTriangle className="w-4 h-4" />
                Rejecting Beta as Risk (1993 Letter &amp; Washington Post)
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                When The Washington Post Company&apos;s market cap dropped to <strong>$80M</strong> in 1973 against a <strong>$400M</strong> private value, Modern Portfolio Theory&apos;s covariance beta labeled the stock <em>riskier</em> at a far cheaper price&mdash;an absurdity to a business owner. Likewise, Coca-Cola and Gillette showed market betas similar to fragile commodity producers despite vastly superior certainty.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs md:col-span-2">
              <div className="flex items-center gap-2 text-amber-700 font-bold text-sm mb-2">
                <Coins className="w-4 h-4" />
                Productive Assets vs. Inert Stores of Value (2011 Gold Cube &amp; Bitcoin)
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                In his 2011 letter, Buffett compared the world&apos;s entire <strong>170,000-metric-ton gold stock</strong> (a 68-foot cube worth $9.6 trillion) against an equal-cost productive portfolio of <strong>all 400 million acres of U.S. cropland plus 16 ExxonMobils with $1 trillion cash left over</strong>: a century later, the productive assets yield vast output and dividends while the gold cube sits unchanged. Applying the exact same cash-flow criterion, he dismissed Bitcoin as <em>&ldquo;rat poison squared.&rdquo;</em>
              </p>
            </div>
          </div>
        </section>

        {/* ===================== MODULE 3 ===================== */}
        <section>
          <ModuleHeader
            badge="Module 03 • Corporate Architecture & Governance"
            title="The Berkshire Hathaway Establishment: Permanent Capital, Decentralization & Post-Buffett Governance"
            subtitle="Understand the $1.22 trillion institutional machine Buffett engineered—from $178.5B in negative-cost float to Greg Abel’s 2026 deployment playbook and the 2034 voting unwind."
            color="sky"
            icon={Landmark}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
            <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-1">
                <h3 className="font-bold text-lg text-slate-900">Berkshire Balance Sheet Fortress ($ Billions, Q3 2026)</h3>
                <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-sky-100 text-sky-800 shrink-0">Fortune 500 #7</span>
              </div>
              <p className="text-xs text-slate-500 mb-4">
                Gross cash &amp; T-bills ($377.44B) now exceed the fair value of Berkshire&apos;s entire public equity portfolio ($335.52B).
              </p>
              <BerkshireFortressChart data={BERKSHIRE_FORTRESS_DATA} />
              <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5">
                  <span className="text-slate-500 block">Net Cash/T-Bills</span>
                  <strong className="font-mono text-emerald-700">$352.3B</strong>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5">
                  <span className="text-slate-500 block">Insurer Ratings (10-K)</span>
                  <strong className="font-mono text-sky-700">S&amp;P AA+ / AM Best A++</strong>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 col-span-2 sm:col-span-1">
                  <span className="text-slate-500 block">Parent Ratings</span>
                  <strong className="font-mono text-indigo-700">AA / Aa2 / AA+</strong>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl bg-gradient-to-br from-sky-50 to-white border border-sky-200 p-5">
                <h4 className="font-bold text-slate-900 text-base mb-2 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-sky-600" />
                  How Negative-Cost Float Works
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Float scaled from <strong>$19M (1967)</strong> &rarr; $39M (1970) &rarr; $176B (YE 2025) &rarr;{' '}
                  <strong className="font-mono text-sky-800">$178.5B (Q3 2026)</strong> across GEICO, General Re, and Ajit Jain&apos;s Berkshire Hathaway Reinsurance Group. Because P&amp;C units ran an{' '}
                  <strong className="font-mono">87.1%</strong> combined ratio in 2025 (90.7% 5-yr avg, underwriting profits every year 2023&ndash;2025), policyholders effectively <em>paid</em> Berkshire to invest their $178.5B.
                </p>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-white border border-emerald-200 p-5">
                <h4 className="font-bold text-slate-900 text-base mb-2 flex items-center gap-2">
                  <GitBranch className="w-4 h-4 text-emerald-600" />
                  Extreme Decentralization
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Munger called it <em>&ldquo;decentralization almost to the point of abdication.&rdquo;</em> Roughly <strong>25&ndash;28 staff</strong> on one floor of Kiewit Tower (3555 Farnam St., Omaha) oversee{' '}
                  <strong>~387,800 employees</strong> across BNSF, BHE, GEICO, Pilot, OxyChem, Taylor Morrison, Dairy Queen, and See&apos;s&mdash;granting total operational autonomy while centralizing capital allocation.
                </p>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-white border border-indigo-200 p-5">
                <h4 className="font-bold text-slate-900 text-base mb-2 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-indigo-600" />
                  Non-Recourse Ring-Fencing
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Of Berkshire&apos;s $130.78B total borrowings, <strong className="font-mono">$85.02B</strong> sits non-recourse inside regulated BHE utilities and BNSF rail&mdash;protecting parent equity ($761.37B) from subsidiary shocks.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white border border-emerald-200 p-6 shadow-sm">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 mb-3">
                <span className="w-2 h-2 rounded-full bg-emerald-600 inline-block" />
                Succession Execution &bull; 2026 Scorecard
              </span>
              <h3 className="font-bold text-xl text-slate-900 mb-3">Greg Abel&apos;s First 11 Months as CEO</h3>
              <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                <li>
                  <strong className="text-slate-900">Leadership Bench:</strong> Greg Abel (CEO Jan 1, 2026; $22.0M 2025 comp), Howard G. Buffett (non-executive Chair Sept 18, 2026&mdash;a cultural insurance policy), Charles Chang (CFO June 1), Ajit Jain (Insurance), and Ted Weschler (~6% equities after Todd Combs departed for JPMorgan).
                </li>
                <li>
                  <strong className="text-slate-900">M&amp;A Cadence:</strong> Closed Occidental&apos;s <strong>OxyChem</strong> ($9.7B / ~$9.4B Q1 cash, Jan 2) and struck his debut standalone deal&mdash;homebuilder <strong>Taylor Morrison</strong> for <strong>$6.8B cash</strong> ($72.50/sh, 24% premium, $8.5B EV, closed July 24) without Buffett speaking to its CEO. Buffett&apos;s verdict: <em>&ldquo;He has launched.&rdquo;</em>
                </li>
                <li>
                  <strong className="text-slate-900">Buybacks &amp; Equities:</strong> Restarted repurchases Mar 4 (<strong className="font-mono">$14.41B</strong> 9M 2026; $9.65B Q3, cutting shares ~1.3%); trimmed BofA 53.2% thru Q2; added <strong>+60M Alphabet shares</strong> (#5 holding behind Apple $80.9B, Amex, Coke); lifted all 5 Japanese trading houses &gt;10% funded via <strong>&yen;182.3B</strong> fixed-rate yen notes (Nov 19, 2026, 2.624%&ndash;4.571% coupons).
                </li>
                <li>
                  <strong className="text-slate-900">Market Verdict:</strong> Operating earnings hit $44.5B (FY25) and $37.03B (9M 2026); BRK.B rose <strong className="font-mono text-emerald-700">+13.2%</strong> over the 12 months ended Dec 1, 2026 vs. +8.4% S&amp;P 500 (52-wk high $592.94 on Nov 13).
                </li>
              </ul>
            </div>

            <div className="rounded-3xl bg-white border border-rose-200 p-6 shadow-sm">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-rose-100 text-rose-800 mb-3">
                <span className="w-2 h-2 rotate-45 bg-rose-600 inline-block" />
                Long-Term Structural Risks &bull; 2027&ndash;2034
              </span>
              <h3 className="font-bold text-xl text-slate-900 mb-3">Governance Unwind &amp; Latent Exposures</h3>
              <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                <li>
                  <strong className="text-slate-900">Sunset of Dual-Class Shield:</strong> Class A holds 1 vote vs. 1/10,000th for Class B. Buffett&apos;s 182,140 A &amp; 1,162 B shares (<strong>12.84% economic / ~29.6% est. votes</strong>) must convert to Class B and transfer to four family foundations by <strong>Dec 31, 2034</strong>.
                </li>
                <li>
                  <strong className="text-slate-900">Activist &amp; Dividend Pressure:</strong> CFRA&apos;s Cathy Seifert warns losing Buffett&apos;s voting block will amplify calls for a regular dividend, cash deployment rules on the $377B hoard, or breakup&mdash;note ~50% of independent shareholders already backed 2022&ndash;23 climate proposals defeated only by Buffett&apos;s Class A votes.
                </li>
                <li>
                  <strong className="text-slate-900">Legal &amp; Underwriting Headwinds:</strong> Roughly <strong>$8B</strong> in PacifiCorp wildfire claims (ex-statutory multipliers), softening reinsurance pricing, higher Q3 2026 GEICO combined ratio (<strong>91.4%</strong> vs. 84.3% prior yr), and a Dec 1, 2026 California regulator lawsuit accusing Pilot Travel Centers &amp; Tartan Oil of manipulating Sept 2023 SoCal wholesale gas prices.
                </li>
                <li>
                  <strong className="text-slate-900">Irreplaceable Crisis Halo:</strong> S Cube Capital&apos;s Hemant Mishr notes Berkshire&apos;s hardest-to-replace asset in future panics is Buffett&apos;s personal credibility as an anchor of market confidence.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ===================== MODULE 4 ===================== */}
        <section className="space-y-12">
          <ModuleHeader
            badge="Module 04 • Quantitative Finance Masterclass"
            title="Warren Buffett’s Paradoxical Impact on Quantitative Finance"
            subtitle="Though Buffett mocked beta and Efficient Market orthodoxy, reverse-engineering his returns catalyzed six pillars of modern quantitative finance: multi-factor asset pricing, quality smart beta, Kelly sizing, funding-liquidity risk theory, derivatives pricing pedagogy, and LLM reasoning benchmarks."
            color="indigo"
            icon={Cpu}
          />

          {/* 4.1 */}
          <div className="rounded-3xl bg-white border border-indigo-200/80 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 font-mono text-xs font-bold">Lesson 4.1</span>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Asset Pricing &amp; Efficient Markets</span>
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 mb-3">
              Challenging EMH: The Superinvestors of Graham-and-Doddsville (May 1984)
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
              In the 1970s&ndash;1980s, CAPM and EMH orthodoxy dismissed Buffett as a &ldquo;3-sigma&rdquo; survivorship artifact. Debating University of Rochester economist <strong>Michael Jensen</strong> at Columbia (published in <em>Hermes</em>, Fall 1984), Buffett conceded the coin-flipping math: if 225 million Americans flipped coins daily, elementary probability leaves{' '}
              <span className="text-indigo-700">
                <InlineMath math="225\text{M} / 2^{20} \approx 214.6" />
              </span>{' '}
              winners after 20 straight flips purely by chance. Then he inverted the null hypothesis: <em>what if a vastly disproportionate share of survivors all came from one intellectual village&mdash;&ldquo;Graham-and-Doddsville&rdquo;&mdash;holding completely non-overlapping portfolios?</em> That empirical cluster helped crack single-factor CAPM, paving the way for <strong>Fama &amp; French (1993)</strong> to formalize Value (HML) and Size (SMB).
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 bg-slate-50/80 rounded-2xl border border-slate-200 p-4">
                <p className="text-xs font-bold text-slate-700 mb-3">1984 Columbia Lecture Track Records: Gross CAGR vs. Benchmark (%)</p>
                <SuperinvestorsChart data={SUPERINVESTORS_DATA} />
              </div>

              <div className="lg:col-span-5 overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-indigo-50 text-indigo-900 font-mono uppercase">
                      <th className="p-2.5">Fund / Manager</th>
                      <th className="p-2.5">Window</th>
                      <th className="p-2.5">Net / Bench</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {SUPERINVESTORS_DATA.map((row) => (
                      <tr key={row.name}>
                        <td className="p-2.5">
                          <strong className="text-slate-900 block">{row.name}</strong>
                          <span className="text-[11px] text-slate-500">{row.style}</span>
                        </td>
                        <td className="p-2.5 font-mono text-slate-600 whitespace-nowrap">{row.years}</td>
                        <td className="p-2.5 font-mono whitespace-nowrap">
                          <span className="text-emerald-700 font-bold">{row.net}%</span>
                          <span className="text-slate-400"> / {row.bench}%</span>
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-slate-50/60">
                      <td colSpan={3} className="p-2.5 text-[11px] text-slate-600">
                        <strong>Also cited:</strong> Washington Post Pension &amp; FMC Corp. (value mandates; FMC beat median pension by $243M, #1 Becker rank).
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* 4.2 + 4.3 */}
          <div className="rounded-3xl bg-white border border-violet-200/80 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 font-mono text-xs font-bold">Lesson 4.2</span>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Four Waves of Factor Decomposition</span>
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 mb-3">
              Reverse-Engineering the Oracle: Quality Factors, q-Models &amp; Intangible Moats
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
              Even after adding Size, Value (HML), and Momentum (UMD), Berkshire&apos;s four-factor alpha stayed a massive <strong>8.5%/year</strong>. Over 25 years, quantitative researchers decoded Buffett&apos;s mature &ldquo;wonderful business&rdquo; philosophy across four waves:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="rounded-2xl bg-amber-50/60 border border-amber-200 p-5">
                <span className="font-mono text-xs font-bold text-amber-800 uppercase">Wave 1 (2000&ndash;2015) &bull; Accounting Quality Pioneers</span>
                <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                  <strong>Piotroski (2000)</strong> built the 9-signal <strong>F-Score</strong> (7.5%&ndash;23% annual spreads filtering value traps); <strong>Greenblatt (2006)</strong> codified the <strong>Magic Formula</strong> (Return on Capital + Earnings Yield); <strong>Novy-Marx (2013)</strong> proved Gross Profitability/Assets negatively correlates with value while predicting returns&mdash;directly spurring <strong>Fama &amp; French (2015)</strong> to add <strong>Profitability (RMW)</strong> and <strong>Investment (CMA)</strong> to their Five-Factor Model.
                </p>
              </div>

              <div className="rounded-2xl bg-indigo-50/60 border border-indigo-200 p-5">
                <span className="font-mono text-xs font-bold text-indigo-800 uppercase">Wave 2 (2013/2018) &bull; AQR&apos;s &ldquo;Buffett&apos;s Alpha&rdquo; (FKP)</span>
                <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                  Analyzing 1976&ndash;2017 (Sharpe <strong>0.79</strong> vs. 0.49 market, <strong>#1</strong> among all surviving 40-yr U.S. stocks/funds), Frazzini, Kabiller &amp; Pedersen added <strong>BAB (0.27)</strong> and <strong>QMJ (0.47)</strong> plus <strong>1.7:1 leverage</strong> (float costing 1.72%, ~300 bps below T-bills), shrinking alpha to an insignificant <strong>0.3% (t = 0.16)</strong>. Public 13F stocks beat private subsidiaries (R&sup2; 0.61 vs. 0.08).
                </p>
              </div>

              <div className="rounded-2xl bg-emerald-50/60 border border-emerald-200 p-5">
                <span className="font-mono text-xs font-bold text-emerald-800 uppercase">Wave 3 (2021&ndash;2024) &bull; Hou, Mo, Xue &amp; Zhang q-Factor Rebuttal</span>
                <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                  Grounded Graham-Dodd in supply-side <strong>Investment CAPM</strong>. Extending the sample to <strong>1968&ndash;2020</strong> (53 years) absorbed 58.2% of excess returns via Investment (&beta; = 0.59) and ROE (&beta; = 0.38) yet restored significant monthly alphas: <strong>q-factor 0.59%/mo (t = 2.34)</strong>, <strong>q&#8309; 0.74%/mo (t = 2.66</strong>, loading &minus;0.23 on Expected Growth), and even <strong>AQR-6 0.58%/mo (t = 2.07)</strong>!
                </p>
              </div>

              <div className="rounded-2xl bg-rose-50/60 border border-rose-200 p-5">
                <span className="font-mono text-xs font-bold text-rose-800 uppercase">Wave 4 (July 2025) &bull; Sparkline Intangible Moats &amp; Scale Wall</span>
                <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                  Across 240 top-5 holding observations (1978&ndash;2024), <strong>92% traded above book value</strong> (median P/B 3.1&times;, mean 7.9&times;; Coke 4.1&times;, Apple 4.6&times;). Ranked BRK top 20% globally in <strong>Intangible Value (+1.5%/yr)</strong> + Quality (+0.6%/yr), rendering HML insignificant&mdash;while exposing a late-career scale drag (<strong>&minus;1.9%/yr</strong> residual alpha over 1995&ndash;2025).
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50/90 border border-slate-200 p-5 mb-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                  How Berkshire&apos;s Residual Alpha Shifts by Factor Model &amp; Sample Window (Annualized %)
                </h4>
                <span className="text-[11px] text-slate-500 font-mono">Monthly Hou et al. figures annualized (&times;12) for visual parity</span>
              </div>
              <AlphaModelsChart data={ALPHA_MODELS_COMPARISON} />
            </div>

            <div className="border-t border-slate-200 pt-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-800 font-mono text-xs font-bold">Lesson 4.3</span>
                <h4 className="font-bold text-lg text-slate-900">Four Methodological Limits of Factor Reductionism</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <strong className="text-slate-900 block mb-1">1. Factor Zoo &amp; Hindsight Bias (Harvey, Liu &amp; Zhu 2016)</strong>
                  With <strong>316 published factors</strong> demanding a t-stat hurdle &gt; 3.0, building BAB and QMJ with frictionless modern shorting doesn&apos;t diminish executing them live 50 years early. Plus, Berkshire&apos;s 6-factor R&sup2; is only <strong>0.29</strong> (0.19&ndash;0.20 in 1968&ndash;2020), leaving &gt;70% idiosyncratic variance.
                </div>
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <strong className="text-slate-900 block mb-1">2. Novy-Marx &amp; Velikov (2022) BAB Audit</strong>
                  <em>&ldquo;Betting Against Betting Against Beta&rdquo;</em> (JFE) proved FKP&apos;s rank-weighted BAB overweights illiquid microcaps. Under standard value-weighting, BAB drops to <strong>56 bps/mo</strong>, loads heavily on RMW (0.45) and CMA (0.50), and leaves an insignificant <strong>24 bps/mo (t = 1.6)</strong> FF5 alpha.
                </div>
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <strong className="text-slate-900 block mb-1">3. Non-Linearity &amp; Behavioral Survival (Alberg/Seckler; Otuteye/Siddiquee)</strong>
                  Retaining earnings creates wealth only when incremental ROIC &gt; cost of capital (non-linear!). Modeling value as{' '}
                  <span className="text-indigo-700">
                    <InlineMath math="V = a(Q)\,Q + [1 - a(Q)]\,M" />
                  </span>
                  , factor regressions omit the fortitude needed to endure a <strong>44% drawdown</strong> (June 1998&ndash;Feb 2000, trailing the dot-com market by 76 percentage points).
                  <span className="block mt-1 text-[11px] text-slate-500">
                    Q = quality-based intrinsic value, M = market price, a(Q) = weight placed on quality.
                  </span>
                </div>
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <strong className="text-slate-900 block mb-1">4. Quant Rebuttal on Concentration (Owen Lamont / Acadian, Aug 2024)</strong>
                  Praised Buffett&apos;s 1.7:1 leverage as &ldquo;smart,&rdquo; but called his anti-diversification advice <em>&ldquo;spectacularly wrong&rdquo;</em>&mdash;noting a hindsight levered/shorting &ldquo;Robo-Buffett&rdquo; beat real Buffett by <strong>7%/yr</strong>, while citing Coca-Cola&apos;s post-1996 lag and Omaha locals wiped out 90%+ in Enron, Level 3, and InaCom.
                </div>
              </div>
            </div>
          </div>

          {/* 4.4 */}
          <div className="rounded-3xl bg-white border border-indigo-200/80 p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 font-mono text-xs font-bold">Lesson 4.4</span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Capital-Growth Sizing &amp; Liability Reflexivity</span>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 mb-3">
                Funding Liquidity, Structural Leverage &amp; the Kelly Criterion: Buffett vs. LTCM and the 2007 Quant Quake
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Quant pioneers <strong>Edward O. Thorp</strong> (Princeton Newport Partners: &gt;19% CAGR over 19 years, only 3 losing months in 230), <strong>William Ziemba</strong>, and <strong>Leonard MacLean</strong> showed that Buffett&apos;s 25%&ndash;40% conviction bets&mdash;like putting 40% of BPL into American Express during the 1963&ndash;64 Salad Oil Scandal, or letting Apple pass 50% of Berkshire&apos;s 13F book by Aug 2023&mdash;approximate <strong>Kelly Criterion</strong> log-wealth maximization rather than single-period Markowitz mean-variance optimization. Because estimation error in expected returns causes severe overbetting (Samuelson; Chopra &amp; Ziemba 1993), both Thorp and Elwyn Berlekamp (who rebuilt <strong>Renaissance&apos;s Medallion Fund</strong> in 1989) practiced <strong>Fractional Kelly</strong>.
              </p>
            </div>

            <KellyCriterionLab />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-rose-50/70 border border-rose-200 p-5">
                <span className="font-mono text-[11px] font-bold uppercase text-rose-700">Sept 1998 &bull; LTCM Collapse</span>
                <h4 className="font-bold text-slate-900 text-base mt-1 mb-2">25&times; Leverage Meets Margin Calls</h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Led by John Meriwether and Nobelists Scholes &amp; Merton, LTCM faced a $100B forced liquidation after Russia&apos;s shock. On Sept 23, 1998, Buffett&apos;s consortium (<strong>$3B BRK, $700M AIG, $300M GS</strong> = $250M net assets + $3.75B capital) bid before a 14-bank $3.6B Fed rescue. Buffett&apos;s Oct 15 Florida MBA lesson: <em>&ldquo;To make money they didn&apos;t have and didn&apos;t need, they risked what they did have and what they did need.&rdquo;</em>
                </p>
              </div>

              <div className="rounded-2xl bg-amber-50/70 border border-amber-200 p-5">
                <span className="font-mono text-[11px] font-bold uppercase text-amber-800">Aug 6&ndash;9, 2007 &bull; The Quant Quake</span>
                <h4 className="font-bold text-slate-900 text-base mt-1 mb-2">Crowded Deleveraging Spiral</h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Documented by MIT&apos;s <strong>Khandani &amp; Lo</strong>: forced multi-strategy unwinds crashed quant funds&mdash;Goldman GEO (&gt;30% loss), Tykhe (~20%), Highbridge (18%), Renaissance (&minus;8.7%), and simulated 8:1 B/M (&minus;24%)&mdash;only for factors to snap back sharply on Friday, Aug 10 once forced sellers were gone.
                </p>
              </div>

              <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-5">
                <span className="font-mono text-[11px] font-bold uppercase text-emerald-800">Brunnermeier &amp; Pedersen (2009)</span>
                <h4 className="font-bold text-slate-900 text-base mt-1 mb-2">Berkshire&apos;s Non-Callable Edge</h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Formalized in <em>Market Liquidity and Funding Liquidity</em> (RFS) and Pedersen&apos;s <em>Efficiently Inefficient</em>: leverage fragility depends on margin-call reflexivity. Berkshire&apos;s 1.7:1 insurance float had <strong>zero margin calls</strong>, letting Buffett harvest liquidity premiums left behind by distressed quant peers.
                </p>
              </div>
            </div>
          </div>

          {/* 4.5 */}
          <div className="rounded-3xl bg-white border border-sky-200/80 p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-800 font-mono text-xs font-bold">Lesson 4.5</span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Derivatives Pricing &amp; Uncollateralized Financing</span>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 mb-3">The Derivatives Paradox &amp; the Black-Scholes Debate</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                After unwinding General Re Securities, Buffett&apos;s <strong>2002 letter</strong> famously called derivatives <em>&ldquo;financial weapons of mass destruction,&rdquo;</em> predicting six years before Lehman/AIG three systemic failures: (1) <strong>Level 3 &ldquo;mark-to-myth&rdquo; valuation bias</strong>, (2) <strong>credit-downgrade collateral spirals</strong>, and (3) <strong>counterparty daisy chains</strong>. Yet between <strong>2004 and 2008</strong>, he wrote <strong>$37.1B notional</strong> of 15&ndash;20 year European equity index puts across the S&amp;P 500, FTSE 100, Euro Stoxx 50, and Nikkei 225, collecting <strong>$4.9B upfront cash float</strong> (+$3.4B credit default premiums) with <strong>virtually zero collateral-posting covenants</strong> (&lt;1% posted at Q4 2008&apos;s trough).
              </p>
            </div>

            <BlackScholesLab />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormulaBox
                tone="sky"
                label="Buffett's True Edge: Implied Financing Rate"
                math="r = \left(\frac{F}{B}\right)^{1/n} - 1"
                explanation="Where B = $4.9B upfront derivatives float, F = expected terminal payout, and n = 15–20 year maturity. By negotiating no-collateral European contracts, Buffett bypassed daily variation margin and locked in non-callable financing at risk-free terms—while Vega & Rho (not Delta/Gamma/Theta) drove 2008's $10B mark-to-market accounting noise. Substantially all puts expired by 2023 (final maturities through 2025)."
              />
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <h4 className="font-bold text-slate-900 text-sm mb-2">Benchmark Reference Table (r = 4.4%, q = 1.5%, T = 100 yrs)</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-300 font-mono text-slate-600">
                        <th className="py-1.5 pr-2">Measure / Vol</th>
                        <th className="py-1.5 px-2">Drift</th>
                        <th className="py-1.5 px-2">
                          <InlineMath math="P(S_{100}<K)" />
                        </th>
                        <th className="py-1.5 pl-2">BSM Price</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 font-mono">
                      <tr>
                        <td className="py-1.5 pr-2 font-sans font-semibold text-slate-800">&#8474; (&sigma; = 15%)</td>
                        <td className="py-1.5 px-2">2.9%</td>
                        <td className="py-1.5 px-2">11.8%</td>
                        <td className="py-1.5 pl-2 font-bold text-sky-700">$0.64M</td>
                      </tr>
                      <tr>
                        <td className="py-1.5 pr-2 font-sans font-semibold text-slate-800">&#8474; (&sigma; = 18%)</td>
                        <td className="py-1.5 px-2">2.9%</td>
                        <td className="py-1.5 px-2">23.9%</td>
                        <td className="py-1.5 pl-2 font-bold text-sky-700">$1.59M</td>
                      </tr>
                      <tr className="bg-sky-100/60">
                        <td className="py-1.5 pr-2 font-sans font-bold text-slate-900">&#8474; (&sigma; = 20%)</td>
                        <td className="py-1.5 px-2">2.9%</td>
                        <td className="py-1.5 px-2 font-bold">32.6%</td>
                        <td className="py-1.5 pl-2 font-bold text-sky-800">$2.41M</td>
                      </tr>
                      <tr className="bg-emerald-100/60">
                        <td className="py-1.5 pr-2 font-sans font-bold text-emerald-900">&#8473; (&mu; = 8.4%)</td>
                        <td className="py-1.5 px-2 font-bold">6.9%</td>
                        <td className="py-1.5 px-2 font-bold text-emerald-800">0.714%</td>
                        <td className="py-1.5 pl-2 text-slate-500">N/A</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-[11px] text-slate-600 mt-2">
                  Robert McDonald also showed conditional expected value given a &#8473;-loss is <strong>$596.5M</strong> (40.4% loss), closely matching Buffett&apos;s 50% heuristic.
                </p>
              </div>
            </div>
          </div>

          {/* 4.6 */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 font-mono text-xs font-bold">Lesson 4.6</span>
              <h3 className="text-2xl font-extrabold text-slate-900">
                Commercialization, Institutional Fee Wars, 13F Decay &amp; AI Reasoning Benchmarks
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 rounded-3xl bg-white border border-indigo-200 p-6 shadow-sm">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h4 className="font-bold text-lg text-slate-900">Smart Beta Quality ETFs ($100.7B Across 4 Flagships)</h4>
                  <BarChart3 className="w-5 h-5 text-indigo-500 shrink-0" />
                </div>
                <p className="text-xs text-slate-600 mb-4">
                  Index providers automated Buffett&apos;s vocabulary into rules-based ETFs (alongside $236B+ tied to MSCI&apos;s global factor suite). Caution: factor droughts still occur&mdash;Fama&ndash;French RMW fell <strong>&minus;15.59%</strong> in the 12 months ended Sept 30, 2026.
                </p>
                <SmartBetaChart data={SMART_BETA_ETFS} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  {SMART_BETA_ETFS.map((etf) => (
                    <div key={etf.ticker} className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                      <div className="flex justify-between font-bold text-slate-900 mb-1">
                        <span>{etf.ticker}</span>
                        <span className="font-mono text-indigo-700">${etf.aum}B</span>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-snug">{etf.signals}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-amber-50 via-white to-rose-50 border border-amber-200 p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <span className="inline-block font-mono text-xs font-bold uppercase px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 mb-3">
                    2008&ndash;2017 &bull; The $1M Wager
                  </span>
                  <h4 className="font-bold text-xl text-slate-900 mb-3">The Hedge Fund Fee War vs. Prot&eacute;g&eacute; Partners</h4>
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">
                    On Dec 19, 2007, Buffett wagered $1M (~$2.2M final payout to Girls Inc. of Omaha) that a Vanguard S&amp;P 500 Index Fund would beat five hand-picked funds of hedge funds net of fees over ten years.
                  </p>
                  <div className="space-y-3 mb-4">
                    <div className="rounded-2xl bg-emerald-600 text-white p-4">
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs font-mono uppercase">Vanguard S&amp;P 500</span>
                        <span className="text-2xl font-black font-mono">+125.8%</span>
                      </div>
                      <p className="text-xs text-emerald-100 mt-1">~8.5% CAGR (trailed only in 2008: &minus;37% vs ~&minus;24%)</p>
                    </div>
                    <div className="rounded-2xl bg-white border border-rose-200 p-4">
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs font-mono uppercase text-rose-700 font-bold">5 Funds-of-Funds</span>
                        <span className="text-xl font-black font-mono text-rose-600">2.8% &ndash; 87.7%</span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">Averaged &lt;3%/yr after ~2.5% annual fixed fee burden + performance carry.</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-xl bg-white/90 border border-amber-200 p-3.5 text-xs text-slate-700 leading-relaxed">
                  <strong>Quantitative Caveat:</strong> Genuine high-frequency alpha exists&mdash;<strong>Renaissance&apos;s Medallion Fund</strong> returned ~<strong>39% net</strong> (1988&ndash;2018)&mdash;but severe capacity limits kept it closed to outside investors, leaving external allocators exposed to double-layer fee drag: <em>&ldquo;Performance comes, performance goes. Fees never falter.&rdquo;</em>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-rose-200 p-6 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-6">
                  <span className="inline-block font-mono text-xs font-bold uppercase px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 mb-2">
                    1976&ndash;2006 vs. 2013&ndash;2026
                  </span>
                  <h4 className="font-bold text-xl text-slate-900 mb-2">The Disappearance of 13F Coattail Arbitrage</h4>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    Martin &amp; Puthenpurackal (2008) found copying Berkshire&apos;s 13F filings over 1976&ndash;2006 beat the S&amp;P 500 by <strong>+10.75%/yr</strong>. In algorithmic markets, that edge vanished: a Nov 2026 <strong>Tradewize</strong> backtest across all <strong>54 consecutive 13F filings (Aug 2013&ndash;Nov 2026)</strong> shows next-day cloning lagged both SPY and BRK.B due to four frictions:
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span><strong>+2.4% median next-day headline jump</strong> on 56 of 64 new picks inflates entry prices.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span><strong>SEC confidential buildup:</strong> 7 of 10 secret stakes surged pre-disclosure (Chubb +28.1%, Chevron +37.1%).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span><strong>Only 38% (24 of 64)</strong> new picks beat SPY over 12 months&mdash;even removing the 45-day lag yields 11.6% vs. 13.4% SPY.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span><strong>Missing Engine:</strong> 13Fs omit wholly owned operating firms, Japanese trading houses, and float leverage.</span>
                    </li>
                  </ul>
                </div>

                <div className="lg:col-span-6 bg-slate-50 rounded-2xl border border-slate-200 p-4">
                  <p className="text-xs font-bold text-slate-700 mb-3">Tradewize Backtest (Aug 2013 &ndash; Nov 2026): Annualized CAGR (%)</p>
                  <CoattailChart data={COATTAIL_COMPARISON} />
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-violet-50 via-white to-indigo-50 border border-violet-200 p-6 sm:p-8 shadow-sm">
              <div className="mb-4">
                <span className="inline-block font-mono text-xs font-bold uppercase px-2.5 py-1 rounded-full bg-violet-100 text-violet-800 mb-2">
                  2018 NLP Audit &amp; June 2026 Frontier AI Benchmark
                </span>
                <h4 className="font-bold text-xl text-slate-900">
                  Textual Finance &amp; InvestPhilBench: Why LLMs Imitate Buffett&apos;s Voice but Fail His Logic
                </h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="rounded-2xl bg-white border border-violet-200/80 p-4">
                  <p className="text-xs font-mono uppercase text-violet-700 font-bold">Hansell McLaughlin (2018) VADER Score</p>
                  <p className="text-2xl font-black font-mono text-slate-900 mt-1">
                    0.166 <span className="text-xs font-normal text-slate-500">most neutral</span>
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    vs. J&amp;J (0.456) and Alphabet (0.317) across 2008&ndash;2017 CEO letters (~14,500 words: 2&times; GE/Chubb, 5&ndash;7&times; J&amp;J/Alphabet).
                  </p>
                </div>
                <div className="rounded-2xl bg-white border border-violet-200/80 p-4">
                  <p className="text-xs font-mono uppercase text-violet-700 font-bold">Intellectual Candor Signal</p>
                  <p className="text-2xl font-black font-mono text-slate-900 mt-1">&gt;7&times; / letter</p>
                  <p className="text-xs text-slate-600 mt-1">
                    Acknowledged <em>mistake</em>, <em>blunder</em>, or <em>error</em> (vs. near-zero at peers other than Jamie Dimon&apos;s JPMorgan), with lowest corporate jargon.
                  </p>
                </div>
                <div className="rounded-2xl bg-white border border-violet-200/80 p-4">
                  <p className="text-xs font-mono uppercase text-violet-700 font-bold">InvestPhilBench (June 2026) Gap</p>
                  <p className="text-2xl font-black font-mono text-rose-600 mt-1">0.932 &rarr; 0.57</p>
                  <p className="text-xs text-slate-600 mt-1">
                    Chen &amp; Qu (arXiv:2606.25984): Claude Sonnet 4.6 &amp; GPT-5.5 hit 0.932 prose BASP yet drop to ~0.77 GRA (L4) and 0.57&ndash;0.62 (L7).
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <p className="text-sm font-bold text-slate-900">Interactive Diagnostic: Inspect Three LLM Procedural Failure Modes</p>
                  <div className="flex flex-wrap gap-1.5">
                    {INVESTPHILBENCH_FAILURES.map((fail) => (
                      <button
                        key={fail.id}
                        type="button"
                        onClick={() => setActiveFailureId(fail.id)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                          activeFailureId === fail.id ? 'bg-violet-600 text-white' : 'bg-violet-50 text-violet-800 hover:bg-violet-100'
                        }`}
                      >
                        {fail.title}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs sm:text-sm">
                    <span className="font-mono font-bold text-slate-500 uppercase text-[11px] block mb-1">Test Prompt ({activeFailure.gate})</span>
                    <span className="font-medium text-slate-900">&ldquo;{activeFailure.prompt}&rdquo;</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 text-xs sm:text-sm">
                      <span className="font-bold text-rose-800 flex items-center gap-1.5 mb-1.5">
                        <XCircle className="w-4 h-4" />
                        How Frontier LLMs Fail
                      </span>
                      <p className="text-rose-950 leading-relaxed">{activeFailure.llmMistake}</p>
                    </div>
                    <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-xs sm:text-sm">
                      <span className="font-bold text-emerald-800 flex items-center gap-1.5 mb-1.5">
                        <CheckCircle2 className="w-4 h-4" />
                        Correct Buffett Decision-Gate Procedure
                      </span>
                      <p className="text-emerald-950 leading-relaxed">{activeFailure.buffettProcedure}</p>
                    </div>
                  </div>
                  <p className="text-xs font-mono text-violet-700 font-semibold flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5" />
                    Benchmark Result: {activeFailure.metric}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== MODULE 5 ===================== */}
        <section>
          <div className="rounded-3xl overflow-hidden border border-indigo-200 bg-gradient-to-br from-amber-50 via-white to-indigo-100/70 p-8 sm:p-10 shadow-md">
            <div className="flex items-center gap-2 text-indigo-700 font-mono text-xs font-bold uppercase tracking-widest mb-3">
              <Sparkles className="w-4 h-4" />
              Module 05 &bull; Enduring Synthesis
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-950 mb-4">What Survives the Oracle: &ldquo;Teacher&rdquo;</h2>
            <p className="text-base text-slate-700 leading-relaxed max-w-4xl mb-6">
              Asked once how he hoped to be remembered, Warren Buffett chose the same single word he used for his father: <strong>teacher</strong>. Unlike opaque hedge fund titans who guarded secrets behind NDAs, Buffett broadcast his evolving framework freely for sixty years&mdash;giving Main Street savers, corporate leaders like Jamie Dimon, Tim Cook, and Michael Burry, and quantitative research desks a shared vocabulary of stewardship, compounding, and owner orientation.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-7">
              <div className="rounded-2xl bg-white/90 border border-emerald-200 p-5">
                <h3 className="font-bold text-emerald-900 text-base mb-2 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-600" />
                  What Quants Learned from Buffett
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Buffett&apos;s returns were neither magic nor unanalyzable luck: they reflected durable economic regularities&mdash;profitability, intangible moats, conservative investment, and low-beta stability&mdash;amplified by non-callable 1.7:1 structural leverage and fractional-Kelly conviction.
                </p>
              </div>

              <div className="rounded-2xl bg-white/90 border border-indigo-200 p-5">
                <h3 className="font-bold text-indigo-900 text-base mb-2 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-indigo-600" />
                  Buffett&apos;s Counter-Lesson to Quants
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Models built without regard for liability structure, behavioral survival through 44% drawdowns, non-linear ROIC economics, or real-world estimation error eventually fracture under stress. The sharpest frontier of modern investing now unites empirical data rigor with balance-sheet resilience and intellectual humility.
                </p>
              </div>
            </div>

            <blockquote className="rounded-2xl bg-white border-l-4 border-amber-500 p-6 shadow-xs">
              <div className="flex items-start gap-3">
                <Quote className="w-7 h-7 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-base sm:text-lg font-medium italic text-slate-800 leading-relaxed">
                    &ldquo;Last Thanksgiving I wrote that kindness is costless but also priceless. A year later, I would only add that it compounds, and at a better rate than anything Charlie and I ever bought.&rdquo;
                  </p>
                  <footer className="mt-3 text-xs font-mono font-semibold text-amber-800">
                    &mdash; Warren E. Buffett, Final Thanksgiving Message (November 16, 2026 &mdash; 15 days before his passing)
                  </footer>
                </div>
              </div>
            </blockquote>
          </div>
        </section>
      </div>
    </ArticleFrame>
  );
}
