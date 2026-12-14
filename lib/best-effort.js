export function noteSuppressed(label, err) {
  if (typeof console === 'undefined' || typeof console.debug !== 'function') return
  console.debug(`[dsh-smart-restart] suppressed (${label}):`, err?.message || err)
}
