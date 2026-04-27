export function observeMutations(
  root: Node,
  callback: () => void,
  debounceMs: number = 250
): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const obs = new MutationObserver(() => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(callback, debounceMs);
  });
  obs.observe(root, { childList: true, subtree: true, characterData: true });
  return () => {
    if (timer) clearTimeout(timer);
    obs.disconnect();
  };
}
