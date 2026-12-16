import { Portrait } from "./Portrait";
import { LOWER_FLOOR } from "./layout";

/** The static room: wall, window, shelf frame, things on top. No state except the lamp's pull cord. */
export function Room({ lamp, onToggleLamp }: { lamp: boolean; onToggleLamp: () => void }) {
  return (
    <g>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#27346a" /><stop offset="0.55" stopColor="#6a6aa8" /><stop offset="1" stopColor="#e7a272" />
        </linearGradient>
        <linearGradient id="wood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4a2d1c" /><stop offset="0.5" stopColor="#6b4329" /><stop offset="1" stopColor="#3f2616" />
        </linearGradient>
      </defs>

      {/* wall, picture rail, wainscot, floor */}
      <rect x="-400" y="0" width="2400" height="540" fill="#76645f" />
      <rect x="-400" y="56" width="2400" height="7" fill="#5d4d49" />
      <rect x="-400" y="63" width="2400" height="3" fill="#8a7873" opacity="0.5" />
      <rect x="-400" y="520" width="2400" height="320" fill="#2e3a37" />
      <rect x="-400" y="516" width="2400" height="8" fill="#3d4a46" />
      {[60, 1240, 1420].map((x) => (
        <rect key={x} x={x} y="565" width={x === 60 ? 170 : 150} height="190" fill="none" stroke="#3f4e49" strokeWidth="3" />
      ))}
      <rect x="-400" y="840" width="2400" height="140" fill="#1c1411" />
      <path d="M390 860 L1210 860 L1290 900 L310 900 Z" fill="#2a2420" />

      <Portrait x={1270} y={300} lamp={lamp} />
      {/* window with dusk sky */}
      <g>
        <rect x="88" y="118" width="206" height="372" fill="#27342f" />
        <rect x="104" y="134" width="174" height="340" fill="url(#sky)" />
        <path d="M104 420 L150 392 L200 412 L240 380 L278 404 L278 474 L104 474 Z" fill="#2b3157" />
        <path d="M104 446 L160 426 L220 440 L278 424 L278 474 L104 474 Z" fill="#1f2547" />
        <rect x="188" y="134" width="6" height="340" fill="#27342f" />
        <rect x="104" y="247" width="174" height="6" fill="#27342f" />
        <rect x="104" y="360" width="174" height="6" fill="#27342f" />
        <rect x="76" y="488" width="230" height="12" fill="#1f2a26" />
      </g>

      {/* window light on the wall */}
      <g fill="#f1d9a8" opacity={lamp ? 0.1 : 0.3} style={{ transition: "opacity 0.9s" }}>
        <rect x="1330" y="120" width="120" height="150" transform="skewX(-8)" />
        <rect x="1460" y="110" width="120" height="150" transform="skewX(-8)" />
        <rect x="1340" y="285" width="120" height="140" transform="skewX(-8)" />
        <rect x="1468" y="280" width="120" height="140" transform="skewX(-8)" />
      </g>

      {/* shelf frame */}
      <rect x="428" y="170" width="744" height="30" fill="#5a3822" />
      <rect x="418" y="164" width="764" height="10" fill="#6b4329" />
      <rect x="436" y="198" width="26" height="640" fill="url(#wood)" />
      <rect x="1138" y="198" width="26" height="640" fill="url(#wood)" />
      <rect x="462" y="200" width="676" height="620" fill="#2a1a10" />
      <rect x="462" y="505" width="676" height="16" fill="#5a3822" />
      <rect x="462" y="500" width="676" height="5" fill="#2f1d12" opacity="0.6" />
      <rect x="882" y="200" width="14" height="305" fill="#4a2d1c" />
      <rect x="790" y="521" width="14" height="294" fill="#4a2d1c" />
      <rect x="436" y={LOWER_FLOOR} width="728" height="26" fill="#4a2d1c" />
      <rect x="426" y="838" width="748" height="14" fill="#3a2315" />

      {/* things on top of the shelf */}
      <g stroke="#b9b3a6" strokeWidth="1.4" fill="none">
        <line x1="610" y1="96" x2="610" y2="130" /><line x1="610" y1="100" x2="700" y2="100" /><line x1="700" y1="100" x2="700" y2="118" />
        <line x1="650" y1="100" x2="650" y2="138" />
      </g>
      <circle cx="586" cy="128" r="14" fill="#e8663d" />
      <circle cx="650" cy="146" r="9" fill="#e8d9c0" />
      <circle cx="700" cy="124" r="7" fill="#7a8399" />
      <g>
        <path d="M978 112 Q984 138 976 164 L1020 164 Q1012 138 1018 112 Z" fill="#33423b" />
        <g stroke="#b98a4a" strokeWidth="1.5"><line x1="990" y1="112" x2="982" y2="62" /><line x1="998" y1="112" x2="998" y2="58" /><line x1="1006" y1="112" x2="1014" y2="64" /></g>
      </g>
      <g>
        <circle cx="1090" cy="140" r="26" fill="#d8c08a" stroke="#3a2a18" strokeWidth="3" />
        <circle cx="1090" cy="140" r="21" fill="#f1e7cf" />
        <line x1="1090" y1="140" x2="1090" y2="125" stroke="#3a2a18" strokeWidth="2" />
        <line x1="1090" y1="140" x2="1102" y2="146" stroke="#3a2a18" strokeWidth="2" />
      </g>

      {/* pendant lamp */}
      <line x1="800" y1="0" x2="800" y2="70" stroke="#2a2420" strokeWidth="2" />
      <polygon points="772,66 828,66 880,114 720,114" fill="#14110f" />
      <ellipse cx="800" cy="114" rx="80" ry="7" fill={lamp ? "#fff1c9" : "#3a342c"} style={{ transition: "fill 0.6s" }} />
      <circle cx="800" cy="122" r="9" fill={lamp ? "#ffe7a8" : "#4a4338"} style={{ transition: "fill 0.6s" }} />

      {/* pull cord (button) */}
      <g
        role="button" tabIndex={0} aria-pressed={lamp}
        aria-label={lamp ? "Pull the cord to turn the light off" : "Pull the cord to turn the light on"}
        onClick={onToggleLamp}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onToggleLamp())}
        className="cord"
      >
        <rect x="778" y="128" width="44" height="116" fill="transparent" />
        <line x1="800" y1="128" x2="800" y2="214" stroke="#cbbfa8" strokeWidth="1.5" />
        <g className="tassel">
          <rect x="796" y="214" width="8" height="12" rx="2" fill="#e6d6b0" />
          <path d="M796 226 L804 226 L806 240 L794 240 Z" fill="#c9b78a" />
        </g>
      </g>
    </g>
  );
}
