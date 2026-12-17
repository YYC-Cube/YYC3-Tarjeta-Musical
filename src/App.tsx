import { useEffect, useRef, useState } from 'react'

const star = 'M0-15C2-5 5-2 15 0C5 2 2 5 0 15C-2 5-5 2-15 0C-5-2-2-5 0-15Z'

function Icon({ name, size = 22 }: { name: 'star' | 'music' | 'play' | 'stop' | 'heart' | 'sound'; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
      {name === 'star' && <path d={star} transform="translate(12 12) scale(.72)" fill="currentColor" />}
      {name === 'music' && <path d="M9 17.5V6l11-2v11.5M9 17.5c0 1.38-1.34 2.5-3 2.5s-3-1.12-3-2.5S4.34 15 6 15s3 1.12 3 2.5Zm11-2c0 1.38-1.34 2.5-3 2.5s-3-1.12-3-2.5 1.34-2.5 3-2.5 3 1.12 3 2.5Z" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />}
      {name === 'play' && <path d="M8 5.8a1 1 0 0 1 1.53-.85l10 6.2a1 1 0 0 1 0 1.7l-10 6.2A1 1 0 0 1 8 18.2Z" fill="currentColor" />}
      {name === 'stop' && <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" />}
      {name === 'heart' && <path d="M12 20S3.5 15.1 3.5 9.5a4.5 4.5 0 0 1 8.5-2 4.5 4.5 0 0 1 8.5 2C20.5 15.1 12 20 12 20Z" fill="currentColor" />}
      {name === 'sound' && <path d="M4 10v4h4l4 4V6l-4 4H4Zm11-1a4 4 0 0 1 0 6m2.5-8.5a7.5 7.5 0 0 1 0 11" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  )
}

function Firework({ x, y, scale, color, rotate = 0 }: { x: number; y: number; scale: number; color: string; rotate?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${rotate})`} stroke={color} fill={color} strokeWidth="2.6" strokeLinecap="round">
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 36})`}>
          <path d={`M0 -15 Q2 -26 0 -${i % 2 ? 38 : 48}`} fill="none" />
          <circle cy={i % 2 ? -47 : -58} r={i % 2 ? 1 : 1.5} stroke="none" />
        </g>
      ))}
      <circle r="3" stroke="none" />
    </g>
  )
}

function Face({ x, y, spread, blush }: { x: number; y: number; spread: number; blush: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={-spread - 10} cy="12" rx="9" ry="5" fill={blush} />
      <ellipse cx={spread + 10} cy="12" rx="9" ry="5" fill={blush} />
      <ellipse cx={-spread} rx="3.3" ry="4.6" fill="#2b204d" />
      <ellipse cx={spread} rx="3.3" ry="4.6" fill="#2b204d" />
    </g>
  )
}

function PartyBackdrop({ playing }: { playing: boolean }) {
  const sparkles = [
    [34, 108, .55, '#fbe193'], [58, 232, .56, '#e8a1e8'], [106, 157, .39, '#bea8ff'],
    [190, 80, .47, '#ffe49c'], [228, 51, .72, '#ffda84'], [285, 102, .48, '#f2a0d7'],
    [435, 56, .55, '#ffdfa2'], [462, 127, .62, '#e1b5ff'], [476, 230, .38, '#ffdfa2'],
    [390, 163, .42, '#ffc2df'], [23, 296, .36, '#ffdb84'], [445, 301, .53, '#ffd884'],
    [177, 133, .3, '#fbcbf3'], [342, 212, .34, '#ffe098'],
  ] as const
  return (
    <svg viewBox="0 0 505 480" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="party-glow">
          <stop stopColor="#6050b4" stopOpacity=".63" />
          <stop offset="1" stopColor="#413078" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="snow" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#8b71d2" />
          <stop offset="1" stopColor="#55408f" />
        </linearGradient>
      </defs>
      <ellipse cx="255" cy="247" rx="250" ry="203" fill="url(#party-glow)" />
      <Firework x={113} y={99} scale={.92} color="#f696cc" rotate={10} />
      <Firework x={368} y={110} scale={1.2} color="#b9a0ff" rotate={16} />
      <Firework x={443} y={193} scale={.6} color="#ffd682" rotate={8} />
      <Firework x={47} y={172} scale={.36} color="#b49df7" />
      {sparkles.map(([x, y, scale, color]) => <path key={x} d={star} fill={color} transform={`translate(${x} ${y}) scale(${scale})`} />)}
      <g fill="none" strokeLinecap="round" strokeWidth="4">
        <path d="m74 128-4 6m126-24 4 5m110 51 5-5m93 90 5 4m-274-85 5 4m161-110 4 3M78 292l-4 5" stroke="#f9ce80" />
        <path d="m154 62 4-4m99 38 5 3m170-24 5 3m36 81-4 4M43 251l4 3m299-52 5 3" stroke="#f197cc" />
      </g>
      <path d="M14 395c28-31 71-38 123-30 44 7 66 1 113-12 49-14 78-11 117 2 44 14 93 11 123 41 15 16-4 33-35 41-76 20-317 25-412 3-38-9-44-28-29-45Z" fill="url(#snow)" />
      <path d="M16 402c52-28 92-19 144-15 62 4 119-30 185-20 54 8 97 8 144 30" fill="none" stroke="#ad92ed" strokeOpacity=".65" strokeWidth="2" />
      <ellipse cx="251" cy="412" rx="180" ry="18" fill="#483579" opacity=".66" />
      <path d="M53 419h19m361 1h17m-363 11h10m308 2h14" stroke="#c4a9ff" strokeWidth="2.5" strokeLinecap="round" opacity=".7" />

      <g fill="none" stroke="#ffdb92" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={playing ? 'motion-safe:animate-[twinkle_1.15s_ease-in-out_infinite]' : ''}>
        <path d="M67 306v-14l9-3v6m-9 11c0 4-8 6-8 2s8-6 8-2Zm258-72v-13l8 3m-8 10c0 3-7 6-7 2s7-5 7-2Z" />
      </g>
    </svg>
  )
}

const months = [
  { month: 'Enero', name: 'Osito', kind: 'bear', symbol: 'Bengala de Año Nuevo', coat: '#edb487', paper: '#ffefd9', accent: '#8b62d1' },
  { month: 'Febrero', name: 'Conejita', kind: 'rabbit', symbol: 'Corazón de la amistad', coat: '#fff5eb', paper: '#fce3ee', accent: '#d879a7' },
  { month: 'Marzo', name: 'Pingüino', kind: 'penguin', symbol: 'Cometa al viento', coat: '#a48dec', paper: '#efe5ff', accent: '#7c5bc5' },
  { month: 'Abril', name: 'Ranita', kind: 'frog', symbol: 'Paraguas para la lluvia', coat: '#a5d486', paper: '#e7f4db', accent: '#549368' },
  { month: 'Mayo', name: 'Gatita', kind: 'cat', symbol: 'Flor de mayo', coat: '#f2acbc', paper: '#fde8ef', accent: '#ae60a5' },
  { month: 'Junio', name: 'Patito', kind: 'duck', symbol: 'Sol radiante', coat: '#ffda7c', paper: '#fff2cd', accent: '#da8c42' },
  { month: 'Julio', name: 'Zorrito', kind: 'fox', symbol: 'Helado de fresa', coat: '#ed9f67', paper: '#ffeadc', accent: '#bb6590' },
  { month: 'Agosto', name: 'Koala', kind: 'koala', symbol: 'Rodaja de sandía', coat: '#aaa4d3', paper: '#ede7ff', accent: '#7666ac' },
  { month: 'Septiembre', name: 'Búho', kind: 'owl', symbol: 'Lápiz para la escuela', coat: '#c498d6', paper: '#f6e8fc', accent: '#9866b2' },
  { month: 'Octubre', name: 'Murciélago', kind: 'bat', symbol: 'Calabaza de Halloween', coat: '#b69ae6', paper: '#eee3fb', accent: '#7652b7' },
  { month: 'Noviembre', name: 'Erizo', kind: 'hedgehog', symbol: 'Hoja dorada', coat: '#edc39a', paper: '#fff0df', accent: '#a37685' },
  { month: 'Diciembre', name: 'Reno', kind: 'reindeer', symbol: 'Regalo navideño', coat: '#dda37c', paper: '#fbe6e9', accent: '#ba527c' },
] as const

function MonthSymbol({ kind }: { kind: typeof months[number]['kind'] }) {
  return (
    <g transform="translate(93 72)" strokeLinecap="round" strokeLinejoin="round">
      <circle r="18" fill="#fffbf4" stroke="#fff" strokeWidth="2" />
      {kind === 'bear' && <><path d="m-7 11 7-11" stroke="#8255be" strokeWidth="2.6" /><path d={star} transform="translate(3 -4) scale(.61)" fill="#efad43" /><circle cx="-7" cy="-6" r="1.6" fill="#d174a8" /></>}
      {kind === 'rabbit' && <path d="M0 10S-12 3-12-3a6 6 0 0 1 12-1 6 6 0 0 1 12 1C12 3 0 10 0 10Z" fill="#e472a8" />}
      {kind === 'penguin' && <><path d="M0-13 10-5 0 5-10-5Z" fill="#b095f0" /><path d="M0-13v18L10-5Z" fill="#f5a6ce" /><path d="M0 5q8 3 1 8" fill="none" stroke="#7757a3" strokeWidth="1.8" /></>}
      {kind === 'frog' && <><path d="M0-10q-11 0-12 10H12Q11-10 0-10Z" fill="#61a6cd" /><path d="M0 0v8a3 3 0 0 0 6 0" fill="none" stroke="#52629a" strokeWidth="2" /><path d="m-9-10 1-2m15 2 1-2" stroke="#61a6cd" strokeWidth="2" /></>}
      {kind === 'cat' && <><path d="M0 0v12m0-4q-9 0-8-5 6-1 8 5" fill="#70a665" stroke="#70a665" strokeWidth="1.6" /><path d="M0-12c4-4 8 1 6 4 6 0 7 7 1 8 0 5-7 6-7 1-3 5-9 2-8-2-6-1-5-7 1-7-1-5 4-7 7-4Z" fill="#ea8db0" /><circle cy="-5" r="3" fill="#ffdd80" /></>}
      {kind === 'duck' && <><path d="M0-14v3m0 22v3m-14-14h3m22 0h3M-10-10l2 2m16 16 2 2m0-20-2 2M-8 8l-2 2" stroke="#dc8a31" strokeWidth="2.1" /><circle r="7.5" fill="#ffc251" /></>}
      {kind === 'fox' && <><path d="m-7 0 7 13L7 0Z" fill="#d79b61" /><path d="M-8 1c-4-3-1-8 1-8 0-8 14-8 14 0 4 1 4 8 0 8Z" fill="#ee92b4" /></>}
      {kind === 'koala' && <><path d="M-13-5a13 13 0 0 0 26 0Z" fill="#64aa73" /><path d="M-11-5a11 11 0 0 0 22 0Z" fill="#ed7795" /><path d="m-5-2 1 2m4 1v2m5-5-1 2" stroke="#604558" strokeWidth="1.6" /></>}
      {kind === 'owl' && <><path d="m-11 11 2-8L6-12l6 6L-3 9Z" fill="#efbc64" /><path d="m6-12 2-2 6 6-2 2Z" fill="#d578a9" /><path d="m-11 11 2-8 6 6Z" fill="#8c6b9e" /></>}
      {kind === 'bat' && <><path d="M0-7q-2-5 2-6" fill="none" stroke="#699366" strokeWidth="2.5" /><path d="M0-7c-17-7-19 17 0 17 19 0 17-24 0-17Z" fill="#f3a054" /><path d="m-8 1 3-4 3 4m4 0 3-4 3 4M-5 4q5 6 10 0" fill="#693a52" /></>}
      {kind === 'hedgehog' && <><path d="M-8 8q-8-16 17-20 7 22-17 20Z" fill="#d58154" /><path d="M-10 12 5-7M-5 6l-1-6m4 2 6-1" fill="none" stroke="#88485a" strokeWidth="1.6" /></>}
      {kind === 'reindeer' && <><path d="M-10-4h20v15h-20Z" fill="#dc7298" /><path d="M-12-6h24v5h-24Z" fill="#c95680" /><path d="M0 11V-6m0 0c-13 0-11-11-4-7 2 1 4 5 4 7Zm0 0c13 0 11-11 4-7-2 1-4 5-4 7Z" fill="none" stroke="#e9b455" strokeWidth="2" /></>}
    </g>
  )
}

function MonthPortrait({ character }: { character: typeof months[number] }) {
  const { kind, coat, accent, paper } = character
  const cream = '#fff4e6'
  const roundEars = kind === 'bear' || kind === 'koala'
  const pointyEars = kind === 'cat' || kind === 'fox' || kind === 'owl' || kind === 'bat'
  const bird = kind === 'penguin' || kind === 'duck' || kind === 'owl'
  return (
    <svg viewBox="0 0 120 100" aria-hidden="true" className="mx-auto block h-[94px] w-full max-w-[135px]">
      <circle cx="60" cy="54" r="39" fill={paper} />
      <ellipse cx="60" cy="87" rx="29" ry="4" fill={accent} opacity=".22" />
      <path d={star} transform="translate(17 37) scale(.43)" fill={accent} />
      <path d={star} transform="translate(102 26) scale(.35)" fill={accent} />
      <circle cx="104" cy="70" r="2" fill={accent} />
      {roundEars && <g fill={coat}><circle cx="33" cy="45" r="13" /><circle cx="87" cy="45" r="13" /><circle cx="33" cy="45" r="7" fill={cream} /><circle cx="87" cy="45" r="7" fill={cream} /></g>}
      {pointyEars && <><path d="M32 54 30 30q1-5 5-2l21 17m32 9 2-24q-1-5-5-2L64 45" fill={coat} /><path d="m36 34 13 11-12 4m47-15L71 45l12 4" fill={kind === 'bat' ? '#eeb5df' : cream} /></>}
      {kind === 'rabbit' && <g stroke="#e2bfce" strokeWidth="1.4"><ellipse cx="46" cy="31" rx="8" ry="19" transform="rotate(-14 46 31)" fill={coat} /><ellipse cx="72" cy="31" rx="8" ry="19" transform="rotate(14 72 31)" fill={coat} /><path d="m44 21 4 17m26-17-4 17" stroke="#e9a5bf" strokeWidth="4" strokeLinecap="round" /></g>}
      {kind === 'frog' && <g fill={coat}><circle cx="43" cy="43" r="12" /><circle cx="77" cy="43" r="12" /></g>}
      {kind === 'duck' && <path d="M52 42q-6-11 0-15 5 1 8 10 2-12 9-12 4 6-3 16" fill={coat} />}
      {kind === 'bat' && <path d="M39 63 12 48q7 13 3 24 10-4 17 9m49-18 27-15q-7 13-3 24-10-4-17 9" fill={accent} />}
      {kind === 'hedgehog' && <path d="m24 67-1-13 8 1-2-13 11 3 1-13 10 6 9-11 8 10 12-6 1 13 11-3-2 13 8 1-2 13q-1 18-35 19-34 0-37-20Z" fill={accent} />}
      {kind === 'reindeer' && <><path d="M44 46 37 21m3 11-11-5m10 0 5-10m32 29 7-25m-3 11 11-5m-10 0-5-10" fill="none" stroke="#886071" strokeWidth="4" strokeLinecap="round" /><path d="M41 50q-20-1-20-14 16-6 25 11m33 3q20-1 20-14-16-6-25 11" fill={coat} /></>}
      <path d="M60 37c19 0 32 11 32 26 0 16-13 23-32 23s-32-7-32-23c0-15 13-26 32-26Z" fill={coat} stroke={kind === 'rabbit' ? '#e2bfce' : 'none'} strokeWidth="1.4" />
      {kind === 'penguin' && <path d="M60 53c-23-17-38 24-13 29q13 5 26 0c25-5 10-46-13-29Z" fill={cream} />}
      {kind === 'fox' && <path d="M30 63q17-1 30 12 13-13 30-12c-2 16-14 22-30 22s-28-6-30-22Z" fill={cream} />}
      {kind === 'owl' && <g fill={cream}><circle cx="47" cy="59" r="13" /><circle cx="73" cy="59" r="13" /></g>}
      {kind === 'bear' && <ellipse cx="60" cy="69" rx="15" ry="11" fill="#ffdbad" />}
      <g transform={kind === 'frog' ? 'translate(60 49) scale(.72)' : 'translate(60 59) scale(.72)'}>
        <Face x={0} y={0} spread={18} blush={kind === 'frog' ? '#f5baa8' : '#f1a8bc'} />
      </g>
      {bird ? <path d="M53 66q7-5 14 0-7 13-14 0Z" fill="#dc943f" /> : <>
        {kind !== 'frog' && <ellipse cx="60" cy={kind === 'koala' ? 63 : 66} rx={kind === 'koala' ? 6 : 4} ry={kind === 'koala' ? 8 : 3} fill={kind === 'reindeer' ? '#bd4063' : '#5b3b5e'} />}
        <path d={kind === 'frog' ? 'M54 63q6 8 12 0' : 'M55 73q5 5 10 0'} stroke="#5b3b5e" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </>}
      {kind === 'cat' && <path d="m32 67 9 3m-10 3 10 1m47-7-9 3m10 3-10 1" stroke="#a85583" strokeWidth="1.4" strokeLinecap="round" />}
      {kind === 'bat' && <path d="m55 73 2 5 2-4m2 0 2 4 2-5" fill={cream} />}
      {kind === 'bear' && <><path d="m56 42 1-22 20 16q-10 7-21 6Z" fill={accent} /><circle cx="57" cy="20" r="3.5" fill="#ffdb82" /></>}
      <MonthSymbol kind={kind} />
    </svg>
  )
}

function PartyArt({ playing }: { playing: boolean }) {
  return (
    <figure className="relative isolate w-full overflow-hidden rounded-[24px] border border-[#ac8ae84d] bg-[#322250] px-2 pb-4 pt-3 sm:px-3 md:px-2 lg:px-4">
      <PartyBackdrop playing={playing} />
      <figcaption className="relative mx-auto mb-2 flex w-fit items-center gap-1.5 rounded-full bg-[#322250] px-3 py-1 text-sm font-extrabold text-[#ffdf94]">
        <Icon name="star" size={15} /> Los 12 meses del año
      </figcaption>
      <ol role="list" className="relative grid grid-cols-3 gap-1.5 [@media(min-width:420px)]:grid-cols-4 md:grid-cols-3 lg:grid-cols-4">
        {months.map((character) => (
          <li key={character.month} className="min-w-0 rounded-xl border border-[#a98ad957] bg-[#38265beF] pb-1.5 text-center">
            <MonthPortrait character={character} />
            <span className="block break-words px-0.5 font-display text-sm leading-tight font-semibold text-[#fff5e9]">{character.month}</span>
            <span className="sr-only">: {character.name}, {character.symbol.toLowerCase()}.</span>
          </li>
        ))}
      </ol>
    </figure>
  )
}

function MonthGallery() {
  return (
    <section aria-labelledby="months-title" className="mt-8 rounded-[26px] border border-[#e4d7f5] bg-[#fffdfd] p-4 shadow-[0_5px_18px_#4223680d] sm:p-7">
      <header className="mb-5 flex items-center gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-[#eee4ff] text-[#6335b6]"><Icon name="star" size={24} /></span>
        <div>
          <h2 id="months-title" className="font-display text-xl leading-tight font-bold sm:text-2xl">Los personajes del año</h2>
          <p className="mt-0.5 text-sm font-semibold text-[#5d4a76]">Conoce a tus 12 amigos, de enero a diciembre.</p>
        </div>
      </header>
      <ol role="list" className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 md:grid-cols-4 lg:grid-cols-6">
        {months.map((character, index) => (
          <li key={character.month} className="min-w-0 rounded-[17px] border border-[#e9def4] bg-[#fcf9ff] px-2 pb-3 pt-2 text-center">
            <span aria-hidden="true" className="block w-fit rounded-full bg-white px-2 py-0.5 text-xs font-extrabold tabular-nums text-[#583295]">{String(index + 1).padStart(2, '0')}</span>
            <MonthPortrait character={character} />
            <h3 className="font-display text-base leading-tight font-bold">{character.month}</h3>
            <p className="mt-0.5 text-sm font-semibold text-[#5d4a76]">{character.name}</p>
            <p className="mt-1 text-sm text-[#5d4a76]">{character.symbol}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

const tune = [
  [72, 2], [77, 3], [77, 1], [77, 2], [81, 2], [79, 3], [77, 1], [79, 2], [81, 2],
  [77, 3], [77, 1], [81, 2], [84, 2], [86, 4], [86, 2], [84, 3], [81, 1], [81, 2],
  [77, 2], [79, 3], [77, 1], [79, 2], [81, 2], [77, 3], [74, 1], [74, 2], [72, 2], [77, 6],
]
const beat = .185
const duration = tune.reduce((sum, [, length]) => sum + length * beat, 0) + .25

function tone(context: AudioContext, output: AudioNode, note: number, time: number, length: number, volume: number, type: OscillatorType) {
  const oscillator = context.createOscillator()
  const envelope = context.createGain()
  oscillator.type = type
  oscillator.frequency.value = 440 * 2 ** ((note - 69) / 12)
  envelope.gain.setValueAtTime(0, time)
  envelope.gain.linearRampToValueAtTime(volume, time + .018)
  envelope.gain.exponentialRampToValueAtTime(.001, time + length)
  oscillator.connect(envelope).connect(output)
  oscillator.start(time)
  oscillator.stop(time + length)
}

export default function App() {
  const date = new Date()
  const year = date.getFullYear() + (date.getMonth() === 0 ? 0 : 1)
  const session = useRef<{ context: AudioContext; frame: number } | null>(null)
  const voice = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [voiceError, setVoiceError] = useState(false)

  useEffect(() => () => {
    if (session.current) {
      cancelAnimationFrame(session.current.frame)
      void session.current.context.close()
      session.current = null
    }
  }, [])

  function stop() {
    if (session.current) {
      cancelAnimationFrame(session.current.frame)
      void session.current.context.close()
      session.current = null
    }
    setPlaying(false)
    setProgress(0)
  }

  async function toggleAudio() {
    if (session.current) return stop()
    voice.current?.pause()
    setSpeaking(false)
    setError(false)
    try {
      const context = new AudioContext()
      const playback = { context, frame: 0 }
      session.current = playback
      setPlaying(true)
      await context.resume()
      if (session.current !== playback) return
      const output = context.createGain()
      output.gain.value = .68
      output.connect(context.destination)
      const start = context.currentTime + .06
      let offset = 0
      for (const [note, length] of tune) {
        tone(context, output, note, start + offset, length * beat + .09, .22, 'triangle')
        tone(context, output, note + 12, start + offset, .18, .045, 'sine')
        offset += length * beat
      }
      const chords = [53, 53, 48, 53, 50, 46, 48, 53]
      chords.forEach((note, i) => {
        const time = start + i * 8 * beat
        tone(context, output, note, time, .56, .15, 'sine')
        tone(context, output, note + 7, time + .36, .42, .09, 'sine')
      })
      function update() {
        if (session.current !== playback) return
        const elapsed = context.currentTime - start
        if (elapsed >= duration) return stop()
        setProgress(Math.max(0, elapsed / duration))
        playback.frame = requestAnimationFrame(update)
      }
      update()
    } catch {
      stop()
      setError(true)
    }
  }

  async function toggleVoice() {
    const audio = voice.current
    if (!audio) return
    if (!audio.paused) {
      audio.pause()
      setSpeaking(false)
      return
    }
    stop()
    setVoiceError(false)
    setSpeaking(true)
    try {
      audio.currentTime = 0
      await audio.play()
    } catch (failure) {
      if (failure instanceof DOMException && failure.name === 'AbortError') return
      setSpeaking(false)
      setVoiceError(true)
    }
  }

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#f5f0ff] px-4 py-7 text-[#302052] sm:px-8 sm:py-10 lg:py-12">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_26%,#fffbf2_0%,transparent_65%),radial-gradient(#dbcef3_1px,transparent_1px)] [background-size:100%_100%,21px_21px]" />
      <span aria-hidden="true" className="absolute left-[3%] top-[25%] -z-10 hidden rotate-12 text-[#ccb8f2] xl:block"><Icon name="star" size={46} /></span>
      <span aria-hidden="true" className="absolute right-[4%] top-[60%] -z-10 hidden -rotate-12 text-[#e2b1df] xl:block"><Icon name="star" size={40} /></span>

      <div className="mx-auto max-w-[1056px]">
        <header className="mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-1 sm:mb-6">
          <div className="flex items-center gap-2.5 font-display text-lg font-black tracking-tight sm:text-xl">
            <span className="grid size-9 place-items-center rounded-xl bg-[#663bc3] text-[#fff0ae] shadow-[0_3px_0_#472286]"><Icon name="star" size={23} /></span>
            Pequeñas Fiestas
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ded0f1] bg-[#fcf8ff] px-3 py-1.5 text-sm font-extrabold text-[#583295]">
            <Icon name="music" size={16} /> Tarjeta musical
          </span>
        </header>

        <article aria-labelledby="greeting" className="relative overflow-hidden rounded-[30px] border border-[#4b357c] bg-[#241842] shadow-[0_13px_32px_#3c226326] sm:rounded-[36px]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_77%_58%,#413075_0%,transparent_63%),radial-gradient(#8e76bd66_1px,transparent_1px)] [background-size:100%_100%,31px_31px]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 rounded-[23px] border border-[#a98cd930] sm:inset-3 sm:rounded-[26px]" />
          <div className="relative grid items-center px-5 pt-10 sm:px-10 md:min-h-[494px] md:grid-cols-[.95fr_1.05fr] md:py-7 md:pr-6 md:pl-12 lg:min-h-[526px] lg:pl-[62px]">
            <div className="relative z-10 text-center md:text-left">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#8967cb] bg-[#432972] px-3.5 py-1.5 text-sm font-black tracking-[.09em] text-[#f6e9ff] sm:mb-6">
                <span className="text-[#ffdc88]"><Icon name="star" size={17} /></span> ¡HOLA, {year}!
              </div>
              <h1 id="greeting" className="font-display text-[clamp(2.75rem,9.2vw,4.8rem)] leading-[.98] font-black tracking-[-.045em] text-[#fff7ed] md:text-[clamp(2.95rem,6.5vw,5.2rem)]">
                <span className="block">¡Feliz</span>
                <span className="mt-1 block text-[#ffda82]">Año Nuevo!</span>
              </h1>
              <p className="mx-auto mt-5 max-w-[31ch] text-base leading-relaxed font-semibold text-[#eee3ff] sm:mt-6 sm:text-lg md:mx-0">
                Que este año esté lleno de risas, abrazos y aventuras increíbles.
              </p>
              <div aria-hidden="true" className="mt-6 hidden items-center gap-2.5 text-[#d2b5ff] md:flex">
                <span className="h-px w-9 bg-[#a98ad9]" /><Icon name="star" size={16} /><span className="h-px w-9 bg-[#a98ad9]" />
              </div>
            </div>
            <div className="mx-auto mb-5 mt-6 w-full max-w-[510px] md:my-0">
              <PartyArt playing={playing} />
            </div>
          </div>
        </article>

        <section aria-label="Melodía de Año Nuevo" className="relative mt-4 flex flex-wrap items-center gap-x-4 gap-y-3 overflow-hidden rounded-[23px] border border-[#e4d7f5] bg-[#fffdfd] p-4 shadow-[0_5px_18px_#4223680d] sm:mt-5 sm:flex-nowrap sm:p-5">
          <div className="grid size-[50px] shrink-0 place-items-center rounded-[15px] bg-[#eee4ff] text-[#6335b6]"><Icon name="music" size={25} /></div>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-lg leading-tight font-black">Una melodía para celebrar</h2>
            <p role="status" className="mt-1 text-sm font-semibold text-[#5d4a76]">
              {error ? 'No pudimos reproducirla. Inténtalo otra vez.' : playing ? 'Sonando… ¡baila al ritmo de la música!' : 'Pulsa el botón para escuchar la sorpresa.'}
            </p>
          </div>
          <button type="button" onClick={toggleAudio} className="flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#663bc3] px-5 text-base font-extrabold whitespace-nowrap text-white shadow-[0_3px_0_#49278f] transition-colors hover:bg-[#532ca9] focus-visible:outline-[#532ca9] sm:w-auto">
            <Icon name={playing ? 'stop' : 'play'} size={19} /> {playing ? 'Detener melodía' : 'Escuchar melodía'}
          </button>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[#9a75e4]" style={{ transform: `scaleX(${progress})` }} />
        </section>

        <section aria-labelledby="voice-title" className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-[23px] border border-[#e4d7f5] bg-[#fffdfd] p-4 shadow-[0_5px_18px_#4223680d] sm:mt-4 sm:flex-nowrap sm:p-5">
          <div className="grid size-[50px] shrink-0 place-items-center rounded-[15px] bg-[#fbe6f0] text-[#83376f]"><Icon name="sound" size={25} /></div>
          <div className="min-w-0 flex-1">
            <h2 id="voice-title" className="font-display text-lg leading-tight font-black">Los meses en voz alta</h2>
            <p id="voice-caption" className="mt-1 text-sm font-semibold text-[#5d4a76]">
              {months.map(({ month }, index) => index === 0 ? month : month.toLowerCase()).join(', ')}… ¡fueron increíbles!
            </p>
            <p role="status" className="text-sm font-semibold text-[#83376f]">
              {voiceError ? 'No se pudo reproducir la voz. Vuelve a intentarlo.' : ''}
            </p>
          </div>
          <button type="button" onClick={toggleVoice} aria-describedby="voice-caption" className="flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#cbb6ed] bg-[#eee4ff] px-5 text-base font-extrabold whitespace-nowrap text-[#583295] transition-colors hover:bg-[#e3d4fc] focus-visible:outline-[#532ca9] sm:w-auto">
            <Icon name={speaking ? 'stop' : 'sound'} size={19} /> {speaking ? 'Detener voz' : 'Escuchar voz'}
          </button>
          <audio ref={voice} src={new URL('./voz-meses.mp3', import.meta.url).href} preload="none" onEnded={() => setSpeaking(false)} />
        </section>

        <MonthGallery />

        <footer className="mt-6 flex justify-center text-center text-sm font-bold text-[#5d4a76]">
          <span className="inline-flex items-center gap-1.5"><span className="text-[#9d4f91]"><Icon name="heart" size={16} /></span> Con cariño, para los pequeños soñadores.</span>
        </footer>
      </div>
    </main>
  )
}
