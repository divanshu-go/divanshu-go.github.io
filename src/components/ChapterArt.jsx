// Illustrated covers for the archive chapters: a glassy object on a gradient with soft
// Sequoia-style waves, all drawn in one style so the eight covers read as a set.
// Motifs stay inside y 50–190 so they survive the wide and hero crops.

const W = "#fff";

function Scene({ id, hue }) {
  const u = (n) => `${id}-${n}`;
  const glass = `url(#${u("glass")})`;
  const shadow = `url(#${u("shadow")})`;
  const accent = `hsl(${hue} 75% 52%)`;
  const deep = `hsl(${hue} 45% 16%)`;
  const g = { fill: glass, stroke: W, strokeOpacity: 0.75, strokeWidth: 1.2, filter: shadow };
  const line = { fill: "none", stroke: W, strokeLinecap: "round", strokeLinejoin: "round" };

  const motifs = {
    audio: (
      <>
        {[[-1, 0.75, 18], [-1, 0.4, 34], [1, 0.75, 18], [1, 0.4, 34]].map(([side, o, d], i) => (
          <path key={i} d={`M${200 + side * (32 + d)} ${80 - d / 3} q${side * (12 + d / 3)} ${30 + d / 3} 0 ${60 + d / 1.5}`} {...line} strokeWidth="3.5" strokeOpacity={o} />
        ))}
        <rect x="181" y="58" width="38" height="70" rx="19" {...g} />
        {[78, 88, 98].map((y) => <path key={y} d={`M190 ${y}h20`} {...line} strokeWidth="2" strokeOpacity=".7" />)}
        <path d="M167 110a33 33 0 0 0 66 0M200 143v18M183 163h34" {...line} strokeWidth="4.5" />
      </>
    ),
    capture: (
      <>
        <rect x="128" y="58" width="144" height="96" rx="12" {...g} />
        <path d="M188 154h24v10h-24zM176 166h48" {...line} strokeWidth="3" />
        <path d="M162 106q38-34 76 0q-38 34-76 0z" fill={W} fillOpacity=".92" />
        <circle cx="200" cy="106" r="14" fill={accent} />
        <circle cx="200" cy="106" r="6" fill={deep} />
        <circle cx="204" cy="101" r="3" fill={W} />
        <path d="M142 78v-8h10M258 78v-8h-10M142 134v8h10M258 134v8h-10" {...line} strokeWidth="2.5" strokeOpacity=".85" />
        <rect x="140" y="95" width="120" height="2" rx="1" fill={W} opacity=".55" />
      </>
    ),
    shipping: (
      <>
        <defs>
          <linearGradient id={u("flame")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffe7a3" />
            <stop offset="1" stopColor="#ff6a3d" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M120 186c30-10 52-24 70-44" {...line} strokeWidth="2.5" strokeOpacity=".5" strokeDasharray="2 8" />
        {[[140, 70, 2.5], [262, 84, 2], [250, 150, 3], [152, 132, 1.8]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={W} opacity=".8" />)}
        <path d="M188 142q12 46 24 0z" fill={`url(#${u("flame")})`} />
        <path d="M183 118l-17 28 19-6zM217 118l17 28-19-6z" {...g} />
        <path d="M200 50c22 20 26 60 18 92h-36c-8-32-4-72 18-92z" {...g} />
        <circle cx="200" cy="92" r="10" fill={accent} stroke={W} strokeWidth="2.5" />
      </>
    ),
    hardening: (
      <>
        <circle cx="200" cy="116" r="74" fill="none" stroke={W} strokeOpacity=".18" strokeWidth="1.5" />
        <circle cx="200" cy="116" r="58" fill="none" stroke={W} strokeOpacity=".28" strokeWidth="1.5" strokeDasharray="3 6" />
        <path d="M200 52l48 17v42c0 33-21 55-48 69c-27-14-48-36-48-69V69z" {...g} />
        <path d="M179 114l16 16l29-32" {...line} strokeWidth="7" />
      </>
    ),
    agents: (
      <>
        <path d="M146 62h96a18 18 0 0 1 18 18v20a18 18 0 0 1-18 18h-70l-16 14v-14h-10a18 18 0 0 1-18-18V80a18 18 0 0 1 18-18z" {...g} />
        {[[148, 82, 74], [148, 96, 52]].map(([x, y, w]) => <rect key={y} x={x} y={y} width={w} height="6" rx="3" fill={W} opacity=".75" />)}
        <path d="M196 124h74a16 16 0 0 1 16 16v14a16 16 0 0 1-16 16h-4v12l-14-12h-56a16 16 0 0 1-16-16v-14a16 16 0 0 1 16-16z" fill={W} fillOpacity=".92" filter={shadow} />
        {[214, 230, 246].map((x) => <circle key={x} cx={x} cy="147" r="4.5" fill={accent} />)}
        <path d="M276 52l3.5 9 9 3.5-9 3.5-3.5 9-3.5-9-9-3.5 9-3.5z" fill={W} />
        <path d="M128 140l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill={W} opacity=".8" />
      </>
    ),
    terminator: (
      <>
        <rect x="128" y="56" width="144" height="100" rx="12" {...g} />
        {[142, 154, 166].map((x) => <circle key={x} cx={x} cy="70" r="3.5" fill={W} opacity=".8" />)}
        <rect x="144" y="86" width="72" height="6" rx="3" fill={W} opacity=".55" />
        <rect x="144" y="98" width="50" height="6" rx="3" fill={W} opacity=".4" />
        <rect x="160" y="118" width="80" height="24" rx="12" fill={W} fillOpacity=".92" />
        <circle cx="226" cy="130" r="14" fill="none" stroke={W} strokeOpacity=".7" strokeWidth="2" />
        <circle cx="226" cy="130" r="24" fill="none" stroke={W} strokeOpacity=".35" strokeWidth="2" />
        <path d="M226 130v30l8-7 6 13 6-3-6-12h11z" fill={W} stroke={deep} strokeWidth="2" strokeLinejoin="round" filter={shadow} />
      </>
    ),
    app: (
      <>
        <rect x="116" y="54" width="168" height="112" rx="13" {...g} />
        <path d="M129 54h35v112h-35a13 13 0 0 1-13-13V67a13 13 0 0 1 13-13z" fill={W} fillOpacity=".22" />
        {[["#ff5f57", 128], ["#febc2e", 139], ["#28c840", 150]].map(([c, x]) => <circle key={x} cx={x} cy="66" r="3.6" fill={c} />)}
        {[84, 96, 108, 120].map((y, i) => <rect key={y} x="124" y={y} width={i === 0 ? 32 : 26} height="6" rx="3" fill={W} opacity={i === 0 ? 0.9 : 0.5} />)}
        <rect x="176" y="70" width="96" height="40" rx="8" fill={W} fillOpacity=".85" />
        <rect x="186" y="82" width="44" height="6" rx="3" fill={accent} />
        <rect x="186" y="94" width="66" height="5" rx="2.5" fill={deep} opacity=".35" />
        <rect x="176" y="118" width="45" height="36" rx="8" fill={W} fillOpacity=".5" />
        <rect x="227" y="118" width="45" height="36" rx="8" fill={W} fillOpacity=".5" />
      </>
    ),
    os: (
      <>
        <rect x="118" y="56" width="112" height="76" rx="10" {...g} />
        {[["#ff5f57", 130], ["#febc2e", 140], ["#28c840", 150]].map(([c, x]) => <circle key={x} cx={x} cy="67" r="3.3" fill={c} />)}
        <rect x="156" y="80" width="112" height="76" rx="10" {...g} />
        {[[168, 90], [178, 90], [168, 100], [178, 100]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width="8" height="8" rx="1.5" fill={W} opacity=".85" />)}
        <rect x="196" y="104" width="108" height="72" rx="10" fill={deep} fillOpacity=".88" stroke={W} strokeOpacity=".6" strokeWidth="1.2" filter={shadow} />
        <path d="M210 128l10 8-10 8M226 146h16" {...line} strokeWidth="3" />
      </>
    ),
  };

  return (
    <>
      <defs>
        <linearGradient id={u("bg")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={`hsl(${hue} 70% 62%)`} />
          <stop offset=".55" stopColor={`hsl(${hue + 18} 62% 44%)`} />
          <stop offset="1" stopColor={`hsl(${hue + 38} 60% 26%)`} />
        </linearGradient>
        <radialGradient id={u("glow")}>
          <stop offset="0" stopColor={W} stopOpacity=".45" />
          <stop offset="1" stopColor={W} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={u("glass")} x1="0" y1="0" x2=".6" y2="1">
          <stop offset="0" stopColor={W} stopOpacity=".62" />
          <stop offset="1" stopColor={W} stopOpacity=".16" />
        </linearGradient>
        <filter id={u("shadow")} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="8" stdDeviation="9" floodColor={`hsl(${hue} 60% 14%)`} floodOpacity=".4" />
        </filter>
      </defs>
      <rect width="400" height="240" fill={`url(#${u("bg")})`} />
      <path d="M0 70C110 20 250 130 400 50V0H0z" fill={W} opacity=".13" />
      <path d="M0 190C120 130 240 250 400 160v80H0z" fill={`hsl(${hue + 30} 80% 72%)`} opacity=".3" />
      <path d="M0 215C140 175 260 250 400 200v40H0z" fill={`hsl(${hue + 45} 60% 20%)`} opacity=".35" />
      <ellipse cx="200" cy="115" rx="130" ry="85" fill={`url(#${u("glow")})`} />
      {motifs[id]}
    </>
  );
}

export default function ChapterArt({ chapter }) {
  return (
    <svg className="ch-cover" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Scene id={chapter.key} hue={chapter.hue} />
    </svg>
  );
}
