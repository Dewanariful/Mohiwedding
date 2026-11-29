// Hand-drawn Assamese motifs: Xorai (brass offering tray) with Tamul-Pan, and Japi (woven hat)
export function Xorai({ className = 'w-64' }) {
  const leaves = [[-58, '#2f6b34'], [-26, '#3f7a3a'], [26, '#3f7a3a'], [58, '#2f6b34'], [0, '#4d8c42']]
  const nuts = [[82, 90, 9], [136, 90, 9], [108, 84, 9.5], [122, 96, 8], [95, 97, 8]]
  return (
    <svg viewBox="0 0 220 200" className={className} role="img" aria-label="Xorai with tamul and pan">
      <defs>
        <linearGradient id="brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4dc8e" /><stop offset=".55" stopColor="#c99a3a" /><stop offset="1" stopColor="#8f6a1e" /></linearGradient>
        <linearGradient id="brassH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8f6a1e" /><stop offset=".35" stopColor="#f0d482" /><stop offset=".7" stopColor="#c99a3a" /><stop offset="1" stopColor="#7a5614" /></linearGradient>
      </defs>
      <path d="M60 184 Q110 196 160 184 L152 168 L68 168Z" fill="url(#brassH)" />
      <ellipse cx="110" cy="168" rx="42" ry="6" fill="#e2bb62" stroke="#8f6a1e" />
      <path d="M92 128 Q96 150 84 168 L136 168 Q124 150 128 128Z" fill="url(#brassH)" />
      <ellipse cx="110" cy="148" rx="19" ry="4" fill="none" stroke="#7a5614" strokeWidth="1.5" />
      <ellipse cx="110" cy="136" rx="20" ry="4" fill="none" stroke="#7a5614" strokeWidth="1.5" />
      <path d="M22 92 Q26 136 110 140 Q194 136 198 92Z" fill="url(#brass)" stroke="#7a5614" />
      <path d="M36 112 Q110 134 184 112" stroke="#7a5614" strokeWidth="2" strokeDasharray="2 5" fill="none" />
      <ellipse cx="110" cy="92" rx="88" ry="15" fill="#ebca70" stroke="#7a5614" />
      <ellipse cx="110" cy="93" rx="77" ry="10.5" fill="#b98a2e" />
      <g transform="translate(110 94)">
        {leaves.map(([r, c]) => (
          <g key={r} transform={`rotate(${r})`}>
            <path d="M0 0 C-22 10 -36 -14 0 -50 C36 -14 22 10 0 0Z" fill={c} stroke="#1f4a24" strokeWidth=".8" />
            <path d="M0 -2 L0 -42 M0 -18 L-9 -28 M0 -18 L9 -28" stroke="#9fd18f" strokeWidth=".8" fill="none" />
          </g>
        ))}
      </g>
      {nuts.map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill="#7a4a2a" stroke="#4a2c16" />
          <ellipse cx={x} cy={y} rx={r * 0.55} ry={r * 0.5} fill="#f0dcc0" />
          <path d={`M${x - r * .4} ${y} Q${x} ${y - r * .3} ${x + r * .4} ${y}`} stroke="#b58a5a" fill="none" />
        </g>
      ))}
      <path d="M40 98 Q38 116 60 126" stroke="#fff8d8" strokeWidth="4" strokeLinecap="round" opacity=".5" fill="none" />
    </svg>
  )
}

export function Japi({ className = 'w-16' }) {
  const d = [[24, 67], [41, 71], [56, 73], [70, 74], [84, 73], [99, 71], [116, 67]]
  return (
    <svg viewBox="0 0 140 92" className={className} aria-hidden>
      <path d="M70 5 L134 62 Q70 88 6 62Z" fill="#dcb865" stroke="#8f6a1e" />
      <path d="M70 5 L30 68 M70 5 L50 74 M70 5 L70 78 M70 5 L90 74 M70 5 L110 68 M32 38 Q70 50 108 38 M20 50 Q70 64 120 50" stroke="#a9812f" strokeWidth="1" opacity=".7" fill="none" />
      <path d="M12 60 Q70 80 128 60 L133 66 Q70 90 7 66Z" fill="#b3202a" stroke="#7d1620" />
      {d.map(([x, y]) => <path key={x} d={`M${x} ${y - 3.2} L${x + 3.2} ${y} L${x} ${y + 3.2} L${x - 3.2} ${y}Z`} fill="#faf6ee" />)}
      <circle cx="70" cy="6" r="4.5" fill="#b3202a" stroke="#7d1620" />
    </svg>
  )
}

export function TamulPan({ className = 'w-14' }) {
  return (
    <svg viewBox="0 0 70 34" className={className} aria-hidden>
      <path d="M26 30 C8 24 2 8 28 2 C44 8 42 22 26 30Z" fill="#3f7a3a" stroke="#1f4a24" />
      <path d="M26 28 L28 6" stroke="#9fd18f" fill="none" />
      <circle cx="48" cy="21" r="9" fill="#7a4a2a" stroke="#4a2c16" />
      <ellipse cx="48" cy="21" rx="5" ry="4.5" fill="#f0dcc0" />
    </svg>
  )
}
