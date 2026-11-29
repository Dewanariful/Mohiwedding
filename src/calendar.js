import { wedding as w } from './config'
const f = s => s.replace(/[-:]/g, '')
const esc = s => s.replace(/([,;])/g, '\\$1')
const title = e => `${e.name} – ${w.groom} & ${w.bride}`

export const googleUrl = e =>
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  `&text=${encodeURIComponent(title(e))}&dates=${f(e.start)}/${f(e.end)}` +
  `&details=${encodeURIComponent(e.note)}&location=${encodeURIComponent(e.place)}`

export function downloadIcs(events, file = 'wedding.ics') {
  const stamp = f(new Date().toISOString().slice(0, 19))
  const body = events.map((e, i) =>
    ['BEGIN:VEVENT', `UID:${i}-${f(e.start)}@wedding-invite`, `DTSTAMP:${stamp}Z`, `DTSTART:${f(e.start)}`, `DTEND:${f(e.end)}`,
      `SUMMARY:${esc(title(e))}`, `DESCRIPTION:${esc(e.note)}`, `LOCATION:${esc(e.place)}`, 'END:VEVENT'].join('\r\n')).join('\r\n')
  const ics = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Wedding Invite//EN\r\n${body}\r\nEND:VCALENDAR`
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })), download: file })
  a.click(); URL.revokeObjectURL(a.href)
}
