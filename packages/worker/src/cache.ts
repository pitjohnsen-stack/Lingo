export async function getCached(
  ns: KVNamespace,
  key: string
): Promise<string | null> {
  return await ns.get(key);
}

export async function setCached(
  ns: KVNamespace,
  key: string,
  value: string
): Promise<void> {
  await ns.put(key, value, { expirationTtl: 60 * 60 * 24 * 365 });
}
