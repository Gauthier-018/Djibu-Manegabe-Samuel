import { Language, ProjectTranslation } from '../data/translations';

interface ProjectChartProps {
  id: ProjectTranslation['id'];
  large?: boolean;
  language?: Language;
}

const CHART_LABELS: Record<
  Language,
  {
    peer: string;
    med: string;
    high: string;
    low: string;
    mean: string;
    tail: string;
    balanced: string;
    risk: string;
    ret: string;
    matrix: string;
    assets: string;
    baseline: string;
    scenarioBand: string;
    ariaShare: string;
    ariaRisk: string;
    ariaPortfolio: string;
    ariaModelling: string;
  }
> = {
  en: {
    peer: 'Peer',
    med: 'Med.',
    high: 'High',
    low: 'Low',
    mean: 'μ (Mean)',
    tail: 'Tail Threshold',
    balanced: 'Balanced',
    risk: 'Risk (σ)',
    ret: 'Return E(r)',
    matrix: 'ρ Matrix',
    assets: 'Assets A · B · C',
    baseline: 'Baseline',
    scenarioBand: 'Scenario Band',
    ariaShare: 'Conceptual comparative valuation range diagram',
    ariaRisk: 'Conceptual return distribution and downside tail risk curve',
    ariaPortfolio: 'Conceptual efficient frontier and correlation matrix diagram',
    ariaModelling: 'Conceptual multi-scenario financial modelling projection chart',
  },
  fr: {
    peer: 'Pair',
    med: 'Méd.',
    high: 'Haut',
    low: 'Bas',
    mean: 'μ (Moy.)',
    tail: 'Seuil baisse',
    balanced: 'Équilibré',
    risk: 'Risque (σ)',
    ret: 'Rendement E(r)',
    matrix: 'Matrice ρ',
    assets: 'Actifs A · B · C',
    baseline: 'Référence',
    scenarioBand: 'Plage scénarios',
    ariaShare: 'Schéma conceptuel de plage de valorisation comparative',
    ariaRisk: 'Courbe conceptuelle de distribution des rendements et risque extrême',
    ariaPortfolio: 'Schéma conceptuel de frontière efficiente et matrice de corrélation',
    ariaModelling: 'Graphique conceptuel de projection multi-scénarios',
  },
};

export function ProjectChart({
  id,
  large = false,
  language = 'en',
}: ProjectChartProps) {
  const heightClass = large ? 'h-56 sm:h-64' : 'h-44 sm:h-48';
  const lbl = CHART_LABELS[language];

  if (id === 'share-valuation') {
    return (
      <svg
        viewBox="0 0 360 170"
        fill="none"
        role="img"
        aria-label={lbl.ariaShare}
        className={`w-full ${heightClass}`}
      >
        {/* Horizontal subtle grid lines */}
        {[28, 62, 96, 130].map((y) => (
          <line
            key={y}
            x1="44"
            y1={y}
            x2="340"
            y2={y}
            className="stroke-slate-200 dark:stroke-slate-800"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
        ))}
        {/* Baseline */}
        <line
          x1="44"
          y1="142"
          x2="340"
          y2="142"
          className="stroke-slate-300 dark:stroke-slate-700"
          strokeWidth="1"
        />

        {/* Conceptual Valuation Range Bars (Entity A, B, C, Peer Median) */}
        {[
          { label: `${lbl.peer} A`, x: 76, yTop: 64, yBottom: 120, yMid: 90, highlight: false },
          { label: `${lbl.peer} B`, x: 146, yTop: 42, yBottom: 108, yMid: 74, highlight: true },
          { label: `${lbl.peer} C`, x: 216, yTop: 56, yBottom: 124, yMid: 94, highlight: false },
          { label: `${lbl.peer} D`, x: 286, yTop: 34, yBottom: 96, yMid: 62, highlight: false },
        ].map((item) => (
          <g key={item.label}>
            {/* Range whisker */}
            <line
              x1={item.x + 18}
              y1={item.yTop}
              x2={item.x + 18}
              y2={item.yBottom}
              className={
                item.highlight
                  ? 'stroke-[#A6832E] dark:stroke-[#DFC378]'
                  : 'stroke-[#0F2547]/50 dark:stroke-slate-400/60'
              }
              strokeWidth="1.5"
            />
            {/* Range box */}
            <rect
              x={item.x}
              y={item.yTop + 10}
              width="36"
              height={Math.max(18, item.yBottom - item.yTop - 20)}
              rx="2"
              className={
                item.highlight
                  ? 'fill-[#A6832E]/20 stroke-[#A6832E] dark:fill-[#DFC378]/20 dark:stroke-[#DFC378]'
                  : 'fill-[#0F2547]/10 stroke-[#0F2547]/40 dark:fill-slate-600/20 dark:stroke-slate-400/50'
              }
              strokeWidth="1.2"
            />
            {/* Midpoint tick */}
            <line
              x1={item.x}
              y1={item.yMid}
              x2={item.x + 36}
              y2={item.yMid}
              className={
                item.highlight
                  ? 'stroke-[#8C6D23] dark:stroke-[#DFC378]'
                  : 'stroke-[#0F2547] dark:stroke-slate-200'
              }
              strokeWidth="2"
            />
            <text
              x={item.x + 18}
              y="158"
              textAnchor="middle"
              className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
            >
              {item.label}
            </text>
          </g>
        ))}

        {/* Benchmark line */}
        <line
          x1="44"
          y1="82"
          x2="340"
          y2="82"
          className="stroke-[#0F6B50] dark:stroke-[#34A885]"
          strokeWidth="1.25"
          strokeDasharray="5 3"
        />
        <text
          x="36"
          y="85"
          textAnchor="end"
          className="fill-[#0F6B50] dark:fill-[#34A885] text-[9px] font-mono"
        >
          {lbl.med}
        </text>
        <text
          x="36"
          y="32"
          textAnchor="end"
          className="fill-slate-400 dark:fill-slate-500 text-[9px] font-mono"
        >
          {lbl.high}
        </text>
        <text
          x="36"
          y="133"
          textAnchor="end"
          className="fill-slate-400 dark:fill-slate-500 text-[9px] font-mono"
        >
          {lbl.low}
        </text>
      </svg>
    );
  }

  if (id === 'investment-risk') {
    return (
      <svg
        viewBox="0 0 360 170"
        fill="none"
        role="img"
        aria-label={lbl.ariaRisk}
        className={`w-full ${heightClass}`}
      >
        <defs>
          <linearGradient id="tailShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A6832E" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#A6832E" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {/* Horizontal grid */}
        {[40, 74, 108].map((y) => (
          <line
            key={y}
            x1="24"
            y1={y}
            x2="336"
            y2={y}
            className="stroke-slate-200 dark:stroke-slate-800"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
        ))}

        {/* Downside tail area shaded */}
        <path
          d="M24 140 C58 139 82 135 104 120 C112 114 118 106 122 98 L122 140 Z"
          fill="url(#tailShade)"
        />

        {/* Subtle full distribution fill */}
        <path
          d="M24 140 C64 139 94 132 122 98 C148 66 164 30 184 30 C204 30 220 66 246 98 C274 132 302 139 336 140 Z"
          className="fill-[#0F2547]/[0.07] dark:fill-slate-400/[0.08]"
        />

        {/* Main bell curve */}
        <path
          d="M24 140 C64 139 94 132 122 98 C148 66 164 30 184 30 C204 30 220 66 246 98 C274 132 302 139 336 140"
          className="stroke-[#0F2547] dark:stroke-slate-200"
          strokeWidth="1.8"
        />

        {/* Mean marker */}
        <line
          x1="184"
          y1="26"
          x2="184"
          y2="140"
          className="stroke-[#0F6B50] dark:stroke-[#34A885]"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        <text
          x="184"
          y="18"
          textAnchor="middle"
          className="fill-[#0F6B50] dark:fill-[#34A885] text-[9px] font-mono"
        >
          {lbl.mean}
        </text>

        {/* Tail threshold marker */}
        <line
          x1="122"
          y1="62"
          x2="122"
          y2="140"
          className="stroke-[#A6832E] dark:stroke-[#DFC378]"
          strokeWidth="1.4"
        />
        <text
          x="118"
          y="58"
          textAnchor="end"
          className="fill-[#8C6D23] dark:fill-[#DFC378] text-[9px] font-mono"
        >
          {lbl.tail}
        </text>

        {/* Axis line */}
        <line
          x1="24"
          y1="140"
          x2="336"
          y2="140"
          className="stroke-slate-300 dark:stroke-slate-700"
          strokeWidth="1"
        />
        <text
          x="64"
          y="156"
          textAnchor="middle"
          className="fill-slate-500 dark:fill-slate-400 text-[9.5px] font-mono"
        >
          -2σ
        </text>
        <text
          x="122"
          y="156"
          textAnchor="middle"
          className="fill-[#8C6D23] dark:fill-[#DFC378] text-[9.5px] font-mono"
        >
          -1σ
        </text>
        <text
          x="184"
          y="156"
          textAnchor="middle"
          className="fill-slate-500 dark:fill-slate-400 text-[9.5px] font-mono"
        >
          0
        </text>
        <text
          x="246"
          y="156"
          textAnchor="middle"
          className="fill-slate-500 dark:fill-slate-400 text-[9.5px] font-mono"
        >
          +1σ
        </text>
        <text
          x="302"
          y="156"
          textAnchor="middle"
          className="fill-slate-500 dark:fill-slate-400 text-[9.5px] font-mono"
        >
          +2σ
        </text>
      </svg>
    );
  }

  if (id === 'portfolio-performance') {
    const matrixValues = [
      [1.0, 0.42, 0.18],
      [0.42, 1.0, -0.25],
      [0.18, -0.25, 1.0],
    ];
    return (
      <svg
        viewBox="0 0 360 170"
        fill="none"
        role="img"
        aria-label={lbl.ariaPortfolio}
        className={`w-full ${heightClass}`}
      >
        {/* Left panel: Efficient frontier */}
        <line
          x1="36"
          y1="22"
          x2="36"
          y2="136"
          className="stroke-slate-300 dark:stroke-slate-700"
          strokeWidth="1"
        />
        <line
          x1="36"
          y1="136"
          x2="218"
          y2="136"
          className="stroke-slate-300 dark:stroke-slate-700"
          strokeWidth="1"
        />
        {/* Sub-optimal assets */}
        <circle cx="96" cy="108" r="3" className="fill-slate-400/70 dark:fill-slate-500" />
        <circle cx="132" cy="96" r="3" className="fill-slate-400/70 dark:fill-slate-500" />
        <circle cx="164" cy="88" r="3" className="fill-slate-400/70 dark:fill-slate-500" />
        <circle cx="144" cy="112" r="2.5" className="fill-slate-400/50 dark:fill-slate-600" />

        {/* Frontier curve */}
        <path
          d="M72 102 C68 78 96 46 206 30"
          className="stroke-[#0F2547] dark:stroke-slate-100"
          strokeWidth="2"
        />
        {/* Tangent highlight line */}
        <line
          x1="36"
          y1="118"
          x2="196"
          y2="24"
          className="stroke-[#A6832E] dark:stroke-[#DFC378]"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        {/* Optimal point */}
        <circle
          cx="118"
          cy="70"
          r="5"
          className="fill-[#0F6B50] stroke-white dark:fill-[#34A885] dark:stroke-[#0F1623]"
          strokeWidth="1.5"
        />
        <text
          x="127"
          y="74"
          className="fill-[#0F6B50] dark:fill-[#34A885] text-[9px] font-mono"
        >
          {lbl.balanced}
        </text>
        <text
          x="127"
          y="153"
          textAnchor="middle"
          className="fill-slate-500 dark:fill-slate-400 text-[9.5px] font-mono"
        >
          {lbl.risk}
        </text>
        <text
          x="22"
          y="80"
          textAnchor="middle"
          transform="rotate(-90 22 80)"
          className="fill-slate-500 dark:fill-slate-400 text-[9.5px] font-mono"
        >
          {lbl.ret}
        </text>

        {/* Right panel: Conceptual 3x3 correlation matrix */}
        <text
          x="286"
          y="32"
          textAnchor="middle"
          className="fill-slate-500 dark:fill-slate-400 text-[9px] font-mono"
        >
          {lbl.matrix}
        </text>
        {matrixValues.map((row, r) =>
          row.map((val, c) => {
            const x = 240 + c * 32;
            const y = 44 + r * 29;
            const fillClass =
              r === c
                ? 'fill-[#0F2547] dark:fill-[#C9A652]'
                : val > 0.3
                  ? 'fill-[#0F2547]/20 dark:fill-slate-600/50'
                  : val < 0
                    ? 'fill-[#0F6B50]/20 dark:fill-[#34A885]/25'
                    : 'fill-slate-100 dark:fill-slate-800/70';
            const textClass =
              r === c
                ? 'fill-white dark:fill-[#090D16]'
                : 'fill-slate-700 dark:fill-slate-200';
            return (
              <g key={`${r}-${c}`}>
                <rect
                  x={x}
                  y={y}
                  width="29"
                  height="26"
                  rx="2"
                  className={fillClass}
                />
                <text
                  x={x + 14.5}
                  y={y + 16.5}
                  textAnchor="middle"
                  className={`${textClass} text-[8.5px] font-mono`}
                >
                  {val > 0 && r !== c ? `+${val.toFixed(1)}` : val.toFixed(1)}
                </text>
              </g>
            );
          })
        )}
        <text
          x="286"
          y="148"
          textAnchor="middle"
          className="fill-slate-400 dark:fill-slate-500 text-[8.5px] font-mono"
        >
          {lbl.assets}
        </text>
      </svg>
    );
  }

  // Financial Modelling: Multi-scenario fan curve
  return (
    <svg
      viewBox="0 0 360 170"
      fill="none"
      role="img"
      aria-label={lbl.ariaModelling}
      className={`w-full ${heightClass}`}
    >
      {/* Subtle grid */}
      {[30, 62, 94, 126].map((y) => (
        <line
          key={y}
          x1="36"
          y1={y}
          x2="334"
          y2={y}
          className="stroke-slate-200 dark:stroke-slate-800"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
      ))}

      {/* Historical vs Forecast divider */}
      <line
        x1="138"
        y1="22"
        x2="138"
        y2="138"
        className="stroke-slate-300 dark:stroke-slate-600"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <text
        x="86"
        y="22"
        textAnchor="middle"
        className="fill-slate-400 dark:fill-slate-500 text-[8.5px] font-mono"
      >
        {lbl.baseline}
      </text>
      <text
        x="234"
        y="22"
        textAnchor="middle"
        className="fill-[#8C6D23] dark:fill-[#DFC378] text-[8.5px] font-mono"
      >
        {lbl.scenarioBand}
      </text>

      {/* Scenario fan area */}
      <path
        d="M138 98 L186 78 L234 58 L282 42 L328 28 L328 112 L282 108 L234 104 L186 100 Z"
        className="fill-[#0F2547]/[0.08] dark:fill-[#C9A652]/[0.12]"
      />

      {/* Historical bars */}
      {[
        { x: 48, h: 24 },
        { x: 84, h: 32 },
        { x: 120, h: 40 },
      ].map((b) => (
        <rect
          key={b.x}
          x={b.x}
          y={138 - b.h}
          width="18"
          height={b.h}
          rx="1.5"
          className="fill-[#0F2547]/20 dark:fill-slate-500/30"
        />
      ))}

      {/* Historical line */}
      <path
        d="M42 116 L90 107 L138 98"
        className="stroke-[#0F2547] dark:stroke-slate-200"
        strokeWidth="2"
      />

      {/* Upside */}
      <path
        d="M138 98 L186 78 L234 58 L282 42 L328 28"
        className="stroke-[#0F6B50] dark:stroke-[#34A885]"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      {/* Base case */}
      <path
        d="M138 98 L186 88 L234 78 L282 70 L328 62"
        className="stroke-[#0F2547] dark:stroke-[#DFC378]"
        strokeWidth="2"
      />
      {/* Downside */}
      <path
        d="M138 98 L186 100 L234 104 L282 108 L328 112"
        className="stroke-[#A6832E] dark:stroke-slate-400"
        strokeWidth="1.4"
        strokeDasharray="4 3"
      />

      {/* Anchor node at transition */}
      <circle
        cx="138"
        cy="98"
        r="3.5"
        className="fill-[#0F2547] dark:fill-[#DFC378]"
      />

      {/* Axis */}
      <line
        x1="36"
        y1="138"
        x2="334"
        y2="138"
        className="stroke-slate-300 dark:stroke-slate-700"
        strokeWidth="1"
      />

      {['T0', 'T1', 'T2', 'T3', 'T4', 'T5'].map((t, i) => (
        <text
          key={t}
          x={42 + i * 57}
          y="155"
          textAnchor="middle"
          className="fill-slate-500 dark:fill-slate-400 text-[9.5px] font-mono"
        >
          {t}
        </text>
      ))}
    </svg>
  );
}
