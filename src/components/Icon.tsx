const lines = {
  upRight: 'M5 19 19 5M5 5h14v14',
  down: 'M12 3v18m-7-7 7 7 7-7',
  up: 'M12 21V3m-7 7 7-7 7 7',
  right: 'M3 12h18m-7-7 7 7-7 7',
  back: 'M21 12H3m7-7-7 7 7 7',
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
  pin: 'M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 0 1 15 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  copy: 'M15 5V4q0-2-2-2H4Q2 2 2 4v9q0 2 2 2h1m5-7h10q2 0 2 2v10q0 2-2 2H10q-2 0-2-2V10q0-2 2-2Z',
  check: 'm4 12 5 5L20 6',
  plus: 'M4 12h16M12 4v16',
  close: 'M5 5l14 14M5 19 19 5',
  menu: 'M2 8h20M2 16h20',
  moon: 'M20.9 13A9 9 0 1 1 11 3a7 7 0 0 0 9.9 10Z',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z',
}
export function Icon({ name, size = 18 }: { name: keyof typeof lines; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8"><path d={lines[name]} /></svg>
}

export function Spark() {
  return <svg className="spark" aria-hidden="true" viewBox="0 0 32 32" stroke="currentColor" strokeWidth="4">
    {[0, 30, 60, 90, 120, 150].map(angle => <path key={angle} d="M16 0v32" transform={'rotate(' + angle + ' 16 16)'} />)}
  </svg>
}
