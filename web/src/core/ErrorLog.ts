// A small error log kept on the device. Nothing in it is ever sent anywhere: a player who runs into a problem can
// copy it or save it as a file from Menu › System › Error log and pass it on themselves.
import { APP_VERSION } from './Updates';

export interface LogEntry { t: number; kind: string; msg: string; state?: string }

const KEY = 'cursedChronicles.errors';
const KEEP = 25;
const MAX_LEN = 1500;

let entries: LogEntry[] = [];
let where: () => string = () => '';
const listeners = new Set<() => void>();

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    if (Array.isArray(raw)) entries = raw.filter(e => e && typeof e.msg === 'string' && typeof e.t === 'number').slice(-KEEP);
  } catch { entries = []; }
}

function persist() {
  try { localStorage.setItem(KEY, JSON.stringify(entries)); } catch { /* storage full or blocked: the log stays in memory */ }
}

/** Adds one entry. Repeats of the last message within a few seconds are counted rather than stored again. */
export function logError(kind: string, msg: string) {
  const text = String(msg ?? '').slice(0, MAX_LEN);
  if (!text) return;
  const now = Date.now();
  const last = entries[entries.length - 1];
  if (last && last.msg === text && now - last.t < 5000) return;
  let state = '';
  try { state = where(); } catch { /* the game may not exist yet */ }
  entries.push({ t: now, kind, msg: text, state: state || undefined });
  if (entries.length > KEEP) entries.splice(0, entries.length - KEEP);
  persist();
  for (const f of listeners) f();
}

export function errorCount() { return entries.length; }
export function errorEntries(): readonly LogEntry[] { return entries; }
export function clearErrors() { entries = []; persist(); for (const f of listeners) f(); }
export function onErrorLogged(f: () => void) { listeners.add(f); return () => listeners.delete(f); }

/** The log as plain text, with what helps to read it: the version, the device's screen and browser. */
export function errorReport(): string {
  const d = (t: number) => new Date(t).toISOString().replace('T', ' ').slice(0, 19);
  const nav = typeof navigator !== 'undefined' ? navigator : null;
  const head = [
    `Cursed Chronicles ${APP_VERSION} error log`,
    `Written ${d(Date.now())} UTC`,
    `Device: ${nav?.userAgent ?? '?'}`,
    `Screen: ${typeof innerWidth === 'number' ? `${innerWidth}x${innerHeight}` : '?'} at ${typeof devicePixelRatio === 'number' ? devicePixelRatio : '?'}x, language ${nav?.language ?? '?'}`,
    '',
  ];
  if (!entries.length) return head.concat('No errors recorded.').join('\n');
  const body = entries.map(e => `[${d(e.t)}] ${e.kind}${e.state ? ` (${e.state})` : ''}\n${e.msg}`);
  return head.concat(body.join('\n\n')).join('\n');
}

/**
 * Starts recording: uncaught errors, rejected promises and console.error (which the game uses for errors it
 * recovers from). `context` says where the player was, e.g. "play · shibuya".
 */
export function initErrorLog(context: () => string) {
  where = context;
  load();
  window.addEventListener('error', (e) => logError('Error', e.error?.stack ?? `${e.message} at ${e.filename ?? ''}:${e.lineno ?? ''}`));
  window.addEventListener('unhandledrejection', (e) => logError('Promise', e.reason?.stack ?? String(e.reason)));
  const orig = console.error.bind(console);
  console.error = (...args: unknown[]) => {
    orig(...args);
    try { logError('Logged', args.map(a => (a instanceof Error ? a.stack ?? a.message : typeof a === 'string' ? a : JSON.stringify(a))).join(' ')); } catch { /* never let logging break the game */ }
  };
}
