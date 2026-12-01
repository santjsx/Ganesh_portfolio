let cached: boolean | null = null;

/** True in Apple's WebKit engine; false on the server and in Blink, Gecko and Android. */
export const isAppleWebKit = (): boolean => {
  if (cached !== null) return cached;
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  // Blink keeps "AppleWebKit" in its user agent for compatibility, so rule its tokens out.
  // Chrome, Edge and Firefox on iOS say CriOS, EdgiOS and FxiOS: they run Apple's WebKit.
  cached = /AppleWebKit\//.test(ua) && !/(Chrome|Chromium|Edg|OPR|SamsungBrowser)\/|Android/.test(ua);
  return cached;
};

const filterCache = new WeakMap<HTMLElement, string>();
const willChangeCache = new WeakMap<HTMLElement, string>();

/**
 * Writes a CSS blur in px (none at or under 0.01). In Apple's WebKit the element is made its own
 * layer while it is blurred and released once sharp, so small radii draw as asked.
 */
export const writeBlur = (element: HTMLElement, px: number, holdLayer = false) => {
  const on = px > 0.01;
  const filter = on ? `blur(${px.toFixed(2)}px)` : "none";
  if (filterCache.get(element) !== filter) {
    filterCache.set(element, filter);
    element.style.filter = filter;
  }
  if (isAppleWebKit()) {
    const wc = on || holdLayer ? "filter" : "auto";
    if (willChangeCache.get(element) !== wc) {
      willChangeCache.set(element, wc);
      element.style.willChange = wc;
    }
  }
};
