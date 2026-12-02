// Usage: npm run check:links            (checks local assets and every URL in src/data/links.json)
//        npm run check:links -- --offline (local assets and placeholder checks only)
import { existsSync, readFileSync } from 'node:fs'

const offline = process.argv.includes('--offline')
const cfg = JSON.parse(readFileSync(new URL('../src/data/links.json', import.meta.url), 'utf8'))
const certSrc = readFileSync(new URL('../src/data/certifications.ts', import.meta.url), 'utf8')

const entries = []
entries.push(['LinkedIn', cfg.profiles.linkedin])
entries.push(['GitHub profile', cfg.profiles.github])
entries.push(['Nexvia verification page', cfg.verification.nexvia])
for (const [id, set] of Object.entries(cfg.projects)) {
  for (const [kind, url] of Object.entries(set)) entries.push([`${id} / ${kind}`, url])
}

const localFiles = ['public/resume/Nikhil-Bhomlekar-Resume.pdf', 'public/resume/resume-preview.webp']
for (const m of certSrc.matchAll(/(?:pdf|thumb):\s*'([^']+)'/g)) localFiles.push(`public/${m[1]}`)

const bad = /example\.com|yourname|your-|placeholder|localhost|^#|^$/i
let failures = 0
const row = (status, label, detail = '') => console.log(`${status.padEnd(12)} ${label}${detail ? '  ' + detail : ''}`)

console.log('Local assets')
for (const f of localFiles) {
  const ok = existsSync(new URL(`../${f}`, import.meta.url))
  if (!ok) failures++
  row(ok ? 'OK' : 'MISSING', f)
}

console.log('\nExternal URLs (null = intentionally not shown on the site)')
for (const [label, url] of entries) {
  if (url === null) { row('not set', label); continue }
  if (typeof url !== 'string' || bad.test(url) || !/^https?:\/\//.test(url)) { failures++; row('INVALID', label, String(url)); continue }
  if (offline) { row('unchecked', label, url); continue }
  try {
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 15000)
    const res = await fetch(url, { redirect: 'follow', signal: ctrl.signal, headers: { 'user-agent': 'Mozilla/5.0 (link-check)' } })
    clearTimeout(timer)
    if (res.status >= 200 && res.status < 400) row('OK', label, `${res.status} ${url}`)
    else if (/linkedin\.com/.test(url) && [403, 429, 999].includes(res.status)) row('MANUAL', label, `LinkedIn blocks bots (${res.status}); open it in a browser: ${url}`)
    else { failures++; row('BROKEN', label, `${res.status} ${url}`) }
  } catch (e) {
    failures++
    row('UNREACHABLE', label, `${url} (${e.name})`)
  }
}

console.log(failures ? `\n${failures} problem(s) found. Fix links.json or the assets before deploying.` : '\nAll checks passed.')
process.exit(failures ? 1 : 0)
