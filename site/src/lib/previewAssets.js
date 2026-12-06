/**
 * PREVIEW-ONLY FIX for StackBlitz.
 * StackBlitz's GitHub import doesn't serve the project's binary image files, so
 * when the site runs inside StackBlitz (webcontainer) we load images straight
 * from the public GitHub repo instead. On the real website this does nothing.
 */
const REMOTE = 'https://raw.githubusercontent.com/majumdaraindrila-dot/LSTN-Website/main/site/public'
const LOCAL_PREFIXES = ['/images/', '/videos/']

const isPreviewHost = () =>
  typeof window !== 'undefined' && /webcontainer|stackblitz|staticblitz/.test(window.location.hostname)

const fix = (url) => (url && LOCAL_PREFIXES.some((p) => url.startsWith(p)) ? REMOTE + url : url)

function rewrite(el) {
  for (const attr of ['src', 'poster']) {
    const v = el.getAttribute?.(attr)
    if (v && fix(v) !== v) el.setAttribute(attr, fix(v))
  }
}

export function enablePreviewAssets() {
  if (!isPreviewHost()) return
  const scan = (root) => {
    if (root.nodeType !== 1) return
    if (root.matches('img, video, source')) rewrite(root)
    root.querySelectorAll?.('img, video, source').forEach(rewrite)
  }
  scan(document.body)
  new MutationObserver((muts) => {
    for (const m of muts) {
      if (m.type === 'attributes') rewrite(m.target)
      m.addedNodes.forEach(scan)
    }
  }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['src', 'poster'] })
  // Favicon too
  const icon = document.querySelector('link[rel="icon"]')
  if (icon) icon.href = REMOTE + '/favicon.svg'
}
