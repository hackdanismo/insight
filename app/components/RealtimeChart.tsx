"use client";

import { useState } from "react";
import type { TimeSeriesPoint } from "../lib/mockAnalytics";

interface RealtimeChartProps {
  data: TimeSeriesPoint[];
  isLive: boolean;
}

const CHART_WIDTH = 860;
const CHART_HEIGHT = 280;
const PADDING = { top: 20, right: 20, bottom: 32, left: 46 };

export function RealtimeChart({ data, isLive }: RealtimeChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [showPageviews, setShowPageviews] = useState(true);

  if (data.length === 0) return null;

  const plotWidth = CHART_WIDTH - PADDING.left - PADDING.right;
  const plotHeight = CHART_HEIGHT - PADDING.top - PADDING.bottom;

  const maxVal = Math.max(
    ...data.map((d) =>
      showPageviews ? Math.max(d.activeUsers, d.pageviews) : d.activeUsers
    ),
    50
  );
  const yMax = Math.ceil(maxVal / 50) * 50;

  const getX = (index: number) =>
    PADDING.left + (index / Math.max(1, data.length - 1)) * plotWidth;

  const getY = (value: number) =>
    PADDING.top + plotHeight - (value / yMax) * plotHeight;

  const usersLinePath = data
    .map((d, i) => `${i === 0 ? "M" : "L"} ${getX(i).toFixed(1)} ${getY(d.activeUsers).toFixed(1)}`)
    .join(" ");

  const usersAreaPath = `${usersLinePath} L ${getX(data.length - 1).toFixed(1)} ${(
    PADDING.top + plotHeight
  ).toFixed(1)} L ${getX(0).toFixed(1)} ${(PADDING.top + plotHeight).toFixed(1)} Z`;

  const pageviewsLinePath = data
    .map((d, i) => `${i === 0 ? "M" : "L"} ${getX(i).toFixed(1)} ${getY(d.pageviews).toFixed(1)}`)
    .join(" ");

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((ratio) => Math.round(yMax * ratio));
  const xTickIndices = [0, Math.floor((data.length - 1) / 2), data.length - 1];

  const activeIndex = hoveredIndex !== null ? hoveredIndex : data.length - 1;
  const activePoint = data[activeIndex];

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * CHART_WIDTH;
    const clampedX = Math.max(PADDING.left, Math.min(CHART_WIDTH - PADDING.right, relX));
    const ratio = (clampedX - PADDING.left) / plotWidth;
    const idx = Math.round(ratio * (data.length - 1));
    setHoveredIndex(Math.max(0, Math.min(data.length - 1, idx)));
  };

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold text-zinc-100">
              Real-Time Traffic
            </h2>
            {isLive && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                Streaming
              </span>
            )}
          </div>
          <p className="text-xs text-zinc-400">
            Active users and pageviews per 10-second interval
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5 text-zinc-300">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
            <span>Active Users</span>
          </div>
          <button
            type="button"
            onClick={() => setShowPageviews((v) => !v)}
            className={`flex items-center gap-1.5 rounded-md border px-2 py-1 transition ${
              showPageviews
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                : "border-zinc-700 bg-zinc-800/60 text-zinc-400"
            }`}
          >
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                showPageviews ? "bg-emerald-400" : "bg-zinc-600"
              }`}
            />
            <span>Pageviews</span>
          </button>
        </div>
      </div>

      <div className="relative w-full">
        <svg
          viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
          className="h-auto w-full select-none overflow-visible"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <defs>
            <linearGradient id="usersAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Horizontal gridlines & Y-axis labels */}
          {yTicks.map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={PADDING.left}
                  y1={y}
                  x2={CHART_WIDTH - PADDING.right}
                  y2={y}
                  stroke="#27272a"
                  strokeDasharray="3 3"
                />
                <text
                  x={PADDING.left - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-zinc-500 font-mono text-[11px]"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* X-axis labels */}
          {xTickIndices.map((idx) => (
            <text
              key={idx}
              x={getX(idx)}
              y={CHART_HEIGHT - 6}
              textAnchor={
                idx === 0 ? "start" : idx === data.length - 1 ? "end" : "middle"
              }
              className="fill-zinc-500 font-mono text-[11px]"
            >
              {data[idx].timestamp}
            </text>
          ))}

          {/* Area under Active Users */}
          <path d={usersAreaPath} fill="url(#usersAreaGrad)" />

          {/* Pageviews line */}
          {showPageviews && (
            <path
              d={pageviewsLinePath}
              fill="none"
              stroke="#10b981"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="5 4"
            />
          )}

          {/* Active Users line */}
          <path
            d={usersLinePath}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Hover crosshair & active dots */}
          {activePoint && (
            <g>
              <line
                x1={getX(activeIndex)}
                y1={PADDING.top}
                x2={getX(activeIndex)}
                y2={PADDING.top + plotHeight}
                stroke="#52525b"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              {showPageviews && (
                <circle
                  cx={getX(activeIndex)}
                  cy={getY(activePoint.pageviews)}
                  r="4"
                  fill="#10b981"
                  stroke="#09090b"
                  strokeWidth="2"
                />
              )}
              <circle
                cx={getX(activeIndex)}
                cy={getY(activePoint.activeUsers)}
                r="5"
                fill="#3b82f6"
                stroke="#09090b"
                strokeWidth="2"
              />
            </g>
          )}
        </svg>

        {/* Compact readout bar below/overlaying top-right */}
        {activePoint && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-zinc-800/80 bg-zinc-950/70 px-3.5 py-2 text-xs">
            <span className="font-mono text-zinc-400">
              {hoveredIndex !== null ? "Selected:" : "Latest:"}{" "}
              <span className="text-zinc-200">{activePoint.timestamp}</span>
            </span>
            <div className="flex items-center gap-4">
              <span className="text-zinc-300">
                Active Users:{" "}
                <strong className="font-mono text-blue-400">
                  {activePoint.activeUsers}
                </strong>
              </span>
              {showPageviews && (
                <span className="text-zinc-300">
                  Pageviews:{" "}
                  <strong className="font-mono text-emerald-400">
                    {activePoint.pageviews}
                  </strong>
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
