// Local adapter for the helper referenced by the Canvas UI registry source.
export function createRectCache(element: HTMLElement) {
  let rect = element.getBoundingClientRect();
  const refresh = () => { rect = element.getBoundingClientRect(); };
  const observer = new ResizeObserver(refresh);
  observer.observe(element);
  window.addEventListener('scroll', refresh, true);
  window.addEventListener('resize', refresh);
  return {
    get current() { return rect; },
    destroy() {
      observer.disconnect();
      window.removeEventListener('scroll', refresh, true);
      window.removeEventListener('resize', refresh);
    },
  };
}
