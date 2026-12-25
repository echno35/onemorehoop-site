import { Bunny } from '../motion'
import { useLang } from '../i18n'

export function Arrow({ down = false }: { down?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={`size-[18px] ${down ? 'rotate-90' : ''}`} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>
}

export function Spark({ x, y, size = 8, color = '#a56554', twinkle }: { x: number; y: number; size?: number; color?: string; twinkle?: number }) {
  return <path className={twinkle === undefined ? undefined : 'spark-twinkle'} style={twinkle === undefined ? undefined : { animationDelay: `${twinkle}s` }} d={`M${x-size} ${y}q${size} 0 ${size}-${size}q0 ${size} ${size} ${size}q-${size} 0 -${size} ${size}q0 -${size} -${size} -${size}Z`} fill={color} />
}

export function CornerEars() {
  return <svg aria-hidden="true" viewBox="0 0 70 52" className="pointer-events-none absolute right-7 -bottom-[3px] w-[64px] translate-y-full motion-safe:transition-[translate] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(.34,1.5,.64,1)] group-hover:translate-y-0" stroke="#5c3f34" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
    <g className="corner-ear"><path d="M14 54C8 31 9 7 20 5c11-2 12 27 10 49" fill="#fae9d6" /><path d="M18 48c-3-14-2-31 2-33 4 0 5 19 4 33Z" fill="#f2b3a2" stroke="none" /></g>
    <g className="corner-ear corner-ear-right"><path d="M40 54c0-22 6-48 17-45 10 3 3 27-3 45" fill="#fae9d6" /><path d="M45 48c1-15 5-30 11-31 4 2-1 17-6 31Z" fill="#f2b3a2" stroke="none" /></g>
  </svg>
}

export const meadowStems = [
  [56, 346, -14, 38], [76, 359, 2, 58], [95, 359, 16, 34], [125, 369, -8, 23],
  [153, 380, 10, 46], [182, 375, -5, 24], [375, 366, -9, 45], [401, 360, 14, 36],
  [427, 360, -9, 65], [449, 351, 12, 40], [469, 345, 8, 69], [492, 336, -3, 39],
]

export function MeadowRabbit() {
  return <svg aria-hidden="true" viewBox="0 0 540 445" className="h-auto w-full overflow-visible">
    <defs>
      <pattern id="meadow-grain" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M1 1h.6M4 5h1m1-4h.2" stroke="#593b2d" strokeOpacity=".23" strokeWidth=".65" strokeLinecap="round" /></pattern>
    </defs>
    <path d="M103 265C85 167 140 72 213 49c91-30 183 6 216 79 39 88-10 174-71 202-81 36-237 20-255-65Z" fill="#eac0b4" />
    <path d="M103 265C85 167 140 72 213 49c91-30 183 6 216 79 39 88-10 174-71 202-81 36-237 20-255-65Z" fill="url(#meadow-grain)" />
    <path d="M35 338c30-22 67-43 117-43 39-2 73 13 109 12 52 0 82-27 129-22 47 4 72 21 116 41 13 7 11 18-2 25-46 27-125 40-229 42-112 2-207-17-238-37-9-5-10-12-2-18Z" fill="#a9b99b" />
    <path d="M35 338c30-22 67-43 117-43 39-2 73 13 109 12 52 0 82-27 129-22 47 4 72 21 116 41 13 7 11 18-2 25-46 27-125 40-229 42-112 2-207-17-238-37-9-5-10-12-2-18Z" fill="url(#meadow-grain)" />
    <path d="M58 347c64 36 225 58 397 9m-327-33c21-5 45-4 68 0m143 46c17-2 29-4 41-8m-273-8 22 6m312-38 17 4" fill="none" stroke="#667854" strokeWidth="1.4" strokeLinecap="round" opacity=".7" />
    <Spark x={123} y={117} size={11} twinkle={0} /><Spark x={413} y={87} size={13} twinkle={1.6} /><Spark x={447} y={170} size={7} twinkle={0.8} /><Spark x={141} y={199} size={6} color="#fff0d9" twinkle={2.3} /><Spark x={369} y={125} size={9} color="#fff0d9" twinkle={3.1} />
    <g fill="#9b6555">{[[100, 182, 2.4], [391, 149, 2], [466, 125, 2.5], [148, 87, 1.8], [182, 140, 1.6], [438, 210, 1.9], [330, 70, 1.5]].map(([cx, cy, r], i) => <circle key={cx} className="mote" style={{ animationDelay: `${-i * 1.3}s`, animationDuration: `${6 + (i % 3) * 1.5}s` }} cx={cx} cy={cy} r={r} />)}</g>
    <g className="leaf-drift" fill="#99aa80" stroke="#586a48" strokeWidth="1.2"><path d="M470 232q-14-2-15-12 10 0 15 12Z" /></g>
    <g className="leaf-drift leaf-drift-2" fill="#e3b0a3" stroke="#825744" strokeWidth="1"><path d="M84 238c-7-8 3-12 4-4 7-5 12 2 4 6Z" /></g>
    <g stroke="#586a48" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {meadowStems.map(([x,y,lean,height], i) => <g key={x} className="stem-sway" style={{ transformOrigin: `${x}px ${y}px`, animationDelay: `${-i * 0.73}s` }}>
        <path d={`M${x} ${y}q${lean/3} ${-height*.6} ${lean} ${-height}`} fill="none" />
        <path d={`M${x+lean*.35} ${y-height*.38}q-15 -2 -16 -12q10 0 16 12m1 -5q6 -13 15 -12q-3 10 -15 12`} fill={i%2 ? '#81966e' : '#99aa80'} />
        {i % 3 !== 1 && <g transform={`translate(${x+lean} ${y-height})`} stroke="#825744" strokeWidth="1">
          <path d="M0-3c-9-10 4-15 5-5 9-7 15 3 5 8 8 6 1 13-6 7-2 10-12 6-9-2-11 0-9-11 5-8Z" fill={i%2 ? '#f2d49d' : '#df9d93'} /><circle r="2.5" fill="#ab704e" stroke="none" />
        </g>}
      </g>)}
    </g>
    <ellipse cx="270" cy="351" rx="101" ry="15" fill="#768963" opacity=".42" />
    <g stroke="#eee0af" strokeWidth="1.5" strokeLinecap="round"><path d="m119 367 4 1m57-29 4-1m181 6 6-2m95-7 5-2m-328 35 7 2m256-17 5-2m-166 30 8 1" /></g>
  </svg>
}

export function Restaurant({ night = false }: { night?: boolean }) {
  const { t } = useLang()
  return <svg role="img" aria-label={night ? t('Gece vakti fenerleri yanan Japon restoranının konsept çizimi', 'Concept art of the Japanese restaurant at night, lanterns glowing') : t('Yeşillikler arasında, fenerleri ve sıcak ışıklı pencereleri olan Japon restoranının konsept çizimi', 'Concept art of the Japanese restaurant among the greenery, with lanterns and warmly lit windows')} viewBox="0 0 760 450" preserveAspectRatio="xMidYMid slice" className="block h-full w-full">
    <rect width="760" height="450" fill={night ? '#4b5853' : '#a6ad86'} />
    <circle cx="598" cy="110" r="47" fill={night ? '#f7dfab' : '#f0cd95'} />
    <path d="M0 169Q98 37 211 150T419 173Q541 49 760 161V450H0Z" fill={night ? '#59665a' : '#929e75'} />
    <path d="M0 211Q105 144 180 187T405 196Q542 118 760 218v232H0Z" fill={night ? '#626951' : '#7a8a60'} />
    <path d="M0 348q156-47 290-22t470-31v155H0Z" fill="#79825a" />
    <path d="M0 405q151-48 305-47 228 4 455 57v35H0Z" fill="#a29b6f" />
    <path d="M346 360q55-2 91 1l117 89H242Z" fill="#c4a477" />
    <g fill="#65734d" stroke="#65734d" strokeLinecap="round">
      {[15, 46, 77, 110, 650, 686, 719, 746].map((x, i) => <g key={x} transform={`translate(${x} ${i % 2 ? 13 : 0})`}>
        <path d="M0 359Q-3 262 12 129" fill="none" strokeWidth="5" />
        <ellipse cx="-8" cy="248" rx="13" ry="35" transform="rotate(-34 -8 248)" />
        <ellipse cx="14" cy="215" rx="13" ry="38" transform="rotate(33 14 215)" />
        <ellipse cx="2" cy="171" rx="11" ry="31" />
        <ellipse cx="12" cy="285" rx="13" ry="38" transform="rotate(33 12 285)" />
      </g>)}
    </g>
    <g stroke="#504031" strokeWidth="3" strokeLinejoin="round">
      <path d="M149 219h458v138H149Z" fill="#a5704e" />
      <path d="M157 232h441v105H157Z" fill="#cb9b6c" />
      <path d="M138 342h478v19H138Zm-13 19h505v10H125Z" fill="#785141" />
      <path d="M172 237h27v105h-27Zm382 0h25v105h-25Z" fill="#8e5940" />
      <path d="M212 250h102v82H212Zm235 0h94v82h-94Z" fill="#f3c47f" />
      <path d="M212 287h102m-51-36v80m-29-80v80m56-80v80m158-45h93m-46-37v83m-24-83v83m47-83v83" strokeWidth="3.5" fill="none" />
      <path d="M335 237h91v104h-91Z" fill="#5f4737" />
      <path d="M352 252h56v89h-56Z" fill="#e3a66a" /><path d="M380 253v87m-27-37h53" fill="none" />
      <path d="M329 238h104v41q-18 8-35 0-16 9-34 0-17 7-35 2Z" fill="#9e6556" /><path d="M364 243v34m34-34v34" stroke="#e9bb91" strokeWidth="1.5" />
      <path d="M104 226q54-32 88-106l371-2q32 71 95 103-166 19-283 14-134 4-271-9Z" fill="#94624e" />
      <path d="M111 222q258 16 539-3l8 2-5 10q-267 23-549 0l-3-6Z" fill="#60483b" />
      <path d="M189 119q155 10 378-2l3 8q-190 17-388 2Z" fill="#694c3d" />
      <path d="M148 202q236 17 464-1m-431-23q210 13 406-2m-391-18q191 10 379-3m-353-24q-21 55-52 93m95-92q-14 54-39 95m79-94q-10 55-21 96m63-95-8 96m52-96 7 95m40-96q6 45 17 95m28-96q11 57 27 93m20-95q20 57 45 91" fill="none" stroke="#6c493c" strokeWidth="2" />
      <path d="M326 177q53-4 104 0l1 32q-52 4-105 0Z" fill="#efcf99" />
      <path d="M196 235v15m371-15v15" />
      {[196, 567].map(x => <g key={x} transform={`translate(${x} 266)`}><ellipse rx="15" ry="22" fill="#e6a277" /><path d="M-9-17Q-3 2-9 17M8-17Q3 4 8 17M-14-5h27m-27 10h27" fill="none" stroke="#ae6550" strokeWidth="1.4" /><path d="M-7-22H7m-7 45v6" /></g>)}
      <path d="M176 331h20l-4 17h-12Zm402-1h25l-4 18h-17Z" fill="#b97454" />
    </g>
    <text x="378" y="199" textAnchor="middle" fill="#563b32" fontSize="13" fontWeight="700" letterSpacing="4">KOMOREBI</text>
    <g fill="none" stroke="#455b42" strokeWidth="2.5" strokeLinecap="round"><path d="M185 331q-15-15-16-24 14 2 16 24 0-20 10-24-1 17-10 24m404 0q-16-12-18-21 15 0 18 21 0-19 9-26 2 17-9 26m5 0q11-15 17-13-4 10-16 15" /></g>
    <g fill="#e8cc99">{[49, 90, 122, 170, 218, 267, 529, 565, 623, 671, 722].map((x, i) => <g key={x} transform={`translate(${x} ${380+(i*17)%39})`}><path d="M0 7q-4-8-8-8m8 8q1-11 5-14m-4 14 9-7" stroke="#63774f" strokeWidth="1.4" fill="none" /><circle cx="-8" cy="-1" r="2.7" /><circle cx="5" cy="-7" r="2.2" /></g>)}</g>
    <path d="M333 398l35-2m44 25 34 2m-139 12 30-3m50-44 19 1M20 316l48-15m619 19 55-9" fill="none" stroke="#786f53" strokeWidth="2" strokeLinecap="round" />
    {night && <><Spark x={104} y={83} color="#f2d699" /><Spark x={482} y={71} size={5} color="#f2d699" /><Spark x={674} y={58} size={5} color="#f2d699" /></>}
  </svg>
}

export function Sketch({ variant }: { variant: 'rabbit' | 'bowl' | 'herbs' }) {
  if (variant === 'rabbit') return <span className="flex h-full items-center justify-center gap-[4%] px-[7%]">
    {(['faceCalm', 'faceHappy', 'faceLaugh', 'faceSleepy'] as const).map((face, i) => <Bunny key={face} name={face} decorative delay={2.6} className={`w-[22%] ${i % 2 ? 'translate-y-[8%]' : '-translate-y-[6%]'}`} />)}
  </span>
  return <svg aria-hidden="true" viewBox="0 0 240 170" className="mx-auto h-full w-full max-w-[270px]" stroke="#725242" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    {variant === 'bowl' ? <>
      <path d="m119 93 50-57 5 4-49 55m5 1 59-51 5 4-58 52" fill="#c99a68" />
      <path d="M54 96c6 34 26 50 65 50 40-1 58-16 66-50Z" fill="#ba7765" /><ellipse cx="119" cy="96" rx="65" ry="18" fill="#edd2a0" />
      <path d="M72 96q16-13 37 0t46 0m-68 6q15-8 26 1t25 2m-63 19q40 16 82 0m-72 9q33 9 64 0" fill="none" />
      <path d="M132 90c-8-11 3-21 13-17 10 4 8 14 0 18-5 2-9 2-13-1Z" fill="#fff0c9" /><circle cx="141" cy="82" r="4" fill="#d49b53" stroke="none" />
      <path d="M92 69c-11-12 13-17 3-31m17 33c-6-8 12-11 9-20" fill="none" stroke="#9c7460" />
    </> : <>
      <path d="M90 111h61l-8 42h-46Z" fill="#c58e71" /><path d="M86 105h69v13H86Z" fill="#dba583" />
      <path d="M123 106q-9-41 9-74m-13 75q-10-33-37-43m43 42q10-26 34-36" fill="none" stroke="#607353" />
      <path d="M128 52q-7-17 5-27 8 17-5 27Zm-5 18q-23-4-24-20 21-1 24 20Zm0 8q7-22 26-22-3 17-26 22Zm-20 2Q81 79 77 62q22 1 26 18Zm29 13q12-19 31-29 0 24-31 29Z" fill="#a9b99b" stroke="#607353" />
      <path d="M108 130v10m9-14v15m10-16v15m8-11v10" stroke="#ab6c57" /><Spark x={69} y={96} size={6} /><Spark x={174} y={49} size={9} />
    </>}
  </svg>
}
